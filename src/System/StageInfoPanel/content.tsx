import type { ReactNode } from "react";
import {
	RewardIconCircleShell,
	StageLabelChipShell,
	StageMeterChipShell,
	StageMeterDot,
} from "./structure";

export interface StageLabelChipProps {
	children: ReactNode;
	className?: string;
	/** Which panel edge the chip sits flush against. */
	side?: "left" | "right";
}

export function StageLabelChip({
	children,
	className,
	side = "left",
}: StageLabelChipProps) {
	return (
		<StageLabelChipShell className={className} side={side}>
			{children}
		</StageLabelChipShell>
	);
}

export interface StageMeterChipProps {
	className?: string;
	label: string;
	/** Filled dots out of three; the reference shows 2 of 3. */
	value: number;
}

export function StageMeterChip({
	className,
	label,
	value,
}: StageMeterChipProps) {
	const filled = Math.min(3, Math.max(0, Math.round(value)));
	return (
		<StageMeterChipShell
			aria-label={`${label} ${filled}/3`}
			className={className}
			role="img"
		>
			<span className="truncate">{label}</span>
			<span className="ml-auto flex items-center gap-[0.23rem]">
				{[0, 1, 2].map((index) => (
					<StageMeterDot filled={index < filled} key={index} />
				))}
			</span>
		</StageMeterChipShell>
	);
}

export interface RewardIconCircleProps {
	children?: ReactNode;
	className?: string;
}

export function RewardIconCircle({
	children,
	className,
}: RewardIconCircleProps) {
	return (
		<RewardIconCircleShell className={className}>
			{children}
		</RewardIconCircleShell>
	);
}
