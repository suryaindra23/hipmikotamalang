/*
 * Exposes the shared data modules on window for the browser scripts
 * (game.js and the page scripts read them as globals).
 * Imported first in every page entry so the globals exist before other scripts run.
 */
import { CHARACTERS, renderAvatar, avatarSVG } from "../data/characters.js";
import { SCENARIOS } from "../data/scenarios.js";
import { GUIDES } from "../data/guides.js";
import * as AGE_VOICE from "../data/age-voice.js";

window.ASSET_BASE = import.meta.env.BASE_URL.endsWith("/") ? import.meta.env.BASE_URL : import.meta.env.BASE_URL + "/";
window.CHARACTERS = CHARACTERS;
window.SCENARIOS = SCENARIOS;
window.GUIDES = GUIDES;
window.AGE_VOICE = AGE_VOICE;
window.renderAvatar = renderAvatar;
window.avatarSVG = avatarSVG;
