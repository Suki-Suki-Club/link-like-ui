import type { ComponentPropsWithoutRef } from "react";

export function HomeStickerBase(props: ComponentPropsWithoutRef<"div">) {
	return <div {...props} />;
}

export function HomeStickerLayerBase(props: ComponentPropsWithoutRef<"div">) {
	return <div {...props} />;
}

export function HomeStickerHandleBase(
	props: ComponentPropsWithoutRef<"button">,
) {
	return <button type={props.type ?? "button"} {...props} />;
}
