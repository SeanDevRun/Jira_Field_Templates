import { bulletList, doc, heading, paragraph, strongText, text } from '../nodes.js';

export default {
  id: 'bugReport',
  label: 'Bug Triage & Reproduction',
  description: 'Adds Environment, Steps to Reproduce, and Expected vs. Actual sections.',
  build: ({ issueKey }) =>
    doc(
      heading(3, `Bug Triage (${issueKey})`),
      paragraph([strongText('Environment: '), text('Production / Staging')]),
      heading(4, 'Steps to Reproduce'),
      bulletList(['Navigate to target screen', 'Trigger the action', 'Observe error']),
      paragraph([strongText('Expected: '), text('Action succeeds cleanly.')]),
      paragraph([strongText('Actual: '), text('Describe observed failure.')])
    ),
};