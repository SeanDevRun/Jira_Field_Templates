import { doc, rule } from './nodes.js';

const NON_TEXT_TYPES = new Set([
  'media', 'mediaSingle', 'mediaGroup', 'table', 'codeBlock',
  'blockquote', 'rule', 'mention', 'emoji', 'inlineCard', 'blockCard',
]);

function extractText(node) {
  if (!node || typeof node !== 'object') return '';
  if (node.type === 'text') return node.text || '';
  if (Array.isArray(node.content)) return node.content.map(extractText).join(' ');
  return '';
}

function hasNonTextNode(node) {
  if (!node || typeof node !== 'object') return false;
  if (NON_TEXT_TYPES.has(node.type)) return true;
  if (Array.isArray(node.content)) return node.content.some(hasNonTextNode);
  return false;
}

export function hasAdfContent(adfValue) {
  if (!adfValue || typeof adfValue !== 'object') return false;
  if (Array.isArray(adfValue.content) && adfValue.content.some(hasNonTextNode)) return true;
  return extractText(adfValue).trim().length > 0;
}

export function appendBlocksToAdf(existingAdf, newBlocks, { withDivider = true } = {}) {
  const incoming = Array.isArray(newBlocks) ? newBlocks.filter(Boolean) : [];
  if (!existingAdf || existingAdf.type !== 'doc' || !Array.isArray(existingAdf.content)) {
    return doc(...incoming);
  }
  const existingBlocks = existingAdf.content;
  const separator = withDivider && existingBlocks.length > 0 && incoming.length > 0 ? [rule()] : [];
  return {
    ...existingAdf,
    version: existingAdf.version || 1,
    type: 'doc',
    content: [...existingBlocks, ...separator, ...incoming],
  };
}