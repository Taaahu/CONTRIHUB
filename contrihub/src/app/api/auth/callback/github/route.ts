import { NextRequest, NextResponse } from "next/server";
import { githubApp } from "@/lib/github";
import { getSession } from "@/lib/session";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");

  if (!code) {
    return NextResponse.json(
      { error: "Missing GitHub authorization code" },
      { status: 400 }
    );
  }

  try {
    const result = await githubApp.oauth.createToken({
      code,
    });

    const accessToken = result.authentication.token;

    const session = await getSession();

    session.githubAccessToken = accessToken;

    await session.save();

    return NextResponse.json({
      success: true,
      message: "GitHub connected successfully!",
    });
  } catch (error) {
    console.error("GitHub OAuth error:", error);

    return NextResponse.json(
      {
        error: "GitHub authentication failed",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}
