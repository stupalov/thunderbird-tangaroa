import { test } from "node:test";
import assert from "node:assert/strict";
import { readManifest, readStylesheet } from "./helpers.mjs";

test("stylesheet declares a default for every mapped variable and uses only declared variables", () => {
  const css = readStylesheet(); const m = readManifest();
  const declared = new Set([...css.matchAll(/--tg-[a-z0-9-]+(?=\s*:)/g)].map(x => x[0]));
  for (const v of Object.values(m.theme_experiment.colors)) assert.ok(declared.has(v), v + " has no :root default");
  for (const [, v] of css.matchAll(/var\((--tg-[a-z0-9-]+)/g)) assert.ok(declared.has(v), v + " used but never declared");
});
test("stylesheet carries no userChrome leftovers", () => {
  const css = readStylesheet();
  assert.doesNotMatch(css, /--pb-/); assert.doesNotMatch(css, /@-moz-document/); assert.doesNotMatch(css, /@import/);
});
test("stylesheet styles both table rows and cards and never forces row height", () => {
  const css = readStylesheet();
  assert.match(css, /tr\.table-layout/); assert.match(css, /tr\.card-layout/);
  assert.doesNotMatch(css, /#threadTree[^{]*\{[^}]*\bheight\s*:/);
  assert.doesNotMatch(css, /--list-item-min-height\s*:\s*\d/, "folder rows keep Thunderbird's height");
});
test("stylesheet sets the sidebar variables AccountPane reads", () => {
  const css = readStylesheet();
  for (const v of ["--sidebar-background", "--sidebar-color", "--treeitem-background-active", "--list-container-background-selected-focused", "--folderpane-unread-count-background", "--folderpane-unread-count-text"]) assert.match(css, new RegExp(v + "\\s*:"));
});
test("folder tree scrollbar has a translucent thumb on a transparent track", () => {
  const css = readStylesheet();
  assert.match(css, /#folderTree\s*\{[^}]*scrollbar-color\s*:\s*var\(--tg-sidebar-scrollbar-thumb\)\s+transparent/);
});
test("stylesheet :root defaults equal the manifest's light colours", () => {
  const css = readStylesheet(); const m = readManifest();
  const block = css.match(/(?:^|\n):root\s*\{([^}]*)\}/)[1];
  const defaults = Object.fromEntries([...block.matchAll(/(--tg-[a-z0-9-]+)\s*:\s*([^;]+);/g)].map(x => [x[1], x[2].trim()]));
  for (const [key, v] of Object.entries(m.theme_experiment.colors)) assert.equal(defaults[v], m.theme.colors[key], v + " default differs from theme.colors." + key);
});
test("typography :root rule is scoped to the mail documents", () => {
  const css = readStylesheet();
  assert.match(css, /:root:is\(:has\(#tabmail\)/);
  assert.doesNotMatch(css, /:root\s*\{[^}]*(?<![\w-])font-size\s*:/, "an unscoped :root block sets font-size");
});
test("every mapped variable is used inside var() in the stylesheet", () => {
  const css = readStylesheet(); const m = readManifest();
  const used = new Set([...css.matchAll(/var\((--tg-[a-z0-9-]+)/g)].map(x => x[1]));
  for (const v of Object.values(m.theme_experiment.colors)) assert.ok(used.has(v), v + " is mapped but never used");
});

test("stylesheet targets elements that exist in Thunderbird 140 ESR and 159", () => {
  const css = readStylesheet();
  for (const gone of ["#threadPaneHeader ", "#threadPaneHeader,", "#threadPaneHeader:", "#quickFilterBar", ".thread-card-last-row", "#header-splitter"]) {
    assert.ok(!css.includes(gone), `${gone} matches nothing in Thunderbird`);
  }
  for (const present of ["#threadPaneHeaderBar", "#quick-filter-bar", ".thread-card-row :is(.sender, .date)"]) {
    assert.ok(css.includes(present), present);
  }
});
test("message header is a Postbox card with a quiet remote content bar", () => {
  const css = readStylesheet();
  assert.match(css, /#messageHeader > #headerSubjectSecurityContainer\s*\{[^}]*order\s*:\s*-1/);
  assert.match(css, /#mail-notification-top\s*\{[^}]*background-color\s*:\s*var\(--tg-bg-primary\)/);
  assert.match(css, /notification-message:is\(\[value="remoteContent"\], \[type="info"\]\)\s*\{[^}]*--message-bar-background-color\s*:\s*var\(--tg-bg-secondary\)/);
  assert.doesNotMatch(css, /\[type="(warning|critical|error)"\][^{]*\{[^}]*--message-bar-background-color/, "junk and error bars keep their colours");
});
test("message subject fills its row and never shows a scrollbar", () => {
  const css = readStylesheet();
  assert.match(css, /#messageHeader #expandedsubjectBox\s*\{[^}]*flex\s*:\s*1 1 auto[^}]*overflow-y\s*:\s*hidden/);
});
test("subject has no label and the quiet bar is one slim line", () => {
  const css = readStylesheet();
  assert.match(css, /#messageHeader #expandedsubjectLabel\s*\{\s*display\s*:\s*none/);
  assert.match(css, /notification-message:is\(\[value="remoteContent"\], \[type="info"\]\)\s*\{[^}]*--message-bar-text-container-padding-block\s*:\s*9px/);
  assert.match(css, /notification-message:is\(\[value="remoteContent"\], \[type="info"\]\)\s*\{[^}]*--message-bar-container-min-height\s*:\s*34px/);
});
test("address book: the contact editor follows the page text, the navy books pane its own", () => {
  const css = readStylesheet();
  assert.match(css, /(?:^|\n)vcard-edit\s*\{\s*color\s*:\s*inherit\s*!important/, "the editor would take the light sidebar text on a white page");
  assert.match(css, /#booksPane\s*\{[^}]*--ab-icons-color\s*:\s*currentColor\s*!important/);
  assert.match(css, /#booksPane \.button-flat\s*\{\s*color\s*:\s*inherit\s*!important/);
});
test("calendar, tasks and chat: no sidebar text colour on light surfaces", () => {
  const css = readStylesheet();
  const block = css.match(/\ncalendar-minimonth, #calendar-task-tree\s*\{([^}]*)\}/)?.[1] ?? "";
  // 140 ESR reads --sidebar-text-color where later versions read --sidebar-color.
  for (const v of ["--sidebar-color", "--sidebar-text-color"]) assert.match(block, new RegExp(v + "\\s*:\\s*var\\(--layout-color-1\\)\\s*!important"), v);
  assert.match(css, /#sideButtonsBottom \.button-flat\s*\{\s*color\s*:\s*inherit\s*!important/);
  assert.match(css, /\.im-placeholder-button-box > button\s*\{\s*color\s*:\s*var\(--button-text-color\)\s*!important/);
});
test("folder pane: the header and mode buttons take the navy pane's text colour", () => {
  const css = readStylesheet();
  assert.match(css, /#folderPaneHeaderBar \.button-flat, #folderTree \.mode-button\s*\{\s*color\s*:\s*inherit\s*!important/);
});
