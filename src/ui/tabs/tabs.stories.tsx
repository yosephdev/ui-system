import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./tabs";

const meta = {
  title: "Navigation/Tabs",
  component: Tabs,
  tags: ["autodocs"],
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Tabs defaultValue="overview" style={{ maxWidth: 480 }}>
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="analytics">Analytics</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        <p style={{ fontSize: 14, color: "var(--fg-muted)" }}>
          Roving focus + arrow-key navigation are provided by Radix.
        </p>
      </TabsContent>
      <TabsContent value="analytics">
        <p style={{ fontSize: 14, color: "var(--fg-muted)" }}>Analytics panel.</p>
      </TabsContent>
      <TabsContent value="settings">
        <p style={{ fontSize: 14, color: "var(--fg-muted)" }}>Settings panel.</p>
      </TabsContent>
    </Tabs>
  ),
};
