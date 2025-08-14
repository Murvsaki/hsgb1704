import { FormFieldType } from "../../../../shared/types";

export interface DynamicFormProps {
  formFields: FormFieldType[];
  onFieldChange: (id: string, value: string | boolean) => void;
  onSubmit: (values: Record<string, string | boolean>) => void;
  onReset: () => void;
}
