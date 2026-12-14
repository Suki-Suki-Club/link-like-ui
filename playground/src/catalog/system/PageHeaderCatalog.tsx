import {
	PageHeader,
	PageHeaderCurrencyPill,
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
				label="Header with currency pill"
				code={`<PageHeader>\n  <PageHeaderTitle>Exchange</PageHeaderTitle>\n  <PageHeaderCurrencyPill amount="424" icon={<Icon />} />\n</PageHeader>`}
			>
				<div className="w-97.5 max-w-full">
					<PageHeader>
						<PageHeaderTitle>Exchange</PageHeaderTitle>
						<PageHeaderCurrencyPill
							amount="424"
							icon={
								<svg
									aria-hidden="true"
									fill="none"
									stroke="currentColor"
									strokeWidth="1.8"
									viewBox="0 0 24 24"
								>
									<circle cx="12" cy="12" r="8.5" />
									<path d="M12 7v10M9 9.5c0-1 1.3-1.5 3-1.5s3 .5 3 1.5-1 1.4-3 1.8-3 .9-3 1.9 1.3 1.8 3 1.8 3-.6 3-1.5" />
								</svg>
							}
						/>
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
