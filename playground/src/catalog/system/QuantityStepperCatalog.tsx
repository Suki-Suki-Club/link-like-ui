import { useState } from "react";
import { CostBubble, CostBubbleAccent } from "../../../../src/System/CostBubble";
import { QuantityStepper } from "../../../../src/System/QuantityStepper";
import { CatalogPage } from "../kit/CatalogPage";
import { VariantBlock } from "../kit/VariantBlock";

export function QuantityStepperCatalog() {
	const [value, setValue] = useState(1);
	const [midValue, setMidValue] = useState(4);
	return (
		<CatalogPage
			title="Quantity Stepper"
			description="Skip-dialog quantity selector (jump-to-min/max chevrons, minus/plus, gray value box) with the cost bubble that sits under it. Traced from the reference skip modal frame."
		>
			<VariantBlock
				label="At minimum + cost bubble"
				code={`import { CostBubble, CostBubbleAccent } from "@suki-suki-club/link-like-ui/System/CostBubble";\nimport { QuantityStepper } from "@suki-suki-club/link-like-ui/System/QuantityStepper";\n\n<QuantityStepper value={1} min={1} max={3} onValueChange={setValue} />\n<CostBubble>Points 33 ▸ <CostBubbleAccent>23</CostBubbleAccent></CostBubble>`}
			>
				<div className="flex w-97.5 max-w-full flex-col items-end gap-2.5 bg-ll-modal-content-gray p-4">
					<QuantityStepper
						max={3}
						min={1}
						onValueChange={setValue}
						value={value}
					/>
					<CostBubble>
						Points 33 ▸ <CostBubbleAccent>23</CostBubbleAccent>
					</CostBubble>
					<CostBubble variant="alert">Opening soon</CostBubble>
				</div>
			</VariantBlock>
			<VariantBlock label="Mid-range">
				<div className="flex w-97.5 max-w-full flex-col items-end gap-2.5 bg-ll-modal-content-gray p-4">
					<QuantityStepper
						max={9}
						min={1}
						onValueChange={setMidValue}
						value={midValue}
					/>
				</div>
			</VariantBlock>
		</CatalogPage>
	);
}
