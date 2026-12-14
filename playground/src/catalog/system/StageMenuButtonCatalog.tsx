import {
	StageMenu,
	StageTrapezoidButton,
} from "../../../../src/System/StageMenuButton";
import { CatalogPage } from "../kit/CatalogPage";
import { VariantBlock } from "../kit/VariantBlock";

function Glyph({ d }: { d: string }) {
	return (
		<svg
			aria-hidden="true"
			className="h-6 w-6"
			fill="none"
			stroke="currentColor"
			strokeLinejoin="round"
			strokeWidth="1.8"
			viewBox="0 0 24 24"
		>
			<path d={d} />
		</svg>
	);
}

export function StageMenuButtonCatalog() {
	return (
		<CatalogPage
			title="Stage Menu Button"
			description="Slanted parallelogram band buttons from the stage menu, stacked with the original rightward staircase offset."
		>
			<VariantBlock
				label="Stage menu"
				code={`import { StageMenu } from "@suki-suki-club/link-like-ui/System/StageMenuButton";\n\n<StageMenu items={[\n  { id: "quest", label: "Quest Live", tone: "quest", icon: <Icon /> },\n  { id: "daily", label: "Daily Live", tone: "daily", icon: <Icon /> },\n]} />`}
			>
				<div className="w-97.5 max-w-full bg-ll-white px-3 py-4">
					<StageMenu
						items={[
							{
								icon: <Glyph d="M4 20V9l8-5 8 5v11M9 20v-6h6v6" />,
								id: "quest",
								label: "Quest Live",
								tone: "quest",
							},
							{
								icon: <Glyph d="M5 8h14v12H5zM5 8l3-4h8l3 4" />,
								id: "daily",
								label: "Daily Live",
								tone: "daily",
							},
							{
								icon: <Glyph d="M4 19 9 10l4 4 7-9M15 5h5v5" />,
								id: "grade",
								label: "Grade Live",
								tone: "grade",
							},
							{
								icon: <Glyph d="M5 5a2 2 0 0 1 2-2h12v16H7a2 2 0 0 0-2 2zM5 19a2 2 0 0 1 2-2h12" />,
								id: "learning",
								label: "Learning Live",
								tone: "learning",
							},
							{
								icon: <Glyph d="M12 4a8 8 0 1 0 8 8A6.5 6.5 0 0 1 12 4z" />,
								id: "dream",
								label: "Dream Live",
								tone: "dream",
							},
							{
								icon: <Glyph d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v4M8 21h8M12 18v3" />,
								id: "grand-prix",
								label: "Live Grand Prix",
								tone: "grand-prix",
							},
						]}
					/>
				</div>
			</VariantBlock>
			<VariantBlock
				label="Trapezoid pair"
				code={`<StageTrapezoidButton tone="orange" slant="narrow-bottom" label="Training" artwork={...} />\n<StageTrapezoidButton tone="pink" slant="wide-bottom" label="Formation" artwork={...} />`}
			>
				<div className="flex w-97.5 max-w-full items-start justify-between bg-ll-white px-2 py-4">
					<StageTrapezoidButton
						artwork={
							<span className="flex h-full items-center justify-center gap-2 text-ll-trap-orange">
								<Glyph d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z" />
								<Glyph d="M4 20V9l8-5 8 5v11M9 20v-6h6v6" />
								<Glyph d="M5 8h14v12H5zM5 8l3-4h8l3 4" />
							</span>
						}
						label="Training"
						slant="narrow-bottom"
						tone="orange"
					/>
					<StageTrapezoidButton
						artwork={
							<span className="flex h-full items-center justify-center gap-2 text-ll-stage-quest">
								<Glyph d="M5 8h14v12H5zM5 8l3-4h8l3 4" />
								<Glyph d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z" />
								<Glyph d="M4 20V9l8-5 8 5v11M9 20v-6h6v6" />
							</span>
						}
						label="Formation"
						slant="wide-bottom"
						tone="pink"
					/>
				</div>
			</VariantBlock>
		</CatalogPage>
	);
}
