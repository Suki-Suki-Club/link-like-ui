import type { ComponentPropsWithoutRef } from "react";

export function AreaSelectTicketBase(props: ComponentPropsWithoutRef<"div">) {
	return <div {...props} />;
}

export function AreaSelectTicketButtonBase(
	props: ComponentPropsWithoutRef<"button">,
) {
	return <button type={props.type ?? "button"} {...props} />;
}
