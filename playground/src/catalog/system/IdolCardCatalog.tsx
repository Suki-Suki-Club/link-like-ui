import {
	IdolCard,
	IdolCardFormation,
	IdolCardFormationFree,
	IdolCardFormationGrid,
	IdolCardFormationScrollbar,
} from "../../../../src/System/IdolCard";
import { CatalogPage } from "../kit/CatalogPage";
import { VariantBlock } from "../kit/VariantBlock";

const artwork = (from: string, to: string) =>
	`data:image/svg+xml;utf8,${encodeURIComponent(
		`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="560"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="400" height="560" fill="url(#g)"/><circle cx="200" cy="210" r="95" fill="#ffffff" opacity="0.4"/><ellipse cx="200" cy="470" rx="130" ry="105" fill="#ffffff" opacity="0.3"/></svg>`,
	)}`;

const chibi = (color: string) =>
	`data:image/svg+xml;utf8,${encodeURIComponent(
		`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="280"><circle cx="100" cy="80" r="62" fill="${color}"/><ellipse cx="100" cy="215" rx="58" ry="62" fill="${color}" opacity="0.75"/><circle cx="78" cy="78" r="9" fill="#ffffff"/><circle cx="122" cy="78" r="9" fill="#ffffff"/></svg>`,
	)}`;

const symbol = (
	<svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
		<path d="M12 2l2.4 6.2L21 9l-5 4.4 1.6 6.6L12 16.5 6.4 20 8 13.4 3 9l6.6-.8z" />
	</svg>
);

export function IdolCardCatalog() {
	return (
		<CatalogPage
			title="Idol Card"
			description="Portrait idol card with measured rarity frame chrome: dark band and pale inner line (UR), gold line (SR), flat gray band (R), frameless BR/DR, AP number, type icon and style label."
		>
			<VariantBlock
				label="Rarities"
				code={`import { IdolCard } from "@suki-suki-club/link-like-ui/System/IdolCard";\n\n<IdolCard\n  artworkSrc={src}\n  artworkAlt=""\n  name="Sample Card"\n  rarity="ur"\n  subLabel="Sample unit"\n  levelLabel=""\n/>`}
			>
				<div className="grid w-97.5 max-w-full grid-cols-5 gap-3 bg-ll-white p-3">
					<IdolCard
						artworkAlt=""
						artworkSrc={artwork("#65defc", "#938aff")}
						levelLabel=""
						apLabel="8"
						name=""
						styleLabel="STYLE A"
						rarity="sr"
						subLabel=""
					/>
					<IdolCard
						artworkAlt=""
						artworkSrc={artwork("#efc94a", "#ee8543")}
						levelLabel=""
						apLabel="12"
						name=""
						styleLabel="STYLE B"
						rarity="ur"
						subLabel=""
					/>
					<IdolCard
						artworkAlt=""
						artworkSrc={artwork("#ff86c8", "#aa5fed")}
						levelLabel=""
						apLabel="3"
						name=""
						styleLabel="STYLE C"
						rarity="dr"
						subLabel=""
					/>
					<IdolCard
						apLabel="2"
						artworkAlt=""
						artworkSrc={artwork("#f4f4f4", "#cfdde7")}
						name=""
						rarity="r"
						styleLabel="STYLE D"
					/>
					<IdolCard
						apLabel="3"
						artworkAlt=""
						artworkSrc={artwork("#3a3230", "#b18a43")}
						name=""
						rarity="br"
						styleLabel="STYLE E"
					/>
				</div>
			</VariantBlock>

			<VariantBlock
				label="Formation panel"
				code={`import { IdolCardFormation } from "@suki-suki-club/link-like-ui/System/IdolCard";\n\n<IdolCardFormation\n  name="Sample Member"\n  panelColor="#fad764"\n  chibiSrc={chibiSrc}\n  symbol={symbolSvg}\n  main={{ artworkSrc: src, artworkAlt: "", apLabel: "7" }}\n  side={{ artworkSrc: src, artworkAlt: "", apLabel: "5" }}\n/>`}
			>
				<div className="flex bg-ll-white px-6 pt-8 pb-3"><IdolCardFormationGrid className="w-[18.85rem] max-w-full">
					<IdolCardFormation
						chibiSrc={chibi("#f8b500")}
						main={{
							apLabel: "7",
							artworkAlt: "",
							artworkSrc: artwork("#efc94a", "#ee8543"),
						}}
						name="Sample A"
						panelColor="#fad764"
						side={{
							apLabel: "5",
							artworkAlt: "",
							artworkSrc: artwork("#65defc", "#938aff"),
						}}
						symbol={symbol}
					/>
					<IdolCardFormation
						chibiSrc={chibi("#5383c3")}
						main={{
							apLabel: "3",
							artworkAlt: "",
							artworkSrc: artwork("#65defc", "#5383c3"),
						}}
						name="Sample B"
						panelColor="#5383c3"
						symbol={symbol}
					/>
					<IdolCardFormationFree
						logo={symbol}
						side={{
							apLabel: "5",
							artworkAlt: "",
							artworkSrc: artwork("#ff86c8", "#aa5fed"),
						}}
						side2={{
							apLabel: "5",
							artworkAlt: "",
							artworkSrc: artwork("#65defc", "#938aff"),
						}}
					/>
					</IdolCardFormationGrid>
					<IdolCardFormationScrollbar className="ml-3" />
				</div>
			</VariantBlock>
		</CatalogPage>
	);
}
