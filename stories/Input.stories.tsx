import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "../src";

const meta: Meta<typeof Input> = {
  component: Input,
  title: "MIZU/Input",
  parameters: {
    docs: {
      description: { component: "Поле с подписью и сообщением об ошибке." },
    },
  },
  args: {
    label: "Имя файла",
    placeholder: "Эскиз",
    disabled: false,
    error: "",
  },
};
export default meta;
type Story = StoryObj<typeof Input>;
export const Default: Story = {};
export const Error: Story = { args: { error: "Введите имя" } };
export const Disabled: Story = { args: { disabled: true } };
