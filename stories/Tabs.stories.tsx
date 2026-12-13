import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tabs } from "../src";
import { useArgs } from "storybook/preview-api";
const meta: Meta<typeof Tabs> = {
  component: Tabs,
  title: "MIZU/Tabs",
  parameters: {
    docs: {
      description: {
        component: "Выбор одного инструмента. Перемещайтесь стрелками.",
      },
    },
  },
  args: {
    options: ["Тушь", "Маркер", "Ластик"],
    value: "Тушь",
    label: "Кисти",
    variant: "solid",
  },
  render: function Demo(args) {
    const [, update] = useArgs();
    return <Tabs {...args} onChange={(v) => update({ value: v })} />;
  },
};
export default meta;
type Story = StoryObj<typeof Tabs>;
export const Default: Story = {};
export const Line: Story = { args: { variant: "line" } };
