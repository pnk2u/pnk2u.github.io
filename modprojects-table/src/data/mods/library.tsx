import authors from "../authors";
import {Mod} from "../mods.ts";

const library: Mod[] = [
	{
		id: "7jzrCiK0",
		gh_repo: "LieOnLion/Quad",
		name: "Quad",
		image: "https://raw.githubusercontent.com/LieOnLion/Quad/refs/heads/fabric+1.20.6/src/main/resources/logo.png",
		authors: [authors.lieonlion],
		versions: {
			"1.20.1": true,
			"1.21.1": { rangeMin: null },
			"1.21.4": { apis: [{ api: "1.21.10", multiApi: true }, { api: "1.21.11" }] },
			"26.1": true
		}
	}
];

export default library;
