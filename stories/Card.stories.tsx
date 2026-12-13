import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card } from "../src";

const meta: Meta<typeof Card> = {
  component: Card,
  title: "MIZU/Card",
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
export const Warm: Story = { args: { tone: "sun" } };
export const Paper: Story = { args: { tone: "paper" } };
