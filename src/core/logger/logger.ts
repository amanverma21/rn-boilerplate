/* eslint-disable no-console */
type LogLevel = 'debug' | 'info' | 'warn' | 'error';

type LogSink = (level: LogLevel, message: string, meta?: unknown) => void;

const sinks: LogSink[] = [];

const emit = (level: LogLevel, message: string, meta?: unknown) => {
  if (__DEV__ && process.env.NODE_ENV !== 'test') {
    const fn = level === 'debug' ? console.log : console[level];
    if (meta === undefined) fn(`[${level}] ${message}`);
    else fn(`[${level}] ${message}`, meta);
  }
  sinks.forEach(sink => {
    try {
      sink(level, message, meta);
    } catch {
      // A broken sink must never crash the app.
    }
  });
};

/**
 * App-wide logger. Wire crash reporting (Crashlytics, Sentry) with `logger.addSink`.
 */
export const logger = {
  debug: (message: string, meta?: unknown) => emit('debug', message, meta),
  info: (message: string, meta?: unknown) => emit('info', message, meta),
  warn: (message: string, meta?: unknown) => emit('warn', message, meta),
  error: (message: string, meta?: unknown) => emit('error', message, meta),
  addSink: (sink: LogSink) => {
    sinks.push(sink);
    return () => {
      const i = sinks.indexOf(sink);
      if (i >= 0) sinks.splice(i, 1);
    };
  },
};
