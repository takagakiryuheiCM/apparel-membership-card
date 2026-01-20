export type EnvType = "dev" | "prd";

export interface Config {
  env: EnvType;
  awsAccountId: string;
  awsRegion: string;
}

const envConfig: Record<EnvType, Config> = {
  dev: {
    env: "dev",
    awsAccountId: "123456789012",
    awsRegion: "ap-northeast-1",
  },
  prd: {
    env: "prd",
    awsAccountId: "234567890123",
    awsRegion: "ap-northeast-1",
  },
};

export const getConfig = (env: EnvType): Config => {
  return envConfig[env];
};
