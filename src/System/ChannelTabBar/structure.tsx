import type { ComponentPropsWithoutRef } from "react";
import { tv } from "tailwind-variants";
import { cn } from "../../utils";
import { ChannelTabBarBase, ChannelTabBarButtonBase } from "./primitives";

export function ChannelTabBarRoot({
	className,
	...props
}: ComponentPropsWithoutRef<typeof ChannelTabBarBase>) {
	return (
		<ChannelTabBarBase
			className={cn(
				"ll-font-ja flex w-full items-stretch gap-1 border-b border-ll-disabled/25 bg-ll-white px-1 text-ll-gray",
				className,
			)}
			{...props}
		/>
	);
}

const channelTabVariants = tv({
	base: "ll-interactive-filter relative flex w-16 shrink-0 cursor-pointer flex-col items-center justify-center gap-0.5 px-1 pt-1.5 pb-1 text-[0.58rem] leading-none font-semibold tracking-[0.06em] focus-visible:outline-3 focus-visible:outline-ll-label",
	variants: {
		active: {
			true: "text-ll-label after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2.5px] after:bg-linear-to-r after:from-ll-system-left after:to-ll-system-right",
			false: "text-ll-disabled",
		},
	},
	defaultVariants: { active: false },
});

export interface ChannelTabProps
	extends ComponentPropsWithoutRef<typeof ChannelTabBarButtonBase> {
	active?: boolean;
}

export function ChannelTab({
	active = false,
	className,
	...props
}: ChannelTabProps) {
	return (
		<ChannelTabBarButtonBase
			aria-pressed={active}
			className={cn(channelTabVariants({ active }), className)}
			{...props}
		/>
	);
}

export function ChannelTabBarDivider({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			aria-hidden="true"
			className={cn("my-2 w-px shrink-0 bg-ll-disabled/30", className)}
			{...props}
		/>
	);
}

export function ChannelAvatarButton({
	className,
	...props
}: ComponentPropsWithoutRef<typeof ChannelTabBarButtonBase>) {
	return (
		<ChannelTabBarButtonBase
			className={cn(
				"ll-interactive-filter relative grid h-11 w-11 shrink-0 cursor-pointer place-items-center self-center rounded-full p-0 focus-visible:outline-3 focus-visible:outline-ll-label",
				className,
			)}
			{...props}
		/>
	);
}

export function ChannelNotificationDot({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			aria-hidden="true"
			className={cn(
				"absolute top-0.5 right-0.5 z-10 h-2.5 w-2.5 rounded-full bg-ll-badge-red ring-2 ring-ll-white",
				className,
			)}
			{...props}
		/>
	);
}

export function ChannelListButton({
	className,
	...props
}: ComponentPropsWithoutRef<typeof ChannelTabBarButtonBase>) {
	return (
		<ChannelTabBarButtonBase
			className={cn(
				"ll-interactive-filter grid h-11 w-11 shrink-0 cursor-pointer place-items-center self-center rounded-full bg-ll-tab-gray px-1 text-center text-[0.52rem] leading-[1.15] font-semibold tracking-[0.04em] text-ll-gray focus-visible:outline-3 focus-visible:outline-ll-label",
				className,
			)}
			{...props}
		/>
	);
}
