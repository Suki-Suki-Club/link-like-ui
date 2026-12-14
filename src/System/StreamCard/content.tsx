import type { MouseEventHandler, ReactNode } from "react";
import {
	SectionHeadingMeta,
	SectionHeadingRoot,
	type SectionHeadingSize,
	SectionHeadingTitle,
	StreamCardDateChip,
	StreamCardLiveBadge,
	StreamCardRoot,
	StreamCardThumbnail,
	StreamCardThumbnailStatic,
	StreamCardTitle,
} from "./structure";

export interface SectionHeadingProps {
	/** Optional node after the title, e.g. a count Badge. */
	badge?: ReactNode;
	className?: string;
	meta?: string;
	/** "small" is a consumer-driven extension; default is measured. */
	size?: SectionHeadingSize;
	title: string;
}

function BroadcastGlyph() {
	return (
		<svg
			aria-hidden="true"
			className="h-4 w-4 shrink-0"
			fill="none"
			stroke="currentColor"
			strokeLinecap="round"
			strokeWidth="1.9"
			viewBox="0 0 24 24"
		>
			<circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
			<path d="M8.8 8.8a4.6 4.6 0 0 0 0 6.4M15.2 8.8a4.6 4.6 0 0 1 0 6.4M6.2 6.2a8.2 8.2 0 0 0 0 11.6M17.8 6.2a8.2 8.2 0 0 1 0 11.6" />
		</svg>
	);
}

export function SectionHeading({
	badge,
	className,
	meta,
	size = "default",
	title,
}: SectionHeadingProps) {
	return (
		<SectionHeadingRoot size={size} {...(className ? { className } : {})}>
			<SectionHeadingTitle size={size}>
				{size === "small" ? null : <BroadcastGlyph />}
				{title}
				{badge}
			</SectionHeadingTitle>
			{meta ? <SectionHeadingMeta>{meta}</SectionHeadingMeta> : null}
		</SectionHeadingRoot>
	);
}

export interface StreamCardProps {
	badgeLabel?: string;
	children?: ReactNode;
	className?: string;
	/** Date chip overlaid on the thumbnail (consumer-driven extension). */
	dateLabel?: string;
	/**
	 * When false, the thumbnail renders as a plain frame instead of a
	 * button. Defaults to true, matching the traced Connect card.
	 */
	interactive?: boolean;
	live?: boolean;
	onClick?: MouseEventHandler<HTMLButtonElement>;
	thumbnailAlt: string;
	thumbnailSrc: string;
	title: string;
	/** Optional action rendered beside the title (e.g. a delete button). */
	titleAction?: ReactNode;
}

export function StreamCard({
	badgeLabel = "LIVE",
	children,
	className,
	dateLabel,
	interactive = true,
	live = false,
	onClick,
	thumbnailAlt,
	thumbnailSrc,
	title,
	titleAction,
}: StreamCardProps) {
	const thumbnailContent = (
		<>
			<img
				alt={thumbnailAlt}
				className="block h-full w-full object-cover"
				src={thumbnailSrc}
			/>
			{live ? (
				<StreamCardLiveBadge>
					<span
						aria-hidden="true"
						className="h-1.5 w-1.5 rounded-full bg-ll-white"
					/>
					{badgeLabel}
				</StreamCardLiveBadge>
			) : null}
			{dateLabel ? <StreamCardDateChip>{dateLabel}</StreamCardDateChip> : null}
			{children}
		</>
	);
	return (
		<StreamCardRoot {...(className ? { className } : {})}>
			{interactive ? (
				<StreamCardThumbnail aria-label={title} onClick={onClick}>
					{thumbnailContent}
				</StreamCardThumbnail>
			) : (
				<StreamCardThumbnailStatic>
					{thumbnailContent}
				</StreamCardThumbnailStatic>
			)}
			{titleAction ? (
				<div className="flex items-start gap-1 pr-2">
					<StreamCardTitle className="min-w-0 flex-1">{title}</StreamCardTitle>
					{titleAction}
				</div>
			) : (
				<StreamCardTitle>{title}</StreamCardTitle>
			)}
		</StreamCardRoot>
	);
}
