"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CLAUDE_EXTENSION_ID = exports.removeFromFile = exports.mergeResults = exports.injectIntoFile = void 0;
exports.claudeCssPaths = claudeCssPaths;
const vscode = require("vscode");
const claudeCssFile_1 = require("./claudeCssFile");
var claudeCssFile_2 = require("./claudeCssFile");
Object.defineProperty(exports, "injectIntoFile", { enumerable: true, get: function () { return claudeCssFile_2.injectIntoFile; } });
Object.defineProperty(exports, "mergeResults", { enumerable: true, get: function () { return claudeCssFile_2.mergeResults; } });
Object.defineProperty(exports, "removeFromFile", { enumerable: true, get: function () { return claudeCssFile_2.removeFromFile; } });
exports.CLAUDE_EXTENSION_ID = 'anthropic.claude-code';
function claudeCssPaths() {
    const ext = vscode.extensions.getExtension(exports.CLAUDE_EXTENSION_ID);
    return ext ? (0, claudeCssFile_1.claudeCssFiles)(ext.extensionPath) : [];
}
//# sourceMappingURL=claudeCssInjector.js.map