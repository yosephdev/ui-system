import { useEffect } from "react";
import type { Preview } from "@storybook/react-vite";
import "../src/index.css";
import { ToastProvider } from "../src/ui/toast/toast";
import { TooltipProvider } from "../src/ui/tooltip/tooltip";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: { color: /(background|color)$/i, date: /Date$/i },
    },
    a11y: {
      // 'todo' - show violations in the test UI; 'error' - fail CI; 'off' - skip
      test: "todo",
    },
    backgrounds: { disable: true }, // theme is driven by token CSS variables, see toolbar
  },
  globalTypes: {
    theme: {
      description: "Design-system theme",
      toolbar: {
        title: "Theme",
        icon: "circlehollow",
        items: [
          { value: "light", title: "Light", icon: "sun" },
          { value: "dark", title: "Dark", icon: "moon" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: "light" },
  decorators: [
    (Story, context) => {
      const theme = context.globals.theme as "light" | "dark";
      useEffect(() => {
        document.documentElement.classList.toggle("dark", theme === "dark");
      }, [theme]);
      return (
        <TooltipProvider delayDuration={200}>
          <ToastProvider>
            <div style={{ padding: "1.5rem", background: "var(--bg)", minHeight: "100%" }}>
              <Story />
            </div>
          </ToastProvider>
        </TooltipProvider>
      );
    },
  ],
};

export default preview;
