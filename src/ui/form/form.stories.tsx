import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, screen, waitFor } from "storybook/test";
import { useForm } from "react-hook-form";
import { Field } from "./field";
import { Input, Textarea } from "./input";
import { FormField } from "./form-field";
import { Button } from "@/ui/button";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/ui/select/select";

const meta = {
  title: "Forms/Form",
  tags: ["autodocs"],
  decorators: [(Story) => <div style={{ maxWidth: 420 }}>{Story()}</div>],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Fields: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 16 }}>
      <Field label="Full name" required>
        <Input placeholder="Ada Lovelace" />
      </Field>
      <Field label="Email" required hint="We'll only use this for receipts.">
        <Input type="email" placeholder="you@company.com" />
      </Field>
      <Field label="Bio">
        <Textarea placeholder="Tell us about yourself" />
      </Field>
    </div>
  ),
};

export const WithError: Story = {
  render: () => (
    <Field label="Email" required error="Enter a valid email address.">
      <Input type="email" defaultValue="not-an-email" />
    </Field>
  ),
  play: async ({ canvasElement }) => {
    const input = canvasElement.querySelector("input")!;
    await expect(input).toHaveAttribute("aria-invalid", "true");
    await expect(input).toHaveAccessibleDescription("Enter a valid email address.");
  },
};

/* ----------------------------- react-hook-form ----------------------------- */

interface SignupForm {
  username: string;
  role: string;
}

function RhfDemo() {
  const { control, handleSubmit } = useForm<SignupForm>({
    defaultValues: { username: "", role: "" },
  });
  return (
    <form onSubmit={handleSubmit(() => {})} style={{ display: "grid", gap: 16 }} noValidate>
      <FormField
        control={control}
        name="username"
        label="Username"
        required
        rules={{ required: "Username is required", minLength: { value: 3, message: "At least 3 characters" } }}
        render={(field) => <Input placeholder="ada" {...field} />}
      />
      <FormField
        control={control}
        name="role"
        label="Role"
        required
        rules={{ required: "Pick a role" }}
        render={(field) => (
          <Select value={field.value} onValueChange={field.onChange}>
            <SelectTrigger>
              <SelectValue placeholder="Choose a role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="admin">Admin</SelectItem>
              <SelectItem value="editor">Editor</SelectItem>
            </SelectContent>
          </Select>
        )}
      />
      <div>
        <Button type="submit">Submit</Button>
      </div>
    </form>
  );
}

export const ReactHookForm: Story = {
  render: () => <RhfDemo />,
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelector('button[type="submit"]')!);
    await waitFor(async () => {
      await expect(await screen.findByText("Username is required")).toBeInTheDocument();
      await expect(await screen.findByText("Pick a role")).toBeInTheDocument();
    });
  },
};
