import type { Meta, StoryObj } from "@storybook/react-vite";
import { Navigation } from "../src";

const meta: Meta<typeof Navigation> = {
  component: Navigation,
  title: "MIZU/Navigation",
  parameters: {
    docs: {
      description: {
        component: "Ссылки разделов. На узких экранах появляется кнопка меню.",
      },
    },
  },
  args: {
    links: [
      { label: "Кисти", href: "#tools" },
      { label: "Вопросы", href: "#faq" },
    ],
    vertical: false,
  },
};
export default meta;
type Story = StoryObj<typeof Navigation>;
export const Default: Story = {};
export const Vertical: Story = { args: { vertical: true } };
