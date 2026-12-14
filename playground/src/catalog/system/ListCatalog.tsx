import {
	ListItems,
	ListNoticeCard,
	ListRoot,
	ListRowCard,
} from "../../../../src/System/List";
import { CatalogPage } from "../kit/CatalogPage";
import { VariantBlock } from "../kit/VariantBlock";

const notices = [
	{
		id: "n1",
		heading: "お知らせ",
		meta: "2026/07/01",
		text: "Sample notice text for layout preview.",
	},
	{
		id: "n2",
		heading: "更新",
		meta: "2026/07/02",
		text: "Another notice item for the list.",
	},
];

export function ListCatalog() {
	return (
		<CatalogPage
			title="List"
			description="Muted panel of notice cards. Each card is actionable via onAction."
		>
			<VariantBlock
				label="Notice list"
				code={`import { ListItems, ListNoticeCard, ListRoot } from "@suki-suki-club/link-like-ui/System/List";\n\n<ListRoot>\n  <ListItems>\n    <ListNoticeCard heading="お知らせ" meta="2026/07/01" text="..." onAction={() => {}} />\n  </ListItems>\n</ListRoot>`}
			>
				<ListRoot className="w-80">
					<ListItems>
						{notices.map((notice) => (
							<ListNoticeCard
								key={notice.id}
								heading={notice.heading}
								meta={notice.meta}
								text={notice.text}
								onAction={() => {}}
							/>
						))}
					</ListItems>
				</ListRoot>
			</VariantBlock>
			<VariantBlock
				label="Row card (present-box style)"
				code={`import { ListRowCard } from "@suki-suki-club/link-like-ui/System/List";\n\n<ListRowCard\n  icon={<Icon />}\n  title="Sample item"\n  description="Sample description text."\n  meta="2026/09/17 20:15"\n  actionLabel="Receive"\n/>`}
			>
				<div className="w-97.5 max-w-full bg-ll-page-bg p-3">
					<ListItems>
						<ListRowCard
							actionLabel="Receive"
							description="Sample description for the first row item."
							icon={
								<svg
									aria-hidden="true"
									className="h-9 w-9"
									fill="none"
									stroke="currentColor"
									strokeWidth="1.7"
									viewBox="0 0 24 24"
								>
									<circle cx="12" cy="12" r="8.5" strokeDasharray="4.5 3" />
									<path d="M7 15.5c2.5-4.5 7.5-6.5 10.5-7-1 3-3.5 7.5-8 8.5" />
								</svg>
							}
							meta="2026/09/17 20:15"
							title="Sample item (x50)"
						/>
						<ListRowCard
							actionLabel="Receive"
							description="Another sample row with a longer description that wraps onto a second line."
							icon={
								<svg
									aria-hidden="true"
									className="h-9 w-9"
									fill="none"
									stroke="currentColor"
									strokeLinejoin="round"
									strokeWidth="1.7"
									viewBox="0 0 24 24"
								>
									<path d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z" />
								</svg>
							}
							meta="No expiry"
							title="Sample crystal"
						/>
					</ListItems>
				</div>
			</VariantBlock>
		</CatalogPage>
	);
}
