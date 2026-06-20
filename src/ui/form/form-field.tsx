import {
  useController,
  type Control,
  type ControllerRenderProps,
  type FieldPath,
  type FieldValues,
  type RegisterOptions,
} from "react-hook-form";
import { Field } from "./field";

export interface FormFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> {
  control: Control<TFieldValues>;
  name: TName;
  label: string;
  hint?: string;
  required?: boolean;
  rules?: Omit<RegisterOptions<TFieldValues, TName>, "valueAsNumber" | "valueAsDate" | "setValueAs" | "disabled">;
  /** Render the control. Spread `field` onto an <Input>/<Select>/<Textarea>. */
  render: (field: ControllerRenderProps<TFieldValues, TName>) => React.ReactNode;
}

/**
 * Bridges react-hook-form to the design system's <Field>. `useController` owns
 * validation; the resulting error message flows straight into Field's accessible
 * error wiring (aria-invalid + aria-describedby + role="alert").
 */
export function FormField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({ control, name, rules, label, hint, required, render }: FormFieldProps<TFieldValues, TName>) {
  const { field, fieldState } = useController({ name, control, rules });
  return (
    <Field label={label} hint={hint} required={required} error={fieldState.error?.message}>
      {render(field)}
    </Field>
  );
}
