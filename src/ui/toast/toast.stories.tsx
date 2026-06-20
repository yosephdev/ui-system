import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, screen, waitFor } from "storybook/test";
import { useToast } from "./toast";
import { Button } from "@/ui/button";

/** ToastProvider is supplied globally by .storybook/preview.tsx */
function ToastDemo() {
  const { toast } = useToast();
  return (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      <Button onClick={() => toast({ title: "Saved to drafts" })}>Default</Button>
      <Button
        variant="secondary"
        onClick={() => toast({ variant: "success", title: "Payment received", description: "$3,200.00 captured." })}
      >
        Success
      </Button>
      <Button
        variant="secondary"
        onClick={() => toast({ variant: "danger", title: "Upload failed", description: "File exceeds 25MB." })}
      >
        Error
      </Button>
    </div>
  );
}

const meta = {
  title: "Feedback/Toast",
  component: ToastDemo,
  tags: ["autodocs"],
} satisfies Meta<typeof ToastDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const FiresOnClick: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelectorAll("button")[1]); // Success
    await waitFor(async () => {
      await expect(await screen.findByText("Payment received")).toBeInTheDocument();
    });
  },
};
