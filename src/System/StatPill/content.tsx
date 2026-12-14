import type { MouseEventHandler, ReactNode } from "react";
import {
	MeterFill,
	MeterTrack,
	StatPillAction,
	StatPillAddButton,
	StatPillLabel,
	StatPillRoot,
	StatPillRow,
	StatPillValue,
} from "./structure";

export interface StatPillRowDefinition {
	label: string;
	value: string;
}

export interface StatPillProps {
	actionLabel?: string;
	className?: string;
	onAction?: MouseEventHandler<HTMLButtonElement>;
	rows: StatPillRowDefinition[];
}

export function StatPill({
	actionLabel,
	className,
	onAction,
	rows,
}: StatPillProps) {
	return (
		<StatPillRoot {...(className ? { className } : {})}>
			<div className="flex flex-col gap-1">
				{rows.map((row) => (
					<StatPillRow key={row.label}>
						<StatPillLabel>{row.label}</StatPillLabel>
						<StatPillValue>{row.value}</StatPillValue>
					</StatPillRow>
				))}
			</div>
			{actionLabel ? (
				<StatPillAction onClick={onAction}>{actionLabel}</StatPillAction>
			) : null}
		</StatPillRoot>
	);
}

export interface MeterPillProps {
	addLabel?: string;
	className?: string;
	icon?: ReactNode;
	label: string;
	onAdd?: MouseEventHandler<HTMLButtonElement>;
	/** Fill ratio from 0 to 1. */
	progress: number;
	subLabel?: string;
	value: string;
}

export function MeterPill({
	addLabel = "Add",
	className,
	icon,
	label,
	onAdd,
	progress,
	subLabel,
	value,
}: MeterPillProps) {
	const percent = Math.min(100, Math.max(0, progress * 100));
	return (
		<StatPillRoot className={`py-2 pr-1.5 pl-3.5 ${className ?? ""}`}>
			<div className="min-w-36 flex-1">
				<div className="flex items-center gap-1.5">
					{icon}
					<span className="text-[0.8rem] leading-none font-bold">{label}</span>
					<StatPillValue className="ml-auto">{value}</StatPillValue>
				</div>
				<MeterTrack
					aria-label={label}
					aria-valuemax={100}
					aria-valuemin={0}
					aria-valuenow={Math.round(percent)}
					className="mt-1.5"
					role="progressbar"
				>
					<MeterFill style={{ width: `${percent}%` }} />
				</MeterTrack>
				{subLabel ? (
					<p className="mt-1 text-[0.66rem] leading-none font-semibold tabular-nums">
						{subLabel}
					</p>
				) : null}
			</div>
			<StatPillAddButton
				aria-label={addLabel}
				disabled={!onAdd}
				onClick={onAdd}
			>
				+
			</StatPillAddButton>
		</StatPillRoot>
	);
}
