import type { Meta, StoryObj } from "@storybook/react-vite";
import { Slider } from "../src";
import { useArgs } from "storybook/preview-api";
const meta: Meta<typeof Slider> = {
  component: Slider,
  title: "MIZU/Slider",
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
export const Large: Story = { args: { value: 48 } };
export const Disabled: Story = { args: { disabled: true } };
