import type { ReactNode } from "react";
import {
	ThumbnailGridImage,
	ThumbnailGridItem,
	ThumbnailGridLabel,
	ThumbnailGridOverlay,
	ThumbnailGridOverlayBadge,
	ThumbnailGridRoot,
	ThumbnailGridSublabel,
	ThumbnailGridSwatch,
	ThumbnailGridThumb,
} from "./structure";

export interface ThumbnailGridOption {
	ariaLabel?: string;
	label: string;
	/** Centered overlay content, e.g. a play glyph for video options. */
	overlay?: ReactNode;
	sublabel?: string;
	thumbnailAlt?: string;
	/** Omit to render the gradient swatch instead of an image. */
	thumbnailSrc?: string;
	value: string;
}

export interface ThumbnailGridProps {
	ariaLabel?: string;
	className?: string;
	onValueChange: (value: string) => void;
	options: ThumbnailGridOption[];
	value: string;
}

function CheckGlyph() {
	return (
		<svg
			aria-hidden="true"
			className="h-3.5 w-3.5 shrink-0"
			fill="none"
			stroke="currentColor"
			strokeLinecap="round"
			strokeLinejoin="round"
			strokeWidth="2.4"
			viewBox="0 0 24 24"
		>
			<path d="M4 12.5 9.5 18 20 6.5" />
		</svg>
	);
}

export function ThumbnailGrid({
	ariaLabel,
	className,
	onValueChange,
	options,
	value,
}: ThumbnailGridProps) {
	return (
		<ThumbnailGridRoot
			aria-label={ariaLabel}
			{...(className ? { className } : {})}
		>
			{options.map((option) => {
				const selected = option.value === value;
				return (
					<ThumbnailGridItem
						key={option.value}
						aria-label={option.ariaLabel}
						selected={selected}
						onClick={() => onValueChange(option.value)}
					>
						<ThumbnailGridThumb>
							{option.thumbnailSrc ? (
								<ThumbnailGridImage
									alt={option.thumbnailAlt ?? ""}
									src={option.thumbnailSrc}
								/>
							) : (
								<ThumbnailGridSwatch />
							)}
							{option.overlay ? (
								<ThumbnailGridOverlay>
									<ThumbnailGridOverlayBadge>
										{option.overlay}
									</ThumbnailGridOverlayBadge>
								</ThumbnailGridOverlay>
							) : null}
						</ThumbnailGridThumb>
						<ThumbnailGridLabel>
							{selected ? <CheckGlyph /> : null}
							{option.label}
						</ThumbnailGridLabel>
						{option.sublabel ? (
							<ThumbnailGridSublabel>{option.sublabel}</ThumbnailGridSublabel>
						) : null}
					</ThumbnailGridItem>
				);
			})}
		</ThumbnailGridRoot>
	);
}
