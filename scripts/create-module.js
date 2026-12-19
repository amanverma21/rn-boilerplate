#!/usr/bin/env node
/**
 * Scaffold a feature module: yarn module <name>
 * e.g. `yarn module order-history` -> src/modules/orderHistory with screen, hook, service,
 * model and analytics files wired together.
 */
const fs = require('fs');
const path = require('path');

const raw = process.argv[2];
if (!raw || !/^[a-zA-Z][a-zA-Z0-9-_ ]*$/.test(raw)) {
  console.error('Usage: yarn module <feature-name>   (letters, digits, dashes)');
  process.exit(1);
}

const words = raw.split(/[-_ ]+/).filter(Boolean);
const camel = words.map((w, i) => (i ? w[0].toUpperCase() + w.slice(1) : w.toLowerCase())).join('');
const Pascal = camel[0].toUpperCase() + camel.slice(1);
const root = path.join(__dirname, '..', 'src', 'modules', camel);

if (fs.existsSync(root)) {
  console.error(`Module already exists: ${path.relative(process.cwd(), root)}`);
  process.exit(1);
}

const files = {
  [`models/${camel}.interface.ts`]: `export interface I${Pascal}Item {
  id: string;
  title: string;
}
`,
  [`services/${camel}.service.ts`]: `import { http } from '@/core/api';

import { type I${Pascal}Item } from '../models/${camel}.interface';

export const fetch${Pascal}Async = (signal?: AbortSignal) =>
  http.get<I${Pascal}Item[]>('/${raw.toLowerCase()}', { signal });
`,
  [`analytics/${Pascal}Analytics.ts`]: `import { analytics } from '@/core/analytics/analytics';

// TODO: add event names to EVENTS in src/core/analytics/events.ts and use them here.
class ${Pascal}AnalyticsClass {
  viewed = () => analytics.track('${camel}_viewed');
}

export const ${Pascal}Analytics = new ${Pascal}AnalyticsClass();
`,
  [`hooks/use${Pascal}.ts`]: `import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';

import { ${Pascal}Analytics } from '../analytics/${Pascal}Analytics';
import { fetch${Pascal}Async } from '../services/${camel}.service';

export const use${Pascal} = () => {
  const query = useQuery({
    queryKey: ['${camel}'],
    queryFn: ({ signal }) => fetch${Pascal}Async(signal),
  });

  useEffect(() => {
    ${Pascal}Analytics.viewed();
  }, []);

  return {
    items: query.data,
    isPending: query.isPending,
    error: query.error,
    retry: query.refetch,
  };
};
`,
  [`screens/${Pascal}Screen.tsx`]: `import { ApiRequestBoundary } from '@/components/common';
import { AppScreen, AppText, AppView, Skeleton } from '@/components/ui';

import { use${Pascal} } from '../hooks/use${Pascal}';

export const ${Pascal}Screen = () => {
  const { items, isPending, error, retry } = use${Pascal}();

  return (
    <AppScreen scroll edges={['bottom']}>
      <ApiRequestBoundary
        data={items}
        isPending={isPending}
        error={error}
        onRetry={retry}
        skeleton={<Skeleton height={24} />}
      >
        {data => (
          <AppView gap="md">
            {data.map(item => (
              <AppText key={item.id}>{item.title}</AppText>
            ))}
          </AppView>
        )}
      </ApiRequestBoundary>
    </AppScreen>
  );
};
`,
};

for (const [rel, content] of Object.entries(files)) {
  const file = path.join(root, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}
fs.mkdirSync(path.join(root, 'components'), { recursive: true });
fs.writeFileSync(path.join(root, 'components', '.gitkeep'), '');

console.log(`Created src/modules/${camel}`);
console.log('Next: add a route in src/navigation/types.ts and register the screen in a navigator.');
