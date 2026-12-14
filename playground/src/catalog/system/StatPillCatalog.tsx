import { MeterPill, StatPill } from "../../../../src/System/StatPill";
import { CatalogPage } from "../kit/CatalogPage";
import { VariantBlock } from "../kit/VariantBlock";

export function StatPillCatalog() {
	return (
		<CatalogPage
			title="Stat Pill"
			description="White stat pills from the stage header: labeled value rows with an action, and a meter pill with progress bar and add button."
		>
			<VariantBlock
				label="Stat rows + meter"
				code={`import { MeterPill, StatPill } from "@suki-suki-club/link-like-ui/System/StatPill";\n\n<StatPill rows={[{ label: "Grade", value: "95" }, { label: "Term", value: "3,838 pt" }]} actionLabel="Detail" />\n<MeterPill label="Play Pt." value="33/240" progress={33 / 240} subLabel="Next in 4:03" />`}
			>
				<div className="flex w-97.5 max-w-full flex-col items-start gap-4 bg-ll-page-bg p-4">
					<StatPill
						actionLabel="Detail"
						rows={[
							{ label: "Grade", value: "95" },
							{ label: "Term", value: "3,838 pt" },
						]}
					/>
					<MeterPill
						className="w-64"
						label="Play Pt."
						progress={33 / 240}
						subLabel="Next recovery in 4:03"
						value="33/240"
					/>
				</div>
			</VariantBlock>
		</CatalogPage>
	);
}
