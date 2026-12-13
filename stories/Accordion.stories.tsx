import type { Meta, StoryObj } from "@storybook/react-vite";
import { Accordion } from "../src";

const meta: Meta<typeof Accordion> = {
  component: Accordion,
  title: "MIZU/Accordion",
  parameters: {
    docs: {
      description: {
        component:
          "Раскрывающиеся ответы. В режиме multiple можно открыть несколько.",
      },
    },
  },
  args: {
    items: [
      { title: "Как начать?", content: "Выберите кисть." },
      { title: "Как сохранить?", content: "Нажмите «Сохранить»." },
    ],
    multiple: false,
    compact: false,
  },
};
export default meta;
type Story = StoryObj<typeof Accordion>;
export const Default: Story = {};
export const Multiple: Story = { args: { multiple: true } };
export const Compact: Story = { args: { compact: true } };
