import type { Preview } from "@storybook/react-vite";
export default {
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
          font: "16px/1.5 system-ui",
          padding: 32,
        }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Preview;
