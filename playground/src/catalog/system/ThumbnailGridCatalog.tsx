import { useState } from "react";
import { ThumbnailGrid } from "../../../../src/System/ThumbnailGrid";
import { CatalogPage } from "../kit/CatalogPage";
import { VariantBlock } from "../kit/VariantBlock";

const thumb = (from: string, to: string) =>
	`data:image/svg+xml;utf8,${encodeURIComponent(
		`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="300" height="400" fill="url(#g)"/></svg>`,
	)}`;

export function ThumbnailGridCatalog() {
	const [value, setValue] = useState("sample-b");
	return (
		<CatalogPage
			title="Thumbnail Grid"
			description="Consumer-driven extension: selectable 3:4 thumbnail grid (wallpaper picker) with selected ring, check, label/sublabel, overlay badge, and gradient swatch fallback."
		>
			<VariantBlock
				label="Selectable grid"
				code={`import { ThumbnailGrid } from "@suki-suki-club/link-like-ui/System/ThumbnailGrid";\n\n<ThumbnailGrid\n  ariaLabel="Sample picker"\n  value={value}\n  onValueChange={setValue}\n  options={[\n    { value: "a", label: "Sample A", thumbnailSrc: srcA },\n    { value: "b", label: "Sample B", sublabel: "sub", thumbnailSrc: srcB },\n  ]}\n/>`}
			>
				<div className="w-97.5 max-w-full bg-ll-page-bg p-3">
					<ThumbnailGrid
						ariaLabel="Sample picker"
						value={value}
						onValueChange={setValue}
						options={[
							{
								value: "sample-a",
								label: "Sample A",
								thumbnailSrc: thumb("#65defc", "#938aff"),
								overlay: (
									<svg
										aria-hidden="true"
										className="h-3.5 w-3.5 fill-current"
										viewBox="0 0 24 24"
									>
										<path d="M7 4.5v15l13-7.5z" />
									</svg>
								),
							},
							{
								value: "sample-b",
								label: "Sample B",
								sublabel: "sample sub",
								thumbnailSrc: thumb("#ff9ecb", "#938aff"),
							},
							{
								value: "sample-c",
								label: "Sample C",
								sublabel: "sample sub",
								thumbnailSrc: thumb("#74c577", "#65defc"),
							},
							{ value: "sample-d", label: "Swatch" },
						]}
					/>
				</div>
			</VariantBlock>
		</CatalogPage>
	);
}
