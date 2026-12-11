"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PREVIEW_TOOL_SCOPE = exports.PREVIEW_SCOPE = exports.KHMER_RANGE = exports.KHMER_ALIAS = void 0;
exports.khmerScale = khmerScale;
exports.chatFamilyList = chatFamilyList;
exports.buildCss = buildCss;
exports.buildClaudeCss = buildClaudeCss;
exports.previewSelectors = previewSelectors;
const styleConfig_1 = require("./styleConfig");
exports.KHMER_ALIAS = 'CCS Khmer';
exports.KHMER_RANGE = 'U+1780-17FF, U+19E0-19FF';
const same = (...tags) => ({ text: tags, box: tags });
// Claude Code's class names end in a build hash; match the fixed prefix
const cls = (prefix) => `[class*="${prefix}_"]`;
exports.PREVIEW_SCOPE = '#preview .md';
exports.PREVIEW_TOOL_SCOPE = '#preview';
// Selectors match what Claude Code renders inside its markdown container
const TARGETS = {
    text: same('p'),
    h1: same('h1'), h2: same('h2'), h3: same('h3'), h4: same('h4'), h5: same('h5'), h6: same('h6'),
    bold: same('strong', 'b'),
    italic: same('em', 'i'),
    strike: same('del', 's'),
    // Option previews draw links as plain text spans instead of a tags
    link: same('a', cls('textLink')),
    code: { ...same(':not(pre) > code'), border: { selectors: [':not(pre) > code'], kind: 'box' } },
    codeBlock: { text: ['pre code'], box: ['pre'], border: { selectors: ['pre'], kind: 'box' } },
    list: same('li'),
    bullet: { text: ['li::marker'], box: [] },
    quote: { ...same('blockquote'), border: { selectors: ['blockquote'], kind: 'left' } },
    tableHeader: { ...same('th'), border: { selectors: ['th'], kind: 'color' } },
    tableCell: { ...same('td'), border: { selectors: ['table', 'td'], kind: 'color' } },
    divider: { text: [], box: [], border: { selectors: ['hr'], kind: 'top' } },
    toolName: { text: [cls('toolNameText')], box: [], tool: true },
    // Claude Code colours the file link inside the description on its own
    toolDescription: {
        text: [cls('toolNameTextSecondary'), cls('toolNameTextSecondaryPlaintext'), `${cls('toolNameTextSecondary')} a`],
        box: [],
        tool: true,
    },
    toolBox: { text: [], box: [cls('toolBody')], border: { selectors: [cls('toolBody'), cls('toolBodyRow')], kind: 'color' }, tool: true },
    toolLabel: { text: [cls('toolBodyRowLabel')], box: [], tool: true, fullOpacity: true },
    toolContent: {
        text: [cls('toolBodyRowContent'), `${cls('toolBodyRowContent')} pre`, `${cls('toolBodyRowContent')} code`],
        // OUT is drawn in an inner result box with its own code background
        box: [cls('toolBodyRowContent'), `${cls('toolBodyRowContent')} ${cls('toolResult')}`],
        tool: true,
    },
};
function khmerScale(cfg) {
    return cfg.khmerSize / cfg.englishSize;
}
// The alias only exists where our css is injected (Claude Code). VS Code's own
// chat skips it, so a resized copy of the Khmer font gives Khmer its size there.
function chatFamilyList(cfg, primary = cfg.englishFont, resizedKhmer) {
    const resized = resizedKhmer ? `'${resizedKhmer}', ` : '';
    return `'${primary}', '${exports.KHMER_ALIAS}', ${resized}'${cfg.khmerFont}', monospace`;
}
function textLines(style, cfg) {
    const lines = [];
    if (style.font) {
        lines.push(`font-family: ${chatFamilyList(cfg, style.font)};`);
    }
    if (style.size !== undefined) {
        lines.push(`font-size: ${style.size}px;`);
    }
    if (style.color) {
        lines.push(`color: ${style.color};`);
    }
    if (style.weight) {
        lines.push(`font-weight: ${style.weight};`);
    }
    if (style.italic !== undefined) {
        lines.push(`font-style: ${style.italic ? 'italic' : 'normal'};`);
    }
    if (style.underline !== undefined) {
        lines.push(`text-decoration: ${style.underline ? 'underline' : 'none'};`);
    }
    return lines;
}
function borderLines(color, kind) {
    switch (kind) {
        case 'box':
            return [`border: 1px solid ${color};`];
        case 'color':
            return [`border-color: ${color};`];
        case 'left':
            return [`border-left: 3px solid ${color};`, 'padding-left: 10px;', 'margin-left: 0;'];
        case 'top':
            return ['border: none;', `border-top: 1px solid ${color};`];
    }
}
function rule(scope, tags, lines) {
    if (!tags.length || !lines.length) {
        return undefined;
    }
    const selector = tags.map((tag) => (scope ? `${scope} ${tag}` : tag)).join(', ');
    return `${selector} {\n${lines.map((l) => `  ${l}`).join('\n')}\n}`;
}
function elementRules(key, style, cfg, scope, toolScope) {
    const target = TARGETS[key];
    const where = target.tool ? toolScope : scope;
    const text = target.text.length ? textLines(style, cfg) : [];
    if (target.fullOpacity && style.color) {
        text.push('opacity: 1;');
    }
    const box = style.background && target.box.length ? [`background: ${style.background};`] : [];
    const sameTags = target.text.join() === target.box.join();
    const rules = sameTags
        ? [rule(where, target.text, [...text, ...box])]
        : [rule(where, target.text, text), rule(where, target.box, box)];
    if (style.border && target.border) {
        rules.push(rule(where, target.border.selectors, borderLines(style.border, target.border.kind)));
    }
    return rules.filter((r) => r !== undefined);
}
// The Khmer alias only covers Khmer code points, so English text keeps the
// English font while Khmer is drawn at its own relative size.
function buildCss(cfg, scope, toolScope = '') {
    const pct = Math.round(khmerScale(cfg) * 1000) / 10;
    const parts = [
        `@font-face {\n  font-family: "${exports.KHMER_ALIAS}";\n  src: local("${cfg.khmerFont}");\n  unicode-range: ${exports.KHMER_RANGE};\n  size-adjust: ${pct}%;\n}`,
    ];
    for (const key of styleConfig_1.ELEMENT_KEYS) {
        const style = cfg.elements[key];
        if (style) {
            parts.push(...elementRules(key, style, cfg, scope, toolScope));
        }
    }
    return parts.join('\n');
}
// Claude Code's new look styles tool boxes with rules like
// [data-look=new] .toolBody_x, which beat a bare class match. Its app is drawn
// inside #root, and an id in front makes ours win over any class-only rule.
const APP_ROOT = '#root';
function buildClaudeCss(cfg, scope) {
    const inner = scope === APP_ROOT || scope.startsWith(`${APP_ROOT} `) ? scope : `${APP_ROOT} ${scope}`;
    return buildCss(cfg, inner, APP_ROOT);
}
// What each row styles in the preview, so the settings page can outline it
function previewSelectors() {
    const out = {};
    for (const key of styleConfig_1.ELEMENT_KEYS) {
        const target = TARGETS[key];
        const tags = [...new Set([...target.text, ...target.box])];
        const picked = tags.length ? tags : target.border?.selectors ?? [];
        const scope = target.tool ? exports.PREVIEW_TOOL_SCOPE : exports.PREVIEW_SCOPE;
        out[key] = picked.map((tag) => `${scope} ${tag.replace(/::[\w-]+$/, '')}`).join(', ');
    }
    return out;
}
//# sourceMappingURL=cssBuilder.js.map