import type { MouseEventHandler, ReactNode } from "react";
import {
	StageMenuBand,
	StageMenuButtonRoot,
	StageMenuIconPlate,
	StageMenuLabel,
	StageMenuRoot,
	StageMenuTick,
	type StageMenuTone,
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
