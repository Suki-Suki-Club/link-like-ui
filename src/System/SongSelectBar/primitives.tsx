import type { ComponentPropsWithoutRef } from "react";

export function SongSelectBase(props: ComponentPropsWithoutRef<"div">) {
	return <div {...props} />;
}

export function SongSelectButtonBase(
	props: ComponentPropsWithoutRef<"button">,
) {
	return <button type={props.type ?? "button"} {...props} />;
}
