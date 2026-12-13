import authors from "../authors";
import dependencies from "./dependencies.ts";
import {Mod} from "../mods.ts";

const mstv: Mod[] = [
	{
		id: "more-stick-variants",
		name: "More Stick Variants",
		image: "https://raw.githubusercontent.com/pnk2u/resources/main/ModProjects/More-Stick-Variants/pres/logo/logo.png",
		authors: [authors.pnku],
		versions: {
			"1.20.1": true,
			"1.21.1": { rangeMax: "1.21.1" },
			"1.21.4": { apis: [{ api: "1.21.10", multiApi: true }, { api: "1.21.11" }] },
			"26.1": true
		}
	},
	{
		id: "more-armor-stand-variants",
		name: "More Armor Stand Variants",
		image: "https://raw.githubusercontent.com/pnk2u/resources/main/ModProjects/More-Armor-Stand-Variants/pres/logo/logo_c.png",
		requirements: [dependencies.more_stick_variants],
		recommended: [dependencies.quad],
		authors: [authors.pnku],
		versions: {
			"1.20.1": true,
			"1.21.1": { rangeMax: "1.21.1" },
			"1.21.4": { apis: [{ api: "1.21.8", multiApi: true }, { rangeMin: "1.21.9", api: "1.21.11" }] },
			"26.1": { apis: [{ api: "26.2"}] }
		}
	},
	{
		id: "more-frame-variants",
		name: "More (Item/Painting) Frame Variants",
		image: "https://raw.githubusercontent.com/pnk2u/resources/main/ModProjects/More-Frame-Variants/pres/logo/logo.png",
		requirements: [dependencies.more_stick_variants],
		authors: [authors.pnku],
		versions: {
			"1.20.1": true,
			"1.21.1": { rangeMax: "1.21.1" },
			"1.21.4": { apis: [{ api: "1.21.10", multiApi: true }, { api: "1.21.11" }] },
			"26.1": { apis: [{ api: "26.2", multiApi: true }] }
		}
	},
	{
		id: "nemos-more-ladder-variants",
		gh_repo: "pnk2u/Nemos-More-Ladder-Variants",
		name: "Nemoʼs More Ladder Variants",
		image: "https://raw.githubusercontent.com/pnk2u/resources/main/ModProjects/Nemos-More-Ladder-Variants/pres/logo/logo_c.png",
		requirements: [dependencies.more_stick_variants],
		recommended: [dependencies.quad],
		authors: [authors.nemonotfound, authors.pnku],
		versions: {
			"1.20.1": true,
			"1.21.1": true,
			"1.21.4": true,
			"26.1": { apis: [{ api: "26.2"}] }
		}
	},
	{
		id: "more-rail-variants",
		name: "More Rail Variants",
		image: "https://raw.githubusercontent.com/pnk2u/resources/main/ModProjects/More-Rail-Variants/pres/logo/logo.png",
		requirements: [dependencies.more_stick_variants],
		recommended: [dependencies.quad, dependencies.more_torch_variants],
		authors: [authors.pnku],
		versions: {
			"1.20.1": true,
			"1.21.1": true,
			"1.21.4": true,
			"26.1": { apis: [{ api: "26.2"}] }
		}
	},
	{
		id: "more-fishing-rod-variants",
		name: "More (Fishing) Rod Variants",
		image: "https://raw.githubusercontent.com/pnk2u/resources/main/ModProjects/More-Fishing-Rod-Variants/pres/logo/logo.png",
		requirements: [dependencies.more_stick_variants],
		authors: [authors.pnku],
		versions: {
			"1.20.1": true,
			"1.21.1": true,
			"1.21.4": true,
			"26.1": { apis: [{ api: "26.2"}] }
		}
	},
	{
		id: "more-tool-variants",
		name: "More Tool Variants",
		image: "https://raw.githubusercontent.com/pnk2u/resources/main/ModProjects/More-Tool-Variants/pres/logo/logo.png",
		requirements: [dependencies.more_stick_variants],
		recommended: [dependencies.quad],
		authors: [authors.pnku],
		versions: {
			"1.20.1": true,
			"1.21.1": true,
			"1.21.4": { apis: [{ api: "1.21.4", rangeMin: null }, { rangeMin: "1.21.5", api: "1.21.11" }] },
			"26.1": { apis: [{ api: "26.2"}] }
		}
	},
	{
		id: "more-torch-variants",
		name: "More Torch Variants",
		image: "https://raw.githubusercontent.com/pnk2u/resources/main/ModProjects/More-Torch-Variants/pres/logo/logo.png",
		requirements: [dependencies.more_stick_variants],
		recommended: [dependencies.quad],
		authors: [authors.pnku],
		versions: {
			"1.20.1": true,
			"1.21.1": true,
			"1.21.4": true,
			"26.1": { apis: [{ api: "26.2"}] }
		}
	},
	{
		id: "more-weapon-variants",
		name: "More Weapon Variants",
		image: "https://raw.githubusercontent.com/pnk2u/resources/main/ModProjects/More-Weapon-Variants/pres/logo/logo.png",
		requirements: [dependencies.more_stick_variants],
		recommended: [dependencies.quad, dependencies.more_tool_variants],
		authors: [authors.pnku],
		versions: {
			"1.20.1": true,
			"1.21.1": { rangeMax: "1.21.1" },
			"1.21.4": { apis: [{ api: "1.21.10", multiApi: true }, { api: "1.21.11" }] },
			"26.1": { apis: [{ api: "26.2"}] }
		}
	}
];

export default mstv;
