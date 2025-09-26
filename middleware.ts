export { default as middleware } from "next-auth/middleware";

// Protect the Classroom route by default; you can expand this matcher later.
export const config = {
  matcher: ["/classroom/:path*"],
};
