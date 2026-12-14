import {
	QuantityStepperButton,
	QuantityStepperButtonPair,
	QuantityStepperRoot,
	QuantityStepperValue,
} from "./structure";

function ChevronPairIcon({ direction }: { direction: "left" | "right" }) {
	const points = direction === "left" ? "10 3 5 8 10 13" : "6 3 11 8 6 13";
	const points2 = direction === "left" ? "15 3 10 8 15 13" : "11 3 16 8 11 13";
	return (
		<svg
			aria-hidden="true"
			className="h-3.5 w-3.5"
			fill="none"
			stroke="currentColor"
			strokeLinecap="round"
			strokeLinejoin="round"
			strokeWidth="2.6"
			viewBox="0 0 21 16"
		>
			<polyline points={points} />
			<polyline points={points2} />
		</svg>
	);
}

function PlusIcon() {
	return (
		<svg
			aria-hidden="true"
			className="h-3 w-3"
			fill="none"
			stroke="currentColor"
			strokeLinecap="round"
			strokeWidth="3"
			viewBox="0 0 16 16"
		>
			<path d="M8 2v12M2 8h12" />
		</svg>
	);
}

function MinusIcon() {
	return (
		<svg
			aria-hidden="true"
			className="h-3 w-3"
			fill="none"
			stroke="currentColor"
			strokeLinecap="round"
			strokeWidth="3"
			viewBox="0 0 16 16"
		>
			<path d="M2 8h12" />
		</svg>
	);
}

export interface QuantityStepperProps {
	ariaLabel?: string;
	className?: string;
	disabled?: boolean;
	max?: number;
	min?: number;
	onValueChange?: (value: number) => void;
	step?: number;
	value: number;
}

export function QuantityStepper({
	ariaLabel = "Quantity",
	className,
	disabled = false,
	max,
	min = 1,
	onValueChange,
	step = 1,
	value,
}: QuantityStepperProps) {
	const atMin = disabled || value <= min;
	const atMax = disabled || (max !== undefined && value >= max);
	const clamp = (next: number) => {
		const upper = max === undefined ? next : Math.min(next, max);
		return Math.max(min, upper);
	};
	return (
		<QuantityStepperRoot
			aria-label={ariaLabel}
			className={className}
			role="group"
		>
			<QuantityStepperButtonPair>
				<QuantityStepperButton
					aria-label="Minimum"
					disabled={atMin}
					onClick={() => onValueChange?.(min)}
				>
					<ChevronPairIcon direction="left" />
				</QuantityStepperButton>
				<QuantityStepperButton
					aria-label="Decrease"
					disabled={atMin}
					onClick={() => onValueChange?.(clamp(value - step))}
				>
					<MinusIcon />
				</QuantityStepperButton>
			</QuantityStepperButtonPair>
			<QuantityStepperValue
				aria-disabled={disabled || undefined}
				aria-label={ariaLabel}
				aria-valuemax={max}
				aria-valuemin={min}
				aria-valuenow={value}
				onKeyDown={(event) => {
					if (disabled) return;
					const next =
						event.key === "ArrowUp" || event.key === "ArrowRight"
							? clamp(value + step)
							: event.key === "ArrowDown" || event.key === "ArrowLeft"
								? clamp(value - step)
								: event.key === "Home"
									? min
									: event.key === "End" && max !== undefined
										? max
										: undefined;
					if (next !== undefined) {
						event.preventDefault();
						onValueChange?.(next);
					}
				}}
				role="spinbutton"
				tabIndex={disabled ? -1 : 0}
			>
				{value}
			</QuantityStepperValue>
			<QuantityStepperButtonPair>
				<QuantityStepperButton
					aria-label="Increase"
					disabled={atMax}
					onClick={() => onValueChange?.(clamp(value + step))}
				>
					<PlusIcon />
				</QuantityStepperButton>
				<QuantityStepperButton
					aria-label="Maximum"
					disabled={atMax || max === undefined}
					onClick={() => {
						if (max !== undefined) onValueChange?.(max);
					}}
				>
					<ChevronPairIcon direction="right" />
				</QuantityStepperButton>
			</QuantityStepperButtonPair>
		</QuantityStepperRoot>
	);
}
