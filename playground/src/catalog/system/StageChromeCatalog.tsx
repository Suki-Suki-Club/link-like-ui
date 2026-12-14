import {
	PlayPointPill,
	ScreenTitlePill,
} from "../../../../src/System/StageChrome";
import { CatalogPage } from "../kit/CatalogPage";
import { VariantBlock } from "../kit/VariantBlock";

export function StageChromeCatalog() {
	return (
		<CatalogPage
			title="Stage Chrome"
			description="Edge-clipped half pills from the stage screens: screen title on the left, play-point gauge on the right. Traced from the reference stage frames; place flush against the screen edge."
		>
			<VariantBlock
				label="Title + play points"
				code={`import { PlayPointPill, ScreenTitlePill } from "@suki-suki-club/link-like-ui/System/StageChrome";\n\n<ScreenTitlePill>Stage Info</ScreenTitlePill>\n<PlayPointPill label="Points" value="33/240" progress={33 / 240} subLabel="Next in" subValue="3:50" />`}
			>
				<div className="relative h-28 w-97.5 max-w-full overflow-hidden bg-ll-stage-learning">
					<div className="absolute top-4 left-0">
						<ScreenTitlePill>Stage Info</ScreenTitlePill>
					</div>
					<div className="absolute top-4 right-0">
						<PlayPointPill
							label="Points"
							progress={33 / 240}
							subLabel="Next in"
							subValue="3:50"
							value="33/240"
						/>
					</div>
				</div>
			</VariantBlock>
		</CatalogPage>
	);
}
