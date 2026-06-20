import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, screen, waitFor } from "storybook/test";
import { Combobox, type ComboboxOption } from "./combobox";

const OPTIONS: ComboboxOption[] = [
  { label: "Next.js", value: "next" },
  { label: "Remix", value: "remix" },
  { label: "Astro", value: "astro" },
  { label: "SvelteKit", value: "svelte" },
  { label: "Nuxt", value: "nuxt" },
  { label: "SolidStart (coming soon)", value: "solid", disabled: true },
];

const meta = {
  title: "Forms/Combobox",
  component: Combobox,
  tags: ["autodocs"],
  args: { options: OPTIONS, placeholder: "Pick a framework", "aria-label": "Framework" },
  decorators: [(Story) => <div style={{ maxWidth: 280 }}>{Story()}</div>],
} satisfies Meta<typeof Combobox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Controlled: Story = {
  render: (args) => {
    const [value, setValue] = useState("astro");
    return <Combobox {...args} value={value} onChange={setValue} />;
  },
};

export const FiltersByTypeahead: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelector("button")!);
    const input = await screen.findByRole("combobox");
    await userEvent.type(input, "sve");
    await waitFor(async () => {
      const options = await screen.findAllByRole("option");
      await expect(options).toHaveLength(1);
      await expect(options[0]).toHaveTextContent("SvelteKit");
    });
  },
};
