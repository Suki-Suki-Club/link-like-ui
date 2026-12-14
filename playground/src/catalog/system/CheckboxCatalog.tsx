import { useState } from "react";
import { Checkbox, CheckboxField } from "../../../../src/System/Checkbox";
import { CatalogPage } from "../kit/CatalogPage";
import { VariantBlock } from "../kit/VariantBlock";

export function CheckboxCatalog() {
	const [done, setDone] = useState(true);
	const [open, setOpen] = useState(false);
	return (
		<CatalogPage
			title="Checkbox"
			description="Consumer-driven extension: native checkbox input (20px, label-token accent) with a tappable label row. No original reference was measured for this component."
		>
			<VariantBlock
				label="Field rows"
				code={`import { CheckboxField } from "@suki-suki-club/link-like-ui/System/Checkbox";\n\n<CheckboxField checked={done} onCheckedChange={setDone}>\n  Sample task title\n</CheckboxField>`}
			>
				<div className="grid w-97.5 max-w-full gap-1 bg-ll-white p-4">
					<CheckboxField checked={done} onCheckedChange={setDone}>
						<span className="text-sm font-semibold text-ll-gray">
							Sample task title
						</span>
					</CheckboxField>
					<CheckboxField checked={open} onCheckedChange={setOpen}>
						<span className="text-sm font-semibold text-ll-gray">
							Another sample task
						</span>
					</CheckboxField>
					<div className="flex items-center gap-3">
						<Checkbox
							aria-label="Standalone sample checkbox"
							checked={open}
							onCheckedChange={setOpen}
						/>
						<span className="text-sm text-ll-gray">Standalone</span>
					</div>
				</div>
			</VariantBlock>
		</CatalogPage>
	);
}
