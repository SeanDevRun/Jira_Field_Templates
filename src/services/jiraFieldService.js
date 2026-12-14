import api, { route } from '@forge/api';
import { appendBlocksToAdf, hasAdfContent } from '../adf/utils.js';
import { buildAdfFromTemplate } from '../adf/templates/index.js';

export async function getIssueFieldValue(issueKey, fieldId) {
  const response = await api.asUser().requestJira(
    route`/rest/api/3/issue/${issueKey}?fields=${fieldId}`,
    { method: 'GET', headers: { Accept: 'application/json' } }
  );

  if (!response.ok) {
    throw new Error(`Failed to read ${issueKey} (${response.status}): ${await response.text()}`);
  }

  const data = await response.json();
  return data?.fields?.[fieldId];
}

export async function updateIssueFieldAdf(issueKey, fieldId, adfDocument) {
  const response = await api.asUser().requestJira(
    route`/rest/api/3/issue/${issueKey}`,
    {
      method: 'PUT',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ fields: { [fieldId]: adfDocument } }),
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to update ${issueKey} (${response.status}): ${await response.text()}`);
  }
}

export async function applyTemplateToField({ issueKey, fieldId, templateId, writeMode = 'check' }) {
  const currentValue = await getIssueFieldValue(issueKey, fieldId);

  if (writeMode === 'check' && hasAdfContent(currentValue)) {
    return { ok: false, requiresConfirmation: true };
  }

  const newDoc = buildAdfFromTemplate(templateId, { issueKey });
  const finalDoc =
    writeMode === 'append'
      ? appendBlocksToAdf(currentValue, newDoc.content, { withDivider: true })
      : newDoc;

  await updateIssueFieldAdf(issueKey, fieldId, finalDoc);

  return {
    ok: true,
    requiresConfirmation: false,
    appliedMode: writeMode === 'append' ? 'appended' : 'written',
  };
}