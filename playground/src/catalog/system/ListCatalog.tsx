import {
	ListBottomActionBar,
	ListBottomButton,
	ListEmptyState,
	ListExchangeRowCard,
	ListItems,
	ListNoteAccent,
	ListNoticeCard,
	ListRoot,
	ListRowCard,
} from "../../../../src/System/List";
import { CheckboxField } from "../../../../src/System/Checkbox";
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

const thumbnail = (from: string, to: string) =>
	`data:image/svg+xml;utf8,${encodeURIComponent(
		`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="280"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="200" height="280" fill="url(#g)"/><circle cx="100" cy="105" r="48" fill="#ffffff" opacity="0.4"/></svg>`,
	)}`;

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

			<VariantBlock
				label="Row card action icons/aria + wrapping title + inline meta (consumer extension)"
				code={`<ListRowCard\n  density="compact"\n  titleWrap\n  title={<CheckboxField checked={done} onCheckedChange={setDone}>Sample task</CheckboxField>}\n  meta="9/17 20:15 done"\n  metaVariant="inline"\n  actionIcon={<TrashIcon />}\n  actionLabel="Delete"\n  actionAriaLabel="Delete Sample task"\n/>`}
			>
				<div className="w-97.5 max-w-full bg-ll-page-bg p-3">
					<ListItems>
						<ListRowCard
							actionLabel="Open"
							description="Sample row with two actions."
							secondaryActionAriaLabel="Delete Sample link item"
							secondaryActionIcon={
								<svg
									aria-hidden="true"
									className="h-3.5 w-3.5"
									fill="none"
									stroke="currentColor"
									strokeLinecap="round"
									strokeWidth="1.8"
									viewBox="0 0 24 24"
								>
									<path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m3 0-1 13a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1L6 7" />
								</svg>
							}
							secondaryActionLabel="Delete"
							title="Sample link item"
						/>
						<ListRowCard
							actionAriaLabel="Delete Sample task"
							actionIcon={
								<svg
									aria-hidden="true"
									className="h-3.5 w-3.5"
									fill="none"
									stroke="currentColor"
									strokeLinecap="round"
									strokeWidth="1.8"
									viewBox="0 0 24 24"
								>
									<path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m3 0-1 13a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1L6 7" />
								</svg>
							}
							actionLabel="Delete"
							density="compact"
							meta="9/17 20:15 done"
							metaVariant="inline"
							title={
								<CheckboxField
									aria-label="Mark Sample task as not done"
									checked
									onCheckedChange={() => undefined}
								>
									<span className="line-through">
										Sample task title that is long enough to wrap onto a
										second line
									</span>
								</CheckboxField>
							}
							titleWrap
						/>
					</ListItems>
				</div>
			</VariantBlock>

			<VariantBlock
				label="Exchange row (select-ticket style)"
				code={`import { ListExchangeRowCard } from "@suki-suki-club/link-like-ui/System/List";\n\n<ListExchangeRowCard\n  thumbnailSrc={src}\n  thumbnailAlt=""\n  apLabel="5"\n  title="Sample Card"\n  meta="UR Sample Member"\n  statusLabel="Not owned"\n  detailLabel="Detail"\n  actionLabel="Exchange"\n/>`}
			>
				<div className="w-97.5 max-w-full bg-ll-page-bg p-3">
					<ListItems>
						<ListExchangeRowCard
							actionLabel="Exchange"
							apLabel="5"
							detailLabel="Detail"
							meta="UR Sample Member A"
							statusLabel="Not owned"
							thumbnailAlt=""
							thumbnailSrc={thumbnail("#efc94a", "#ee8543")}
							title="Sample Card A"
						/>
						<ListExchangeRowCard
							actionLabel="Exchange"
							apLabel="3"
							detailLabel="Detail"
							meta="UR Sample Member B"
							statusLabel="Not owned"
							thumbnailAlt=""
							thumbnailSrc={thumbnail("#65defc", "#938aff")}
							title="Sample Card B"
						/>
					</ListItems>
				</div>
			</VariantBlock>
			<VariantBlock
				label="Empty state + bottom action bar"
				code={`<ListEmptyState text="No items to receive." />\n<ListBottomActionBar\n  note={<>Items expire after <ListNoteAccent>7 days</ListNoteAccent>.</>}\n  actions={<>\n    <ListBottomButton>History</ListBottomButton>\n    <ListBottomButton size="lg" tone="disabled" disabled>Receive all</ListBottomButton>\n  </>}\n/>`}
			>
				<div className="flex w-97.5 max-w-full flex-col bg-ll-page-bg">
					<ListEmptyState text="No items to receive." />
					<ListBottomActionBar
						actions={
							<>
								<ListBottomButton>History</ListBottomButton>
								<ListBottomButton disabled size="lg" tone="disabled">
									Receive all
								</ListBottomButton>
							</>
						}
						note={
							<>
								Items expire <ListNoteAccent>7 days</ListNoteAccent> after
								delivery.
							</>
						}
					/>
				</div>
			</VariantBlock>
			<VariantBlock label="Bottom action bar (single action)">
				<div className="w-97.5 max-w-full bg-ll-page-bg">
					<ListBottomActionBar
						actions={<ListBottomButton size="xl">History</ListBottomButton>}
						note={
							<>
								Items expire <ListNoteAccent>7 days</ListNoteAccent> after
								delivery. Check the list before receiving.
							</>
						}
					/>
				</div>
			</VariantBlock>
		</CatalogPage>
	);
}
