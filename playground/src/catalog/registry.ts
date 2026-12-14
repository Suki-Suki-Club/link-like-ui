import type { CatalogEntry } from "./types";
import { GenerationsCatalog } from "./data/GenerationsCatalog";
import { MembersCatalog } from "./data/MembersCatalog";
import { UnitsCatalog } from "./data/UnitsCatalog";
import { IconsCatalog } from "./icons/IconsCatalog";
import { HomeDockCatalog } from "./layout/HomeDockCatalog";
import { HomeStickerCatalog } from "./layout/HomeStickerCatalog";
import { LayoutCatalog } from "./layout/LayoutCatalog";
import { AreaSelectTicketCatalog } from "./system/AreaSelectTicketCatalog";
import { AvatarCatalog } from "./system/AvatarCatalog";
import { BadgeCatalog } from "./system/BadgeCatalog";
import { ButtonCatalog } from "./system/ButtonCatalog";
import { CasualButtonCatalog } from "./system/CasualButtonCatalog";
import { CasualModalCatalog } from "./system/CasualModalCatalog";
import { ChannelTabBarCatalog } from "./system/ChannelTabBarCatalog";
import { CheckboxCatalog } from "./system/CheckboxCatalog";
import { GlassPillCatalog } from "./system/GlassPillCatalog";
import { ThumbnailGridCatalog } from "./system/ThumbnailGridCatalog";
import { CardCatalog } from "./system/CardCatalog";
import { FormCatalog } from "./system/FormCatalog";
import { FormationStatsCatalog } from "./system/FormationStatsCatalog";
import { GridMenuCatalog } from "./system/GridMenuCatalog";
import { IconCatalog } from "./system/IconCatalog";
import { IdolCardCatalog } from "./system/IdolCardCatalog";
import { ListCatalog } from "./system/ListCatalog";
import { LoadingCatalog } from "./system/LoadingCatalog";
import { ModalTabCatalog } from "./system/ModalTabCatalog";
import { PageHeaderCatalog } from "./system/PageHeaderCatalog";
import { QuantityStepperCatalog } from "./system/QuantityStepperCatalog";
import { RadioCatalog } from "./system/RadioCatalog";
import { SeparatorCatalog } from "./system/SeparatorCatalog";
import { StageChromeCatalog } from "./system/StageChromeCatalog";
import { StageMenuButtonCatalog } from "./system/StageMenuButtonCatalog";
import { StatPillCatalog } from "./system/StatPillCatalog";
import { StatusHeaderCatalog } from "./system/StatusHeaderCatalog";
import { StreamCardCatalog } from "./system/StreamCardCatalog";
import { SliderCatalog } from "./system/SliderCatalog";
import { SongSelectBarCatalog } from "./system/SongSelectBarCatalog";
import { StageInfoPanelCatalog } from "./system/StageInfoPanelCatalog";
import { SystemModalCatalog } from "./system/SystemModalCatalog";
import { TabCatalog } from "./system/TabCatalog";
import { TapEffectCatalog } from "./system/TapEffectCatalog";
import { TableCatalog } from "./system/TableCatalog";
import { ToggleCatalog } from "./system/ToggleCatalog";

export const CATALOG: readonly CatalogEntry[] = [
	{
		slug: "avatar",
		path: "/system/avatar",
		title: "Avatar",
		category: "System",
		Page: AvatarCatalog,
	},
	{
		slug: "badge",
		path: "/system/badge",
		title: "Badge",
		category: "System",
		Page: BadgeCatalog,
	},
	{
		slug: "button",
		path: "/system/button",
		title: "Button",
		category: "System",
		Page: ButtonCatalog,
	},
	{
		slug: "card",
		path: "/system/card",
		title: "Card",
		category: "System",
		Page: CardCatalog,
	},
	{
		slug: "casual-button",
		path: "/system/casual-button",
		title: "Casual Button",
		category: "System",
		Page: CasualButtonCatalog,
	},
	{
		slug: "casual-modal",
		path: "/system/casual-modal",
		title: "Casual Modal",
		category: "System",
		Page: CasualModalCatalog,
	},
	{
		slug: "form",
		path: "/system/form",
		title: "Form",
		category: "System",
		Page: FormCatalog,
	},
	{
		slug: "grid-menu",
		path: "/system/grid-menu",
		title: "Grid Menu",
		category: "System",
		Page: GridMenuCatalog,
	},
	{
		slug: "icon",
		path: "/system/icon",
		title: "Icon",
		category: "System",
		Page: IconCatalog,
	},
	{
		slug: "list",
		path: "/system/list",
		title: "List",
		category: "System",
		Page: ListCatalog,
	},
	{
		slug: "loading",
		path: "/system/loading",
		title: "Loading",
		category: "System",
		Page: LoadingCatalog,
	},
	{
		slug: "modal-tab",
		path: "/system/modal-tab",
		title: "Modal Tab",
		category: "System",
		Page: ModalTabCatalog,
	},
	{
		slug: "page-header",
		path: "/system/page-header",
		title: "Page Header",
		category: "System",
		Page: PageHeaderCatalog,
	},
	{
		slug: "radio",
		path: "/system/radio",
		title: "Radio",
		category: "System",
		Page: RadioCatalog,
	},
	{
		slug: "separator",
		path: "/system/separator",
		title: "Separator",
		category: "System",
		Page: SeparatorCatalog,
	},
	{
		slug: "slider",
		path: "/system/slider",
		title: "Slider",
		category: "System",
		Page: SliderCatalog,
	},
	{
		slug: "system-modal",
		path: "/system/system-modal",
		title: "System Modal",
		category: "System",
		Page: SystemModalCatalog,
	},
	{
		slug: "tab",
		path: "/system/tab",
		title: "Tab",
		category: "System",
		Page: TabCatalog,
	},
	{
		slug: "table",
		path: "/system/table",
		title: "Table",
		category: "System",
		Page: TableCatalog,
	},
	{
		slug: "tap-effect",
		path: "/system/tap-effect",
		title: "Tap Effect",
		category: "System",
		Page: TapEffectCatalog,
	},
	{
		slug: "toggle",
		path: "/system/toggle",
		title: "Toggle",
		category: "System",
		Page: ToggleCatalog,
	},
	{
		slug: "status-header",
		path: "/system/status-header",
		title: "Status Header",
		category: "System",
		Page: StatusHeaderCatalog,
	},
	{
		slug: "stream-card",
		path: "/system/stream-card",
		title: "Stream Card",
		category: "System",
		Page: StreamCardCatalog,
	},
	{
		slug: "channel-tab-bar",
		path: "/system/channel-tab-bar",
		title: "Channel Tab Bar",
		category: "System",
		Page: ChannelTabBarCatalog,
	},
	{
		slug: "stage-menu-button",
		path: "/system/stage-menu-button",
		title: "Stage Menu Button",
		category: "System",
		Page: StageMenuButtonCatalog,
	},
	{
		slug: "idol-card",
		path: "/system/idol-card",
		title: "Idol Card",
		category: "System",
		Page: IdolCardCatalog,
	},
	{
		slug: "stat-pill",
		path: "/system/stat-pill",
		title: "Stat Pill",
		category: "System",
		Page: StatPillCatalog,
	},
	{
		slug: "quantity-stepper",
		path: "/system/quantity-stepper",
		title: "Quantity Stepper",
		category: "System",
		Page: QuantityStepperCatalog,
	},
	{
		slug: "stage-chrome",
		path: "/system/stage-chrome",
		title: "Stage Chrome",
		category: "System",
		Page: StageChromeCatalog,
	},
	{
		slug: "area-select-ticket",
		path: "/system/area-select-ticket",
		title: "Area Select Ticket",
		category: "System",
		Page: AreaSelectTicketCatalog,
	},
	{
		slug: "stage-info-panel",
		path: "/system/stage-info-panel",
		title: "Stage Info Panel",
		category: "System",
		Page: StageInfoPanelCatalog,
	},
	{
		slug: "song-select-bar",
		path: "/system/song-select-bar",
		title: "Song Select Bar",
		category: "System",
		Page: SongSelectBarCatalog,
	},
	{
		slug: "formation-stats",
		path: "/system/formation-stats",
		title: "Formation Stats",
		category: "System",
		Page: FormationStatsCatalog,
	},
	{
		slug: "glass-pill",
		path: "/system/glass-pill",
		title: "Glass Pill",
		category: "System",
		Page: GlassPillCatalog,
	},
	{
		slug: "checkbox",
		path: "/system/checkbox",
		title: "Checkbox",
		category: "System",
		Page: CheckboxCatalog,
	},
	{
		slug: "thumbnail-grid",
		path: "/system/thumbnail-grid",
		title: "Thumbnail Grid",
		category: "System",
		Page: ThumbnailGridCatalog,
	},
	{
		slug: "layout",
		path: "/layout",
		title: "Home Layout",
		category: "Layout",
		Page: LayoutCatalog,
	},
	{
		slug: "home-dock",
		path: "/home-dock",
		title: "Home Dock",
		category: "Layout",
		Page: HomeDockCatalog,
	},
	{
		slug: "home-sticker",
		path: "/home-sticker",
		title: "Home Sticker",
		category: "Layout",
		Page: HomeStickerCatalog,
	},
	{
		slug: "members",
		path: "/data/members",
		title: "Members",
		category: "Data",
		Page: MembersCatalog,
	},
	{
		slug: "generations",
		path: "/data/generations",
		title: "Generations",
		category: "Data",
		Page: GenerationsCatalog,
	},
	{
		slug: "units",
		path: "/data/units",
		title: "Units",
		category: "Data",
		Page: UnitsCatalog,
	},
	{
		slug: "icons",
		path: "/icons",
		title: "Icons",
		category: "Icons",
		Page: IconsCatalog,
	},
];
