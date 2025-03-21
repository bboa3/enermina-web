function assertEnvVariable(name: string, value?: string): asserts value {
  if (!value) {
    throw new Error(`Environment variable "${name}" is not set.`);
  }
}
