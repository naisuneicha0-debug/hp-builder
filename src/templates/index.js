// Each template lives in its own file (template layout + its sample data).
// To add a new template: create templates/<id>.js exporting `template` and
// `sample`, then add it to this list.
import * as hero from "./hero.js";
import * as profile from "./profile.js";
import * as gallery from "./gallery.js";
import * as notice from "./notice.js";
import * as apple from "./apple.js";
import * as lens from "./lens.js";
import * as circleWipe from "./circleWipe.js";

const modules = [hero, profile, gallery, notice, apple, lens, circleWipe];

export const TEMPLATES = modules.map((m) => m.template);
export const SAMPLE_DATA = Object.fromEntries(modules.map((m) => [m.template.id, m.sample]));
