import qaConfigAndTests from './validationReport.js';

const TEMPLATE_LIST = [qaConfigAndTests];

const TEMPLATE_MAP = Object.fromEntries(TEMPLATE_LIST.map((tpl) => [tpl.id, tpl]));

export function listTemplates() {
  return TEMPLATE_LIST.map(({ id, label, description }) => ({
    value: id,
    label,
    description,
  }));
}

export function buildAdfFromTemplate(templateId, context = {}) {
  const template = TEMPLATE_MAP[templateId] || TEMPLATE_LIST[0];
  return template.build(context);
}