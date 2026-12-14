import { AreaSelectTicket } from "../../../../src/System/AreaSelectTicket";
import { CatalogPage } from "../kit/CatalogPage";
import { VariantBlock } from "../kit/VariantBlock";

export function AreaSelectTicketCatalog() {
	return (
		<CatalogPage
			title="Area Select Ticket"
			description="Skewed season ticket from the Quest Live area-select screen. Autumn and spring colorways are traced from the reference frame; other seasons do not appear in it."
		>
			<VariantBlock
				label="Autumn / spring"
				code={`import { AreaSelectTicket } from "@suki-suki-club/link-like-ui/System/AreaSelectTicket";\n\n<AreaSelectTicket season="autumn" generationLabel="Gen 1" seasonLabel="AUTUMN" areaNumber="5" />`}
			>
				<div className="flex w-97.5 max-w-full flex-col gap-4 overflow-hidden bg-ll-white p-4 pl-8">
					<AreaSelectTicket
						areaNumber="5"
						generationLabel="Gen 1"
						season="autumn"
						seasonLabel="AUTUMN"
					/>
					<div className="ml-16">
						<AreaSelectTicket
							areaNumber="1"
							generationLabel="Gen 1"
							season="spring"
							seasonLabel="SPRING"
						/>
					</div>
				</div>
			</VariantBlock>
		</CatalogPage>
	);
}
