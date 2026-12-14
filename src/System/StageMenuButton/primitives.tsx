import type { ComponentPropsWithoutRef } from "react";

export function StageMenuButtonBase(props: ComponentPropsWithoutRef<"button">) {
	return <button type={props.type ?? "button"} {...props} />;
}

export function StageMenuBase(props: ComponentPropsWithoutRef<"div">) {
	return <div {...props} />;
}
