import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import type { NextConfig } from "next";

// In local development `convex dev` writes the deployment URL to
// packages/backend/.env.local. Reuse it here so the app needs no env file of
// its own. On Vercel, NEXT_PUBLIC_CONVEX_URL is set by `convex deploy`.
function localConvexUrl(): string | undefined {
	const envFile = resolve(import.meta.dirname, "../../packages/backend/.env.local");
	if (!existsSync(envFile)) {
		return undefined;
	}
	const match = readFileSync(envFile, "utf8").match(/^CONVEX_URL=(.+)$/m);
	return match?.[1]?.trim();
}

const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL ?? localConvexUrl();

const nextConfig: NextConfig = {
	cacheComponents: true,
	transpilePackages: ["@repo/ui"],
	env: convexUrl ? { NEXT_PUBLIC_CONVEX_URL: convexUrl } : {},
};

export default nextConfig;
