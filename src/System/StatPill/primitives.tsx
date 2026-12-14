import type { ComponentPropsWithoutRef } from "react";

export function StatPillBase(props: ComponentPropsWithoutRef<"div">) {
	return <div {...props} />;
}

export function StatPillButtonBase(props: ComponentPropsWithoutRef<"button">) {
	return <button type={props.type ?? "button"} {...props} />;
}
