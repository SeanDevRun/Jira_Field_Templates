import React, { useEffect, useState } from 'react';
import ForgeReconciler, {
  Form,
  FormSection,
  SectionMessage,
  Text,
  useProductContext,
} from '@forge/react';
import { invoke, view } from '@forge/bridge';
import { TemplateSelector } from './components/TemplateSelector';
import { FieldSelector } from './components/FieldSelector';
import { ActionFooter } from './components/ActionFooter';

const FIELD_OPTIONS = [  
  { label: 'Tester Notes 1', value: 'customfield_10083' },
  { label: 'Tester Notes 2', value: 'customfield_10124' },
  { label: 'Tester Notes 3', value: 'customfield_10251' }
];

const App = () => {
  const context = useProductContext();
  const [templateOptions, setTemplateOptions] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [selectedField, setSelectedField] = useState(FIELD_OPTIONS[0]);
  const [needsConfirmation, setNeedsConfirmation] = useState(false);
  const [status, setStatus] = useState(null);
  const [activeAction, setActiveAction] = useState(null);

  const issueKey = context?.extension?.issue?.key;
  const isSubmitting = activeAction !== null;

  useEffect(() => {
    invoke('getTemplates')
      .then((templates) => {
        setTemplateOptions(templates);
        if (templates.length > 0) setSelectedTemplate(templates[0]);
      })
      .catch((err) => setStatus({ type: 'error', message: err.message }));
  }, []);

  const submitWrite = async (writeMode = 'check') => {
    if (!issueKey || !selectedField?.value || !selectedTemplate?.value) return;

    setActiveAction(writeMode);
    setStatus(null);

    try {
      const result = await invoke('writeAdfToField', {
        issueKey,
        fieldId: selectedField.value,
        templateId: selectedTemplate.value,
        writeMode,
      });

      if (result?.requiresConfirmation) {
        setNeedsConfirmation(true);
        return;
      }

      setNeedsConfirmation(false);
      const verb = result?.appliedMode === 'appended' ? 'appended to' : 'written to';
      setStatus({
        type: 'success',
        message: `"${selectedTemplate.label}" ${verb} ${selectedField.label}.`,
      });
      setTimeout(() => view.close(), 1000);
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Failed to update field.' });
    } finally {
      setActiveAction(null);
    }
  };

  return (
    <Form onSubmit={() => submitWrite('check')}>
      <FormSection>
        <TemplateSelector
          options={templateOptions}
          value={selectedTemplate}
          isDisabled={templateOptions.length === 0 || isSubmitting}
          onChange={(option) => {
            setSelectedTemplate(option);
            setStatus(null);
          }}
        />

        <FieldSelector
          options={FIELD_OPTIONS}
          value={selectedField}
          isDisabled={isSubmitting}
          onChange={(option) => {
            setSelectedField(option);
            setNeedsConfirmation(false);
            setStatus(null);
          }}
        />

        {needsConfirmation && (
          <SectionMessage appearance="warning" title="Field already has content">
            <Text>
              {selectedField.label} is not blank. Append "{selectedTemplate?.label}" below the
              existing content, or overwrite the entire field?
            </Text>
          </SectionMessage>
        )}

        {status && (
          <SectionMessage appearance={status.type === 'error' ? 'error' : 'confirmation'}>
            <Text>{status.message}</Text>
          </SectionMessage>
        )}
      </FormSection>

      <ActionFooter
        needsConfirmation={needsConfirmation}
        activeAction={activeAction}
        canSubmit={!isSubmitting && Boolean(selectedTemplate)}
        onCancel={() => view.close()}
        onAppend={() => submitWrite('append')}
        onOverwrite={() => submitWrite('overwrite')}
      />

    </Form>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);