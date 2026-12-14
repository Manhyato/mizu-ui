import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
export default {
  title: "Foundations",
  tags: ["!autodocs"],
  parameters: { layout: "fullscreen", controls: { disable: true } },
};
function Page({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <main className="guide">
      <small className="kicker">Mizu　 /　 Foundations</small>
      <h1>{title}</h1>
      <p>{description}</p>
      {children}
    </main>
  );
}
const palette = {
  paper: "Фон страницы",
  surface: "Поверхность",
  ink: "Основной текст",
  muted: "Вторичный текст",
  accent: "Действие",
  border: "Граница",
  ring: "Фокус",
};
function Palette({ theme }: { theme: "light" | "dark" }) {
  const ref = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState<string[]>([]);
  useLayoutEffect(() => {
    const style = getComputedStyle(ref.current!);
    setValues(
      Object.keys(palette).map((key) =>
        style.getPropertyValue("--" + key).trim(),
      ),
    );
  }, [theme]);
  return (
    <div ref={ref} className="palette" data-theme={theme}>
      <h2>{theme === "light" ? "Светлая тема" : "Тёмная тема"}</h2>
      {Object.entries(palette).map(([key, label], i) => (
        <div className="sample" key={key}>
          <i style={{ background: "var(--" + key + ")" }} />
          <div>
            {label}
            <code>--{key}</code>
          </div>
          <code>{values[i]}</code>
        </div>
      ))}
    </div>
  );
}
export const Colors = {
  render: () => (
    <Page
      title="Цвета"
      description="Значения читаются из CSS-переменных библиотеки. Укажите data-theme на контейнере, чтобы сменить палитру для всех вложенных элементов."
    >
      <div className="duo">
        <Palette theme="light" />
        <Palette theme="dark" />
      </div>
    </Page>
  ),
};
export const Typography = {
  render: () => (
    <Page
      title="Типографика"
      description="Компоненты наследуют шрифт приложения. На лендинге Mizu используется Manrope, а Caveat добавляет рукописные акценты."
    >
      {[
        ["Manrope · 800 · 48 px", "Рисуй, как"],
        ["Caveat · 700 · 64 px", "чувствуешь"],
        ["Manrope · 700 · 24 px", "Кисти и ластик"],
        ["Manrope · 500 · 16 px", "Выбери инструмент и сделай первый штрих."],
        ["Manrope · 700 · 14 px", "Сохранить рисунок"],
      ].map(([label, text], i) => (
        <div className="spec" key={text}>
          <code>{label}</code>
          <div
            style={{
              fontWeight: [800, 700, 700, 500, 700][i],
              fontSize: [48, 64, 24, 16, 14][i],
            }}
          >
            {i === 1 ? <em>{text}</em> : text}
          </div>
        </div>
      ))}
    </Page>
  ),
};
export const Spacing = {
  render: () => (
    <Page
      title="Отступы"
      description="В библиотеке базовый отступ --gap равен 16 px. Ниже приведены примеры расстояний из компонентов и лендинга."
    >
      {[
        [4, "Вкладки"],
        [8, "Подпись поля"],
        [10, "Элементы кнопки"],
        [16, "Базовый интервал"],
        [20, "Сетка карточек"],
        [28, "Внутри карточки"],
        [32, "Пункты меню"],
      ].map(([size, label]) => (
        <div className="sample" key={label}>
          <code>{size} px</code>
          <b style={{ width: Number(size) * 3 }} />
          {label}
        </div>
      ))}
    </Page>
  ),
};
export const BorderRadius = {
  name: "Border Radius",
  render: () => (
    <Page
      title="Скругления"
      description="Крупные поверхности используют --radius, а кнопки и вкладки используют --pill."
    >
      <div className="shapes">
        {[
          ["12px", "Поле ввода"],
          ["var(--radius)", "Карточка · 22 px"],
          ["var(--pill)", "Кнопка · 100 px"],
          ["50%", "Цвет палитры"],
        ].map(([radius, label]) => (
          <div key={label}>
            <i
              style={{
                borderRadius: radius,
                width: radius === "50%" ? 76 : 140,
              }}
            />
            {label}
            <code>{radius}</code>
          </div>
        ))}
      </div>
    </Page>
  ),
};
export const Shadows = {
  render: () => (
    <Page
      title="Тени"
      description="Контур отделяет кнопку от фона. Мягкая тень подчёркивает границу холста и положение мобильного меню над страницей."
    >
      <div className="shapes">
        {[
          ["inset 0 0 0 1px var(--border)", "Контур кнопки"],
          ["0 12px 40px #28305b0c", "Холст лендинга"],
          ["0 12px 32px #1112", "Мобильное меню"],
        ].map(([shadow, label]) => (
          <div key={label}>
            <i
              style={{
                boxShadow: shadow,
                background: "var(--surface)",
                borderRadius: 16,
              }}
            />
            {label}
            <code>{shadow}</code>
          </div>
        ))}
      </div>
    </Page>
  ),
};
