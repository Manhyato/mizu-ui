import type { Meta, StoryObj } from "@storybook/react-vite";
import { Accordion } from "../src";

const meta: Meta<typeof Accordion> = {
  component: Accordion,
  title: "Components/Accordion",
  id: "mizu-accordion",
  argTypes: {
    items: {
      description:
        "Список разделов. Используйте уникальный заголовок title и содержимое content.",
    },
    multiple: {
      description: "Разрешает оставить открытыми сразу несколько ответов.",
    },
    compact: {
      description: "Уменьшает вертикальные отступы заголовков с 22 до 10 px.",
    },
  },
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
export const LongAnswer: Story = {
  args: {
    items: [
      {
        title: "Сохранится ли эскиз после обновления страницы?",
        content:
          "Перед обновлением скачайте PNG. После перезагрузки память вкладки очистится.",
      },
    ],
  },
};
export const Multiple: Story = { args: { multiple: true } };
export const Compact: Story = { args: { compact: true } };
