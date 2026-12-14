import { GlassPill } from "../../../../src/System/GlassPill";
import { CatalogPage } from "../kit/CatalogPage";
import { VariantBlock } from "../kit/VariantBlock";

export function GlassPillCatalog() {
	return (
		<CatalogPage
			title="Glass Pill"
			description="Consumer-driven extension on the measured glass surface token (white 28% + blur). Pill form floats over the home wallpaper; chip form is the tighter shadowless variant."
		>
			<VariantBlock
				label="Pill + chip over artwork"
				code={`import { GlassPill } from "@suki-suki-club/link-like-ui/System/GlassPill";\n\n<GlassPill>Next sample 12/20 19:00</GlassPill>\n<GlassPill variant="chip">12/20 19:00</GlassPill>`}
			>
				<div className="flex w-97.5 max-w-full flex-col items-start gap-3 bg-linear-to-br from-ll-system-left via-ll-label to-ll-orange p-6">
					<GlassPill>Next sample 12/20 19:00</GlassPill>
					<GlassPill>Sample name</GlassPill>
					<GlassPill variant="chip">12/20 19:00 - 20:00</GlassPill>
				</div>
			</VariantBlock>
		</CatalogPage>
	);
}
