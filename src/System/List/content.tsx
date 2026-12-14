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
	actionLabel?: string;
	description?: ReactNode;
	icon?: ReactNode;
	/** Raw leading node (e.g. a Checkbox) instead of the circular icon. */
	leading?: ReactNode;
	meta?: string;
	onAction?: (() => void) | undefined;
	/** Second action slot under the primary (consumer-driven extension). */
	onSecondaryAction?: (() => void) | undefined;
	secondaryActionLabel?: string;
	title: ReactNode;
}

/**
 * Present-box style row: large circular icon, title, divider, description,
 * and a meta pill, with an optional action button on the right and an
 * optional secondary (outline) action under it.
 */
export function ListRowCard({
	actionLabel,
	className,
	description,
	icon,
	leading,
	meta,
	onAction,
	onSecondaryAction,
	secondaryActionLabel,
	title,
	...props
}: ListRowCardProps) {
	return (
		<ListCard className={cn("p-3.5", className)} {...props}>
			<div className="flex items-center gap-3.5">
				{leading}
				{icon ? <ListRowIcon>{icon}</ListRowIcon> : null}
				<div className="min-w-0 flex-1">
					<ListRowTitle>{title}</ListRowTitle>
					{description ? (
						<>
							<Separator className="my-1.5" />
							<ListRowDescription>{description}</ListRowDescription>
						</>
					) : null}
					{meta ? (
						<div className="mt-1.5">
							<ListRowMetaPill>{meta}</ListRowMetaPill>
						</div>
					) : null}
				</div>
				{actionLabel || secondaryActionLabel ? (
					<div className="flex shrink-0 flex-col items-stretch gap-1.5">
						{actionLabel ? (
							<ListActionButton onClick={onAction}>
								{actionLabel}
							</ListActionButton>
						) : null}
						{secondaryActionLabel ? (
							<ListActionButton tone="secondary" onClick={onSecondaryAction}>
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
