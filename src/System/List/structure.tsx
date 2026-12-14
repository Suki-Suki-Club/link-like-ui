import type {
	ButtonHTMLAttributes,
	ComponentPropsWithoutRef,
	HTMLAttributes,
} from "react";
import { tv } from "tailwind-variants";
import { cn } from "../../utils";
import { ListCardBase, ListItemsBase, ListRootBase } from "./primitives";

const listWhiteCardClassName = "rounded-[0.6rem] bg-ll-white p-3";

const listLabelVariants = tv({
	base: "inline-flex min-w-16 items-center justify-center gap-1 rounded-full px-3 py-0.5 text-[0.72rem] leading-none font-bold",
	variants: {
		tone: {
			heading: "bg-ll-pink text-ll-white",
			action: "ll-bg-system-gradient text-ll-white",
			// Consumer-driven extension: outline counterpart of the
			// gradient action pill, derived from the same label geometry.
			secondary: "bg-ll-white text-ll-label ring-1 ring-inset ring-ll-label/60",
		},
	},
});

export function ListRoot({
	className,
	...props
}: ComponentPropsWithoutRef<typeof ListRootBase>) {
	return (
		<ListRootBase
			className={cn("ll-surface-muted-panel", className)}
			{...props}
		/>
	);
}

export function ListItems({
	className,
	...props
}: ComponentPropsWithoutRef<typeof ListItemsBase>) {
	return (
		<ListItemsBase className={cn("ll-stack-field", className)} {...props} />
	);
}

export function ListCard({
	className,
	...props
}: ComponentPropsWithoutRef<typeof ListCardBase>) {
	return (
		<ListCardBase
			className={cn(
				listWhiteCardClassName,
				"shadow-[0_0_6px_color-mix(in_srgb,var(--color-ll-gray)_20%,transparent)]",
				className,
			)}
			{...props}
		/>
	);
}

export function ListCardHeader({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) {
	return <div className={cn("ll-split-row", className)} {...props} />;
}

export function ListCardLead({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) {
	return (
		<div className={cn("flex items-center gap-2.5", className)} {...props} />
	);
}

export function ListCardHeading({
	className,
	...props
}: HTMLAttributes<HTMLSpanElement>) {
	return (
		<span
			className={cn(listLabelVariants({ tone: "heading" }), className)}
			{...props}
		/>
	);
}

export function ListCardMeta({
	className,
	...props
}: HTMLAttributes<HTMLSpanElement>) {
	return (
		<span
			className={cn(
				"ll-font-ja text-[0.74rem] leading-none text-ll-gray",
				className,
			)}
			{...props}
		/>
	);
}

export function ListCardText({
	className,
	...props
}: HTMLAttributes<HTMLParagraphElement>) {
	return (
		<p
			className={cn(
				"ll-font-ja text-[0.82rem] leading-[1.4] text-ll-gray",
				className,
			)}
			{...props}
		/>
	);
}

export function ListActionButton({
	className,
	tone = "action",
	type,
	...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
	tone?: "action" | "secondary";
}) {
	return (
		<button
			type={type ?? "button"}
			className={cn(listLabelVariants({ tone }), "cursor-pointer", className)}
			{...props}
		/>
	);
}

export function ListDetailBody({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) {
	return (
		<div
			className={cn(
				listWhiteCardClassName,
				"space-y-3 text-[0.86rem] leading-normal text-ll-gray",
				className,
			)}
			{...props}
		/>
	);
}

export function ListDetailActions({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) {
	return <div className={cn("flex justify-end", className)} {...props} />;
}

export function ListDetailImage({
	alt = "",
	className,
	src,
	...props
}: Omit<ComponentPropsWithoutRef<"img">, "alt"> & { alt?: string }) {
	if (src) {
		return (
			<img
				alt={alt}
				src={src}
				className={cn("h-24 w-full rounded-lg object-cover", className)}
				{...props}
			/>
		);
	}

	return (
		<div
			className={cn(
				"grid h-24 w-full place-items-center rounded-lg bg-ll-modal-tab-gray text-[0.75rem] text-ll-gray",
				className,
			)}
		>
			Image
		</div>
	);
}

export function ListRowIcon({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) {
	return (
		<div
			className={cn(
				"grid h-[4.35rem] w-[4.35rem] shrink-0 place-items-center overflow-hidden rounded-full border border-ll-avatar-border bg-ll-modal-content-gray text-ll-label",
				className,
			)}
			{...props}
		/>
	);
}

const listRowTitleVariants = tv({
	base: "ll-font-ja text-[0.84rem] leading-tight font-semibold text-ll-gray",
	variants: {
		// Consumer-driven extension: wrapping title for rows whose text
		// must stay fully readable (e.g. tasks) instead of truncating.
		wrap: {
			true: "wrap-break-word whitespace-normal",
			false: "truncate",
		},
	},
	defaultVariants: { wrap: false },
});

export function ListRowTitle({
	className,
	wrap,
	...props
}: HTMLAttributes<HTMLHeadingElement> & { wrap?: boolean | undefined }) {
	return (
		<h3 className={cn(listRowTitleVariants({ wrap }), className)} {...props} />
	);
}

export function ListRowDescription({
	className,
	...props
}: HTMLAttributes<HTMLParagraphElement>) {
	return (
		<p
			className={cn(
				"ll-font-ja text-[0.72rem] leading-[1.45] text-ll-gray",
				className,
			)}
			{...props}
		/>
	);
}

export function ListRowMetaPill({
	className,
	...props
}: HTMLAttributes<HTMLSpanElement>) {
	return (
		<span
			className={cn(
				"ll-font-ja inline-flex items-center gap-1.5 rounded-full bg-ll-tab-gray px-2 py-0.5 text-[0.66rem] leading-none text-ll-gray tabular-nums",
				className,
			)}
			{...props}
		/>
	);
}

/**
 * Consumer-driven extension: plain inline meta (no pill) shown in the
 * row beside the title, e.g. a completed-at timestamp.
 */
export function ListRowMetaInline({
	className,
	...props
}: HTMLAttributes<HTMLSpanElement>) {
	return (
		<span
			className={cn(
				"ll-font-ja text-[0.74rem] leading-none text-ll-gray",
				className,
			)}
			{...props}
		/>
	);
}

export function ListExchangeThumbnail({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) {
	return (
		<div
			className={cn(
				"relative aspect-5/7 w-[4.4rem] shrink-0 overflow-hidden rounded-[0.35rem] border-2 border-ll-card-frame bg-ll-modal-content-gray",
				className,
			)}
			{...props}
		/>
	);
}

export function ListExchangeTitle({
	className,
	...props
}: HTMLAttributes<HTMLHeadingElement>) {
	return (
		<h3
			className={cn(
				"ll-font-ja truncate text-[0.95rem] leading-tight font-semibold text-ll-label",
				className,
			)}
			{...props}
		/>
	);
}

export function ListExchangeMeta({
	className,
	...props
}: HTMLAttributes<HTMLParagraphElement>) {
	return (
		<p
			className={cn(
				"ll-font-ja mt-1 flex items-center gap-1.5 text-[0.78rem] leading-none text-ll-gray",
				className,
			)}
			{...props}
		/>
	);
}

export function ListExchangeStatusPill({
	className,
	...props
}: HTMLAttributes<HTMLSpanElement>) {
	return (
		<span
			className={cn(
				"ll-font-ja inline-flex items-center rounded-full bg-ll-notification px-2 py-0.5 text-[0.62rem] leading-none font-bold text-ll-true-white",
				className,
			)}
			{...props}
		/>
	);
}

export function ListExchangeButton({
	className,
	type,
	...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
	return (
		<button
			type={type ?? "button"}
			className={cn(
				"ll-font-ja ll-bg-system-gradient ll-interactive-filter inline-flex min-w-[4.6rem] cursor-pointer items-center justify-center rounded-[0.55rem] px-3 py-2 text-[0.82rem] leading-none font-bold text-ll-true-white",
				className,
			)}
			{...props}
		/>
	);
}

/** Centered empty-state line from the present box (glyph height 11.7pt). */
export function ListEmptyStateText({
	className,
	...props
}: HTMLAttributes<HTMLParagraphElement>) {
	return (
		<p
			className={cn(
				"ll-font-ja text-center text-[0.81rem] leading-normal font-semibold text-ll-gray",
				className,
			)}
			{...props}
		/>
	);
}

/**
 * Bottom action bar above the dock on list screens: small note text on
 * the left, action buttons grouped on the right.
 */
export function ListBottomActionBarShell({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) {
	return (
		<div
			className={cn(
				"flex w-full items-center justify-between gap-3 bg-ll-true-white px-[0.73rem] py-[0.67rem]",
				className,
			)}
			{...props}
		/>
	);
}

export function ListBottomNote({
	className,
	...props
}: HTMLAttributes<HTMLParagraphElement>) {
	return (
		<p
			className={cn(
				"ll-font-ja min-w-0 text-[0.66rem] leading-normal text-ll-gray",
				className,
			)}
			{...props}
		/>
	);
}

/** Pink emphasis inside the bottom-bar note. */
export function ListNoteAccent({
	className,
	...props
}: HTMLAttributes<HTMLSpanElement>) {
	return (
		<span className={cn("text-ll-list-note-pink", className)} {...props} />
	);
}

const listBottomButtonVariants = tv({
	base: "ll-font-ja ll-interactive-filter inline-flex h-[2.73rem] shrink-0 cursor-pointer items-center justify-center rounded-[0.38rem] text-[0.92rem] leading-none font-bold whitespace-nowrap focus-visible:outline-3 focus-visible:outline-ll-label disabled:cursor-not-allowed",
	variants: {
		tone: {
			light: "bg-ll-list-bottom-light text-ll-gray",
			disabled: "bg-ll-list-bottom-disabled text-ll-true-white",
		},
		size: {
			md: "w-[5.19rem]",
			lg: "w-[7.29rem]",
			xl: "w-[7.67rem]",
		},
	},
	defaultVariants: { tone: "light", size: "md" },
});

export interface ListBottomButtonProps
	extends ButtonHTMLAttributes<HTMLButtonElement> {
	size?: "md" | "lg" | "xl";
	tone?: "light" | "disabled";
}

/**
 * Bottom-bar button measured from the present box: 44pt tall, light gray
 * for the history action and blue-gray when disabled. The enabled
 * primary color is not in the reference material, so no such tone is
 * offered.
 */
export function ListBottomButton({
	className,
	size = "md",
	tone = "light",
	type,
	...props
}: ListBottomButtonProps) {
	return (
		<button
			type={type ?? "button"}
			className={cn(listBottomButtonVariants({ size, tone }), className)}
			{...props}
		/>
	);
}
