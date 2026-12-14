import { IdolCard } from "../../../../src/System/IdolCard";
import { CatalogPage } from "../kit/CatalogPage";
import { VariantBlock } from "../kit/VariantBlock";

const artwork = (from: string, to: string) =>
	`data:image/svg+xml;utf8,${encodeURIComponent(
		`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="560"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="400" height="560" fill="url(#g)"/><circle cx="200" cy="210" r="95" fill="#ffffff" opacity="0.4"/><ellipse cx="200" cy="470" rx="130" ry="105" fill="#ffffff" opacity="0.3"/></svg>`,
	)}`;

export function IdolCardCatalog() {
	return (
		<CatalogPage
			title="Idol Card"
			description="Portrait idol card frame with rarity-colored border, rarity badge, and name plate over the artwork."
		>
			<VariantBlock
				label="Rarities"
				code={`import { IdolCard } from "@suki-suki-club/link-like-ui/System/IdolCard";\n\n<IdolCard\n  artworkSrc={src}\n  artworkAlt=""\n  name="Sample Card"\n  rarity="ur"\n  subLabel="Sample unit"\n  levelLabel="Lv. 100"\n/>`}
			>
				<div className="grid w-97.5 max-w-full grid-cols-3 gap-3 bg-ll-white p-3">
					<IdolCard
						artworkAlt=""
						artworkSrc={artwork("#65defc", "#938aff")}
						levelLabel="Lv. 80"
						name="Sample Card A"
						rarity="sr"
						subLabel="Unit A"
					/>
					<IdolCard
						artworkAlt=""
						artworkSrc={artwork("#efc94a", "#ee8543")}
						levelLabel="Lv. 100"
						name="Sample Card B"
						rarity="ur"
						subLabel="Unit B"
					/>
					<IdolCard
						artworkAlt=""
						artworkSrc={artwork("#ff86c8", "#aa5fed")}
						levelLabel="Lv. 100"
						name="Sample Card C"
						rarity="dr"
						subLabel="Unit C"
					/>
				</div>
			</VariantBlock>
		</CatalogPage>
	);
}
