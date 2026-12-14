import type { ReactNode } from "react";
import { cn } from "../../utils";
import {
	ChannelAvatarButton,
	ChannelListButton,
	ChannelNotificationDot,
	ChannelTab,
	ChannelTabBarDivider,
	ChannelTabBarRoot,
} from "./structure";

export interface ChannelTabDefinition {
	icon?: ReactNode;
	id: string;
	label: string;
}

export interface ChannelDefinition {
	avatarSrc: string;
	hasNotification?: boolean;
	id: string;
	label: string;
}

export interface ChannelTabBarProps {
	activeChannelId?: string;
	activeTabId: string;
	channelListLabel?: string;
	channels: ChannelDefinition[];
	className?: string;
	onChannelListClick?: () => void;
	onChannelSelect?: (channelId: string) => void;
	onTabChange?: (tabId: string) => void;
	tabs: ChannelTabDefinition[];
}

export function ChannelTabBar({
	activeChannelId,
	activeTabId,
	channelListLabel = "CHANNEL LIST",
	channels,
	className,
	onChannelListClick,
	onChannelSelect,
	onTabChange,
	tabs,
}: ChannelTabBarProps) {
	return (
		<ChannelTabBarRoot {...(className ? { className } : {})}>
			{tabs.map((tab) => (
				<ChannelTab
					active={tab.id === activeTabId}
					key={tab.id}
					onClick={() => onTabChange?.(tab.id)}
				>
					{tab.icon}
					{tab.label}
				</ChannelTab>
			))}
			<ChannelTabBarDivider />
			<div className="flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
				{channels.map((channel) => (
					<ChannelAvatarButton
						aria-label={channel.label}
						aria-pressed={channel.id === activeChannelId}
						key={channel.id}
						onClick={() => onChannelSelect?.(channel.id)}
					>
						<img
							alt=""
							className={cn(
								"h-9 w-11 rounded-[0.65rem] object-cover",
								channel.id === activeChannelId &&
									"ring-2 ring-ll-label ring-offset-1",
							)}
							src={channel.avatarSrc}
						/>
						{channel.hasNotification ? <ChannelNotificationDot /> : null}
					</ChannelAvatarButton>
				))}
			</div>
			<ChannelListButton onClick={onChannelListClick}>
				<span>
					{channelListLabel}
					<span aria-hidden="true" className="block text-[0.6rem] leading-none">
						⌄
					</span>
				</span>
			</ChannelListButton>
		</ChannelTabBarRoot>
	);
}
