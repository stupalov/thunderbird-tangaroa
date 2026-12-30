# Testing journal

Checks use fictional profiles only; no real mail data is recorded here.

## 0.2.0 spike (2026-10-20, Thunderbird 158.0, Windows 11 VM, fictional profile)

- The `theme_experiment` stylesheet is applied inside `about:3pane` and `about:message`: sampled folder pane #1E2D3F, list #F9FAFC, no fallback colour visible.
- `dark_theme` switches live with the Windows colour scheme without a restart: toolbar #C5D0DD / #1A2838, list #F9FAFC / #16222F.

Notes:

- The `frame` colour did not show at the window top.
- An `outline` on `#messageHeader` was clipped.

## 0.2.0 native checks

### Windows 11, light mode

Thunderbird 158.0, Windows light mode, `tangaroa-0.2.0.xpi`, Thunderbird defaults, AccountPane 0.1.9 active. Captures are kept outside Git.

How this check was run:

- Profile prep: `chrome` renamed to `chrome.off`, `user.js` removed, kit prefs (font, density, list view, pane config, button style, legacy stylesheets, active theme id) removed from `prefs.js`.
- Windows light mode confirmed (`AppsUseLightTheme` and `SystemUsesLightTheme` = 1).
- Install by keyboard: Tools, Add-ons and Themes, gear button, Install Add-on From File..., path, Alt+A to confirm, Alt+O on the "was added" notice. The theme was enabled immediately.
- Display-menu gotcha: in the message list display menu, pressing Up from nothing wraps to "Hide Message List Header". It was hidden by mistake once and restored via View, Layout.

Results:

- Matches the Postbox Tangaroa reference: navy sidebar (#1E2D3F), orange unread badge, light list, light message header (readable), blue tab line, cards and table views both themed.
- Selection: a focused selection is the Tangaroa `#55ADF8` (Postbox's own `--selector`) with light text. The reference image shows unfocused (muted) selections; unfocused selections in the captures are pale blue-grey like the reference. The difference is focus state, not a theme defect.
- Table view (`02b`, `02c`): at the default narrow pane width the columns are truncated ("Sub", "Corr..."); this is pane width, not the theme.
- Quick filter bar (`05-light-quickfilter-table.png`): the bar opens with the filter field and button themed in the light palette; nothing beyond that was checked.
- AccountPane list renders correctly with All Accounts collapsed and expanded (`04-light-accountpane.png`).

Known differences (structural, not theme):

- The test profile shows no labelled unified toolbar (only the search row), so the toolbar gradient and button labels were not compared.
- Thunderbird has no Postbox attributes/favorites column.

Not covered: hover states.

### Windows 11, dark mode

Thunderbird 158.0, Windows dark mode, `tangaroa-0.2.0.xpi`, AccountPane 0.1.9 active, same profile as the light check. Captures (`05`-`15`) are kept outside Git.

How this check was run:

- Dark mode switched live: `AppsUseLightTheme` and `SystemUsesLightTheme` = 0 under the user's `Personalize` key. Thunderbird swapped from `theme` to `dark_theme` within seconds, without a restart.
- No manual settings: the profile has no `user.js` and no `chrome` folder; `prefs.js` has no density, font size, list view or colour-scheme prefs. The only theme prefs are `extensions.activeThemeID` and `browser.theme.content-theme`/`toolbar-theme`, which Thunderbird writes itself when the theme changes. Captures use the default density, font size and cards view.
- Reinstall gotcha: reinstalling the XPI with the same id updates the manifest colours live, but the `theme_experiment` stylesheet stays cached until Thunderbird restarts. After a CSS change, restart Thunderbird before taking captures.
- Pixel colours were read from the captures; contrast is WCAG 2 with rgba text composited over its background.

Matches the Postbox Midnight roles:

- Every neutral surface is Tangaroa navy (hue 211-214°): toolbar gradient `#253649` to `#1A2838` (lightest), sidebar `#1E2D3F`, message header, thread header, status bar and menus `#1A2838`, list `#16222F` (darkest), inactive tabs `#172330`, selected tab `#1E2D3F`.
- Key colours are unchanged: focused selection `#55ADF8`, orange badge `#dd491a`, sidebar `#1E2D3F`, list `#16222F`.
- Unfocused selections use Midnight's alphas: list `rgba(255,255,255,0.2)`, which shows as `#454F59`, the muted blue-grey from the reference; sidebar 0.1.
- Text uses Midnight's alphas: primary 0.95 white, secondary 0.7 white.

Contrast (text on its own background):

| Pair | Ratio |
| --- | --- |
| List text / `#16222F` | 14.6 |
| List secondary (sender, date) / `#16222F` | 8.5 |
| Unfocused selected card, primary / secondary | 7.8 / 5.1 |
| Thread header, message header labels, status bar / `#1A2838` | 8.0 |
| Message header text / `#1A2838` | 13.6 |
| Sidebar text / secondary on `#1E2D3F` | 13.4 / 7.6 |
| Toolbar text / `#253649` | 11.3 |
| Search field / focused search field | 8.4 / 7.5 |
| Tab text, inactive / selected | 14.5 / 12.8 |
| Menu and popup text / `#1A2838`; hovered item | 13.6 / 7.9 |
| Hovered list row | 8.5 |
| Focused selection, white / `#55ADF8` (key colour) | 2.4 |
| Badge, white / `#dd491a` (key colour) | 4.2 |

Changes made (dark palette, plus two stylesheet fixes):

- `tg_font_secondary`, `tg_font_secondary_sidebar`, `tab_background_text`, `icons`: `#8494A3` to `rgba(255,255,255,0.7)`. `#8494A3` measured 4.1 on an unfocused selected card, 4.5 on the sidebar and 4.0 on the frame; the Midnight alpha gives 5.1-8.5.
- `tg_selector_thread_inactive`: 0.08 to 0.2. At 0.08 an unfocused selected card was hard to tell from the list. `tg_selector_sidebar_inactive`: 0.12 to 0.1 (Midnight values). `tg_selector_inactive` was removed as unused.
- `toolbar_field` / `toolbar_field_focus`: `rgba(255,255,255,0.10/0.16)` to the opaque `#3B4A5B` / `#485666`, which are the same alphas pre-composited over the toolbar. Thunderbird raises a focused-field colour below 0.9 opacity to 0.9 and switches the text to black, so with the old values the focused global search field turned light grey (`#EAEBED`) with black text.
- Stylesheet, dark variant only: context menus ignore the theme's `popup` colours (toolkit `popup.css` sets `--panel-background-color: Menu` on non-arrow menupopups), so they were system grey `#222222`. They now use `--tg-bg-secondary` with `--tg-hover` for the hovered item. The light variant keeps the native menu (`#EDEDED`, checked in `13`).
- Stylesheet, both variants: the tab rules matched `[selected="true"]`, but Thunderbird sets a valueless `selected` attribute. Every tab, including the selected one, got the inactive colour. The rules now match `[selected]`: in dark mode the selected tab is `#1E2D3F` on `#172330`, in light mode `#CBD4E0` on `#B9C5D2` (checked in `14`).

Known differences:

- The message body is Thunderbird's native dark reader (`#18181B` for plain text; `#27272A` with no message selected), not navy. Theme stylesheets do not reach the content document. In the Midnight reference the body is white because that message is HTML.
- White text on the `#55ADF8` focused selection is 2.4:1, and white on the `#dd491a` badge is 4.2:1. Both are Tangaroa key colours, the same in the light variant and in Postbox; they were kept as the spec requires. Unfocused selections meet 4.5:1.
- The Spam folder icon (`--tg-icon-junk` `#55ADF8`) disappears on the focused `#55ADF8` folder selection. This happens in both variants.
- The page contents of the Add-ons Manager are native dark grey (a content page).

Not covered: table view in dark mode, the quick filter bar, compose and address book windows, hover states other than menu items.

Back to light mode: setting both values to 1 restored the light variant live (`12`); list `#F9FAFC`, sidebar `#1E2D3F`, message header `#E5E9F2`, search field `#FFFFFF`.

### Windows 11, switching away and removal

Thunderbird 158.0, test profile, Windows light mode, 2026-10-22, no restart at any point (captures kept locally, not in the repository).

- Switched from Tangaroa to the built-in Light theme in Add-ons Manager, Themes: the folder pane, thread pane, accent colours and message area returned to Thunderbird's default look at once; no navy or Tangaroa colours remained.
- Removed Tangaroa from its "..." menu (Remove, then confirmed the dialog): nothing changed, still the default look, no residue. The "has been removed" bar offers Undo.
- Reinstalled `tangaroa-0.2.0.xpi` from file: Tangaroa became active immediately.
- Dark mode, header toggle: with Windows dark and Tangaroa active, an opened HTML message shows a dark-reader switch at the right of the subject line in the message header, as the README says. Windows was switched back to light afterwards.
- Result: no restart is needed after switching away from Tangaroa or removing it.

### macOS 27, light and dark (user check)

Thunderbird 158.0, the user's working profile with AccountPane 0.1.9, `tangaroa-0.2.0.xpi` installed through Add-ons and Themes, 2026-10-22. The 0.1 kit was moved out of the profile (`chrome` folder renamed) and Thunderbird restarted once.

- Light system appearance: the theme reproduces the previous kit's look; no issues reported.
- Dark system appearance: the interface switches to the dark variant without a restart; no issues reported except the message body.
- Decision: the body of an open message is painted by Thunderbird's dark reader (`html { background: --color-gray-90 }` inside the message document, `#18181B`). A theme stylesheet does not reach message content, and a helper extension (`messageDisplayScripts`) was rejected as out of scope. Recorded as a known limitation in the README.
- Not covered: hover states, compose and address-book windows.

## 0.2.1 preview image (2026-10-24)

- `preview.png` (680×92, light half and dark half with a diagonal split) is packed at the XPI root; Thunderbird's installer picks it up as the theme preview.
- Checked by the user on macOS 27 with Thunderbird 158.0: after installing 0.2.1 over 0.2.0 the Tangaroa card in Add-ons and Themes → Themes shows the preview. Not checked on Windows.

## 0.2.4: Thunderbird 140 ESR and Betterbird 140 (2026-10-24)

Windows 11 VM, keyboard-only control, captures kept outside Git. The build differed from 0.2.4 only in the version string. It was installed through Add-ons and Themes, gear, Install Add-on From File…, in two disposable copies of the fictional test profile:

- Thunderbird 140.17.0esr (installer SHA-256 matches Mozilla's `SHA256SUMS`).
- Betterbird 140.13.0esr-bb25 (installer SHA-256 matches betterbird.eu's `sha256-140.txt`).

AccountPane 0.1.13 was active in both. Windows light and dark mode were switched through `AppsUseLightTheme` / `SystemUsesLightTheme`.

| Check | TB 140 ESR | Betterbird 140 |
|---|---|---|
| Install accepted with `strict_min_version` 140.0, theme enabled at once | pass | pass |
| Light: navy folder pane, light list, light message header, AccountPane rows | pass | pass |
| Dark: switches live without a restart; navy surfaces, dark list and header | pass | pass |
| Cards view | pass (light and dark) | pass (light and dark) |
| Table view | pass (light and dark) | pass (light and dark; Betterbird's default) |
| Message list display menu and account context menu use the theme colours | pass | pass |
| Unread badge on folders and AccountPane rows (orange) | pass | pass |

Same look as on Thunderbird 158. The known limitation is unchanged: in dark mode the message body uses Thunderbird's dark reader colour, with the header toggle for light content.

Betterbird's own defaults (classic layout with the message pane below the list, unread/total in the status bar) are styled without gaps.

Not covered: hover states, compose and address-book windows, and versions 141–156.


## 0.2.5: folder pane scrollbar (2026-10-25)

macOS 27, Thunderbird 158.0.1, the user's working profile with AccountPane active, light system appearance. Only the folder pane scrollbar was looked at; no mail content is recorded.

- Before: the native light-scheme scrollbar, a white track with a light grey thumb, stood out against the navy pane.
- After installing the build over 0.2.4 the old look stayed until Thunderbird was quit and restarted: reinstalling an unchanged version keeps the cached stylesheet.
- After the restart: no track, a rounded thumb about #606A77 on the navy pane, matching Postbox's folder pane scrollbar.
- Not covered: the dark variant, hover state, Windows.

## 0.2.6: Thunderbird 159 (2026-11-11)

macOS 27, Thunderbird 159.0 (build 20261026161902), a disposable profile with Local Folders and four generated messages. Thunderbird ran headless and was driven through Marionette; nothing was looked at in a visible window.

Static check: every selector and Thunderbird variable in `tangaroa.css`, and every manifest colour key, was compared with the chrome sources in the 159.0 `omni.ja`.

Run check (`tangaroa-0.2.6.xpi`, cards view, light and dark through `ui.systemUsesDarkTheme`):

- The add-on is reported compatible and becomes active; the window gets `lwtheme` and `lwt-tree`, plus `lwtheme-brighttext` in dark.
- Computed colours match the palette in both variants: toolbar gradient, tab strip and selected tab, spaces rail, folder pane `#1E2D3F` with the translucent scrollbar thumb, list `#F9FAFC` / `#16222F`, selected card, message header, status bar. The variant switches live.
- One full-window capture per variant shows the expected look; in dark the message body keeps the dark-reader colour (known limitation).

Found, unchanged from earlier versions and left as they are in 0.2.6:

- The rules for `#threadPaneHeader`, `#quickFilterBar`, `.thread-card-last-row` and `#header-splitter` match nothing in 159. The list header bar is `#threadPaneHeaderBar` and takes the toolbar colour (`#C5D0DD` in light instead of `#E5E9F2`), the quick filter bar is `#quick-filter-bar` and keeps Thunderbird's colours, and the card sender and date use the primary text colour.
- The console logs `Unrecognized theme property found: colors.sidebar_highlight_border`; the key is in the schema but Thunderbird drops it.
- From reading the sources only, not run: `font-size: 13px !important` on the root should win over the inline size Thunderbird's font size setting applies in the mail window.

Not covered: a visible window, table view, hover states, context menus, the working profile with AccountPane, Windows.

## 0.2.7: corrected selectors (2026-11-11)

Same setup as the 0.2.6 run: macOS 27, Thunderbird 159.0 headless through Marionette, disposable profile, cards view, quick filter bar open. `tangaroa-0.2.6.xpi` and `tangaroa-0.2.7.xpi` were captured one after the other in light and dark.

Element names were also compared with the comm-esr140 sources (`about3Pane.xhtml`, `threadPane.css`, `quickFilterBar.css`, `threadCard.css`): `#threadPaneHeaderBar`, `#quick-filter-bar` and `.thread-card-row` are the same in 140 ESR and 159.

| Element | 0.2.6 | 0.2.7 |
|---|---|---|
| List header bar, light | `#C5D0DD` | `#E5E9F2`, border `#D2D8E6` |
| List header bar, dark | `#1A2838` | `#1A2838`, border `#2C3B4E` |
| Quick filter bar | toolbar colour at 50% | `#E5E9F2` / `#1A2838` |
| Card sender and date | primary text colour | `#5E6C79` / white 0.7 |
| Card sender on a focused selection | `#F9FAFC` / `#FFFFFF` | `#E5E9F2` / `#E3F5FF` |

Not covered: a visible window, table view, Thunderbird 140 ESR and Betterbird at run time, hover states, checked quick filter buttons, Windows.

## 0.2.12: folder pane buttons (2026-12-30)

The Get Messages and folder pane options buttons, and the buttons next to the folder mode names, are flat buttons with the page's text colour on the navy folder pane: black on navy in the light variant. They now inherit the pane's colour. 26 automated tests pass. `tangaroa-0.2.12.xpi`: SHA-256 `0e86ea9db0818bb7947621dd404525adea5218a436e99cd836668a5bc9b5cfeb`.

macOS, Thunderbird 162.0, headless, disposable profiles:

| Element | 0.2.11 light | 0.2.12 light | 0.2.11 dark | 0.2.12 dark |
|---|---|---|---|---|
| Get Messages, folder pane options | 1.27 | 13.38 | 12.72 | 13.38 |
| Folder mode buttons (All, Unread and Favorite on) | 1.27 | 13.38 | 12.72 | 13.38 |

The sweep of 0.2.11 missed this because its icon check did not work: it relied on `-moz-context-properties`, which `getComputedStyle` returns empty. It was corrected to take every element that shows an SVG image and repeated for 0.2.11, 0.2.12 and the default theme, about 760 icons in each variant. Between 0.2.11 and 0.2.12 only the two header buttons changed. The icons still below 2.2 are faint in the default theme as well (the stars, spam and read marks of unmarked messages, two calendar menu icons, the offline status in the chat accounts window).

Not covered: a visible window, Windows, 140 ESR at run time (its source has the same buttons and classes).

## 0.2.11: text on the wrong background (2026-12-30)

Reported by a user: when a contact is edited, the labels and fields are white on white until the text is selected.

macOS 27, Thunderbird 162.0 headless through Marionette, a disposable profile with one fictional contact that has every kind of field. `tangaroa-0.2.10.xpi` and `tangaroa-0.2.11.xpi` were measured side by side, light and dark through `ui.systemUsesDarkTheme`.

- Cause: Thunderbird's `vcard.css` sets `vcard-edit { color: var(--sidebar-color) }` (`--sidebar-text-color` in 140 ESR), but the editor sits on the page background. The theme's `sidebar_text` is `#F9FAFC` for the navy sidebar. The rule is also in the 140 ESR, beta and trunk sources.
- Found next to it: the books pane is navy, while its icons use `--layout-color-0` and its flat buttons the button text colour, both dark in the light variant.

Contrast against the background:

| Element | 0.2.10 light | 0.2.11 light | 0.2.10 dark | 0.2.11 dark |
|---|---|---|---|---|
| Contact editor labels | 1.04 | 21 | 16.96 | 17.72 |
| Contact editor fields, lowest of 41 | 1.04 | 13.96 | 7.03 | 7.03 |
| Address book icons, not selected | 1.5 | 13.38 | 13.98 | 13.38 |
| Import button, also hovered | 1.27 | 13.38 | 12.72 | 13.38 |

Left as they are: the accent-coloured "Add …" links and the New Contact and Save buttons, 2.3 to 2.4 in the light variant.

The account settings use the same contact editor, but that page does not load the theme (no `lightweightthemes` attribute), so it is not affected.

### Other windows

About 30 windows and tabs were then opened with sample data (messages, contacts, an event, tasks, a filter, an offline chat account), and the contrast of their text was measured (the icon check of this run did not work, see 0.2.12), with the default theme for comparison. XUL trees hide their cell text from such a scan; their text colour was compared with the tree's background, and the task list was also looked at in captures. The same mismatch was found in four more places, in the light variant only:

| Element | Before, light | 0.2.11 light | 0.2.11 dark |
|---|---|---|---|
| Task list, tasks that are not overdue, and checkboxes | 1.04 | 17.72 | 16.1 |
| Mini-month (also in date pickers): month and year | 1.21 | 13.96 | 4.4 |
| Mini-month: weekday names | 1.0 | 16.97 | 9.5 |
| "Add Calendar…" and refresh in the calendar sidebar | 1.27 | 13.38 | 13.38 |
| Button on the chat start screen | 1.21 | 13.96 | 7.03 |

Left as they are: Thunderbird's own dimmed text (days of other months, week numbers, disabled items) and the unselected radio buttons of the task filter, which are faint on the navy sidebar; their labels are readable.

Thunderbird versions on this date: 162.0 is the release and 163.0b4 the beta, so `strict_max_version` stays `163.*`. The mini-month and task view stylesheets on the beta and trunk branches are identical to 162.0.

Not covered: a visible window, Windows, 140 ESR and 153 ESR at run time (the rules behind these fixes were compared in the 140 ESR source), an open chat conversation, some calendar and OpenPGP dialogs.

## 0.2.10: Thunderbird 163 (2026-12-13)

Compatibility only: `strict_max_version` `162.*` → `163.*`. The stylesheet is byte-identical to 0.2.9; besides `preview.png` (removed at the catalogue reviewer's request), only the version and the maximum differ in the theme file.

- Thunderbird 162.0 (release): 0.2.9 from the catalogue is installed and active in the maintainer's working profile on macOS; 0.2.10 carries the same stylesheet. 0.2.10 itself was not run.
- Thunderbird 163.0b2 (beta), source only: `aboutMessage.xhtml`, `about3Pane.xhtml`, `messenger.xhtml` and the 37 files they include were fetched from `hg.mozilla.org` (`comm-release` `THUNDERBIRD_162_0_RELEASE`, `comm-beta` `THUNDERBIRD_163_0b2_RELEASE`). Every id the stylesheet uses (30) is defined in both. The only markup changes are in `messenger.xhtml` (the in-app notification and account hub templates replaced by `tb-banner`), the menu bar and the command set (the "download starred" item removed); none is styled by the theme. Thunderbird's own stylesheets and the classes the theme uses were not compared.

## 0.2.9: no Subject label, slim remote content bar (2026-12-01)

macOS, Thunderbird 161.0, headless and driven through Marionette. The profile was set up like the user's: classic layout (`mail.pane_config.dynamic=0`), classic scrollbars (`ui.useOverlayScrollbars=0`), window 2000×1080, label column shown, with AccountPane, DisplayMailUserAgent and DKIM Verifier in the profile; DKIM Verifier stayed disabled there. The message is an HTML newsletter with a remote image and the subject "✈️ Chelsea–Liverpool maçını Londra'da izlemeye ve uçak bileti kazanmaya ne dersin? ⚽", shown in the 3-pane preview.

- `#expandedsubjectLabel` has no box; the subject starts at the strip's inset.
- The remote content bar: `notification-message` 48 → 34 px, `#mail-notification-top` 60 → 46 px; the Preferences button is 23 px with no block margin; the close button and the chevron stay.
- A first build at 28 px was tried by the user in their working Thunderbird 161 and found unnaturally narrow; 34 px is the release value.
- The subject stays on one line, `#expandedsubjectBox` fills the row (1637 of 1720 px), no scrollbar.
- Without Tangaroa, with the default theme: Thunderbird's own header and yellow bar, as expected.

The subject wrapping the user still saw on 0.2.8 was a stale stylesheet: their Thunderbird had been running since before the fixed 0.2.8 was installed over the first 0.2.8 build of the same version. Installing a build with the same version needs a restart.

Not covered: a visible window, dark mode for the new bar height, Thunderbird 140 ESR, Windows and Linux.

## 0.2.8: Postbox message header, Thunderbird 160–162 (2026-11-30)

macOS, Thunderbird 161.0, a disposable profile with Local Folders and one generated HTML message with a remote image and a Cc row. Thunderbird ran headless and was driven through Marionette, `extensions.strictCompatibility` at its default.

- `tangaroa-0.2.8.xpi` (`strict_max_version` `162.*`) is reported compatible and becomes active on 161.0. 0.2.7 (`159.*`) cannot be installed on 161 from a file.
- Element names in the 161.0 `omni.ja`: `#messageHeader` is a grid whose children are `#headerSenderToolbarContainer`, the `.message-header-row` rows (with `#headerSubjectSecurityContainer`) and `#extraHeadersArea`; `#singleMessage`, `#mail-notification-top` and `#messagepane` are siblings in `#messagepanebox`. The remote content bar is a `notification-message` with `value="remoteContent"` and `type="warning"`; its button is light DOM, its container and close button are in the shadow root.
- Captured: the message in a tab and in the 3-pane preview; light and dark; with the remote content bar, without it, and with three bars stacked (remote content, junk, read receipt); a 700 px wide window where the subject wraps.
- Result: the subject sits on the `#E5E9F2` / `#1A2838` strip; the header rows, the bar and the body form one card in `#F9FAFC` / `#16222F`; the remote content and read-receipt bars are `#E5E9F2` / `#1A2838` strips with secondary text; the junk bar stays yellow.
- The user installed 0.2.8 in their working Thunderbird 161 on macOS and confirmed the header.

Not reachable from a theme: the faint shadow and padding of the bar's shadow-DOM container (the shadow is clipped), the conversation view, and the message body.

Not covered: Thunderbird 162 at run time, 140 ESR and Betterbird at run time, Windows, hover states.

### Subject wrap, fixed before the release

Reported by the user on a first 0.2.8 build in their working Thunderbird 161 (macOS, scrollbars always shown): a short subject ending in an emoji wrapped in the middle of the window, with a scrollbar beside it.

- Cause, measured headless on 161.0 with the label column shown: `#expandedsubjectBox` is a shrink-wrapped flex item (299 px of a 1327 px row) with `overflow-y: auto`, and the emoji overflows its line box by 1 px (scroll height 25, client height 24). With classic scrollbars a scrollbar appears, takes width and wraps the last word. The headless run uses overlay scrollbars, so the scrollbar itself was not reproduced.
- Fix: the box fills the row (`flex: 1 1 auto`), `overflow-y: hidden`, `line-height: 1.4` and 1 px block padding. After it: the box is 1272 px wide, scroll height equals client height; a long subject in a 700 px window stops at three lines with an ellipsis.
