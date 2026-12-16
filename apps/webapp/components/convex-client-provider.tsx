"use client";

import { ConvexProvider, ConvexReactClient } from "convex/react";
import { createContext, type ReactNode, useContext } from "react";

const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL;
const client = convexUrl ? new ConvexReactClient(convexUrl) : null;

const ConvexConfiguredContext = createContext(false);

/** True when NEXT_PUBLIC_CONVEX_URL is set and Convex hooks can be used. */
export function useConvexConfigured() {
	return useContext(ConvexConfiguredContext);
}

export function ConvexClientProvider({ children }: { children: ReactNode }) {
	if (client === null) {
		return <ConvexConfiguredContext value={false}>{children}</ConvexConfiguredContext>;
	}

	return (
		<ConvexConfiguredContext value={true}>
			<ConvexProvider client={client}>{children}</ConvexProvider>
		</ConvexConfiguredContext>
	);
}
