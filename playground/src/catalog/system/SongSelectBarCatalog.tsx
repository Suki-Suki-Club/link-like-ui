import {
	DeckSelectorPill,
	SongSelectBar,
} from "../../../../src/System/SongSelectBar";
import { CatalogPage } from "../kit/CatalogPage";
import { VariantBlock } from "../kit/VariantBlock";

export function SongSelectBarCatalog() {
	return (
		<CatalogPage
			title="Song Select Bar"
			description="Empty-state song selector and deck selector pills from the LIVE preparation screen. Traced from the reference frame; the selected state is not in the reference material."
		>
			<VariantBlock
				label="Empty state + deck selector"
				code={`import { DeckSelectorPill, SongSelectBar } from "@suki-suki-club/link-like-ui/System/SongSelectBar";\n\n<SongSelectBar label="Select a song" />\n<DeckSelectorPill label="Deck 1" pageLabel="1/11" />`}
			>
				<div className="w-97.5 max-w-full bg-ll-page-bg px-3 py-4">
					<SongSelectBar label="Select a song" />
					<div className="mt-4 flex justify-center">
						<DeckSelectorPill label="Deck 1" pageLabel="1/11" />
					</div>
				</div>
			</VariantBlock>
		</CatalogPage>
	);
}
