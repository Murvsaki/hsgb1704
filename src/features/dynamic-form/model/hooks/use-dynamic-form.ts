import { useMemo, useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import { FormFieldType } from "../../../../shared/types";

type FormValues = Record<string, string | boolean>;

function buildSchema(fields: FormFieldType[]) {
  const shape: Record<string, yup.AnySchema> = {};
  fields.forEach((field) => {
    if (field.type === "checkbox") {
      shape[field.id] = yup.boolean().default(false);
    } else {
      shape[field.id] = yup.string().default("");
    }
  });
  return yup.object().shape(shape);
}

function buildDefaultValues(fields: FormFieldType[]): FormValues {
  return fields.reduce<FormValues>((acc, field) => {
    acc[field.id] =
      field.type === "checkbox"
        ? Boolean(field.value)
        : String(field.value ?? "");
    return acc;
  }, {});
}

export function useDynamicForm(fields: FormFieldType[]) {
  const schema = useMemo(() => buildSchema(fields), [fields]);
  const defaultValues = useMemo(() => buildDefaultValues(fields), [fields]);

  const methods = useForm<FormValues>({
    defaultValues,
    resolver: yupResolver(schema),
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  useEffect(() => {
    methods.reset(defaultValues);
  }, [fields, defaultValues, methods]);

  return { methods };
}
