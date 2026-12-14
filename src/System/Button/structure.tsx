import { type ButtonHTMLAttributes, forwardRef } from "react";
import { tv } from "tailwind-variants";
import { cn } from "../../utils";
import { ButtonBase } from "./primitives";

type ButtonVariant = "gradient" | "secondary" | "danger";
type ButtonSize = "sm" | "md" | "lg" | "modal";
type ButtonRadius = "default" | "dialog";
type ButtonWidth = "auto" | "dialog";

const buttonVariants = tv({
	base: "inline-flex items-center justify-center gap-[0.4rem] border border-none font-semibold leading-none tracking-[0.01em] transition-[filter,transform,background-color,color,border-color] duration-150 ease-out focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ll-label disabled:cursor-not-allowed hover:brightness-80 disabled:hover:brightness-100",
	variants: {
		variant: {
			// Measured disabled form is a pale version of the same gradient,
			// not a flat gray.
			gradient:
				"ll-bg-system-gradient text-ll-white disabled:bg-linear-to-r disabled:from-ll-disabled-left disabled:to-ll-disabled-right",
			secondary:
				"ll-shadow-control bg-white text-ll-gray disabled:text-ll-disabled",
			danger:
				"bg-linear-to-r from-ll-unfollow-left to-ll-unfollow-right text-ll-white disabled:bg-none disabled:bg-ll-disabled",
		},
		size: {
			sm: "h-7 px-3 text-[0.78rem]",
			md: "h-10 px-4 text-[0.82rem]",
			lg: "h-12 px-5 text-[0.88rem]",
			modal: "h-11 px-4 text-[0.82rem]",
		},
		radius: {
			default: "rounded-lg",
			dialog: "rounded-lg",
		},
		width: {
			auto: "",
			dialog: "w-[45%]",
		},
	},
	defaultVariants: {
		variant: "gradient",
		size: "md",
		radius: "default",
		width: "auto",
	},
});

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: ButtonVariant;
	size?: ButtonSize;
	radius?: ButtonRadius;
	width?: ButtonWidth;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
	(
		{
			className,
			radius = "default",
			size = "md",
			variant = "gradient",
			width = "auto",
			...props
		},
		ref,
	) => {
		return (
			<ButtonBase
				ref={ref}
				className={cn(
					buttonVariants({ radius, size, variant, width }),
					className,
				)}
				{...props}
			/>
		);
	},
);

Button.displayName = "Button";
