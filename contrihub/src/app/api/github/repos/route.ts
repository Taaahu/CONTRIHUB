import { NextResponse } from "next/server";
import { getSession } from "@/lib/session";
import { Octokit } from "octokit";

export async function GET() {
  try {
    const session = await getSession();

    if (!session.githubAccessToken) {
      return NextResponse.json(
        { error: "GitHub is not connected" },
        { status: 401 }
      );
    }

    const octokit = new Octokit({
      auth: session.githubAccessToken,
    });

    const { data } = await octokit.rest.repos.listForAuthenticatedUser({
      per_page: 100,
      sort: "updated",
    });

    return NextResponse.json({
      success: true,
      repos: data,
    });
  } catch (error) {
    console.error("GitHub repos error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch GitHub repositories",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}
