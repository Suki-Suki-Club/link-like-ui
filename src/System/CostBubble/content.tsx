import type { ReactNode } from "react";
import { CostBubbleRoot, CostBubbleTail } from "./structure";

export interface CostBubbleProps {
	children: ReactNode;
	className?: string;
}

export function CostBubble({ children, className }: CostBubbleProps) {
	return (
		<CostBubbleRoot className={className}>
			{children}
			<CostBubbleTail />
		</CostBubbleRoot>
	);
}
