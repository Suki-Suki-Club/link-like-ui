import {
	RewardIconCircle,
	StageLabelChip,
	StageMeterChip,
} from "../../../../src/System/StageInfoPanel";
import { CatalogPage } from "../kit/CatalogPage";
import { VariantBlock } from "../kit/VariantBlock";

export function StageInfoPanelCatalog() {
	return (
		<CatalogPage
			title="Stage Info Panel"
			description="Chips from the stage-info panel: orange section labels flush to the panel edge, brown dot-meter rows, and white reward icon circles. Traced from the reference stage frames."
		>
			<VariantBlock
				label="Label and meter chips"
				code={`import { StageLabelChip, StageMeterChip } from "@suki-suki-club/link-like-ui/System/StageInfoPanel";\n\n<StageLabelChip>Border</StageLabelChip>\n<StageMeterChip label="Excitement" value={2} />`}
			>
				<div className="w-97.5 max-w-full bg-ll-page-bg py-4">
					<div className="flex items-start justify-between">
						<div className="flex flex-col gap-[0.42rem]">
							<StageLabelChip>Border</StageLabelChip>
							<StageLabelChip>Venue</StageLabelChip>
							<StageLabelChip>Section Effect</StageLabelChip>
						</div>
						<div className="flex flex-col items-end gap-[0.42rem]">
							<StageMeterChip label="Excitement" value={2} />
							<StageMeterChip label="Fatigue" value={2} />
							<StageLabelChip side="right">Song</StageLabelChip>
						</div>
					</div>
					<div className="mt-6 flex gap-[1.67rem] pl-[0.9rem]">
						<RewardIconCircle>
							<span className="text-ll-stage-label">★</span>
						</RewardIconCircle>
						<RewardIconCircle>
							<span className="text-ll-badge-pink">✿</span>
						</RewardIconCircle>
						<RewardIconCircle>
							<span className="text-ll-live">●</span>
						</RewardIconCircle>
					</div>
				</div>
			</VariantBlock>
		</CatalogPage>
	);
}
