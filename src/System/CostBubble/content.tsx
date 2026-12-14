import type { ReactNode } from "react";
import {
	CostBubbleRoot,
	CostBubbleTail,
	type CostBubbleVariant,
} from "./structure";

export interface CostBubbleProps {
	children: ReactNode;
	className?: string;
	/** "alert" is the red-bordered notice bubble beside the cost bubble
	 * on the stage-info screen; dimensions are identical. */
	variant?: CostBubbleVariant;
}

export function CostBubble({
	children,
	className,
	variant = "cost",
}: CostBubbleProps) {
	return (
		<CostBubbleRoot className={className} variant={variant}>
			{children}
			<CostBubbleTail variant={variant} />
		</CostBubbleRoot>
	);
}
