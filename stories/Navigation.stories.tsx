import type { Meta, StoryObj } from "@storybook/react-vite";
import { Navigation } from "../src";

const meta: Meta<typeof Navigation> = {
  component: Navigation,
  title: "Components/Navigation",
  id: "mizu-navigation",
  argTypes: {
    links: {
      description: "Ссылки с подписями label и уникальными адресами href.",
    },
    vertical: {
      description:
        "Располагает ссылки в столбец. Горизонтальная версия сворачивается в меню при ширине до 800 px.",
    },
  },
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
export const SingleLink: Story = {
  args: {
    links: [
      { label: "Открыть Mizu", href: "https://manhyato.github.io/mizu-web/" },
    ],
  },
};
export const Vertical: Story = { args: { vertical: true } };
