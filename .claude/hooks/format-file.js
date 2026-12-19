#!/usr/bin/env node
/**
 * PostToolUse: format and lint-fix the file Claude just edited, so diffs stay clean.
 * Never fails the tool call; remaining lint errors are reported back as context.
 */
const { execFileSync } = require('child_process');
const path = require('path');

let input = '';
process.stdin.on('data', chunk => (input += chunk));
process.stdin.on('end', () => {
  let filePath;
  try {
    filePath = JSON.parse(input).tool_input?.file_path;
  } catch {
    process.exit(0);
  }
  if (!filePath || !/\.(tsx?|jsx?|json|md|ya?ml)$/.test(filePath)) process.exit(0);

  const cwd = process.env.CLAUDE_PROJECT_DIR || process.cwd();
  const bin = name => path.join(cwd, 'node_modules', '.bin', name);
  const run = (cmd, args) => {
    try {
      execFileSync(bin(cmd), args, { cwd, stdio: 'pipe' });
      return '';
    } catch (e) {
      return String(e.stdout || e.message);
    }
  };

  run('prettier', ['--write', '--log-level', 'silent', filePath]);
  if (/\.(tsx?|jsx?)$/.test(filePath)) {
    const out = run('eslint', ['--fix', filePath]);
    if (out.trim())
      process.stderr.write(`ESLint issues remain in ${path.relative(cwd, filePath)}:\n${out}\n`);
  }
  process.exit(0);
});
