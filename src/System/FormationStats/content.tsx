import type { MouseEventHandler, ReactNode } from "react";
import { DeckNamePillShell, DeckPagePillShell } from "../SongSelectBar";
import {
	FormationBarSegment,
	type FormationBarTone,
	FormationMoodDot,
	FormationMoodPillShell,
	type FormationMoodTone,
	FormationOrangePill,
	FormationPeriodPillShell,
	FormationStatBarShell,
	FormationStatBarStack,
	FormationStatBarValue,
	FormationStatsGridLine,
	FormationStatsPanel,
} from "./structure";

export interface FormationStatBarData {
	/** Stacked segments, top first. Heights are in rem, supplied by the
	 * consumer because the style and AP groups use different scales. */
	segments: { height: number; tone: FormationBarTone }[];
	value: ReactNode;
}

export function FormationStatBar({ segments, value }: FormationStatBarData) {
	return (
		<FormationStatBarShell>
			<FormationStatBarValue>{value}</FormationStatBarValue>
			<FormationStatBarStack>
				{segments.map((segment, index) => (
					<FormationBarSegment
						// biome-ignore lint/suspicious/noArrayIndexKey: segments are positional
						key={index}
						style={{ height: `${segment.height}rem` }}
						tone={segment.tone}
					/>
				))}
			</FormationStatBarStack>
		</FormationStatBarShell>
	);
}

export interface FormationStatsBandProps {
	/** Scale labels printed on the AP pill, e.g. 0..8+. */
	apScale: string[];
	apBars: FormationStatBarData[];
	/** Two-line AP label content, e.g. skill / AP cost. */
	apLabel: ReactNode;
	className?: string;
	styleBars: FormationStatBarData[];
	/** Style icons shown on the style pill (artwork supplied by consumer). */
	styleIcons?: ReactNode;
	styleLabel: string;
}

/**
 * Formation-screen statistics band: cream panel with dashed gridlines,
 * stacked style/AP histogram bars on its bottom edge, and the two orange
 * label pills (style icons / AP scale) directly under the bars.
 */
export function FormationStatsBand({
	apBars,
	apLabel,
	apScale,
	className,
	styleBars,
	styleIcons,
	styleLabel,
}: FormationStatsBandProps) {
	return (
		<div className={`w-full ${className ?? ""}`}>
			<FormationStatsPanel>
				{[1.13, 2.26, 3.39, 4.52].map((top) => (
					<FormationStatsGridLine key={top} style={{ top: `${top}rem` }} />
				))}
				<div className="absolute bottom-0 left-[3.42rem] flex items-end gap-5">
					{styleBars.map((bar, index) => (
						// biome-ignore lint/suspicious/noArrayIndexKey: bars are positional
						<FormationStatBar key={index} {...bar} />
					))}
				</div>
				<div className="absolute right-[0.65rem] bottom-0 flex items-end gap-[0.08rem]">
					{apBars.map((bar, index) => (
						// biome-ignore lint/suspicious/noArrayIndexKey: bars are positional
						<FormationStatBar key={index} {...bar} />
					))}
				</div>
			</FormationStatsPanel>
			<div className="flex items-stretch justify-between gap-2">
				<FormationOrangePill cap="right">
					<span>{styleLabel}</span>
					{styleIcons ? (
						<span className="ml-2 flex items-center gap-[0.05rem] [&_svg]:size-[1.1rem]">
							{styleIcons}
						</span>
					) : null}
				</FormationOrangePill>
				<FormationOrangePill cap="left">
					<span className="mr-1.5 text-[0.58rem] leading-[1.15]">
						{apLabel}
					</span>
					<span className="flex items-center">
						{apScale.map((label) => (
							<span
								className="w-[1.08rem] text-center tabular-nums"
								key={label}
							>
								{label}
							</span>
						))}
					</span>
				</FormationOrangePill>
			</div>
		</div>
	);
}

export interface FormationMoodPillProps {
	label: string;
	tone: FormationMoodTone;
}

export function FormationMoodPill({ label, tone }: FormationMoodPillProps) {
	return (
		<FormationMoodPillShell>
			<FormationMoodDot tone={tone} />
			<span className="truncate">{label}</span>
		</FormationMoodPillShell>
	);
}

export interface FormationDeckSelectorProps {
	className?: string;
	deckLabel: string;
	editIcon?: ReactNode;
	onDeck?: MouseEventHandler<HTMLButtonElement>;
	onPage?: MouseEventHandler<HTMLButtonElement>;
	onPeriod?: MouseEventHandler<HTMLButtonElement>;
	pageIcon?: ReactNode;
	pageLabel: string;
	periodIcon?: ReactNode;
	periodLabel: string;
}

/**
 * Formation-screen deck row: black deck-name pill on the left, yellow
 * period selector and page-count pills grouped on the right.
 */
export function FormationDeckSelector({
	className,
	deckLabel,
	editIcon,
	onDeck,
	onPage,
	onPeriod,
	pageIcon,
	pageLabel,
	periodIcon,
	periodLabel,
}: FormationDeckSelectorProps) {
	return (
		<div
			className={`flex w-full items-center justify-between ${className ?? ""}`}
		>
			<DeckNamePillShell onClick={onDeck}>
				<span className="truncate">{deckLabel}</span>
				{editIcon ? (
					<span className="ml-auto flex shrink-0 items-center [&_svg]:size-[0.55rem]">
						{editIcon}
					</span>
				) : null}
			</DeckNamePillShell>
			<div className="flex items-center gap-[0.44rem]">
				<FormationPeriodPillShell onClick={onPeriod}>
					<span className="truncate">{periodLabel}</span>
					{periodIcon}
				</FormationPeriodPillShell>
				<DeckPagePillShell onClick={onPage}>
					{pageIcon ? (
						<span className="flex shrink-0 items-center [&_svg]:size-[0.55rem]">
							{pageIcon}
						</span>
					) : null}
					{pageLabel}
				</DeckPagePillShell>
			</div>
		</div>
	);
}
