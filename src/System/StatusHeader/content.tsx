import type { MouseEventHandler } from "react";
import {
	StatusHeaderCurrency,
	StatusHeaderDivider,
	StatusHeaderField,
	StatusHeaderFieldLabel,
	StatusHeaderFieldValue,
	StatusHeaderPill,
	StatusHeaderPillIcon,
	StatusHeaderRoot,
	StatusHeaderRoundButton,
	StatusHeaderSide,
	StatusHeaderTime,
} from "./structure";

export interface StatusHeaderProps {
	addCurrencyLabel?: string;
	/** When set, the profile pill shows an announcement instead of Fan Lv. / name. */
	announcement?: string;
	className?: string;
	currency: string;
	fanLevel: string;
	fanLevelLabel?: string;
	helpLabel?: string;
	name: string;
	nameLabel?: string;
	onAddCurrency?: MouseEventHandler<HTMLButtonElement>;
	onHelp?: MouseEventHandler<HTMLButtonElement>;
	onProfile?: MouseEventHandler<HTMLButtonElement>;
	timeLabel?: string;
}

function ProfileGlyph() {
	return (
		<svg
			aria-hidden="true"
			className="h-5 w-5"
			fill="none"
			stroke="currentColor"
			strokeLinecap="round"
			strokeWidth="1.7"
			viewBox="0 0 24 24"
		>
			<circle cx="8" cy="8" r="3.2" />
			<path d="M3.5 19c.6-3 2.4-4.5 4.5-4.5S11.9 16 12.5 19" />
			<path d="M15.5 6.5h5M15.5 11h5M15.5 15.5h3.5" />
		</svg>
	);
}

function AnnouncementGlyph() {
	return (
		<svg
			aria-hidden="true"
			className="h-5 w-5"
			fill="none"
			stroke="currentColor"
			strokeLinejoin="round"
			strokeWidth="1.7"
			viewBox="0 0 24 24"
		>
			<path d="M4 10v4h3l7 5V5l-7 5H4z" />
			<path d="M17.5 9.5a4 4 0 0 1 0 5" strokeLinecap="round" />
		</svg>
	);
}

function CurrencyGlyph() {
	return (
		<svg
			aria-hidden="true"
			className="h-4.5 w-4.5 text-ll-label"
			fill="none"
			stroke="currentColor"
			strokeLinecap="round"
			strokeWidth="1.8"
			viewBox="0 0 24 24"
		>
			<circle cx="12" cy="12" r="8.5" strokeDasharray="4.5 3" />
			<path d="M7 15.5c2.5-4.5 7.5-6.5 10.5-7-1 3-3.5 7.5-8 8.5" />
		</svg>
	);
}

export function StatusHeader({
	addCurrencyLabel = "Add currency",
	announcement,
	className,
	currency,
	fanLevel,
	fanLevelLabel = "Fan Lv.",
	helpLabel = "Help",
	name,
	nameLabel = "NAME",
	onAddCurrency,
	onHelp,
	onProfile,
	timeLabel,
}: StatusHeaderProps) {
	return (
		<StatusHeaderRoot {...(className ? { className } : {})}>
			<StatusHeaderSide>
				{timeLabel ? (
					<StatusHeaderTime>{timeLabel}</StatusHeaderTime>
				) : (
					<span className="h-4" aria-hidden="true" />
				)}
				<StatusHeaderRoundButton
					aria-label={helpLabel}
					disabled={!onHelp}
					onClick={onHelp}
				>
					?
				</StatusHeaderRoundButton>
			</StatusHeaderSide>
			<StatusHeaderPill disabled={!onProfile} onClick={onProfile}>
				<StatusHeaderPillIcon>
					{announcement ? <AnnouncementGlyph /> : <ProfileGlyph />}
				</StatusHeaderPillIcon>
				{announcement ? (
					<StatusHeaderField>
						<StatusHeaderFieldValue className="text-[0.82rem]">
							{announcement}
						</StatusHeaderFieldValue>
					</StatusHeaderField>
				) : (
					<>
						<StatusHeaderField className="shrink-0">
							<StatusHeaderFieldLabel>{fanLevelLabel}</StatusHeaderFieldLabel>
							<StatusHeaderFieldValue>{fanLevel}</StatusHeaderFieldValue>
						</StatusHeaderField>
						<StatusHeaderDivider />
						<StatusHeaderField>
							<StatusHeaderFieldLabel>{nameLabel}</StatusHeaderFieldLabel>
							<StatusHeaderFieldValue>{name}</StatusHeaderFieldValue>
						</StatusHeaderField>
					</>
				)}
			</StatusHeaderPill>
			<StatusHeaderSide className="items-end">
				<StatusHeaderCurrency>
					<CurrencyGlyph />
					{currency}
				</StatusHeaderCurrency>
				<StatusHeaderRoundButton
					aria-label={addCurrencyLabel}
					disabled={!onAddCurrency}
					onClick={onAddCurrency}
				>
					+
				</StatusHeaderRoundButton>
			</StatusHeaderSide>
		</StatusHeaderRoot>
	);
}
