import type { Meta, StoryObj } from "@storybook/react-vite";
import { Switch } from "../src";
import { useArgs } from "storybook/preview-api";
const meta: Meta<typeof Switch> = {
  component: Switch,
  title: "MIZU/Switch",
  parameters: {
    docs: {
      description: { component: "Переключатель с управляемым состоянием." },
    },
  },
  args: { label: "Ночная тема", checked: false, disabled: false },
  render: function Demo(args) {
    const [, update] = useArgs();
    return <Switch {...args} onChange={(v) => update({ checked: v })} />;
  },
};
export default meta;
type Story = StoryObj<typeof Switch>;
export const Default: Story = {};
export const Active: Story = { args: { checked: true } };
export const Disabled: Story = { args: { disabled: true } };
