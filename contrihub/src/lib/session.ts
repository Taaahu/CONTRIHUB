import { getIronSession, SessionOptions } from "iron-session";

export interface SessionData {
  githubAccessToken?: string;
  githubLogin?: string;
  githubName?: string;
  githubAvatar?: string;
}

export const sessionOptions: SessionOptions = {
  password: process.env.SESSION_SECRET!,
  cookieName: "contrihub_session",
  cookieOptions: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
  },
};

export async function getSession() {
  const { cookies } = require("next/headers");
  const cookieStore = await cookies();

  return getIronSession<SessionData>(
    cookieStore,
    sessionOptions
  );
}