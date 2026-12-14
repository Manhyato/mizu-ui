import type { Meta, StoryObj } from "@storybook/react-vite";
import { Modal, Button } from "../src";
import { useArgs } from "storybook/preview-api";
const meta: Meta<typeof Modal> = {
  component: Modal,
  title: "Components/Modal",
  id: "mizu-modal",
  argTypes: {
    title: { description: "Видимый заголовок и доступное имя диалога." },
    open: {
      description: "Открывает диалог при true. При закрытии установите false.",
    },
    onClose: {
      description: "Вызывается при нажатии Escape или кнопки закрытия.",
    },
    size: {
      description:
        "Максимальная ширина диалога составляет 400 px для sm и 600 px для md.",
    },
    children: {
      description: "Содержимое окна, например форма или поясняющий текст.",
    },
  },
  parameters: {
    docs: {
      description: { component: "Нативный диалог с закрытием по Escape." },
    },
  },
  args: {
    title: "Мой эскиз",
    children: "Рисунок готов к экспорту.",
    size: "sm",
    open: false,
  },
  render: function Demo(args) {
    const [, update] = useArgs();
    return (
      <>
        <Button onClick={() => update({ open: true })}>Открыть</Button>
        <Modal {...args} onClose={() => update({ open: false })} />
      </>
    );
  },
};
export default meta;
type Story = StoryObj<typeof Modal>;
export const Default: Story = {};
export const Confirmation: Story = {
  args: {
    title: "Очистить холст?",
    children: "Отменить очистку можно стрелкой под холстом.",
  },
};
export const Wide: Story = { args: { size: "md" } };
