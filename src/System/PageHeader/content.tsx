import type { ReactNode } from "react";
import { PageHeaderCurrencyPillShell } from "./structure";

export interface PageHeaderCurrencyPillProps {
	amount: ReactNode;
	className?: string;
	/** Currency icon artwork supplied by the consumer. */
	icon?: ReactNode;
}

/**
 * White currency pill at the right end of the gradient page header,
 * measured from the exchange-shop loading frame: 72x14pt, icon at the
 * left cap and the amount right-aligned.
 */
export function PageHeaderCurrencyPill({
	amount,
	className,
	icon,
}: PageHeaderCurrencyPillProps) {
	return (
		<PageHeaderCurrencyPillShell className={className}>
			{icon ? (
				<span className="flex shrink-0 items-center [&_svg]:size-[0.85rem]">
					{icon}
				</span>
			) : null}
			<span className="ml-auto tabular-nums">{amount}</span>
		</PageHeaderCurrencyPillShell>
	);
}
