import type { ComponentPropsWithoutRef } from "react";
import { cn } from "../../utils";
import { PageHeaderBase } from "./primitives";

export function PageHeader({
	className,
	children,
	...props
}: ComponentPropsWithoutRef<typeof PageHeaderBase>) {
	return (
		<PageHeaderBase
			className={cn(
				"relative flex w-full items-center bg-linear-to-r from-ll-system-left to-ll-system-right px-3.5 py-2",
				className,
			)}
			{...props}
		>
			<div
				className="pointer-events-none absolute inset-0 overflow-hidden"
				aria-hidden="true"
			>
				<span className="absolute top-0 right-0 h-full w-[3.55rem] [clip-path:polygon(0_0,50%_0,25%_50%)] bg-linear-to-r from-ll-prism-1 to-ll-prism-2" />
				<span className="absolute top-0 right-0 h-full w-[3.55rem] [clip-path:polygon(0_100%,50%_100%,25%_50%)] bg-linear-to-r from-ll-prism-1 to-ll-prism-2" />
				<span className="absolute top-0 right-0 h-full w-[3.55rem] [clip-path:polygon(50%_0,100%_0,75%_50%)] bg-linear-to-r from-ll-prism-2 to-ll-prism-3" />
				<span className="absolute top-0 right-0 h-full w-[3.55rem] [clip-path:polygon(50%_100%,100%_100%,75%_50%)] bg-linear-to-r from-ll-prism-2 to-ll-prism-3" />
				<span className="absolute top-0 right-0 h-full w-[3.55rem] [clip-path:polygon(50%_0,75%_50%,50%_100%,25%_50%)] bg-linear-to-r from-ll-prism-4 to-ll-prism-5" />
				<span className="absolute top-0 right-0 h-full w-[3.55rem] [clip-path:polygon(100%_0,100%_100%,75%_50%)] bg-linear-to-r from-ll-prism-5 to-ll-prism-6" />
			</div>
			{children}
		</PageHeaderBase>
	);
}

/**
 * White logo band under the shop header bar (measured height 0.35 of the
 * screen width). Logo artwork is supplied by the consumer as children.
 */
export function PageHeaderLogoBand({
	className,
	...props
}: ComponentPropsWithoutRef<"div">) {
	return (
		<div
			className={cn(
				"flex aspect-20/7 w-full flex-col items-center justify-center gap-2 bg-ll-white",
				className,
			)}
			{...props}
		/>
	);
}

/**
 * Solid notice band under the logo band (measured height 0.082 of the
 * screen width, single-color blue with centered white text).
 */
export function PageHeaderNoticeBand({
	className,
	...props
}: ComponentPropsWithoutRef<"div">) {
	return (
		<div
			className={cn(
				"ll-font-ja flex aspect-61/5 w-full items-center justify-center bg-ll-notice-band px-4 text-center text-[0.92rem] leading-tight font-bold text-ll-white",
				className,
			)}
			{...props}
		/>
	);
}

export function PageHeaderTitle({
	className,
	...props
}: ComponentPropsWithoutRef<"h1">) {
	return (
		<h1
			className={cn(
				"relative z-1 text-[0.92rem] font-bold tracking-[0.08em] text-ll-white",
				className,
			)}
			{...props}
		/>
	);
}

/** White currency pill shell: 72x14pt, semicircular caps. */
export function PageHeaderCurrencyPillShell({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			className={cn(
				"ll-font-ja relative z-1 ml-auto flex h-[0.88rem] min-w-[4.53rem] shrink-0 items-center gap-1.5 rounded-full bg-ll-true-white pr-[0.72rem] pl-[0.3rem] text-[0.62rem] leading-none font-bold text-ll-gray",
				className,
			)}
			{...props}
		/>
	);
}
