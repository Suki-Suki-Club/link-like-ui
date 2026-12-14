import type { MouseEventHandler, ReactNode } from "react";
import {
	HalfPillCore,
	HalfPillShell,
	PlayPointAddButton,
	PlayPointGaugeFill,
	PlayPointGaugeTrack,
	ScreenTitlePillText,
} from "./structure";

export interface ScreenTitlePillProps {
	children: ReactNode;
	className?: string;
}

/**
 * Left half pill carrying the screen title on stage screens. The
 * measured visible width is screen-specific (155.7pt on the stage-info
 * screen, the default here); override with className per screen.
 */
export function ScreenTitlePill({ children, className }: ScreenTitlePillProps) {
	return (
		<HalfPillShell className={`w-[9.73rem] ${className ?? ""}`} side="left">
			<HalfPillCore className="pr-6 pl-[0.71rem]" side="left">
				<ScreenTitlePillText>{children}</ScreenTitlePillText>
			</HalfPillCore>
		</HalfPillShell>
	);
}

export interface PlayPointPillProps {
	addLabel?: string;
	className?: string;
	icon?: ReactNode;
	label: string;
	onAdd?: MouseEventHandler<HTMLButtonElement>;
	/** Fill ratio from 0 to 1; the reference fill is value-proportional. */
	progress: number;
	subLabel?: string;
	subValue?: string;
	value: string;
}

/**
 * Right half pill with the play-point gauge, identical across stage
 * screens: 150pt visible width, black gauge with blue fill, recovery
 * countdown under it, yellow add button at the clipped edge.
 */
export function PlayPointPill({
	addLabel = "Add",
	className,
	icon,
	label,
	onAdd,
	progress,
	subLabel,
	subValue,
	value,
}: PlayPointPillProps) {
	const percent = Math.min(100, Math.max(0, progress * 100));
	return (
		<HalfPillShell className={`w-[9.38rem] ${className ?? ""}`} side="right">
			<HalfPillCore className="gap-2 pr-[0.73rem] pl-[0.56rem]" side="right">
				<div className="min-w-0 flex-1">
					<div className="flex items-center gap-1.5">
						{icon ? (
							<span className="flex h-[0.56rem] w-[0.77rem] shrink-0 items-center justify-center [&_svg]:h-full [&_svg]:w-full">
								{icon}
							</span>
						) : null}
						<span className="truncate text-[0.52rem] leading-none font-bold">
							{label}
						</span>
						<span className="ml-auto text-[0.52rem] leading-none font-bold tabular-nums">
							{value}
						</span>
					</div>
					<PlayPointGaugeTrack
						aria-label={label}
						aria-valuemax={100}
						aria-valuemin={0}
						aria-valuenow={Math.round(percent)}
						className="mt-[0.22rem]"
						role="progressbar"
					>
						<PlayPointGaugeFill style={{ width: `${percent}%` }} />
					</PlayPointGaugeTrack>
					{subLabel || subValue ? (
						<div className="mt-[0.2rem] flex items-center text-[0.48rem] leading-none font-semibold tabular-nums">
							<span className="truncate">{subLabel}</span>
							<span className="ml-auto">{subValue}</span>
						</div>
					) : null}
				</div>
				<PlayPointAddButton
					aria-label={addLabel}
					disabled={!onAdd}
					onClick={onAdd}
				>
					+
				</PlayPointAddButton>
			</HalfPillCore>
		</HalfPillShell>
	);
}
