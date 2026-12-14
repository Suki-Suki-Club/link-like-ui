import type { MouseEventHandler, ReactNode } from "react";
import { IdolCardButtonBase } from "./primitives";
import {
	IdolCardArtwork,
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
