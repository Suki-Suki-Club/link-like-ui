import type { MouseEventHandler, ReactNode } from "react";
import { IdolCardButtonBase } from "./primitives";
import {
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
} from "./structure";

export interface IdolCardProps {
	artworkAlt: string;
	artworkSrc: string;
	children?: ReactNode;
	className?: string;
	levelLabel?: string;
	name: string;
	onClick?: MouseEventHandler<HTMLButtonElement>;
	rarity?: IdolCardRarity;
	rarityLabel?: string;
	subLabel?: string;
}

export function IdolCard({
	artworkAlt,
	artworkSrc,
	children,
	className,
	levelLabel,
	name,
	onClick,
	rarity = "ur",
	rarityLabel,
	subLabel,
}: IdolCardProps) {
	const frame = (
		<IdolCardFrame rarity={rarity}>
			<IdolCardArtwork>
				<img
					alt={artworkAlt}
					className="block h-full w-full object-cover"
					src={artworkSrc}
				/>
				<IdolCardRarityBadge>
					{rarityLabel ?? rarity.toUpperCase()}
				</IdolCardRarityBadge>
				{children}
				<IdolCardNamePlate>
					<IdolCardName>{name}</IdolCardName>
					{subLabel || levelLabel ? (
						<IdolCardMeta>
							<span>{subLabel}</span>
							<span>{levelLabel}</span>
						</IdolCardMeta>
					) : null}
				</IdolCardNamePlate>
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
