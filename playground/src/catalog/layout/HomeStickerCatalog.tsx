import { useState } from "react";
import { HomeSticker, HomeStickerLayer } from "../../../../src/Home/Sticker";
import { CatalogPage } from "../kit/CatalogPage";
import { VariantBlock } from "../kit/VariantBlock";

const piece = (from: string, to: string, label: string) =>
	`data:image/svg+xml;utf8,${encodeURIComponent(
		`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="420"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="640" height="420" rx="36" fill="url(#g)"/><circle cx="520" cy="100" r="64" fill="#ffffff" opacity="0.35"/><text x="48" y="372" font-family="sans-serif" font-size="44" font-weight="700" fill="#ffffff">${label}</text></svg>`,
	)}`;

const ribbon = `data:image/svg+xml;utf8,${encodeURIComponent(
	`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="150"><path d="M40 15h640l-36 60 36 60H40l36-60z" fill="#f4bd3f"/><text x="360" y="94" text-anchor="middle" font-family="sans-serif" font-size="42" font-weight="700" fill="#5d6b57">SAMPLE FAN Lv. 123</text></svg>`,
)}`;

function PhoneFrame({ children }: { children: React.ReactNode }) {
	return (
		<div className="relative h-160 w-97.5 max-w-full overflow-hidden border border-ll-disabled/30 bg-linear-to-b from-ll-system-left/35 via-ll-white to-ll-orange/35">
			{children}
		</div>
	);
}

export function HomeStickerCatalog() {
	const [lastAction, setLastAction] = useState<string>("none");

	return (
		<CatalogPage
			title="Home Sticker"
			description="Home custom pieces (sticker / card piece / data piece) placed by center coordinates over the wallpaper layer. Selection frame and corner handles follow the measured home-custom editor chrome."
		>
			<VariantBlock
				label="Placed pieces"
				code={`import { HomeSticker } from "@suki-suki-club/link-like-ui/Home/Sticker";\n\n<HomeScreen\n  stickerContent={\n    <>\n      <HomeSticker src={logoSrc} width={0.23} x={0.16} y={0.82} />\n      <HomeSticker src={ribbonSrc} width={0.65} x={0.78} y={0.62} rotation={-15} />\n      <HomeSticker src={dataSrc} width={0.4} x={0.3} y={0.34} />\n    </>\n  }\n  {...rest}\n/>`}
			>
				<PhoneFrame>
					<HomeStickerLayer>
						<HomeSticker
							alt=""
							src={piece("#ff9ecb", "#938aff", "LOGO")}
							width={0.23}
							x={0.16}
							y={0.82}
						/>
						<HomeSticker
							alt=""
							rotation={-15}
							src={ribbon}
							width={0.65}
							x={0.78}
							y={0.62}
						/>
						<HomeSticker alt="" src={ribbon} width={0.4} x={0.3} y={0.34} />
					</HomeStickerLayer>
				</PhoneFrame>
			</VariantBlock>
			<VariantBlock
				label="Selected / editing"
				code={`<HomeSticker editing src={src} width={0.72} onDelete={...} onScaleStart={...} onCopy={...} onRotateStart={...} />`}
			>
				<div className="flex flex-col gap-4">
					<p className="text-sm text-ll-label">Last action: {lastAction}</p>
					<PhoneFrame>
						<HomeStickerLayer>
							<HomeSticker
								alt=""
								editing
								onCopy={() => setLastAction("copy")}
								onDelete={() => setLastAction("delete")}
								onRotateStart={() => setLastAction("rotate")}
								onScaleStart={() => setLastAction("scale")}
								rotation={-8}
								src={piece("#65defc", "#938aff", "PIECE")}
								width={0.72}
								x={0.5}
								y={0.45}
							/>
							<HomeSticker
								alt=""
								selected
								src={piece("#ffd166", "#ff9ecb", "NEXT")}
								width={0.42}
								x={0.5}
								y={0.82}
							/>
						</HomeStickerLayer>
					</PhoneFrame>
				</div>
			</VariantBlock>
			<VariantBlock
				label="Default placement (width 1.025, centered)"
				code={`<HomeSticker src={cardSrc} width={1.025} x={0.5} y={0.5} />`}
			>
				<PhoneFrame>
					<HomeStickerLayer>
						<HomeSticker
							alt=""
							src={piece("#74c577", "#68c8ee", "CARD PIECE")}
							width={1.025}
							x={0.5}
							y={0.5}
						/>
					</HomeStickerLayer>
				</PhoneFrame>
			</VariantBlock>
		</CatalogPage>
	);
}
