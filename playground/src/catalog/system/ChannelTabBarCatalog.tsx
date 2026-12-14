import { useState } from "react";
import { ChannelTabBar } from "../../../../src/System/ChannelTabBar";
import { CatalogPage } from "../kit/CatalogPage";
import { VariantBlock } from "../kit/VariantBlock";

const avatar = (color: string, label: string) =>
	`data:image/svg+xml;utf8,${encodeURIComponent(
		`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96"><circle cx="48" cy="48" r="48" fill="${color}"/><text x="48" y="60" font-family="sans-serif" font-size="36" fill="#ffffff" text-anchor="middle">${label}</text></svg>`,
	)}`;

function HomeGlyph() {
	return (
		<svg
			aria-hidden="true"
			className="h-5 w-5"
			fill="none"
			stroke="currentColor"
			strokeLinejoin="round"
			strokeWidth="1.8"
			viewBox="0 0 24 24"
		>
			<path d="M4 11.5 12 4l8 7.5M6.5 9.5V20h11V9.5" />
		</svg>
	);
}

function ArchiveGlyph() {
	return (
		<svg
			aria-hidden="true"
			className="h-5 w-5"
			fill="none"
			stroke="currentColor"
			strokeLinejoin="round"
			strokeWidth="1.8"
			viewBox="0 0 24 24"
		>
			<rect height="14" rx="2" width="16" x="4" y="5" />
			<path d="M12 9v6M9.5 12.5 12 15l2.5-2.5" />
		</svg>
	);
}

export function ChannelTabBarCatalog() {
	const [tab, setTab] = useState("mypage");
	const [channel, setChannel] = useState("ch-1");
	return (
		<CatalogPage
			title="Channel Tab Bar"
			description="Connect page tabs with a horizontally scrolling channel avatar row, notification dots, and a channel list button."
		>
			<VariantBlock
				label="Tabs + channels"
				code={`import { ChannelTabBar } from "@suki-suki-club/link-like-ui/System/ChannelTabBar";\n\n<ChannelTabBar\n  tabs={[{ id: "mypage", label: "MYPAGE" }, { id: "archives", label: "ARCHIVES" }]}\n  activeTabId={tab}\n  onTabChange={setTab}\n  channels={[{ id: "ch-1", label: "Channel 1", avatarSrc: src, hasNotification: true }]}\n  activeChannelId={channel}\n  onChannelSelect={setChannel}\n/>`}
			>
				<div className="w-97.5 max-w-full border border-ll-disabled/30">
					<ChannelTabBar
						activeChannelId={channel}
						activeTabId={tab}
						channels={[
							{
								avatarSrc: avatar("#938aff", "A"),
								hasNotification: true,
								id: "ch-1",
								label: "Channel A",
							},
							{
								avatarSrc: avatar("#ff86c8", "B"),
								hasNotification: true,
								id: "ch-2",
								label: "Channel B",
							},
							{
								avatarSrc: avatar("#65defc", "C"),
								id: "ch-3",
								label: "Channel C",
							},
							{
								avatarSrc: avatar("#ee8543", "D"),
								hasNotification: true,
								id: "ch-4",
								label: "Channel D",
							},
						]}
						onChannelSelect={setChannel}
						onTabChange={setTab}
						tabs={[
							{ icon: <HomeGlyph />, id: "mypage", label: "MYPAGE" },
							{ icon: <ArchiveGlyph />, id: "archives", label: "ARCHIVES" },
						]}
					/>
				</div>
			</VariantBlock>
		</CatalogPage>
	);
}
