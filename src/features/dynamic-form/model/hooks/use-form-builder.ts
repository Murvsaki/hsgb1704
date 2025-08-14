import { useState, useCallback } from "react";

import { FormConfigType, FormFieldType } from "../../../../shared/types";
import { buildFields } from "../utils";

export function useFormBuilder() {
  const [formConfig, setFormConfig] = useState<FormConfigType>({
    input: 0,
    textarea: 0,
    checkbox: 0,
  });
  const [isFormBuilt, setIsFormBuilt] = useState(false);
  const [formFields, setFormFields] = useState<FormFieldType[]>([]);

  const handleConfigChange = useCallback(
    (field: keyof FormConfigType, value: number) => {
      setFormConfig((prev) => ({ ...prev, [field]: Math.max(0, value) }));
    },
    []
  );

  const buildForm = useCallback(() => {
    const fields = buildFields(formConfig);
    setFormFields(fields);
    setIsFormBuilt(true);
  }, [formConfig]);

  const handleFieldChange = useCallback(
    (id: string, value: string | boolean): void => {
      setFormFields((prev) =>
        prev.map((field) => (field.id === id ? { ...field, value } : field))
      );
    },
    []
  );

  const handleSubmit = useCallback(
    (values: Record<string, string | boolean>): void => {
      console.log("Form data:", values);
      alert("Check console for data.");
    },
    []
  );

  const resetBuilder = useCallback(() => {
    setFormConfig({ input: 0, textarea: 0, checkbox: 0 });
    setFormFields([]);
    setIsFormBuilt(false);
  }, []);

  return {
    formConfig,
    isFormBuilt,
    formFields,
    handleConfigChange,
    buildForm,
    handleFieldChange,
    handleSubmit,
    resetBuilder, // заменяет setIsFormBuilt(false)
  } as const;
}
