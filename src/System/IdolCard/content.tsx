import type { MouseEventHandler, ReactNode } from "react";
import { IdolCardButtonBase } from "./primitives";
import {
	IdolCardApLabel,
	IdolCardArtwork,
	IdolCardFormationApLabel,
	IdolCardFormationEmptySlot,
	IdolCardFormationNamePlate,
	IdolCardFormationPanel,
	IdolCardFormationSlot,
	IdolCardFormationVerticalLabel,
	IdolCardFrame,
	IdolCardMeta,
	IdolCardName,
	IdolCardNamePlate,
	type IdolCardRarity,
	IdolCardRarityBadge,
	IdolCardStyleLabel,
	IdolCardTypeIcon,
} from "./structure";

export interface IdolCardProps {
	/** AP cost shown top-left, as on the original card thumbnail. */
	apColor?: string;
	apLabel?: string;
	artworkAlt: string;
	artworkSrc: string;
	children?: ReactNode;
	className?: string;
	levelLabel?: string;
	name: string;
	onClick?: MouseEventHandler<HTMLButtonElement>;
	rarity?: IdolCardRarity;
	/** Explicit badge text; omitted by default (original has none). */
	rarityLabel?: string;
	styleLabel?: string;
	subLabel?: string;
	typeIcon?: ReactNode;
}

export function IdolCard({
	apColor,
	apLabel,
	artworkAlt,
	artworkSrc,
	children,
	className,
	levelLabel,
	name,
	onClick,
	rarity = "ur",
	rarityLabel,
	styleLabel,
	subLabel,
	typeIcon,
}: IdolCardProps) {
	const frame = (
		<IdolCardFrame rarity={rarity}>
			<IdolCardArtwork>
				<img
					alt={artworkAlt}
					className="block h-full w-full object-cover"
					src={artworkSrc}
				/>
				{rarityLabel ? (
					<IdolCardRarityBadge>{rarityLabel}</IdolCardRarityBadge>
				) : null}
				{apLabel ? (
					<IdolCardApLabel color={apColor}>{apLabel}</IdolCardApLabel>
				) : null}
				{typeIcon ? <IdolCardTypeIcon>{typeIcon}</IdolCardTypeIcon> : null}
				{children}
				{styleLabel ? (
					<IdolCardStyleLabel>{styleLabel}</IdolCardStyleLabel>
				) : null}
				{name || subLabel || levelLabel ? (
					<IdolCardNamePlate>
						<IdolCardName>{name}</IdolCardName>
						{subLabel || levelLabel ? (
							<IdolCardMeta>
								<span>{subLabel}</span>
								<span>{levelLabel}</span>
							</IdolCardMeta>
						) : null}
					</IdolCardNamePlate>
				) : null}
			</IdolCardArtwork>
		</IdolCardFrame>
	);

	if (!onClick) {
		return <div {...(className ? { className } : {})}>{frame}</div>;
	}

	return (
		<IdolCardButtonBase
			aria-label={name}
			className={`ll-interactive-filter block w-full cursor-pointer p-0 focus-visible:outline-3 focus-visible:outline-ll-label ${className ?? ""}`}
			onClick={onClick}
		>
			{frame}
		</IdolCardButtonBase>
	);
}

export interface IdolCardFormationSlotData {
	apLabel?: string;
	artworkAlt: string;
	artworkSrc: string;
	typeIcon?: ReactNode;
}

export interface IdolCardFormationProps {
	chibiAlt?: string;
	chibiSrc?: string;
	className?: string;
	main?: IdolCardFormationSlotData;
	name: string;
	/** Member theme color, e.g. `themeColor` from Data/Members. */
	panelColor: string;
	side?: IdolCardFormationSlotData;
	/** Member symbol rendered in white at the bottom-left. */
	symbol?: ReactNode;
}

function FormationSlotArtwork({ slot }: { slot: IdolCardFormationSlotData }) {
	return (
		<>
			<img
				alt={slot.artworkAlt}
				className="block h-full w-full object-cover"
				src={slot.artworkSrc}
			/>
			{slot.apLabel ? (
				<IdolCardFormationApLabel>{slot.apLabel}</IdolCardFormationApLabel>
			) : null}
			{slot.typeIcon ? (
				<span className="absolute top-[18%] left-0.5 z-10 flex size-4 items-center justify-center rounded-full bg-ll-card-frame/55 text-ll-true-white">
					{slot.typeIcon}
				</span>
			) : null}
		</>
	);
}

/**
 * Formation-screen member panel traced from the reference deck screen:
 * member-colored panel, chibi figure overlapping the left, name plate on
 * the top edge, MAIN card top-right, symbol + SIDE label bottom-left and
 * the SIDE card bottom-right. Empty slots render the hatched "+" plate.
 */
export function IdolCardFormation({
	chibiAlt = "",
	chibiSrc,
	className,
	main,
	name,
	panelColor,
	side,
	symbol,
}: IdolCardFormationProps) {
	return (
		<IdolCardFormationPanel
			aria-label={name}
			className={className}
			panelColor={panelColor}
		>
			<IdolCardFormationNamePlate panelColor={panelColor}>
				{name}
			</IdolCardFormationNamePlate>
			{chibiSrc ? (
				<img
					alt={chibiAlt}
					className="absolute top-[-5%] left-[-3%] z-10 h-[58%] w-[47%] object-contain object-top"
					src={chibiSrc}
				/>
			) : null}
			<IdolCardFormationVerticalLabel className="top-[34%] left-[33%] z-20">
				MAIN
			</IdolCardFormationVerticalLabel>
			<IdolCardFormationSlot className="top-[4%] right-[3%] w-[56%]">
				{main ? (
					<FormationSlotArtwork slot={main} />
				) : (
					<IdolCardFormationEmptySlot />
				)}
			</IdolCardFormationSlot>
			{symbol ? (
				<span className="absolute bottom-[7%] left-[13%] z-10 flex aspect-square w-[30%] items-center justify-center text-ll-true-white [&_svg]:h-full [&_svg]:w-full">
					{symbol}
				</span>
			) : null}
			<IdolCardFormationVerticalLabel className="bottom-[10%] left-[3%]">
				SIDE
			</IdolCardFormationVerticalLabel>
			<IdolCardFormationSlot className="right-[3%] bottom-[3%] w-[41%]">
				{side ? (
					<FormationSlotArtwork slot={side} />
				) : (
					<IdolCardFormationEmptySlot />
				)}
			</IdolCardFormationSlot>
		</IdolCardFormationPanel>
	);
}

export interface IdolCardFormationFreeProps {
	className?: string;
	/** Center label, "FREE" on the reference screen. */
	label?: string;
	/** Club logo artwork supplied by the consumer, shown in the top half. */
	logo?: ReactNode;
	side?: IdolCardFormationSlotData;
	side2?: IdolCardFormationSlotData;
}

/**
 * Empty FREE formation panel traced from the deck screen: gray panel
 * (#cdcdcd), logo in the top half, FREE label, and two SIDE cards along
 * the bottom (the 103rd-generation layout keeps two side slots).
 */
export function IdolCardFormationFree({
	className,
	label = "FREE",
	logo,
	side,
	side2,
}: IdolCardFormationFreeProps) {
	return (
		<IdolCardFormationPanel
			aria-label={label}
			className={className}
			panelColor="var(--color-ll-formation-free)"
		>
			{logo ? (
				<span className="absolute top-[6%] right-[8%] left-[8%] flex h-[30%] items-center justify-center text-ll-true-white [&_svg]:h-full [&_svg]:w-full">
					{logo}
				</span>
			) : null}
			<span className="absolute top-[44%] right-0 left-0 text-center text-[0.72rem] leading-none font-extrabold tracking-[0.18em] text-ll-true-white">
				{label}
			</span>
			<IdolCardFormationVerticalLabel className="bottom-[10%] left-[1%]">
				SIDE
			</IdolCardFormationVerticalLabel>
			<IdolCardFormationSlot className="bottom-[3%] left-[7%] w-[41%]">
				{side ? (
					<FormationSlotArtwork slot={side} />
				) : (
					<IdolCardFormationEmptySlot />
				)}
			</IdolCardFormationSlot>
			<IdolCardFormationSlot className="right-[3%] bottom-[3%] w-[41%]">
				{side2 ? (
					<FormationSlotArtwork slot={side2} />
				) : (
					<IdolCardFormationEmptySlot />
				)}
			</IdolCardFormationSlot>
		</IdolCardFormationPanel>
	);
}
