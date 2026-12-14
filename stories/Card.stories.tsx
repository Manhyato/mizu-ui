import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card } from "../src";

const meta: Meta<typeof Card> = {
  component: Card,
  title: "Components/Card",
  id: "mizu-card",
  argTypes: {
    title: { description: "Заголовок карточки третьего уровня." },
    media: {
      description: "Элемент перед заголовком, например иллюстрация или иконка.",
    },
    tone: {
      description:
        "Цвет поверхности. Paper зависит от темы, blue, rose и sun используют фиксированную палитру.",
    },
    children: { description: "Основной контент, включая текст и действия." },
  },
  parameters: {
    docs: {
      description: {
        component: "Карточка с заголовком, медиа и произвольным содержимым.",
      },
    },
  },
  args: {
    title: "Тушь",
    children: "Для чётких линий",
    tone: "blue",
    media: "✦",
  },
};
export default meta;
type Story = StoryObj<typeof Card>;
export const Default: Story = {};
export const Rose: Story = { args: { tone: "rose" } };
export const WithAction: Story = {
  args: {
    children: <a href="https://manhyato.github.io/mizu-web/">Открыть холст</a>,
  },
};
export const Warm: Story = { args: { tone: "sun" } };
export const Paper: Story = { args: { tone: "paper" } };
