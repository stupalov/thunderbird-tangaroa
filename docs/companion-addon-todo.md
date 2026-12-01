# Companion add-on: to do

A planned MailExtension that goes with the Tangaroa theme and adds the Postbox header features a theme cannot add (a theme can only restyle what Thunderbird draws). It has no name or repository yet. More features will move here from other add-ons.

## Unsubscribe link next to the sender

Postbox shows an "unsubscribe" link right after the sender's name in the From row, when the message allows it.

- Source: the message's `List-Unsubscribe` header (RFC 2369), and `List-Unsubscribe-Post` (RFC 8058) when present.
- Show the link only when the header has a usable `https:` or `mailto:` URI; prefer `https:`.
- Clicking opens the `https:` URL in the browser, or a `mailto:` address as a compose window. Nothing is sent automatically: no one-click POST without the user's action.
- Thunderbird 161 has only a hidden pref, `mailnews.headers.showListUnsubscribe` (default false). It adds a separate "List-Unsubscribe" header row with the raw URLs, not a link in the From row.
- Should be an option (on/off), like the other header additions.

## Folder label on the subject row (candidate to move here)

AccountPane PR stupalov/thunderbird-account-pane#22 (open, not merged as of 2026-12-01) shows the folder name at the right end of the subject row, with "account - folder" as its tooltip, as Postbox does. It is a header feature, not part of the account list, so it may move into this add-on instead of shipping in AccountPane.
