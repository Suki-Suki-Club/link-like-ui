import type { ComponentPropsWithoutRef } from "react";

export function FormationStatsBase(props: ComponentPropsWithoutRef<"div">) {
	return <div {...props} />;
}

export function FormationStatsButtonBase(
	props: ComponentPropsWithoutRef<"button">,
) {
	return <button type={props.type ?? "button"} {...props} />;
}
