import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "../src";

const meta: Meta<typeof Input> = {
  component: Input,
  title: "Components/Input",
  id: "mizu-input",
  argTypes: {
    label: { description: "Видимая подпись, связанная с полем." },
    placeholder: { description: "Пример значения, видимый до ввода." },
    disabled: { description: "Отключает ввод и фокусировку." },
    error: {
      description:
        "Текст ошибки под полем. При непустом значении устанавливается aria-invalid.",
    },
    defaultValue: {
      description: "Начальное значение для редактируемого поля.",
    },
  },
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
export const Filled: Story = { args: { defaultValue: "Летний этюд" } };
export const Required: Story = {
  args: { required: true, label: "Имя файла *" },
};
export const Error: Story = { args: { error: "Введите имя" } };
export const Disabled: Story = { args: { disabled: true } };
