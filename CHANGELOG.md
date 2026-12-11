# Changelog

## 0.5.5

- Fixed: with Claude Code's new look, the tool box stayed grey around your coloured rows. Your colours now win over the new look's own.

## 0.5.4

- Works with Claude Code 2.1.345.
- Fixed: your styles did not show when Claude Code's new look is turned on. They now reach both the classic and the new look.

## 0.5.3

- VS Code's own chat panel now gets the separate Khmer size too, using the same resized Khmer font as the terminal. Your English font and size already reached it.
- The "close and reopen" message now names the editor you are using, instead of always saying Antigravity.

## 0.5.2

- Works with Claude Code 2.1.311.
- Fixed: *Tool description* colour did not reach the file name next to a tool, which newer Claude Code colours on its own.
- *Link* now also styles the plain-text links in question option previews.

## 0.5.1

- Fixed: the OUT output area of the tool box kept Claude Code's own background. *IN / OUT content* now has a Background box that also colours the OUT output, and presets fill it to match the tool box.

## 0.5.0

- Style the **tool box**: tool name (e.g. Bash), tool description, box background and border, IN / OUT labels and their content. Presets colour it too.
- Every row now shows the exact preview text it styles in brackets, e.g. *Tool name (Bash)*, and rows are grouped into *Claude's reply* and *Tool box*.
- Hovering or editing a row outlines that part of the preview.
- Renamed *Italic text* to *Italic* and *Code snippet* to *Inline code* to match the preview. Saved settings are unchanged.

## 0.4.0

- New **Preset** menu: fill every colour from Dracula, Catppuccin Latte / Frappé / Macchiato / Mocha, Nord, Gruvbox Dark / Light, One Dark or Tokyo Night / Storm / Day.
- Presets change only colours; fonts, sizes and other styles are kept.
- Light presets are marked "For light editor themes".

## 0.3.1

- First public release on the VS Code Marketplace and Open VSX.
- Separate English and Khmer fonts and sizes for Claude Code chat and the terminal.
- Styles for every chat item: text, headings 1–6, bold, italic, crossed-out, link, inline code, code block, list, bullet, quote, table header, table cell and divider.
- Settings page with live preview.
- Styles are restored automatically after Claude Code updates.
- `Claude Style: Remove My Styles` restores your previous settings.
