import React from 'react';
import { HelperMessage, Label, Select } from '@forge/react';

export const TemplateSelector = ({ options, value, isDisabled, onChange }) => (
  <>
    <Label labelFor="template-select">Field Template</Label>
    <Select
      inputId="template-select"
      options={options}
      value={value}
      isDisabled={isDisabled}
      onChange={onChange}
    />
    {value?.description && <HelperMessage>{value.description}</HelperMessage>}
  </>
);