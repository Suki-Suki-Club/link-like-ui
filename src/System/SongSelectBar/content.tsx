import type { MouseEventHandler, ReactNode } from "react";
import {
	DeckNamePillShell,
	DeckPagePillShell,
	SongBarBand,
	SongBarMarker,
	SongBarShell,
	SongJacketFrame,
	SongPlayTriangle,
} from "./structure";

export interface SongSelectBarProps {
	className?: string;
	/** Prompt shown on the band in the empty state. */
	label: string;
	onSelect?: MouseEventHandler<HTMLButtonElement>;
}

/**
 * Empty-state song selector from the LIVE preparation screen: jacket
 * frame with a plus, play triangle, and the prompt bar. The selected
 * state is not in the reference material, so only the empty state is
 * reproduced.
 */
export function SongSelectBar({
	className,
	label,
	onSelect,
}: SongSelectBarProps) {
	return (
		<div className={`flex items-center ${className ?? ""}`}>
			<SongJacketFrame
				aria-hidden="true"
				disabled={!onSelect}
				onClick={onSelect}
				tabIndex={-1}
			>
				+
			</SongJacketFrame>
			<SongPlayTriangle className="mr-[0.81rem] ml-[0.9rem]" />
			<SongBarShell disabled={!onSelect} onClick={onSelect}>
				<SongBarBand>
					<SongBarMarker />
					<span className="truncate">{label}</span>
				</SongBarBand>
			</SongBarShell>
		</div>
	);
}

export interface DeckSelectorPillProps {
	className?: string;
	/** Edit affordance shown at the pill's right end. */
	editIcon?: ReactNode;
	label: string;
	onEdit?: MouseEventHandler<HTMLButtonElement>;
	onPage?: MouseEventHandler<HTMLButtonElement>;
	/** Page indicator such as "1/11"; omit to hide the yellow pill. */
	pageLabel?: string;
	/** Swap affordance shown before the page label. */
	pageIcon?: ReactNode;
}

export function DeckSelectorPill({
	className,
	editIcon,
	label,
	onEdit,
	onPage,
	pageIcon,
	pageLabel,
}: DeckSelectorPillProps) {
	return (
		<div className={`flex items-center gap-[0.48rem] ${className ?? ""}`}>
			<DeckNamePillShell disabled={!onEdit} onClick={onEdit}>
				<span className="truncate">{label}</span>
				{editIcon ? (
					<span className="ml-auto flex shrink-0 items-center [&_svg]:size-[0.55rem]">
						{editIcon}
					</span>
				) : null}
			</DeckNamePillShell>
			{pageLabel ? (
				<DeckPagePillShell disabled={!onPage} onClick={onPage}>
					{pageIcon ? (
						<span className="flex shrink-0 items-center [&_svg]:size-[0.55rem]">
							{pageIcon}
						</span>
					) : null}
					{pageLabel}
				</DeckPagePillShell>
			) : null}
		</div>
	);
}
