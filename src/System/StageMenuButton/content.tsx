import type { MouseEventHandler, ReactNode } from "react";
import {
	StageMenuBand,
	StageMenuButtonRoot,
	StageMenuIconPlate,
	StageMenuLabel,
	StageMenuRoot,
	StageMenuTick,
	type StageMenuTone,
	StageTrapezoidArtwork,
	StageTrapezoidButtonRoot,
	StageTrapezoidFrame,
	StageTrapezoidLabel,
	type StageTrapezoidSlant,
	type StageTrapezoidTone,
} from "./structure";

export interface StageMenuButtonContentProps {
	className?: string;
	disabled?: boolean;
	icon?: ReactNode;
	label: string;
	onClick?: MouseEventHandler<HTMLButtonElement>;
	tone?: StageMenuTone;
}

export function StageMenuButton({
	className,
	disabled,
	icon,
	label,
	onClick,
	tone = "quest",
}: StageMenuButtonContentProps) {
	return (
		<StageMenuButtonRoot
			{...(className ? { className } : {})}
			disabled={disabled}
			onClick={onClick}
			tone={tone}
		>
			<StageMenuBand />
			{icon ? <StageMenuIconPlate>{icon}</StageMenuIconPlate> : null}
			<StageMenuLabel className={icon ? undefined : "pl-6"}>
				{label}
			</StageMenuLabel>
			<StageMenuTick />
		</StageMenuButtonRoot>
	);
}

export interface StageMenuItemDefinition {
	disabled?: boolean;
	icon?: ReactNode;
	id: string;
	label: string;
	onClick?: MouseEventHandler<HTMLButtonElement>;
	tone: StageMenuTone;
}

export interface StageMenuProps {
	className?: string;
	items: StageMenuItemDefinition[];
	/** Staircase offset per row, matching the original rightward shift. */
	stagger?: boolean;
}

export function StageMenu({
	className,
	items,
	stagger = true,
}: StageMenuProps) {
	return (
		<StageMenuRoot {...(className ? { className } : {})}>
			{items.map((item, index) => (
				<div
					key={item.id}
					style={
						stagger
							? {
									marginLeft: `${index * 0.82}rem`,
									marginRight: `${(items.length - 1 - index) * 0.82}rem`,
								}
							: undefined
					}
				>
					<StageMenuButton
						{...(item.disabled !== undefined
							? { disabled: item.disabled }
							: {})}
						{...(item.icon !== undefined ? { icon: item.icon } : {})}
						label={item.label}
						{...(item.onClick ? { onClick: item.onClick } : {})}
						tone={item.tone}
					/>
				</div>
			))}
		</StageMenuRoot>
	);
}

export interface StageTrapezoidButtonProps {
	/** Artwork shown in the upper window (supplied by the consumer). */
	artwork?: ReactNode;
	className?: string;
	disabled?: boolean;
	label: string;
	onClick?: MouseEventHandler<HTMLButtonElement>;
	slant?: StageTrapezoidSlant;
	tone?: StageTrapezoidTone;
}

/**
 * Trapezoid training/formation buttons under the stage menu bands:
 * 147x73pt, artwork window over a solid label band. The pair uses
 * opposite slants (see StageTrapezoidSlant).
 */
export function StageTrapezoidButton({
	artwork,
	className,
	disabled,
	label,
	onClick,
	slant = "narrow-bottom",
	tone = "orange",
}: StageTrapezoidButtonProps) {
	return (
		<StageTrapezoidButtonRoot
			{...(className ? { className } : {})}
			disabled={disabled}
			onClick={onClick}
			slant={slant}
			tone={tone}
		>
			<StageTrapezoidFrame />
			<StageTrapezoidArtwork slant={slant}>{artwork}</StageTrapezoidArtwork>
			<StageTrapezoidLabel>{label}</StageTrapezoidLabel>
		</StageTrapezoidButtonRoot>
	);
}
