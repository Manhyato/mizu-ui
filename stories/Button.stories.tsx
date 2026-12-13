import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../src";

const meta: Meta<typeof Button> = {
  component: Button,
  title: "MIZU/Button",
  parameters: {
    docs: {
      description: {
        component: "Кнопка действия. Настройте размер, оформление и состояние.",
      },
    },
  },
  args: {
    children: "Рисовать",
    variant: "primary",
    size: "md",
    disabled: false,
    loading: false,
  },
};
export default meta;
type Story = StoryObj<typeof Button>;
export const Default: Story = {};
export const Outline: Story = { args: { variant: "outline" } };
export const Ghost: Story = { args: { variant: "ghost" } };
export const Disabled: Story = { args: { disabled: true } };
export const Loading: Story = { args: { loading: true } };
