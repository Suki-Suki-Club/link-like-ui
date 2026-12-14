import { Badge } from "../../../../src/System/Badge";
import { ListActionButton } from "../../../../src/System/List";
import {
	SectionHeading,
	StreamCard,
} from "../../../../src/System/StreamCard";
import { CatalogPage } from "../kit/CatalogPage";
import { VariantBlock } from "../kit/VariantBlock";

const thumbnail = (from: string, to: string) =>
	`data:image/svg+xml;utf8,${encodeURIComponent(
		`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="640" height="360" fill="url(#g)"/><circle cx="500" cy="110" r="70" fill="#ffffff" opacity="0.35"/><circle cx="120" cy="290" r="90" fill="#ffffff" opacity="0.25"/></svg>`,
	)}`;

export function StreamCardCatalog() {
	return (
		<CatalogPage
			title="Stream Card"
			description="Connect feed section heading and full-width 16:9 stream thumbnail card with an optional LIVE badge."
		>
			<VariantBlock
				label="Live now + upcoming"
				code={`import { SectionHeading, StreamCard } from "@suki-suki-club/link-like-ui/System/StreamCard";\n\n<SectionHeading title="Live Now!!" meta="20:20 streaming" />\n<StreamCard live thumbnailSrc={src} thumbnailAlt="" title="Sample stream title" />\n<SectionHeading title="Upcoming" meta="2026/03/26 20:30" />\n<StreamCard thumbnailSrc={src} thumbnailAlt="" title="Next sample stream" />`}
			>
				<div className="w-97.5 max-w-full border border-ll-disabled/30 bg-ll-white">
					<SectionHeading meta="20:20 streaming" title="Live Now!!" />
					<StreamCard
						live
						thumbnailAlt=""
						thumbnailSrc={thumbnail("#ff9ecb", "#938aff")}
						title="Sample stream title for the live card"
					/>
					<SectionHeading meta="2026/03/26 20:30" title="Upcoming" />
					<StreamCard
						thumbnailAlt=""
						thumbnailSrc={thumbnail("#65defc", "#938aff")}
						title="Next sample stream title"
					/>
				</div>
			</VariantBlock>
			<VariantBlock
				label="Non-button thumbnail + date chip + small heading (consumer extension)"
				code={`<SectionHeading size="small" title="Sample section" badge={<Badge>3</Badge>} />\n<StreamCard\n  interactive={false}\n  dateLabel="12/20 19:00 - 20:00"\n  thumbnailSrc={src}\n  thumbnailAlt=""\n  title="Sample schedule title"\n  titleAction={<ListActionButton>Delete</ListActionButton>}\n/>`}
			>
				<div className="grid w-97.5 max-w-full gap-2 border border-ll-disabled/30 bg-ll-white p-3">
					<SectionHeading
						size="small"
						title="Sample section"
						badge={<Badge>3 items</Badge>}
					/>
					<StreamCard
						interactive={false}
						dateLabel="12/20 19:00 - 20:00"
						thumbnailAlt=""
						thumbnailSrc={thumbnail("#74c577", "#65defc")}
						title="Sample schedule title"
						titleAction={
							<ListActionButton className="mt-1 shrink-0">
								Delete
							</ListActionButton>
						}
					/>
				</div>
			</VariantBlock>
		</CatalogPage>
	);
}
