# Changelog

User-facing changes, newest first.

## 0.2.12

- Folder pane, light variant: the Get Messages and folder pane options buttons above the folders are light on the navy pane instead of black. So are the buttons next to the names of the folder modes, shown when more than one mode is on.

## 0.2.11

- Address book, light variant: the labels and fields are readable when you edit a contact. Thunderbird gives the contact editor the sidebar's text colour, which is near-white in this theme, on a white page.
- Address book, light variant: the address book icons, the Import button and the buttons for a new address book and a new list are light on the navy pane instead of black.
- Tasks, light variant: the task list is readable. Tasks that were not overdue were near-white on white, together with their checkboxes.
- Calendar, light variant: the month, year, arrows and weekday names of the mini-month are visible, also in the date pickers of the event window; so are "Add Calendar…" and the refresh button at the bottom of the sidebar.
- Chat, light variant: the button on the start screen ("Get started", "Show chat status") is readable.

## 0.2.10

- Thunderbird 163 is supported: `strict_max_version` is now `163.*`. Thunderbird 163 is still in beta and is admitted ahead of its release: the elements the theme styles are unchanged from 162. No change to how the theme looks.
- The theme file no longer contains `preview.png`. The add-on catalogue's review flagged it as an unused file (nothing in `manifest.json` refers to it) and will reject the next version that still has it. Thunderbird read it for the theme's card in Add-ons and Themes; without it the card shows no custom preview when the theme is installed from a file.

## 0.2.9

- The message subject has no "Subject" label when Thunderbird shows the label column: it is the title on the grey strip, as in Postbox.
- The remote content bar is one slim line (34 px instead of 48 px); its button no longer adds height. Junk and error bars are unchanged.

## 0.2.8

- Thunderbird 160, 161 and 162 are supported: `strict_max_version` is now `162.*`. Thunderbird 160 and later refused to install 0.2.7 and earlier from a file. Thunderbird 162 is still in beta and is admitted ahead of its release.
- The message header follows Postbox: the subject sits on the grey strip above a card that holds the From/To rows, the notification bar and the message body.
- The remote content bar ("Thunderbird has blocked remote content") and other neutral notices are a quiet inset strip in the card instead of a yellow banner; the button reads as a text link. Junk and error bars keep their colours.
- The message subject fills its row. Thunderbird shrink-wrapped it and could show a scrollbar beside it when macOS shows scrollbars always; the scrollbar took width and pushed the last word (often an emoji) to a second line. Long subjects still stop at three lines with an ellipsis.

## 0.2.7

- The message list header bar and the quick filter bar now use the theme's secondary background (`#E5E9F2` light, `#1A2838` dark) instead of Thunderbird's toolbar colour; in the light variant the header bar becomes lighter.
- In card view the sender and date use the secondary text colour, so the subject stands out.
- The rules for these three places named elements that do not exist in Thunderbird (140 ESR to 159) and had no effect; they now use the real names. An unused splitter rule was removed.

## 0.2.6

- Support Thunderbird 159: `strict_max_version` is now `159.*`. The stylesheet and colours are unchanged.

## 0.2.5

- The folder pane scrollbar matches the navy sidebar, as in Postbox: a translucent light thumb with no track, instead of the pale native track the light variant showed.

## 0.2.4

- Support Thunderbird 140 ESR and Betterbird 140: `strict_min_version` is now `140.0` (maximum stays `158.*`). The stylesheet and colours are unchanged; both were checked on Windows 11 in light and dark mode.

## 0.2.3

- Set `strict_max_version` to `158.*`: the add-on catalogue requires an explicit maximum for theme experiments. Each new Thunderbird release will need a theme update (or a compatibility edit in the catalogue).

## 0.2.2

- Remove the explicit `strict_max_version` from the manifest (the catalogue validator rejects `*`); superseded by 0.2.3.

## 0.2.1

- Add a preview image for the Themes list of the Add-ons Manager.

## 0.2.0

- The kit becomes an installable static Thunderbird theme with a `theme_experiment` stylesheet; install it from an `.xpi` file instead of copying files into the profile.
- Adds a dark variant based on Postbox Midnight with Tangaroa's key colours.
- The theme follows the system colour scheme.
- No manual profile settings are needed: `user.js`, `userChrome.css` and `userContent.css` are no longer used.
- Known limitation: the body of an open message in the dark variant keeps Thunderbird's dark-reader grey; message content cannot be themed.
- Migration: delete `chrome/userChrome.css`, `chrome/userContent.css`, `chrome/postbird/`, `user.js` and `user.js.applied` from the profile before installing the theme. Deleting the files does not undo the preferences the 0.1 `user.js` saved into `prefs.js` (UI font size and density, list view, pane layout, toolbar button style, legacy stylesheets, font families and sizes); they are harmless and can be reset in the Config Editor.

## 0.1.0

- First release of the Thunderbird Tangaroa kit: Postbox-like Tangaroa appearance for Thunderbird on macOS, adapted from Postbird.
- Checked with Thunderbird 157.0.1 and 158.0 on macOS 27 (Apple Silicon).
- Repository renamed from postbird-tangaroa to thunderbird-tangaroa; README available in English and Russian.
