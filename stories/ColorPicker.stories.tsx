import type { Meta, StoryObj } from "@storybook/react-vite";
import { ColorPicker } from "../src";
import { useArgs } from "storybook/preview-api";
const meta: Meta<typeof ColorPicker> = {
  component: ColorPicker,
  title: "Components/ColorPicker",
  id: "mizu-colorpicker",
  argTypes: {
    colors: { description: "Набор уникальных HEX-цветов для быстрых кнопок." },
    value: { description: "Выбранный цвет в формате #rrggbb." },
    custom: {
      description: "Добавляет кнопку «+» для выбора цвета средствами браузера.",
    },
    onChange: {
      description:
        "Возвращает выбранный HEX-цвет. Обновите value в родительском компоненте.",
    },
  },
  parameters: {
    docs: {
      description: { component: "Палитра с возможностью добавить свой цвет." },
    },
  },
  args: {
    colors: ["#254cdd", "#ff6143", "#fec641"],
    value: "#254cdd",
    custom: true,
  },
  render: function Demo(args) {
    const [, update] = useArgs();
    return <ColorPicker {...args} onChange={(v) => update({ value: v })} />;
  },
};
export default meta;
type Story = StoryObj<typeof ColorPicker>;
export const Default: Story = {};
export const CustomColor: Story = { args: { value: "#19735a" } };
export const Fixed: Story = { args: { custom: false } };
