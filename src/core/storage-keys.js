/**
 * NM-79 Retro Calculator: storage keys.
 *
 * Every key the app saves in the browser, in one place. The site shares its origin
 * (nitzanm23.github.io) with my other projects, so each key starts with the project name and ends
 * with a version, following the name:key:version convention. Bump v1 if a saved shape changes.
 */

export const STORAGE_KEYS = {
  settings: "nm-79:settings:v1",
  memory: "nm-79:memory:v1",
  tape: "nm-79:tape:v1",
};
