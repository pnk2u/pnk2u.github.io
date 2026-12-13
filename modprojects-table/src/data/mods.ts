import {Author} from "./authors";
import addons from "./mods/addons";
import {Dependency} from "./mods/dependencies";
import library from "./mods/library";
import variants from "./mods/variants";
import mstv from "./mods/mstv";
import misc from "./mods/misc";

interface Category {
	name: string;
	mods: Mod[];
}

/**
 * Represents a mod with its metadata, including its ID, name, image, authors, and versions.
 * @property {string} id - Unique identifier for the mod.
 * @property {string} [gh_repo] - Optional GitHub repository in the format "owner/repo", if different repo-name from mod-id or if owner is different from first author.
 * @property {string} name - Name of the mod.
 * @property {string} image - URL to the image representing the mod.
 * @property {Dependency[]} [requirements] - Optional array of dependencies required by the mod.
 * @property {Dependency[]} [recommended] - Optional array of recommended dependencies for the mod.
 * @property {Author[]} authors - Array of authors associated with the mod.
 * @property {ModVersions} versions - Supported version columns and any deviations from their defaults.
 */
export interface Mod {
	id: string;
	gh_repo?: string;
	name: string;
	image: string;
	requirements?: Dependency[];
	recommended?: Dependency[];
	authors: Author[];
	versions: ModVersions;
}

/**
 * Represents one API release displayed in a version column.
 * @property {string} [api] - String representing the API version associated with this mod version.
 * @property {boolean} [unsupported] - Boolean indicating if this game version is unsupported.
 * @property {boolean} [discontinued] - String indicating (by not being empty/undefined) if this version is the last supported version for this mod. Its content is used as tooltip.
 * @property {string} [rangeMin] - String representing the minimum Minecraft version compatible with this mod version. Used for version display name.
 * @property {string} [rangeMax] - String representing the maximum Minecraft version compatible with this mod version. Used for version display name.
 * @property {boolean} [multiApi] - Boolean indicating if this cell represents multiple separate versions.
 */
export interface Version {
	api?: string|null;
	unsupported?: boolean;
	discontinued?: string;
	rangeMin?: string;
	rangeMax?: string;
	multiApi?: boolean;
}

export interface VersionColumn {
	id: string;
	apis: ApiSlots<Version>;
}

export type ApiSlots<T> = [T] | [T, T];

export interface VersionOverride extends Omit<Partial<Version>, "rangeMin"> {
	rangeMin?: string | null;
}

export interface VersionColumnOverrides extends VersionOverride {
	apis?: ApiSlots<VersionOverride>;
}

export const versionColumns = [
	{ id: "1.20.1", apis: [{ api: "1.20.1" }] },
	{ id: "1.21.1", apis: [{ api: "1.21.1", rangeMin: "1.21" }] },
	{ id: "1.21.4", apis: [{ api: "1.21.11", rangeMin: "1.21.4" }] },
	{ id: "26.1", apis: [{ api: "26.2", rangeMin: "26.1" }, { api: "26.3" }] },
	{ id: "26.4", apis: [{ api: "26.4" }] }
] as const satisfies readonly VersionColumn[];

export type VersionColumnId = (typeof versionColumns)[number]["id"];
export type ModVersions = Partial<Record<VersionColumnId, true | VersionColumnOverrides>>;

const mergeVersion = (defaults: Version, overrides: VersionOverride): Version => {
	return {
		...defaults,
		...overrides,
		api: overrides.api ?? (overrides.discontinued ? "" : defaults.api),
		rangeMin: overrides.rangeMin === null ? undefined : overrides.rangeMin ?? defaults.rangeMin
	};
};

export const getModVersionColumn = (
	mod: Mod,
	column: VersionColumn & { id: VersionColumnId }
): (Version | undefined)[] | undefined => {
	const entry = mod.versions[column.id];
	if (entry === undefined) return undefined;
	if (entry === true) return column.apis.map((api) => ({ ...api }));

	if (entry.apis) {
		const slotCount = Math.max(column.apis.length, entry.apis.length);
		return Array.from({ length: slotCount }, (_, index) => {
			const overrides = entry.apis?.[index];
			if (!overrides) return undefined;
			return mergeVersion(column.apis[index] ?? {}, overrides);
		});
	}

	return column.apis.map((api, index) => (index === 0 ? mergeVersion(api, entry) : { ...api }));
};

const categories: Category[] = [
	{
		name: "More Mod Variants",
		mods: variants
	},
	{
		name: "More Stick Variants",
		mods: mstv
	},
	{
		name: "Add-ons",
		mods: addons
	},
	{
		name: "Miscellaneous",
		mods: misc
	},
	{
		name: "Library",
		mods: library
	}
];

export default categories;
