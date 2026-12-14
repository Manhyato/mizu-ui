import type { StorybookConfig } from "@storybook/react-vite";
export default {
  stories: ["../stories/*.stories.tsx"],
  framework: "@storybook/react-vite",
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
} satisfies StorybookConfig;
