import type { CSSProperties, KeyboardEvent, ReactNode } from "react";
import { cn } from "../../utils";
import {
	HomeStickerFrame,
	HomeStickerHandle,
	HomeStickerMedia,
	HomeStickerRoot,
} from "./structure";

export interface HomeStickerProps {
	/** Accessible label for the piece when it is selectable. */
	ariaLabel?: string;
	/** Width / height of the piece box. Defaults to the image's natural ratio. */
	aspectRatio?: number;
	/** Piece artwork as arbitrary content (data pieces, ribbons, ...). */
	children?: ReactNode;
	className?: string;
	/** Show the selection frame plus the four corner handles. */
	editing?: boolean;
	onCopy?: () => void;
	onDelete?: () => void;
	onRotateStart?: () => void;
	onScaleStart?: () => void;
	onSelect?: () => void;
	/** Rotation in degrees. Aspect ratio is always preserved. */
	rotation?: number;
	/** Multiplier applied to `width`, for expressing edit operations. */
	scale?: number;
	/** Show the selection frame without handles. */
	selected?: boolean;
	/** Piece artwork image. Ignored when `children` is given. */
	src?: string;
	alt?: string;
	style?: CSSProperties;
	/**
	 * Piece width as a fraction of the layer width. The original places a
	 * new card/data piece at 1.025 (slightly wider than the canvas).
	 */
	width?: number;
	/** Center position as a fraction of the layer. Values outside 0-1 overflow the edge and are clipped by the layer. */
	x?: number;
	y?: number;
	zIndex?: number;
}

function glyphProps() {
	return {
		className: "h-[1.05rem] w-[1.05rem]",
		fill: "none",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: 1.9,
		viewBox: "0 0 24 24",
	} as const;
}

function DeleteGlyph() {
	return (
		<svg aria-hidden="true" {...glyphProps()}>
			<path d="M4 7h16M9.5 7V5.2A1.2 1.2 0 0 1 10.7 4h2.6a1.2 1.2 0 0 1 1.2 1.2V7M6.5 7l.8 12a1.6 1.6 0 0 0 1.6 1.5h6.2a1.6 1.6 0 0 0 1.6-1.5L17.5 7M10 11v5.5M14 11v5.5" />
		</svg>
	);
}

function ScaleGlyph() {
	return (
		<svg aria-hidden="true" {...glyphProps()}>
			<path d="M9 4H4v5M15 20h5v-5M4 4l6.5 6.5M20 20l-6.5-6.5" />
		</svg>
	);
}

function CopyGlyph() {
	return (
		<svg aria-hidden="true" {...glyphProps()}>
			<rect height="12" rx="1.6" width="12" x="8.5" y="8.5" />
			<path d="M15.5 8.5v-3a1.6 1.6 0 0 0-1.6-1.6H5.1A1.6 1.6 0 0 0 3.5 5.5v8.8a1.6 1.6 0 0 0 1.6 1.6h3.4" />
		</svg>
	);
}

function RotateGlyph() {
	return (
		<svg aria-hidden="true" {...glyphProps()}>
			<path d="M20 12a8 8 0 1 1-2.34-5.66M20 3.5v4h-4" />
		</svg>
	);
}

/**
 * One home custom piece (sticker / card piece / data piece), positioned by
 * center coordinates relative to a HomeStickerLayer. Display and corner
 * callbacks only; drag/scale/rotate gestures belong to the consumer.
 */
export function HomeSticker({
	alt = "",
	ariaLabel,
	aspectRatio,
	children,
	className,
	editing = false,
	onCopy,
	onDelete,
	onRotateStart,
	onScaleStart,
	onSelect,
	rotation = 0,
	scale = 1,
	selected = false,
	src,
	style,
	width = 0.5,
	x = 0.5,
	y = 0.5,
	zIndex,
}: HomeStickerProps) {
	const interactive = onSelect != null || editing;
	const rootStyle: CSSProperties = {
		left: `${x * 100}%`,
		top: `${y * 100}%`,
		transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
		width: `${width * scale * 100}%`,
		...(aspectRatio != null ? { aspectRatio: `${aspectRatio}` } : {}),
		...(zIndex != null ? { zIndex } : {}),
		...style,
	};

	const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
		if (!onSelect) {
			return;
		}
		if (event.key === "Enter" || event.key === " ") {
			event.preventDefault();
			onSelect();
		}
	};

	return (
		<HomeStickerRoot
			{...(ariaLabel ? { "aria-label": ariaLabel } : {})}
			className={cn(
				interactive && "pointer-events-auto",
				onSelect && "cursor-pointer",
				className,
			)}
			onClick={onSelect}
			onKeyDown={onSelect ? handleKeyDown : undefined}
			role={onSelect ? "button" : undefined}
			style={rootStyle}
			tabIndex={onSelect ? 0 : undefined}
		>
			{children ?? (src ? <HomeStickerMedia alt={alt} src={src} /> : null)}
			{selected || editing ? <HomeStickerFrame /> : null}
			{editing ? (
				<>
					<HomeStickerHandle
						aria-label="Delete piece"
						corner="top-left"
						onClick={(event) => {
							event.stopPropagation();
							onDelete?.();
						}}
						tone="delete"
					>
						<DeleteGlyph />
					</HomeStickerHandle>
					<HomeStickerHandle
						aria-label="Scale piece"
						corner="top-right"
						onClick={(event) => {
							event.stopPropagation();
							onScaleStart?.();
						}}
					>
						<ScaleGlyph />
					</HomeStickerHandle>
					<HomeStickerHandle
						aria-label="Copy piece"
						corner="bottom-left"
						onClick={(event) => {
							event.stopPropagation();
							onCopy?.();
						}}
					>
						<CopyGlyph />
					</HomeStickerHandle>
					<HomeStickerHandle
						aria-label="Rotate piece"
						corner="bottom-right"
						onClick={(event) => {
							event.stopPropagation();
							onRotateStart?.();
						}}
					>
						<RotateGlyph />
					</HomeStickerHandle>
				</>
			) : null}
		</HomeStickerRoot>
	);
}
