import type { HTMLAttributes } from "react";
import { cn } from "../../../utils";

export function LayoutTileBadge({
	children,
	className,
	variant = "pill",
	...props
}: HTMLAttributes<HTMLSpanElement> & {
	variant?: "pill" | "circle";
}) {
	return (
		<span
			className={cn(
				"inline-flex shrink-0 items-center justify-center rounded-full bg-ll-notification text-center text-[0.625rem] leading-none font-semibold tabular-nums text-ll-white",
				variant === "circle"
					? "h-[1.05rem] w-[1.05rem] p-0"
					: "px-1.5 py-[0.22rem]",
				className,
			)}
			{...props}
		>
			<span>{children}</span>
		</span>
	);
}
