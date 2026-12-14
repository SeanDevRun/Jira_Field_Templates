import Resolver from '@forge/resolver';

import { listTemplates } from '../adf/templates/index.js';
import { applyTemplateToField } from '../services/jiraFieldService.js';

const resolver = new Resolver();

resolver.define('getText', (req) => {
  console.log(req);
  return 'Hello, world!';
});

resolver.define('getTemplates', () => listTemplates());
resolver.define('writeAdfToField', ({ payload }) => applyTemplateToField(payload));

export const handler = resolver.getDefinitions();
