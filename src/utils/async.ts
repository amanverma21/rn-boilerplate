export const sleep = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms));

/** Exhaustiveness check for switch statements over unions. */
export const assertNever = (value: never): never => {
  throw new Error(`Unhandled value: ${JSON.stringify(value)}`);
};
