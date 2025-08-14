interface FormFieldData {
  id: string;
  type: "input" | "textarea" | "checkbox";
  label: string;
  value: string | boolean;
}

export interface FormFieldProps {
  field: FormFieldData;
  onChange: (id: string, value: string | boolean) => void;
}
