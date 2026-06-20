import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, screen, waitFor } from "storybook/test";
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "./tooltip";
import { Button } from "@/ui/button";

const meta = {
  title: "Overlays/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <TooltipProvider delayDuration={100}>
        <Story />
      </TooltipProvider>
    ),
  ],
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="secondary">Hover or focus me</Button>
      </TooltipTrigger>
      <TooltipContent>Appears on hover and keyboard focus.</TooltipContent>
    </Tooltip>
  ),
};

/** Real-input verification: hovering the trigger reveals the tooltip. */
export const OpensOnHover: Story = {
  ...Default,
  play: async ({ canvasElement }) => {
    const trigger = canvasElement.querySelector("button")!;
    await userEvent.hover(trigger);
    // Tooltip content is portaled to <body>, so query the screen.
    await waitFor(async () => {
      await expect(await screen.findByRole("tooltip")).toBeInTheDocument();
    });
  },
};
