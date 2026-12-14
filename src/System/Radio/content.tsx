import {
	type ComponentPropsWithoutRef,
	type HTMLAttributes,
	useId,
} from "react";
import { tv } from "tailwind-variants";
import { cn } from "../../utils";
import { RadioGroup, RadioItem } from "./structure";

const radioFieldVariants = tv({
	slots: {
		root: "ll-stack-tight",
		label: "text-[1rem] leading-none font-semibold text-ll-gray",
		optionRow:
			"inline-flex items-center gap-1.5 text-[1rem] leading-none font-semibold text-ll-gray data-[disabled=true]:text-ll-disabled",
		row: "grid grid-cols-[4.3rem_1fr] items-center gap-2",
	},
});

export interface RadioOption {
	label: string;
	value: string;
	disabled?: boolean;
}

export interface RadioFieldProps extends HTMLAttributes<HTMLDivElement> {
	label?: string;
	groupProps: Omit<ComponentPropsWithoutRef<typeof RadioGroup>, "children">;
	options: RadioOption[];
}

function RadioOptionRow({
	option,
	optionRowClassName,
}: {
	option: RadioOption;
	optionRowClassName: string;
}) {
	const itemId = useId();
	return (
		<div
			className={optionRowClassName}
			data-disabled={option.disabled ? "true" : "false"}
		>
			<RadioItem id={itemId} value={option.value} disabled={option.disabled} />
			<label
				htmlFor={itemId}
				className="cursor-pointer leading-none data-[disabled=true]:cursor-not-allowed"
				data-disabled={option.disabled ? "true" : "false"}
			>
				{option.label}
			</label>
		</div>
	);
}

export function RadioField({
	className,
	groupProps,
	label,
	options,
}: RadioFieldProps) {
	const { label: labelClassName, optionRow, root } = radioFieldVariants();
	const labelId = useId();

	return (
		<div className={cn(root(), className)}>
			{label ? (
				<p className={labelClassName()} id={labelId}>
					{label}
				</p>
			) : null}
			<RadioGroup
				{...(label && !groupProps["aria-label"]
					? { "aria-labelledby": labelId }
					: {})}
				{...groupProps}
			>
				{options.map((option) => (
					<RadioOptionRow
						key={option.value}
						option={option}
						optionRowClassName={optionRow()}
					/>
				))}
			</RadioGroup>
		</div>
	);
}

export interface RadioFieldRowProps extends Omit<RadioFieldProps, "className"> {
	label: string;
	rowClassName?: string;
}

export function RadioFieldRow({
	groupProps,
	label,
	options,
	rowClassName,
}: RadioFieldRowProps) {
	const { label: labelClassName, row } = radioFieldVariants();
	const labelId = useId();

	return (
		<div className={cn(row(), rowClassName)}>
			<p className={labelClassName()} id={labelId}>
				{label}
			</p>
			<RadioField
				className="space-y-0"
				groupProps={{
					...(groupProps["aria-label"] ? {} : { "aria-labelledby": labelId }),
					...groupProps,
					className: cn("gap-x-3", groupProps.className),
				}}
				options={options}
			/>
		</div>
	);
}
