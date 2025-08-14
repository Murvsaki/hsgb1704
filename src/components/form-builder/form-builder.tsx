import { DynamicForm, useFormBuilder } from "../../features/dynamic-form";
import { FormHeader } from "../../shared/ui";
import { FormConfig } from "../form-config";

import "./assets/styles.css";

export function FormBuilder() {
  const {
    formConfig,
    isFormBuilt,
    formFields,
    handleConfigChange,
    buildForm,
    handleFieldChange,
    handleSubmit,
    resetBuilder,
  } = useFormBuilder();

  return (
    <div className="form-builder">
      <FormHeader onBack="/" title="Build Your Form" />

      {!isFormBuilt ? (
        <FormConfig
          formConfig={formConfig}
          onConfigChange={handleConfigChange}
          onBuildForm={buildForm}
        />
      ) : (
        <DynamicForm
          formFields={formFields}
          onFieldChange={handleFieldChange}
          onSubmit={handleSubmit}
          onReset={resetBuilder}
        />
      )}
    </div>
  );
}
