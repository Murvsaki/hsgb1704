export interface FormConfigType {
  input: number;
  textarea: number;
  checkbox: number;
}

export interface FormFieldType {
  id: string;
  type: "input" | "textarea" | "checkbox";
  label: string;
  value: string | boolean;
}
