import {
	FormationDeckSelector,
	FormationMoodPill,
	FormationStatsBand,
} from "../../../../src/System/FormationStats";
import { CatalogPage } from "../kit/CatalogPage";
import { VariantBlock } from "../kit/VariantBlock";

function Glyph({ d }: { d: string }) {
	return (
		<svg
			aria-hidden="true"
			className="rounded-full bg-ll-true-white p-0.5 text-ll-formation-orange"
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

function PlainGlyph({ d }: { d: string }) {
	return (
		<svg
			aria-hidden="true"
			fill="none"
			stroke="currentColor"
			strokeLinejoin="round"
			strokeWidth="2.2"
			viewBox="0 0 24 24"
		>
			<path d={d} />
		</svg>
	);
}

const styleBars = [
	{
		value: 2,
		segments: [
			{ height: 0.18, tone: "pink" as const },
			{ height: 0.1, tone: "blue" as const },
		],
	},
	{
		value: 9,
		segments: [
			{ height: 0.42, tone: "pink" as const },
			{ height: 0.3, tone: "white" as const },
			{ height: 0.16, tone: "blue" as const },
		],
	},
	{ value: 1, segments: [{ height: 0.12, tone: "blue" as const }] },
	{
		value: 6,
		segments: [
			{ height: 0.34, tone: "pink" as const },
			{ height: 0.22, tone: "white" as const },
			{ height: 0.14, tone: "blue" as const },
		],
	},
];

const apBars = [
	{ value: "", segments: [] },
	{ value: "", segments: [] },
	{ value: 1, segments: [{ height: 0.14, tone: "white" as const }] },
	{ value: 1, segments: [{ height: 0.14, tone: "pink" as const }] },
	{ value: "", segments: [] },
	{ value: 1, segments: [{ height: 0.14, tone: "blue" as const }] },
	{ value: "", segments: [] },
	{
		value: 7,
		segments: [
			{ height: 0.75, tone: "pink" as const },
			{ height: 0.42, tone: "white" as const },
			{ height: 0.48, tone: "blue" as const },
		],
	},
	{
		value: 8,
		segments: [
			{ height: 0.3, tone: "pink" as const },
			{ height: 0.95, tone: "white" as const },
			{ height: 0.5, tone: "blue" as const },
		],
	},
];

export function FormationStatsCatalog() {
	return (
		<CatalogPage
			title="Formation Stats"
			description="Formation-screen deck selector row, cream statistics band with stacked style/AP bars and orange label pills, and the brown mood pills under it."
		>
			<VariantBlock
				label="Deck selector + stats band + mood pills"
				code={`import {\n  FormationDeckSelector,\n  FormationMoodPill,\n  FormationStatsBand,\n} from "@suki-suki-club/link-like-ui/System/FormationStats";\n\n<FormationDeckSelector deckLabel="Deck C" periodLabel="S5" pageLabel="7/11" />\n<FormationStatsBand styleLabel="Style" apLabel="Skill AP" apScale={["0","1","2"]} styleBars={...} apBars={...} />\n<FormationMoodPill tone="pink" label="Happy" />`}
			>
				<div className="w-97.5 max-w-full bg-ll-white px-2 py-4">
					<FormationDeckSelector
						deckLabel="Deck C"
						editIcon={<PlainGlyph d="M4 20l4-1L20 7l-3-3L5 16l-1 4z" />}
						pageIcon={<PlainGlyph d="M7 7h11l-3-3M17 17H6l3 3" />}
						pageLabel="7/11"
						periodIcon={<PlainGlyph d="M6 9l6 6 6-6" />}
						periodLabel="S5"
					/>
					<div className="mt-4">
						<FormationStatsBand
							apBars={apBars}
							apLabel={
								<>
									Skill
									<br />
									AP cost
								</>
							}
							apScale={["0", "1", "2", "3", "4", "5", "6", "7", "8+"]}
							styleBars={styleBars}
							styleIcons={
								<>
									<Glyph d="M12 3v10M8 21h8M12 13a4 4 0 0 0 4-4V5a4 4 0 1 0-8 0v4a4 4 0 0 0 4 4z" />
									<Glyph d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z" />
									<Glyph d="M4 10v4l12 5V5L4 10zM16 8a4 4 0 0 1 0 8" />
									<Glyph d="M5 8h14v12H5zM5 8l3-4h8l3 4" />
								</>
							}
							styleLabel="Style"
						/>
					</div>
					<div className="mt-2.5 flex justify-center gap-2">
						<FormationMoodPill label="Happy" tone="pink" />
						<FormationMoodPill label="Mellow" tone="blue" />
						<FormationMoodPill label="Neutral" tone="neutral" />
					</div>
				</div>
			</VariantBlock>
		</CatalogPage>
	);
}
