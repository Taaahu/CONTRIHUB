import { NextResponse } from "next/server";
import { githubApp } from "@/lib/github";

export async function GET() {
  const { url } = await githubApp.oauth.getWebFlowAuthorizationUrl({
    scopes: ["repo", "read:user", "user:email"],
  });

  return NextResponse.redirect(url);
}
