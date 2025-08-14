import React, { memo, useCallback } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { TextField, Checkbox, FormControlLabel } from "@mui/material";

import { FormFieldProps } from "../../model";

import "./assets/styles.css";

function FormFieldComponent({ field, onChange }: FormFieldProps) {
  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>): void => {
      onChange(field.id, e.target.value);
    },
    [field.id, onChange]
  );

  const handleTextareaChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>): void => {
      onChange(field.id, e.target.value);
    },
    [field.id, onChange]
  );

  const handleCheckboxChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>): void => {
      onChange(field.id, e.target.checked);
    },
    [field.id, onChange]
  );

  const { control } = useFormContext();

  return (
    <div className="form-field">
      {field.type === "input" && (
        <Controller
          name={field.id}
          control={control}
          render={({ field: rhfField }) => (
            <TextField
              fullWidth
              label={field.label}
              variant="outlined"
              value={rhfField.value ?? ""}
              onChange={(e) => {
                rhfField.onChange(e);
                handleInputChange(
                  e as unknown as React.ChangeEvent<HTMLInputElement>
                );
              }}
            />
          )}
        />
      )}

      {field.type === "textarea" && (
        <Controller
          name={field.id}
          control={control}
          render={({ field: rhfField }) => (
            <TextField
              fullWidth
              multiline
              minRows={3}
              label={field.label}
              variant="outlined"
              value={rhfField.value ?? ""}
              onChange={(e) => {
                rhfField.onChange(e);
                handleTextareaChange(
                  e as unknown as React.ChangeEvent<HTMLTextAreaElement>
                );
              }}
            />
          )}
        />
      )}

      {field.type === "checkbox" && (
        <Controller
          name={field.id}
          control={control}
          render={({ field: rhfField }) => (
            <FormControlLabel
              control={
                <Checkbox
                  checked={Boolean(rhfField.value)}
                  onChange={(e) => {
                    rhfField.onChange(e.target.checked);
                    handleCheckboxChange(e);
                  }}
                />
              }
              label={field.label}
            />
          )}
        />
      )}
    </div>
  );
}

export const FormField = memo(FormFieldComponent);
