"use client";

import { Toaster } from "@homepage/ui/components/sonner";
import { LayoutProvider } from "@once-ui-system/core";
import { domAnimation, LazyMotion } from "motion/react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

export default function Providers({ children }: { children: React.ReactNode }) {
	return (
		<LayoutProvider>
			<NextThemesProvider
				attribute="class"
				defaultTheme="light"
				enableSystem
				disableTransitionOnChange
			>
				<LazyMotion features={domAnimation}>{children}</LazyMotion>
				<Toaster richColors />
			</NextThemesProvider>
		</LayoutProvider>
	);
}
