import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "../../utils";
import { Separator } from "../Separator";
import {
	ListActionButton,
	ListCard,
	ListCardHeader,
	ListCardHeading,
	ListCardMeta,
	ListCardText,
	ListRowDescription,
	ListRowIcon,
	ListRowMetaPill,
	ListRowTitle,
} from "./structure";

export interface ListNoticeCardProps
	extends Omit<ComponentPropsWithoutRef<typeof ListCard>, "children"> {
	heading: string;
	meta: string;
	onAction?: (() => void) | undefined;
	text: string;
}

export function ListNoticeCard({
	heading,
	meta,
	onAction,
	text,
	className,
	onClick,
	...props
}: ListNoticeCardProps) {
	const handleClick: ComponentPropsWithoutRef<typeof ListCard>["onClick"] = (
		event,
	) => {
		onClick?.(event);
		onAction?.();
	};

	return (
		<ListCard
			className={cn(onAction ? "cursor-pointer" : "", className)}
			onKeyDown={
				onAction
					? (event) => {
							if (event.key === "Enter" || event.key === " ") {
								event.preventDefault();
								onAction();
							}
						}
					: undefined
			}
			onClick={onAction ? handleClick : onClick}
			role={onAction ? "button" : undefined}
			tabIndex={onAction ? 0 : undefined}
			{...props}
		>
			<div className="ll-stack-tight">
				<ListCardHeader>
					<ListCardHeading>{heading}</ListCardHeading>
					<ListCardMeta>{meta}</ListCardMeta>
				</ListCardHeader>
				<Separator />
				<ListCardText>{text}</ListCardText>
			</div>
		</ListCard>
	);
}

export interface ListRowCardProps
	extends Omit<
		ComponentPropsWithoutRef<typeof ListCard>,
		"children" | "title"
	> {
	actionLabel?: string;
	description: string;
	icon: ReactNode;
	meta?: string;
	onAction?: (() => void) | undefined;
	title: string;
}

/**
 * Present-box style row: large circular icon, title, divider, description,
 * and a meta pill, with an optional action button on the right.
 */
export function ListRowCard({
	actionLabel,
	className,
	description,
	icon,
	meta,
	onAction,
	title,
	...props
}: ListRowCardProps) {
	return (
		<ListCard className={cn("p-3.5", className)} {...props}>
			<div className="flex items-center gap-3.5">
				<ListRowIcon>{icon}</ListRowIcon>
				<div className="min-w-0 flex-1">
					<ListRowTitle>{title}</ListRowTitle>
					<Separator className="my-1.5" />
					<ListRowDescription>{description}</ListRowDescription>
					{meta ? (
						<div className="mt-1.5">
							<ListRowMetaPill>{meta}</ListRowMetaPill>
						</div>
					) : null}
				</div>
				{actionLabel ? (
					<ListActionButton className="shrink-0" onClick={onAction}>
						{actionLabel}
					</ListActionButton>
				) : null}
			</div>
		</ListCard>
	);
}
