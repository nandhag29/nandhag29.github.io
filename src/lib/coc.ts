import { getSecret } from "astro:env/server";

export const PLAYER_TAG = "#8YV2VUJLR";
export const PROFILE_URL = `https://link.clashofclans.com/en?action=OpenPlayerProfile&playerTag=${PLAYER_TAG.slice(1)}`;

const API_BASE = "https://cocproxy.royaleapi.dev/v1";

export interface Unit {
    name: string;
    level: number;
    maxLevel: number;
    village: "home" | "builderBase";
}

export interface Hero extends Unit {
    equipment?: Unit[];
}

export interface Achievement {
    name: string;
    stars: number;
    value: number;
    target: number;
    info: string;
    completionInfo: string | null;
    village: string;
}

interface IconUrls {
    small?: string;
    medium?: string;
    large?: string;
}

export interface Player {
    tag: string;
    name: string;
    townHallLevel: number;
    expLevel: number;
    trophies: number;
    bestTrophies: number;
    warStars: number;
    attackWins: number;
    defenseWins: number;
    builderHallLevel?: number;
    builderBaseTrophies?: number;
    bestBuilderBaseTrophies?: number;
    role?: string;
    warPreference?: string;
    donations: number;
    donationsReceived: number;
    clanCapitalContributions?: number;
    clan?: { tag: string; name: string; clanLevel: number; badgeUrls: IconUrls };
    leagueTier?: { name: string; iconUrls?: IconUrls };
    builderBaseLeague?: { name: string };
    labels?: { name: string; iconUrls: IconUrls }[];
    achievements: Achievement[];
    troops: Unit[];
    heroes: Hero[];
    heroEquipment: Unit[];
    spells: Unit[];
}

export async function getPlayer(): Promise<Player | null> {
    const token = getSecret("COC_API_TOKEN");
    if (!token) {
        console.warn("[coc] COC_API_TOKEN not set; Games page will show the profile link only.");
        return null;
    }
    try {
        const res = await fetch(`${API_BASE}/players/${encodeURIComponent(PLAYER_TAG)}`, {
            headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) {
            console.warn(`[coc] API returned ${res.status}; Games page will show the profile link only.`);
            return null;
        }
        return (await res.json()) as Player;
    } catch (err) {
        console.warn("[coc] API request failed; Games page will show the profile link only.", err);
        return null;
    }
}

const SIEGE = new Set([
    "Wall Wrecker", "Battle Blimp", "Stone Slammer", "Siege Barracks",
    "Log Launcher", "Flame Flinger", "Battle Drill", "Troop Launcher",
]);
const PETS = new Set([
    "L.A.S.S.I", "Mighty Yak", "Electro Owl", "Unicorn", "Phoenix", "Poison Lizard",
    "Diggy", "Frosty", "Spirit Fox", "Angry Jelly", "Sneezy", "Greedy Raven",
]);
const SUPER = new Set(["Sneaky Goblin", "Rocket Balloon", "Inferno Dragon", "Ice Hound"]);

const isSuper = (name: string) => name.startsWith("Super ") || SUPER.has(name);

export function groupTroops(troops: Unit[]) {
    const home = troops.filter(t => t.village === "home");
    return {
        troops: home.filter(t => !SIEGE.has(t.name) && !PETS.has(t.name) && !isSuper(t.name)),
        siege: home.filter(t => SIEGE.has(t.name)),
        pets: home.filter(t => PETS.has(t.name)),
        superTroops: home.filter(t => isSuper(t.name)).map(t => t.name),
        builder: troops.filter(t => t.village === "builderBase"),
    };
}

export const fmt = (n: number | undefined) => (n ?? 0).toLocaleString("en-US");
