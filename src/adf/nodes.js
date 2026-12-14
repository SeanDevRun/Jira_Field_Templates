export const text = (value) => ({ type: 'text', text: String(value) });

export const strongText = (value) => ({
  type: 'text',
  text: String(value),
  marks: [{ type: 'strong' }],
});

export const paragraph = (...inlineNodes) => ({
  type: 'paragraph',
  content: inlineNodes.flat(),
});

export const heading = (level, value) => ({
  type: 'heading',
  attrs: { level },
  content: [text(value)],
});

export const bulletList = (items) => ({
  type: 'bulletList',
  content: items.map((item) => ({
    type: 'listItem',
    content: [paragraph(Array.isArray(item) ? item : [text(item)])],
  })),
});

export const codeBlock = (language, code) => ({
  type: 'codeBlock',
  attrs: { language },
  content: [text(code)],
});

export const panel = (panelType, ...blockNodes) => ({
  type: 'panel',
  attrs: { panelType }, // e.g., 'note', 'info', 'warning', 'error', 'success'
  content: blockNodes.flat().filter(Boolean),
});

export const statusNode = (textValue, color = 'yellow', style = '') => ({
  type: 'status',
  attrs: {
    text: String(textValue),
    color,
    style,
  },
});

export const tableCell = (contentNodes = [paragraph()], { colwidth, background } = {}) => {
  const attrs = {};
  if (Array.isArray(colwidth)) attrs.colwidth = colwidth;
  if (background) attrs.background = background;

  return {
    type: 'tableCell',
    ...(Object.keys(attrs).length > 0 ? { attrs } : {}),
    content: Array.isArray(contentNodes) ? contentNodes : [contentNodes],
  };
};

export const tableHeader = (contentNodes = [paragraph()], { colwidth, background } = {}) => {
  const attrs = {};
  if (Array.isArray(colwidth)) attrs.colwidth = colwidth;
  if (background) attrs.background = background;

  return {
    type: 'tableHeader',
    ...(Object.keys(attrs).length > 0 ? { attrs } : {}),
    content: Array.isArray(contentNodes) ? contentNodes : [contentNodes],
  };
};

export const tableRow = (...cells) => ({
  type: 'tableRow',
  content: cells.flat(),
});

export const table = (rows, { isNumberColumnEnabled = false, layout = 'align-start' } = {}) => ({
  type: 'table',
  attrs: {
    isNumberColumnEnabled,
    layout,
  },
  content: rows,
});

export const rule = () => ({ type: 'rule' });

export const doc = (...blockNodes) => ({
  version: 1,
  type: 'doc',
  content: blockNodes.flat().filter(Boolean),
});