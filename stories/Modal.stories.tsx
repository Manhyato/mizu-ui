import type { Meta, StoryObj } from "@storybook/react-vite";
import { Modal, Button } from "../src";
import { useArgs } from "storybook/preview-api";
const meta: Meta<typeof Modal> = {
  component: Modal,
  title: "MIZU/Modal",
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
export const Wide: Story = { args: { size: "md" } };
