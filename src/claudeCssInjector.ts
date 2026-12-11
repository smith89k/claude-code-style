import * as vscode from 'vscode';
import { claudeCssFiles } from './claudeCssFile';

export { InjectResult, injectIntoFile, mergeResults, removeFromFile } from './claudeCssFile';

export const CLAUDE_EXTENSION_ID = 'anthropic.claude-code';

export function claudeCssPaths(): string[] {
    const ext = vscode.extensions.getExtension(CLAUDE_EXTENSION_ID);
    return ext ? claudeCssFiles(ext.extensionPath) : [];
}
