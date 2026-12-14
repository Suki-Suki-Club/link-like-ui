import type { ComponentPropsWithoutRef } from "react";

export function StageChromeBase(props: ComponentPropsWithoutRef<"div">) {
	return <div {...props} />;
}

export function StageChromeButtonBase(
	props: ComponentPropsWithoutRef<"button">,
) {
	return <button type={props.type ?? "button"} {...props} />;
}
