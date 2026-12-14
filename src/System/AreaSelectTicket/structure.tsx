import type { ComponentPropsWithoutRef } from "react";
import { tv } from "tailwind-variants";
import { cn } from "../../utils";
import { AreaSelectTicketBase } from "./primitives";

export type AreaSelectSeason = "autumn" | "spring";

/**
 * Parallelogram area ticket traced from the Quest Live area-select
 * screen: 192x69pt body skewed 15 degrees (208.7pt bounding width),
 * 2.5pt season border, pale season gradient. Only the autumn and
 * spring colorways appear in the reference frames; the seasonal
 * background artwork itself is consumer-supplied via children.
 */
const ticketVariants = tv({
	base: "ll-font-ja relative block h-[4.31rem] w-48 overflow-hidden rounded-[0.35rem] border-[0.16rem] text-left transform-[skewX(15deg)]",
	variants: {
		season: {
			autumn:
				"border-ll-ticket-autumn bg-linear-to-br from-ll-ticket-autumn-bg-from to-ll-ticket-autumn-bg-to",
			spring:
				"border-ll-ticket-spring bg-linear-to-br from-ll-ticket-spring-bg-from to-ll-ticket-spring-bg-to",
		},
	},
});

export function AreaSelectTicketShell({
	className,
	season,
	...props
}: ComponentPropsWithoutRef<typeof AreaSelectTicketBase> & {
	season: AreaSelectSeason;
}) {
	return (
		<AreaSelectTicketBase
			className={cn(ticketVariants({ season }), className)}
			{...props}
		/>
	);
}

const bandVariants = tv({
	base: "absolute top-[0.71rem] left-0 flex h-[0.61rem] w-[4.67rem] items-center justify-end rounded-r-full pr-2 text-[0.5rem] leading-none font-bold text-ll-true-white",
	variants: {
		season: {
			autumn: "bg-ll-ticket-autumn-band",
			spring: "bg-ll-ticket-spring-band",
		},
	},
});

export function AreaSelectTicketBand({
	className,
	season,
	...props
}: ComponentPropsWithoutRef<"span"> & { season: AreaSelectSeason }) {
	return (
		<span className={cn(bandVariants({ season }), className)} {...props} />
	);
}

const numberVariants = tv({
	base: "flex h-6 w-[1.71rem] shrink-0 items-center justify-center rounded-full text-[0.95rem] leading-none font-extrabold text-ll-casual-ink italic",
	variants: {
		season: {
			autumn: "bg-ll-ticket-autumn-circle",
			spring: "bg-ll-ticket-spring-circle",
		},
	},
});

export function AreaSelectTicketNumber({
	className,
	season,
	...props
}: ComponentPropsWithoutRef<"span"> & { season: AreaSelectSeason }) {
	return (
		<span className={cn(numberVariants({ season }), className)} {...props} />
	);
}

const routeVariants = tv({
	base: "absolute right-[1.9rem] bottom-[0.55rem] left-[0.9rem] flex items-end gap-6 border-b-2 border-dotted pb-0.5 text-[0.62rem] leading-none",
	variants: {
		season: {
			autumn: "border-ll-ticket-autumn-band text-ll-ticket-autumn-band",
			spring: "border-ll-ticket-spring-band text-ll-ticket-spring-band",
		},
	},
});

export function AreaSelectTicketRoute({
	className,
	season,
	...props
}: ComponentPropsWithoutRef<"span"> & { season: AreaSelectSeason }) {
	return (
		<span className={cn(routeVariants({ season }), className)} {...props} />
	);
}

/** Perforated barcode stub on the right edge (decorative bars). */
export function AreaSelectTicketStub({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			aria-hidden="true"
			className={cn(
				"absolute top-0 right-0 bottom-0 w-[1.46rem] border-l-2 border-dashed border-ll-disabled/50 bg-[repeating-linear-gradient(90deg,color-mix(in_srgb,var(--color-ll-gray)_28%,transparent)_0_2px,transparent_2px_5px)] bg-size-[70%_55%] bg-center bg-no-repeat opacity-70",
				className,
			)}
			{...props}
		/>
	);
}
