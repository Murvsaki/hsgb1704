import { FormConfigType, FormFieldType } from "../../../../shared/types";

export function buildFields(formConfig: FormConfigType): FormFieldType[] {
  const fields: FormFieldType[] = [];
  let idCounter = 1;

  for (let i = 0; i < formConfig.input; i++) {
    fields.push({
      id: "inputId" + idCounter,
      type: "input",
      label: "Input #" + (i + 1),
      value: "",
    });
    idCounter++;
  }

  for (let i = 0; i < formConfig.textarea; i++) {
    fields.push({
      id: "textareaId" + idCounter,
      type: "textarea",
      label: "Textarea #" + (i + 1),
      value: "",
    });
    idCounter++;
  }

  for (let i = 0; i < formConfig.checkbox; i++) {
    fields.push({
      id: "checkboxId" + idCounter,
      type: "checkbox",
      label: "Checkbox #" + (i + 1),
      value: false,
    });
    idCounter++;
  }

  return fields;
}
