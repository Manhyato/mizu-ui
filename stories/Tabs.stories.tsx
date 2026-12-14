import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tabs } from "../src";
import { useArgs } from "storybook/preview-api";
const meta: Meta<typeof Tabs> = {
  component: Tabs,
  title: "Components/Tabs",
  id: "mizu-tabs",
  argTypes: {
    options: { description: "Уникальные названия доступных инструментов." },
    label: { description: "Доступное название группы выбора для скринридера." },
    value: {
      description: "Активный пункт. Передайте одно из значений options.",
    },
    variant: {
      description: "Solid выделяет выбор заливкой, line подчёркивает его.",
    },
    onChange: {
      description:
        "Возвращает название выбранного пункта при нажатии или переключении стрелками.",
    },
  },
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
export const Marker: Story = { args: { value: "Маркер" } };
export const TwoOptions: Story = { args: { options: ["Тушь", "Маркер"] } };
export const Line: Story = { args: { variant: "line" } };
