import type { Meta, StoryObj } from "@storybook/react-vite";
import { Slider } from "../src";
import { useArgs } from "storybook/preview-api";
const meta: Meta<typeof Slider> = {
  component: Slider,
  title: "Components/Slider",
  id: "mizu-slider",
  argTypes: {
    label: { description: "Подпись рядом с ползунком." },
    min: { description: "Нижняя граница диапазона включительно." },
    max: { description: "Верхняя граница диапазона включительно." },
    value: { description: "Текущее число в пределах min и max." },
    unit: { description: "Суффикс после значения, например « px» или «%»." },
    disabled: { description: "Блокирует изменение значения." },
    onChange: {
      description:
        "Возвращает новое число при перетаскивании или нажатии стрелок.",
    },
  },
  parameters: {
    docs: {
      description: { component: "Ползунок с границами и единицами измерения." },
    },
  },
  args: {
    label: "Размер",
    value: 12,
    min: 1,
    max: 60,
    unit: " px",
    disabled: false,
  },
  render: function Demo(args) {
    const [, update] = useArgs();
    return <Slider {...args} onChange={(v) => update({ value: v })} />;
  },
};
export default meta;
type Story = StoryObj<typeof Slider>;
export const Default: Story = {};
export const Minimum: Story = { args: { value: 1 } };
export const Maximum: Story = { args: { value: 60 } };
export const Percent: Story = {
  args: { label: "Непрозрачность", unit: "%", min: 0, max: 100, value: 65 },
};
export const Large: Story = { args: { value: 48 } };
export const Disabled: Story = { args: { disabled: true } };
