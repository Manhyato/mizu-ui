import type { Meta, StoryObj } from "@storybook/react-vite";
import { Switch } from "../src";
import { useArgs } from "storybook/preview-api";
const meta: Meta<typeof Switch> = {
  component: Switch,
  title: "Components/Switch",
  id: "mizu-switch",
  argTypes: {
    label: {
      description:
        "Название переключателя для скринридера и видимая подпись при отсутствии children.",
    },
    checked: {
      description: "Текущее состояние. Передайте true для включённого режима.",
    },
    onChange: { description: "Возвращает следующее логическое значение." },
    disabled: { description: "Запрещает переключение." },
    children: {
      description: "Альтернативная видимая подпись, например иконка.",
    },
  },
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
export const ActiveDisabled: Story = {
  args: { checked: true, disabled: true },
};
export const Active: Story = { args: { checked: true } };
export const Disabled: Story = { args: { disabled: true } };
