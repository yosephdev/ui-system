import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { DataTable } from "./data-table";
import type { ColumnDef } from "./data-table.types";
import { Button } from "@/ui/button";

interface Invoice {
  id: string;
  customer: string;
  email: string;
  amount: number;
}

const DATA: Invoice[] = [
  { id: "1", customer: "Aria Holdings", email: "billing@aria.co", amount: 1240 },
  { id: "2", customer: "Nimbus Labs", email: "ap@nimbus.io", amount: 890.5 },
  { id: "3", customer: "Vermillion Studio", email: "hi@vermillion.design", amount: 3200 },
  { id: "4", customer: "Cobalt & Co.", email: "accounts@cobalt.com", amount: 56.25 },
];

const columns: ColumnDef<Invoice>[] = [
  {
    id: "customer",
    header: "Customer",
    cell: (r) => r.customer,
    sortFn: (a, b) => a.customer.localeCompare(b.customer),
  },
  { id: "email", header: "Email", cell: (r) => r.email, hideBelow: "md" },
  {
    id: "amount",
    header: "Amount",
    align: "end",
    cell: (r) => `$${r.amount.toFixed(2)}`,
    sortFn: (a, b) => a.amount - b.amount,
  },
];

// Instantiation expression: a concrete, non-generic component for typed stories.
const InvoiceTable = DataTable<Invoice>;

const meta = {
  title: "Patterns/DataTable",
  component: InvoiceTable,
  tags: ["autodocs"],
  args: { columns, getRowId: (r: Invoice) => r.id, caption: "Customer invoices" },
} satisfies Meta<typeof InvoiceTable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithData: Story = {
  args: { data: DATA },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // sort by Amount ascending → smallest first
    await userEvent.click(canvas.getByRole("button", { name: /Amount/i }));
    const firstRowAmount = canvasElement.querySelector("tbody tr td:last-child")!;
    await expect(firstRowAmount).toHaveTextContent("$56.25");
  },
};

export const Loading: Story = {
  args: { data: undefined, isLoading: true },
};

export const Empty: Story = {
  args: {
    data: [],
    empty: {
      title: "No invoices yet",
      description: "Create your first invoice to start getting paid.",
      action: <Button>New invoice</Button>,
    },
  },
};

export const ErrorState: Story = {
  args: {
    data: undefined,
    error: new Error("Network request failed (503)."),
    onRetry: () => alert("retry"),
  },
};
