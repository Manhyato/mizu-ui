import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../src";

const meta: Meta<typeof Button> = {
  component: Button,
  title: "Components/Button",
  id: "mizu-button",
  argTypes: {
    variant: {
      description:
        "Выберите primary для главного действия, outline для второстепенного или ghost для кнопки без рамки.",
    },
    size: {
      description:
        "Меняет размер текста и внутренние отступы. Варианты sm, md и lg.",
    },
    loading: {
      description: "Показывает «Загрузка…» и блокирует повторный клик.",
    },
    disabled: {
      description: "Запрещает нажатие и исключает кнопку из порядка Tab.",
    },
    children: {
      description:
        "Текст или иконка. Для кнопки без текста передайте aria-label.",
    },
    className: { description: "Дополнительный CSS-класс корневой кнопки." },
    onClick: {
      description: "Обработчик нажатия мышью или активации с клавиатуры.",
      action: "click",
    },
  },
  parameters: {
    docs: {
      description: {
        component: "Кнопка действия. Настройте размер, оформление и состояние.",
      },
    },
  },
  args: {
    children: "Рисовать",
    variant: "primary",
    size: "md",
    disabled: false,
    loading: false,
  },
};
export default meta;
type Story = StoryObj<typeof Button>;
export const Default: Story = {};
export const Small: Story = { args: { size: "sm" } };
export const Large: Story = { args: { size: "lg" } };
export const Keyboard: Story = {
  args: { children: "Нажми Tab" },
  parameters: {
    docs: {
      description: {
        story:
          "Нажмите Tab для фокуса, затем Enter или пробел. Наведите указатель и удерживайте кнопку мыши для проверки активного состояния.",
      },
    },
  },
};
export const Outline: Story = { args: { variant: "outline" } };
export const Ghost: Story = { args: { variant: "ghost" } };
export const Disabled: Story = { args: { disabled: true } };
export const Loading: Story = { args: { loading: true } };
