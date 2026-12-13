import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

mkdirSync("dist/assets/fonts", { recursive: true });
cpSync(
	"src/assets/fonts/Poppins-Regular.ttf",
	"dist/assets/fonts/Poppins-Regular.ttf",
);
cpSync(
	"src/assets/fonts/Poppins-ExtraLight.ttf",
	"dist/assets/fonts/Poppins-ExtraLight.ttf",
);

// The stylesheet is emitted at dist/styles.css while the source CSS lives in
// src/styles/, so font URLs written as ../assets/... (correct relative to
// the source) must become ./assets/... relative to the emitted file.
// Keeping the emitted CSS beside dist/assets/ also avoids bundlers that
// mishandle parent-directory url() references when vendoring dist/.
const cssPath = "dist/styles.css";
const css = readFileSync(cssPath, "utf8");
writeFileSync(cssPath, css.replaceAll("url(../assets/", "url(./assets/"));
