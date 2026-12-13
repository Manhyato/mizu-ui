import type { Meta, StoryObj } from "@storybook/react-vite";
import { ColorPicker } from "../src";
import { useArgs } from "storybook/preview-api";
const meta: Meta<typeof ColorPicker> = {
  component: ColorPicker,
  title: "MIZU/ColorPicker",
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
export const Fixed: Story = { args: { custom: false } };
