import {
	PageHeader,
	PageHeaderLogoBand,
	PageHeaderNoticeBand,
	PageHeaderTitle,
} from "../../../../src/System/PageHeader";
import { CatalogPage } from "../kit/CatalogPage";
import { VariantBlock } from "../kit/VariantBlock";

export function PageHeaderCatalog() {
	return (
		<CatalogPage
			title="Page Header"
			description="Gradient page header bar with the prism motif and a title."
		>
			<VariantBlock
				label="Header bar"
				code={`import { PageHeader, PageHeaderTitle } from "@suki-suki-club/link-like-ui/System/PageHeader";\n\n<PageHeader>\n  <PageHeaderTitle>Page Title</PageHeaderTitle>\n</PageHeader>`}
			>
				<div className="w-80">
					<PageHeader>
						<PageHeaderTitle>Page Title</PageHeaderTitle>
					</PageHeader>
				</div>
			</VariantBlock>
			<VariantBlock
				label="Shop header stack"
				code={`<PageHeader><PageHeaderTitle>Shop</PageHeaderTitle></PageHeader>\n<PageHeaderLogoBand>{logo}</PageHeaderLogoBand>\n<PageHeaderNoticeBand>Choose an item to exchange.</PageHeaderNoticeBand>`}
			>
				<div className="w-97.5 max-w-full">
					<PageHeader>
						<PageHeaderTitle>Shop</PageHeaderTitle>
					</PageHeader>
					<PageHeaderLogoBand>
						<span className="text-2xl font-bold text-ll-label">SAMPLE</span>
						<span className="text-sm text-ll-gray">sample.store</span>
					</PageHeaderLogoBand>
					<PageHeaderNoticeBand>
						Choose an item to exchange.
					</PageHeaderNoticeBand>
				</div>
			</VariantBlock>
		</CatalogPage>
	);
}
