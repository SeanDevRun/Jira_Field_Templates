import React from 'react';
import { Label, Select } from '@forge/react';

export const FieldSelector = ({ options, value, isDisabled, onChange }) => (
  <>
    <Label labelFor="field-select">Target Rich-Text Field</Label>
    <Select
      inputId="field-select"
      options={options}
      value={value}
      isDisabled={isDisabled}
      onChange={onChange}
    />
  </>
);