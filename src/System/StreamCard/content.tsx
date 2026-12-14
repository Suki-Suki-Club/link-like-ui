import type { MouseEventHandler, ReactNode } from "react";
import {
	SectionHeadingMeta,
	SectionHeadingRoot,
	SectionHeadingTitle,
	StreamCardLiveBadge,
	StreamCardRoot,
	StreamCardThumbnail,
	StreamCardTitle,
} from "./structure";

export interface SectionHeadingProps {
	className?: string;
	meta?: string;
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
	className,
	meta,
	title,
}: SectionHeadingProps) {
	return (
		<SectionHeadingRoot {...(className ? { className } : {})}>
			<SectionHeadingTitle>
				<BroadcastGlyph />
				{title}
			</SectionHeadingTitle>
			{meta ? <SectionHeadingMeta>{meta}</SectionHeadingMeta> : null}
		</SectionHeadingRoot>
	);
}

export interface StreamCardProps {
	badgeLabel?: string;
	children?: ReactNode;
	className?: string;
	live?: boolean;
	onClick?: MouseEventHandler<HTMLButtonElement>;
	thumbnailAlt: string;
	thumbnailSrc: string;
	title: string;
}

export function StreamCard({
	badgeLabel = "LIVE",
	children,
	className,
	live = false,
	onClick,
	thumbnailAlt,
	thumbnailSrc,
	title,
}: StreamCardProps) {
	return (
		<StreamCardRoot {...(className ? { className } : {})}>
			<StreamCardThumbnail aria-label={title} onClick={onClick}>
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
				{children}
			</StreamCardThumbnail>
			<StreamCardTitle>{title}</StreamCardTitle>
		</StreamCardRoot>
	);
}
