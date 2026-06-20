# Production UI Kit

A small, **production-grade React component system** built the way a senior team would ship it: design tokens, accessible primitives, and a generic `DataTable` that orchestrates every async state for you. Built with React 19, TypeScript, Tailwind CSS, and Radix primitives.

![Stack](https://img.shields.io/badge/React-19-149ECA) ![TS](https://img.shields.io/badge/TypeScript-strict-3178C6) ![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38BDF8) ![License](https://img.shields.io/badge/license-MIT-green)

## Why this exists

Most component libraries leave loading, empty, and error states as an exercise for the product engineer — so they get re-implemented (and broken) on every screen. Here those states are **first-class props**, accessibility is **structural**, and theming is a **CSS-variable change**, never a refactor.

## Quick start

```bash
npm install
npm run dev              # http://localhost:5173 — interactive demo of every component
npm run build            # type-check + production bundle
npm run storybook        # http://localhost:6006 — component workshop + a11y panel
npm run build-storybook  # static Storybook
npx vitest run --project=storybook   # run every story's play-function test (headless Chromium)
```

## Architecture

Dependencies only ever point *downward*. A primitive never imports a feature.

```
src/
├── styles/tokens.css     # Single source of truth: color/space/radius/motion (light + dark)
├── lib/                  # cn(), useControllable() — framework-agnostic helpers
├── ui/                   # Layer 0 — primitives (generic, no business logic)
│   ├── button/  spinner/  skeleton/  visually-hidden/  empty-state/
│   ├── dialog/           # Radix-backed accessible modal
│   ├── toast/            # ToastProvider + useToast() imperative API
│   ├── combobox/         # WAI-ARIA combobox: type-ahead + keyboard nav
│   ├── select/           # Radix Select (Field-aware trigger)
│   ├── tabs/             # Radix Tabs
│   ├── tooltip/          # Radix Tooltip
│   ├── dropdown-menu/    # Radix DropdownMenu (action menu)
│   └── form/             # Field + Input + Textarea + FormField (react-hook-form)
├── patterns/             # Layer 1 — compositions of primitives
│   └── data-table/       # Generic DataTable<T>
├── index.ts              # Public API surface
└── *.stories.tsx         # Storybook stories colocated with components
```

| Layer | May import | Never imports |
|-------|-----------|---------------|
| `lib/` | nothing | UI / React components |
| `ui/` | `lib/`, tokens | `patterns/`, app code, data |
| `patterns/` | `ui/`, `lib/` | app-specific business logic |

## Components

### Button
Polymorphic (`asChild`), non-layout-shifting loading state, four variants × four sizes.

```tsx
<Button>Save</Button>
<Button variant="danger" isLoading={deleting}>Delete</Button>
<Button asChild variant="ghost"><a href="/settings">Settings</a></Button>
```

### DataTable&lt;T&gt;
One generic, typed component that internally renders loading skeletons, error-with-retry, empty-with-CTA, and sortable + responsive data.

```tsx
const columns: ColumnDef<Invoice>[] = [
  { id: "customer", header: "Customer", cell: (r) => r.customer,
    sortFn: (a, b) => a.customer.localeCompare(b.customer) },
  { id: "amount", header: "Amount", align: "end", cell: (r) => `$${r.amount}`,
    sortFn: (a, b) => a.amount - b.amount },
];

<DataTable
  data={data} columns={columns} getRowId={(r) => r.id}
  isLoading={isLoading} error={error} onRetry={refetch}
  onRowClick={(r) => navigate(`/invoices/${r.id}`)}
  empty={{ title: "No invoices yet", action: <Button>New invoice</Button> }}
/>
```

### Dialog
Radix-backed: focus trap, scroll lock, Esc to close, labelled by title/description.

```tsx
<Dialog>
  <DialogTrigger asChild><Button>Delete</Button></DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Delete project?</DialogTitle>
      <DialogDescription>This cannot be undone.</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose asChild><Button variant="ghost">Cancel</Button></DialogClose>
      <DialogClose asChild><Button variant="danger">Delete</Button></DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

### Toast
Imperative API via context. Wrap your app in `<ToastProvider>`, then:

```tsx
const { toast } = useToast();
toast({ variant: "success", title: "Saved", description: "All changes stored." });
```

### Combobox
Single-select, type-ahead filtering, full keyboard support (↑/↓/Home/End/Enter/Esc), `aria-activedescendant` per the WAI-ARIA pattern.

```tsx
<Combobox
  options={[{ label: "Next.js", value: "next" }, { label: "Remix", value: "remix" }]}
  value={value} onChange={setValue} placeholder="Pick a framework"
/>
```

### Select
Radix Select — typeahead, keyboard nav, hidden native `<select>` for form submission. The trigger is Field-aware.

```tsx
<Select onValueChange={setTz}>
  <SelectTrigger><SelectValue placeholder="Choose a timezone" /></SelectTrigger>
  <SelectContent>
    <SelectItem value="cet">Central European (CET)</SelectItem>
    <SelectItem value="est">Eastern (EST)</SelectItem>
  </SelectContent>
</Select>
```

### Tabs / Tooltip / DropdownMenu
Radix-backed, token-styled. Tabs give roving focus + arrow keys; Tooltip shows on hover **and** keyboard focus; DropdownMenu returns focus to its trigger on close.

```tsx
<Tabs defaultValue="overview">
  <TabsList><TabsTrigger value="overview">Overview</TabsTrigger></TabsList>
  <TabsContent value="overview">…</TabsContent>
</Tabs>

<Tooltip>
  <TooltipTrigger asChild><Button>Hover me</Button></TooltipTrigger>
  <TooltipContent>Helpful hint</TooltipContent>
</Tooltip>

<DropdownMenu>
  <DropdownMenuTrigger asChild><Button>Actions</Button></DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem>Edit</DropdownMenuItem>
    <DropdownMenuItem destructive>Delete</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

> `Tooltip` needs a single `<TooltipProvider>` high in the tree (see `src/main.tsx`).

### Form
`Field` owns id / `aria-invalid` / `aria-describedby` wiring so labels, hints, and errors are always correctly associated.

```tsx
<Field label="Email" required hint="For billing receipts." error={errors.email}>
  <Input type="email" name="email" />
</Field>
```

**react-hook-form** — `FormField` bridges `useController` validation straight into `Field`'s accessible error wiring:

```tsx
const { control, handleSubmit } = useForm<{ email: string }>();

<FormField
  control={control}
  name="email"
  label="Email"
  required
  rules={{ required: "Email is required", pattern: { value: /.+@.+/, message: "Invalid email" } }}
  render={(field) => <Input type="email" {...field} />}
/>
```

## Storybook & testing

Stories are colocated (`*.stories.tsx`) and cover each component's states. The setup includes:

- **`@storybook/addon-a11y`** — every story is checked against axe rules in the a11y panel.
- **Light/dark toolbar toggle** — flips the `.dark` token theme live.
- **Play-function tests** — interaction tests (open dialog, filter combobox, submit-and-validate form, sort table, hover tooltip) run in real headless Chromium via the Storybook Vitest addon: `npx vitest run --project=storybook`.

## Design principles

- **Tokens, never literals** — no hex or px font sizes in components; dark mode is a class toggle.
- **`forwardRef` + prop spread** on every primitive — refs, `data-*`, `aria-*`, handlers always pass through.
- **Controlled *and* uncontrolled** via `useControllable`.
- **States are API, not afterthoughts** — `isLoading` / `error` / `empty` can't be forgotten.
- **Accessibility is structural** — semantic tables, `aria-sort`, `aria-busy`, focus-visible rings, keyboard-activatable rows, `prefers-reduced-motion`, SR-only labels.
- **Variants as data** (`cva`) — styling decoupled from logic, testable in isolation.

## Theming

Edit `src/styles/tokens.css`. Every component reads these variables, so a rebrand or new theme is a token change. Dark mode is the `.dark` class on `<html>`.

## License

MIT © Yoseph B. Gebremedhin
