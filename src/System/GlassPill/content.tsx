import type { ComponentPropsWithoutRef } from "react";
import { GlassPillRoot, type GlassPillVariant } from "./structure";

export interface GlassPillProps
	extends ComponentPropsWithoutRef<typeof GlassPillRoot> {
	variant?: GlassPillVariant | undefined;
}

export function GlassPill({ variant, ...props }: GlassPillProps) {
	return <GlassPillRoot variant={variant} {...props} />;
}
