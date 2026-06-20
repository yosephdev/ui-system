import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "./ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  SelectGroup,
  SelectLabel,
} from "./ui/select/select";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs/tabs";
import { Tooltip, TooltipTrigger, TooltipContent } from "./ui/tooltip/tooltip";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "./ui/dropdown-menu/dropdown-menu";
import { FormField } from "./ui/form/form-field";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "./ui/dialog/dialog";
import { useToast } from "./ui/toast/toast";
import { Combobox, type ComboboxOption } from "./ui/combobox/combobox";
import { Field } from "./ui/form/field";
import { Input, Textarea } from "./ui/form/input";
import { DataTable, type ColumnDef } from "./patterns/data-table";

/* ---------------------------------- demo data ---------------------------------- */

interface Invoice {
  id: string;
  customer: string;
  email: string;
  amount: number;
  status: "paid" | "overdue" | "pending";
}

const INVOICES: Invoice[] = [
  { id: "1", customer: "Aria Holdings", email: "billing@aria.co", amount: 1240.0, status: "paid" },
  { id: "2", customer: "Nimbus Labs", email: "ap@nimbus.io", amount: 890.5, status: "overdue" },
  { id: "3", customer: "Vermillion Studio", email: "hi@vermillion.design", amount: 3200.0, status: "pending" },
  { id: "4", customer: "Cobalt & Co.", email: "accounts@cobalt.com", amount: 56.25, status: "paid" },
  { id: "5", customer: "Fraunces Media", email: "finance@fraunces.tv", amount: 7499.99, status: "pending" },
];

const FRAMEWORKS: ComboboxOption[] = [
  { label: "Next.js", value: "next" },
  { label: "Remix", value: "remix" },
  { label: "Astro", value: "astro" },
  { label: "SvelteKit", value: "svelte" },
  { label: "Nuxt", value: "nuxt" },
  { label: "SolidStart (coming soon)", value: "solid", disabled: true },
  { label: "Vite + React", value: "vite" },
];

const statusStyle: Record<Invoice["status"], string> = {
  paid: "bg-[color-mix(in_oklch,var(--success)_14%,transparent)] text-[--success]",
  overdue: "bg-[color-mix(in_oklch,var(--danger)_14%,transparent)] text-[--danger]",
  pending: "bg-[color-mix(in_oklch,var(--fg-muted)_12%,transparent)] text-[--fg-muted]",
};

function StatusBadge({ status }: { status: Invoice["status"] }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium capitalize ${statusStyle[status]}`}
    >
      {status}
    </span>
  );
}

const columns: ColumnDef<Invoice>[] = [
  {
    id: "customer",
    header: "Customer",
    cell: (r) => <span className="font-medium text-[--fg]">{r.customer}</span>,
    sortFn: (a, b) => a.customer.localeCompare(b.customer),
  },
  { id: "email", header: "Email", cell: (r) => r.email, hideBelow: "md" },
  { id: "status", header: "Status", cell: (r) => <StatusBadge status={r.status} />, hideBelow: "sm" },
  {
    id: "amount",
    header: "Amount",
    align: "end",
    cell: (r) => `$${r.amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}`,
    sortFn: (a, b) => a.amount - b.amount,
  },
];

/* --------------------------------- UI helpers ---------------------------------- */

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-[--border] py-10">
      <h2 className="mb-5 font-display text-2xl font-semibold tracking-tight text-[--fg]">{title}</h2>
      {children}
    </section>
  );
}

type TableState = "data" | "loading" | "empty" | "error";

/* ------------------------------------ App -------------------------------------- */

export default function App() {
  const [dark, setDark] = useState(false);
  const [tableState, setTableState] = useState<TableState>("data");
  const [framework, setFramework] = useState("");
  const [saving, setSaving] = useState(false);
  const [emailError, setEmailError] = useState<string>();
  const { toast } = useToast();

  // react-hook-form demo
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<{ username: string; role: string; bio: string }>({
    defaultValues: { username: "", role: "", bio: "" },
  });
  const onRhfSubmit = handleSubmit(async (values) => {
    await new Promise((r) => setTimeout(r, 900));
    toast({ variant: "success", title: "Form submitted", description: `@${values.username} · ${values.role}` });
  });

  const toggleDark = () => {
    setDark((d) => {
      document.documentElement.classList.toggle("dark", !d);
      return !d;
    });
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email")?.toString() ?? "";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setEmailError("Enter a valid email address.");
      return;
    }
    setEmailError(undefined);
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast({ variant: "success", title: "Profile saved", description: `We'll reach you at ${email}.` });
    }, 1100);
  };

  return (
    <div className="min-h-svh font-sans">
      <div className="mx-auto max-w-3xl px-5 pb-24 sm:px-8">
        {/* Header */}
        <header className="flex items-center justify-between py-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[--accent]">Design System</p>
            <h1 className="font-display text-3xl font-semibold tracking-tight text-[--fg] sm:text-4xl">
              Production UI Kit
            </h1>
          </div>
          <Button variant="secondary" size="icon" aria-label="Toggle dark mode" onClick={toggleDark}>
            {dark ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
              </svg>
            )}
          </Button>
        </header>

        {/* Buttons */}
        <Section title="Buttons">
          <div className="flex flex-wrap items-center gap-3">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
            <Button isLoading>Saving</Button>
            <Button
              leadingIcon={
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              }
            >
              New item
            </Button>
            <Button size="sm" variant="secondary">
              Small
            </Button>
            <Button size="lg">Large</Button>
          </div>
        </Section>

        {/* Form */}
        <Section title="Form fields">
          <form onSubmit={onSubmit} className="grid max-w-md gap-4" noValidate>
            <Field label="Full name" required>
              <Input name="name" placeholder="Ada Lovelace" autoComplete="name" />
            </Field>
            <Field label="Email" required hint="We'll only use this for billing receipts." error={emailError}>
              <Input name="email" type="email" placeholder="you@company.com" autoComplete="email" />
            </Field>
            <Field label="Notes">
              <Textarea name="notes" placeholder="Anything we should know?" />
            </Field>
            <div className="flex gap-3">
              <Button type="submit" isLoading={saving}>
                Save changes
              </Button>
              <Button type="reset" variant="ghost" onClick={() => setEmailError(undefined)}>
                Reset
              </Button>
            </div>
          </form>
        </Section>

        {/* Combobox */}
        <Section title="Combobox">
          <div className="max-w-xs">
            <Field label="Preferred framework">
              <Combobox
                options={FRAMEWORKS}
                value={framework}
                onChange={setFramework}
                placeholder="Pick a framework"
                aria-label="Preferred framework"
              />
            </Field>
            <p className="mt-2 text-sm text-[--fg-muted]">
              Selected: <span className="font-medium text-[--fg]">{framework || "none"}</span>
            </p>
          </div>
        </Section>

        {/* Dialog + Toast */}
        <Section title="Dialog & Toast">
          <div className="flex flex-wrap gap-3">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="secondary">Open dialog</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Delete project?</DialogTitle>
                  <DialogDescription>
                    This permanently removes the project and all of its data. This action cannot be undone.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="ghost">Cancel</Button>
                  </DialogClose>
                  <DialogClose asChild>
                    <Button variant="danger" onClick={() => toast({ variant: "danger", title: "Project deleted" })}>
                      Delete
                    </Button>
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <Button onClick={() => toast({ title: "Saved to drafts" })}>Default toast</Button>
            <Button
              variant="secondary"
              onClick={() =>
                toast({ variant: "success", title: "Payment received", description: "$3,200.00 from Vermillion Studio." })
              }
            >
              Success toast
            </Button>
            <Button
              variant="secondary"
              onClick={() => toast({ variant: "danger", title: "Upload failed", description: "The file exceeds 25MB." })}
            >
              Error toast
            </Button>
          </div>
        </Section>

        {/* Select */}
        <Section title="Select">
          <div className="max-w-xs">
            <Field label="Timezone">
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a timezone" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Europe</SelectLabel>
                    <SelectItem value="cet">Central European (CET)</SelectItem>
                    <SelectItem value="gmt">Greenwich Mean (GMT)</SelectItem>
                  </SelectGroup>
                  <SelectGroup>
                    <SelectLabel>Americas</SelectLabel>
                    <SelectItem value="est">Eastern (EST)</SelectItem>
                    <SelectItem value="pst">Pacific (PST)</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
          </div>
        </Section>

        {/* Tabs */}
        <Section title="Tabs">
          <Tabs defaultValue="overview" className="max-w-lg">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
            <TabsContent value="overview">
              <p className="text-sm text-[--fg-muted]">
                Roving focus and arrow-key navigation come from Radix — try the ← / → keys.
              </p>
            </TabsContent>
            <TabsContent value="analytics">
              <p className="text-sm text-[--fg-muted]">Each panel is a labelled <code>tabpanel</code>.</p>
            </TabsContent>
            <TabsContent value="settings">
              <p className="text-sm text-[--fg-muted]">Active tab is driven by <code>data-state</code>.</p>
            </TabsContent>
          </Tabs>
        </Section>

        {/* Tooltip & Menu */}
        <Section title="Tooltip & Menu">
          <div className="flex flex-wrap items-center gap-3">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="secondary">Hover or focus me</Button>
              </TooltipTrigger>
              <TooltipContent>Shows on hover and keyboard focus. Esc to dismiss.</TooltipContent>
            </Tooltip>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="secondary">Actions</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuLabel>Manage invoice</DropdownMenuLabel>
                <DropdownMenuItem onSelect={() => toast({ title: "Edit invoice" })}>Edit</DropdownMenuItem>
                <DropdownMenuItem onSelect={() => toast({ title: "Duplicated" })}>Duplicate</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem destructive onSelect={() => toast({ variant: "danger", title: "Invoice deleted" })}>
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </Section>

        {/* react-hook-form */}
        <Section title="Form — react-hook-form">
          <form onSubmit={onRhfSubmit} className="grid max-w-md gap-4">
            <FormField
              control={control}
              name="username"
              label="Username"
              required
              rules={{
                required: "Username is required",
                minLength: { value: 3, message: "At least 3 characters" },
              }}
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
                    <SelectItem value="viewer">Viewer</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
            <FormField
              control={control}
              name="bio"
              label="Bio"
              hint="Validated and submitted via react-hook-form."
              render={(field) => <Textarea placeholder="Tell us about yourself" {...field} />}
            />
            <div>
              <Button type="submit" isLoading={isSubmitting}>
                Submit
              </Button>
            </div>
          </form>
        </Section>

        {/* DataTable */}
        <Section title="DataTable — every state">
          <div className="mb-4 flex flex-wrap gap-2">
            {(["data", "loading", "empty", "error"] as const).map((s) => (
              <Button
                key={s}
                size="sm"
                variant={tableState === s ? "primary" : "secondary"}
                onClick={() => setTableState(s)}
                className="capitalize"
              >
                {s}
              </Button>
            ))}
          </div>

          <DataTable
            data={tableState === "data" ? INVOICES : tableState === "empty" ? [] : undefined}
            columns={columns}
            getRowId={(r) => r.id}
            isLoading={tableState === "loading"}
            error={tableState === "error" ? new Error("Network request failed (503).") : null}
            onRetry={() => setTableState("data")}
            onRowClick={(r) => toast({ title: r.customer, description: `Invoice #${r.id} — opening details.` })}
            caption="Customer invoices"
            empty={{
              title: "No invoices yet",
              description: "Create your first invoice to start getting paid.",
              action: <Button onClick={() => toast({ title: "New invoice" })}>New invoice</Button>,
            }}
          />
          <p className="mt-3 text-sm text-[--fg-muted]">
            Click a header to sort. Rows are keyboard-focusable — Tab to a row and press Enter.
          </p>
        </Section>
      </div>
    </div>
  );
}
