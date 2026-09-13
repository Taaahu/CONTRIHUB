import fs from "fs";
import path from "path";
import { App } from "octokit";

const privateKeyPath = path.resolve(
  process.cwd(),
  process.env.GITHUB_PRIVATE_KEY_PATH!
);

const privateKey = fs.readFileSync(privateKeyPath, "utf8");

export const githubApp = new App({
  appId: process.env.GITHUB_APP_ID!,
  privateKey,
  oauth: {
    clientId: process.env.GITHUB_CLIENT_ID!,
    clientSecret: process.env.GITHUB_CLIENT_SECRET!,
  },
});