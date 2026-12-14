import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "../../utils";
import { Separator } from "../Separator";
import {
	ListActionButton,
	ListBottomActionBarShell,
	ListBottomNote,
	ListCard,
	ListCardHeader,
	ListCardHeading,
	ListCardMeta,
	ListCardText,
	ListEmptyStateText,
	ListExchangeButton,
	ListExchangeMeta,
	ListExchangeStatusPill,
	ListExchangeThumbnail,
	ListExchangeTitle,
	ListRowDescription,
	ListRowIcon,
	ListRowMetaInline,
	ListRowMetaPill,
	ListRowTitle,
} from "./structure";

export interface ListNoticeCardProps
	extends Omit<ComponentPropsWithoutRef<typeof ListCard>, "children"> {
	heading: string;
	meta: string;
	onAction?: (() => void) | undefined;
	text: string;
}

export function ListNoticeCard({
	heading,
	meta,
	onAction,
	text,
	className,
	onClick,
	...props
}: ListNoticeCardProps) {
	const handleClick: ComponentPropsWithoutRef<typeof ListCard>["onClick"] = (
		event,
	) => {
		onClick?.(event);
		onAction?.();
	};

	return (
		<ListCard
			className={cn(onAction ? "cursor-pointer" : "", className)}
			onKeyDown={
				onAction
					? (event) => {
							if (event.key === "Enter" || event.key === " ") {
								event.preventDefault();
								onAction();
							}
						}
					: undefined
			}
			onClick={onAction ? handleClick : onClick}
			role={onAction ? "button" : undefined}
			tabIndex={onAction ? 0 : undefined}
			{...props}
		>
			<div className="ll-stack-tight">
				<ListCardHeader>
					<ListCardHeading>{heading}</ListCardHeading>
					<ListCardMeta>{meta}</ListCardMeta>
				</ListCardHeader>
				<Separator />
				<ListCardText>{text}</ListCardText>
			</div>
		</ListCard>
	);
}

export interface ListRowCardProps
	extends Omit<
		ComponentPropsWithoutRef<typeof ListCard>,
		"children" | "title"
	> {
	/** Accessible name for the primary action (consumer-driven extension). */
	actionAriaLabel?: string;
	/** Icon node rendered before the primary action label. */
	actionIcon?: ReactNode;
	actionLabel?: string;
	description?: ReactNode;
	/**
	 * Row density: measured present-box spacing (default) or compact
	 * p-3/gap-3 (consumer-driven extension, e.g. task rows).
	 */
	density?: "default" | "compact";
	icon?: ReactNode;
	/** Raw leading node (e.g. a Checkbox) instead of the circular icon. */
	leading?: ReactNode;
	meta?: string;
	/**
	 * Meta rendering: measured pill under the title (default) or plain
	 * inline meta in the row beside the title (consumer-driven
	 * extension, e.g. a completed-at timestamp).
	 */
	metaVariant?: "pill" | "inline";
	onAction?: (() => void) | undefined;
	/** Second action slot under the primary (consumer-driven extension). */
	onSecondaryAction?: (() => void) | undefined;
	/** Accessible name for the secondary action, e.g. per-row delete. */
	secondaryActionAriaLabel?: string;
	/** Icon node rendered before the secondary action label. */
	secondaryActionIcon?: ReactNode;
	secondaryActionLabel?: string;
	title: ReactNode;
	/** Wrap the title instead of truncating (consumer-driven extension). */
	titleWrap?: boolean;
}

/**
 * Present-box style row: large circular icon, title, divider, description,
 * and a meta pill, with an optional action button on the right and an
 * optional secondary (outline) action under it.
 */
export function ListRowCard({
	actionAriaLabel,
	actionIcon,
	actionLabel,
	className,
	density = "default",
	description,
	icon,
	leading,
	meta,
	metaVariant = "pill",
	onAction,
	onSecondaryAction,
	secondaryActionAriaLabel,
	secondaryActionIcon,
	secondaryActionLabel,
	title,
	titleWrap,
	...props
}: ListRowCardProps) {
	const hasAction = Boolean(actionLabel || actionIcon);
	const hasSecondaryAction = Boolean(
		secondaryActionLabel || secondaryActionIcon,
	);
	return (
		<ListCard
			className={cn(density === "compact" ? "p-3" : "p-3.5", className)}
			{...props}
		>
			<div
				className={cn(
					"flex items-center",
					density === "compact" ? "gap-3" : "gap-3.5",
				)}
			>
				{leading}
				{icon ? <ListRowIcon>{icon}</ListRowIcon> : null}
				<div className="min-w-0 flex-1">
					<ListRowTitle wrap={titleWrap}>{title}</ListRowTitle>
					{description ? (
						<>
							<Separator className="my-1.5" />
							<ListRowDescription>{description}</ListRowDescription>
						</>
					) : null}
					{meta && metaVariant === "pill" ? (
						<div className="mt-1.5">
							<ListRowMetaPill>{meta}</ListRowMetaPill>
						</div>
					) : null}
				</div>
				{meta && metaVariant === "inline" ? (
					<ListRowMetaInline className="shrink-0">{meta}</ListRowMetaInline>
				) : null}
				{hasAction || hasSecondaryAction ? (
					<div className="flex shrink-0 flex-col items-stretch gap-1.5">
						{hasAction ? (
							<ListActionButton aria-label={actionAriaLabel} onClick={onAction}>
								{actionIcon}
								{actionLabel}
							</ListActionButton>
						) : null}
						{hasSecondaryAction ? (
							<ListActionButton
								aria-label={secondaryActionAriaLabel}
								tone="secondary"
								onClick={onSecondaryAction}
							>
								{secondaryActionIcon}
								{secondaryActionLabel}
							</ListActionButton>
						) : null}
					</div>
				) : null}
			</div>
		</ListCard>
	);
}

export interface ListExchangeRowCardProps
	extends Omit<
		ComponentPropsWithoutRef<typeof ListCard>,
		"children" | "title"
	> {
	actionLabel?: string;
	apLabel?: string;
	detailLabel?: string;
	/** Rarity / type / owner line under the title. */
	meta?: ReactNode;
	onAction?: (() => void) | undefined;
	onDetail?: (() => void) | undefined;
	statusLabel?: string;
	thumbnailAlt: string;
	thumbnailSrc: string;
	title: string;
}

/**
 * Exchange-shop row traced from the official select-ticket exchange
 * screen: card thumbnail with AP label, blue title, rarity/meta line,
 * status pill, and gradient detail/action buttons at the bottom right.
 */
export function ListExchangeRowCard({
	actionLabel,
	apLabel,
	className,
	detailLabel,
	meta,
	onAction,
	onDetail,
	statusLabel,
	thumbnailAlt,
	thumbnailSrc,
	title,
	...props
}: ListExchangeRowCardProps) {
	return (
		<ListCard className={cn("p-3", className)} {...props}>
			<div className="flex gap-3">
				<ListExchangeThumbnail>
					<img
						alt={thumbnailAlt}
						className="block h-full w-full object-cover"
						src={thumbnailSrc}
					/>
					{apLabel ? (
						<span className="absolute top-0 left-0 bg-ll-card-frame/72 px-1 py-0.5 text-[0.62rem] leading-none font-extrabold text-ll-true-white tabular-nums">
							{apLabel}
						</span>
					) : null}
				</ListExchangeThumbnail>
				<div className="flex min-w-0 flex-1 flex-col">
					<ListExchangeTitle>{title}</ListExchangeTitle>
					{meta ? <ListExchangeMeta>{meta}</ListExchangeMeta> : null}
					<div className="mt-auto flex flex-col items-end gap-1 pt-2">
						{statusLabel ? (
							<ListExchangeStatusPill>{statusLabel}</ListExchangeStatusPill>
						) : null}
						{detailLabel || actionLabel ? (
							<div className="flex gap-1.5">
								{detailLabel ? (
									<ListExchangeButton onClick={onDetail}>
										{detailLabel}
									</ListExchangeButton>
								) : null}
								{actionLabel ? (
									<ListExchangeButton onClick={onAction}>
										{actionLabel}
									</ListExchangeButton>
								) : null}
							</div>
						) : null}
					</div>
				</div>
			</div>
		</ListCard>
	);
}

export interface ListEmptyStateProps {
	className?: string;
	text: string;
}

/** Empty list state: one centered line on the page background. */
export function ListEmptyState({ className, text }: ListEmptyStateProps) {
	return (
		<div
			className={cn(
				"flex w-full flex-1 items-center justify-center px-6 py-16",
				className,
			)}
		>
			<ListEmptyStateText>{text}</ListEmptyStateText>
		</div>
	);
}

export interface ListBottomActionBarProps {
	/** Buttons rendered on the right, e.g. ListBottomButton elements. */
	actions: ReactNode;
	className?: string;
	/** Note text on the left; wrap emphasis in ListNoteAccent. */
	note: ReactNode;
}

export function ListBottomActionBar({
	actions,
	className,
	note,
}: ListBottomActionBarProps) {
	return (
		<ListBottomActionBarShell className={className}>
			<ListBottomNote>{note}</ListBottomNote>
			<div className="flex shrink-0 items-center gap-1.5">{actions}</div>
		</ListBottomActionBarShell>
	);
}
