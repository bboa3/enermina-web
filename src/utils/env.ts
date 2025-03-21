function assertEnvVariable(name: string, value?: string): asserts value {
  if (!value) {
    throw new Error(`Environment variable "${name}" is not set.`);
  }
}

assertEnvVariable('VITE_AWS_REGION', import.meta.env.VITE_AWS_REGION);
assertEnvVariable('VITE_AWS_BUCKET_NAME', import.meta.env.VITE_AWS_BUCKET_NAME);
assertEnvVariable('VITE_TAX_PERCENTAGE', import.meta.env.VITE_TAX_PERCENTAGE);
assertEnvVariable('VITE_ALGOLIA_APP_ID', import.meta.env.VITE_ALGOLIA_APP_ID);
assertEnvVariable('VITE_ALGOLIA_SEARCH_API_Key', import.meta.env.VITE_ALGOLIA_SEARCH_API_Key);

export const taxPercentage = Number(import.meta.env.VITE_TAX_PERCENTAGE);
export const awsRegion = import.meta.env.VITE_AWS_REGION!;
export const awsBucketName = import.meta.env.VITE_AWS_BUCKET_NAME!;
export const algoliaAppId = import.meta.env.VITE_ALGOLIA_APP_ID!;
export const algoliaSearchApiKey = import.meta.env.VITE_ALGOLIA_SEARCH_API_Key!;
