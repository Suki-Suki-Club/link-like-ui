import { StatusHeader } from "../../../../src/System/StatusHeader";
import { CatalogPage } from "../kit/CatalogPage";
import { VariantBlock } from "../kit/VariantBlock";

export function StatusHeaderCatalog() {
	return (
		<CatalogPage
			title="Status Header"
			description="Always-on status bar: clock, help, Fan Lv. / name pill, and currency with an add button."
		>
			<VariantBlock
				label="Status header"
				code={`import { StatusHeader } from "@suki-suki-club/link-like-ui/System/StatusHeader";\n\n<StatusHeader\n  timeLabel="20:59"\n  fanLevel="1252"\n  name="Sample"\n  currency="1,290"\n/>`}
			>
				<div className="w-97.5 max-w-full border border-ll-disabled/30">
					<StatusHeader
						currency="1,290"
						fanLevel="1252"
						name="Sample"
						timeLabel="20:59"
					/>
				</div>
			</VariantBlock>
			<VariantBlock
				label="Announcement"
				code={`<StatusHeader announcement="Sample announcement text" fanLevel="1252" name="Sample" currency="1,290" timeLabel="20:59" />`}
			>
				<div className="w-97.5 max-w-full border border-ll-disabled/30">
					<StatusHeader
						announcement="Sample announcement text"
						currency="1,290"
						fanLevel="1252"
						name="Sample"
						timeLabel="20:59"
					/>
				</div>
			</VariantBlock>
		</CatalogPage>
	);
}
