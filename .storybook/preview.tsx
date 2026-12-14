import type { Preview } from "@storybook/react-vite";
import "@fontsource-variable/manrope";
import "@fontsource/caveat/700.css";
import "../src/style.css";
import "../stories/guide.css";
export default {
  parameters: {
    options: {
      storySort: {
        order: [
          "Introduction",
          "Foundations",
          ["Colors", "Typography", "Spacing", "Border Radius", "Shadows"],
          "Components",
          "Examples",
        ],
        method: "alphabetical",
      },
    },
    controls: { expanded: true },
    a11y: { test: "todo" },
  },
  tags: ["autodocs"],
  globalTypes: {
    theme: {
      toolbar: {
        icon: "paintbrush",
        items: ["light", "dark"],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: "light" },
  decorators: [
    (Story, ctx) => (
      <div
        data-theme={ctx.globals.theme}
        style={{
          background: "var(--paper)",
          color: "var(--ink)",
          font: "500 16px/1.55 'Manrope Variable', sans-serif",
          padding:
            ctx.parameters.layout === "fullscreen"
              ? 0
              : "clamp(12px, 3vw, 32px)",
        }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Preview;
