import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";

import "@repo/ui/globals.css";
import { cn } from "@repo/ui/lib/utils";
import { ConvexClientProvider } from "@/components/convex-client-provider";
import { ThemeProvider } from "@/components/theme-provider";

const fontSans = Geist({ subsets: ["latin"], variable: "--font-sans" });
const fontMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
	title: "turbo-smith webapp",
	description: "A Turborepo starter with Next.js, Convex, shadcn/ui on Base UI, and Biome.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
	return (
		<html
			lang="en"
			suppressHydrationWarning
			className={cn("font-sans antialiased", fontSans.variable, fontMono.variable)}
		>
			<body>
				<ThemeProvider>
					<ConvexClientProvider>{children}</ConvexClientProvider>
				</ThemeProvider>
			</body>
		</html>
	);
}
