import type { ComponentPropsWithoutRef } from "react";

export function ThumbnailGridBase(props: ComponentPropsWithoutRef<"div">) {
	return <div {...props} />;
}

export function ThumbnailGridItemBase(
	props: ComponentPropsWithoutRef<"button">,
) {
	return <button type={props.type ?? "button"} {...props} />;
}
