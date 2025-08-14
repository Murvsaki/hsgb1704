import { FormProvider } from "react-hook-form";
import { Button, Stack, Typography } from "@mui/material";

import { DynamicFormProps, useDynamicForm } from "../model";
import { FormField } from "../../../shared/ui";

export function DynamicForm({
  formFields,
  onFieldChange,
  onSubmit,
  onReset,
}: DynamicFormProps) {
  const { methods } = useDynamicForm(formFields);

  return (
    <div className="form-section">
      <Typography variant="h5" align="center" color="#b0b0b0" gutterBottom>
        Your Dynamic Form
      </Typography>
      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit((values) => onSubmit(values))}>
          {formFields.map((field) => (
            <FormField key={field.id} field={field} onChange={onFieldChange} />
          ))}
          <Stack direction="column" gap={1} mt={2}>
            <Button variant="contained" type="submit" color="primary">
              Submit Form
            </Button>
            <Button
              variant="outlined"
              type="button"
              onClick={onReset}
              color="primary"
            >
              Build New Form
            </Button>
          </Stack>
        </form>
      </FormProvider>
    </div>
  );
}
