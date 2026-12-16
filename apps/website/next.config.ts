import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	cacheComponents: true,
	transpilePackages: ["@repo/ui"],
};

export default nextConfig;
