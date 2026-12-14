import React from 'react';
import { Button, ButtonGroup, FormFooter } from '@forge/react';

export const ActionFooter = ({
  needsConfirmation,
  activeAction,
  canSubmit,
  onCancel,
  onAppend,
  onOverwrite,
}) => {
  const isSubmitting = activeAction !== null;

  return (
    <FormFooter>
      {needsConfirmation ? (
        <ButtonGroup>
          <Button appearance="subtle" isDisabled={isSubmitting} onClick={onCancel}>
            Cancel
          </Button>
          <Button appearance="default" isDisabled={isSubmitting} onClick={onAppend}>
            {activeAction === 'append' ? 'Appending...' : 'Append'}
          </Button>
          <Button appearance="warning" isDisabled={isSubmitting} onClick={onOverwrite}>
            {activeAction === 'overwrite' ? 'Overwriting...' : 'Confirm Overwrite'}
          </Button>
        </ButtonGroup>
      ) : (
        <ButtonGroup>
          <Button appearance="subtle" isDisabled={isSubmitting} onClick={onCancel}>
            Cancel
          </Button>
          <Button appearance="primary" type="submit" isDisabled={!canSubmit}>
            {activeAction === 'check' ? 'Checking...' : 'Insert Template'}
          </Button>
        </ButtonGroup>
      )}
    </FormFooter>
  );
};