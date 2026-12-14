import type { ComponentPropsWithoutRef } from "react";

export function ChannelTabBarBase(props: ComponentPropsWithoutRef<"div">) {
	return <div {...props} />;
}

export function ChannelTabBarButtonBase(
	props: ComponentPropsWithoutRef<"button">,
) {
	return <button type={props.type ?? "button"} {...props} />;
}
