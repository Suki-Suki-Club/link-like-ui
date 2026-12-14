import type { MouseEventHandler, ReactNode } from "react";
import { AreaSelectTicketButtonBase } from "./primitives";
import {
	type AreaSelectSeason,
	AreaSelectTicketBand,
	AreaSelectTicketNumber,
	AreaSelectTicketRoute,
	AreaSelectTicketShell,
	AreaSelectTicketStub,
} from "./structure";

export interface AreaSelectTicketProps {
	areaNumber: string;
	children?: ReactNode;
	className?: string;
	generationLabel: string;
	onClick?: MouseEventHandler<HTMLButtonElement>;
	season: AreaSelectSeason;
	seasonLabel: string;
}

/**
 * Quest Live area-select ticket: generation band, chevrons, season
 * name, area-number ellipse, dotted flight route and barcode stub.
 * The number is the area number alone; the reference ticket carries
 * no progress fraction or bar.
 */
export function AreaSelectTicket({
	areaNumber,
	children,
	className,
	generationLabel,
	onClick,
	season,
	seasonLabel,
}: AreaSelectTicketProps) {
	const ticket = (
		<AreaSelectTicketShell className={className} season={season}>
			{children}
			<AreaSelectTicketBand season={season}>
				{generationLabel}
			</AreaSelectTicketBand>
			<span className="absolute top-[1.62rem] left-[0.85rem] flex items-center gap-1.5">
				<span
					aria-hidden="true"
					className="text-[0.55rem] leading-none font-extrabold tracking-[-0.18em] text-ll-casual-ink italic"
				>
					≫≫≫≫
				</span>
				<span className="text-[0.88rem] leading-none font-extrabold tracking-wide text-ll-casual-ink italic">
					{seasonLabel}
				</span>
				<AreaSelectTicketNumber season={season}>
					{areaNumber}
				</AreaSelectTicketNumber>
			</span>
			<AreaSelectTicketRoute season={season}>
				<span aria-hidden="true">✈</span>
				<span aria-hidden="true" className="text-[0.45rem]">
					●
				</span>
				<span aria-hidden="true" className="text-[0.45rem]">
					●
				</span>
			</AreaSelectTicketRoute>
			<AreaSelectTicketStub />
		</AreaSelectTicketShell>
	);

	if (!onClick) {
		return ticket;
	}

	return (
		<AreaSelectTicketButtonBase
			aria-label={`${seasonLabel} ${areaNumber}`}
			className="ll-interactive-filter block cursor-pointer p-0 focus-visible:outline-3 focus-visible:outline-ll-label"
			onClick={onClick}
		>
			{ticket}
		</AreaSelectTicketButtonBase>
	);
}
