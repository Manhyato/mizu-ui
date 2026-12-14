import koi from "./koi.png";
export default {
  title: "Introduction",
  tags: ["!autodocs"],
  parameters: { layout: "fullscreen", controls: { disable: true } },
};
export const Introduction = {
  render: () => (
    <main className="guide">
      <div className="cover">
        <div>
          <small className="kicker">MIZU UI　 /　 1.0.0</small>
          <h1>
            Дизайн-система
            <br />
            <em>Mizu</em>
          </h1>
          <p>
            Десять компонентов для онлайн-скетчбука. Собирайте панели
            инструментов, формы и диалоги на React 19.
          </p>
          <div className="row">
            <a
              className="go"
              href="https://manhyato.github.io/mizu-web/"
              target="_blank"
              rel="noreferrer"
            >
              Открыть скетчбук ↗
            </a>
            <a
              href="https://github.com/Manhyato/mizu-ui"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          </div>
        </div>
        <img src={koi} alt="Художница на спине огненного карпа" />
      </div>
      <div className="chapters">
        {[
          [
            "01",
            "Основы",
            "Палитра, шрифты, отступы, скругления и тени.",
            "foundations--colors",
          ],
          [
            "02",
            "Компоненты",
            "Свойства, состояния и примеры кода.",
            "mizu-button--docs",
          ],
          [
            "03",
            "Композиции",
            "Панель рисования и форма экспорта.",
            "examples--drawing-toolbar",
          ],
        ].map(([n, title, body, id]) => (
          <a
            key={n}
            target="_top"
            href={
              "./?path=/" + (id.endsWith("docs") ? "docs" : "story") + "/" + id
            }
          >
            <small>{n} ↗</small>
            <h2>{title}</h2>
            {body}
          </a>
        ))}
      </div>
      <h2>Быстрый старт</h2>
      <p>
        Установите{" "}
        <a
          href="https://www.npmjs.com/package/mizu-draw-ui"
          target="_blank"
          rel="noreferrer"
        >
          пакет из npm
        </a>{" "}
        и один раз подключите таблицу стилей.
      </p>
      <pre>
        <code>npm install mizu-draw-ui@1.0.0</code>
      </pre>
      <pre>
        <code>{`import { Button } from 'mizu-draw-ui'
import 'mizu-draw-ui/style.css'

export function Sketch() {
  return (
    <div data-theme="light">
      <Button onClick={() => window.print()}>Печать</Button>
    </div>
  )
}`}</code>
      </pre>
      <h2>Как проверять компоненты</h2>
      <p>
        Выберите пример в Components. На панели Controls измените свойства.
        Значок кисти переключает тему, а вкладка Accessibility показывает
        результаты автоматических проверок. С клавиатуры пройдите по элементам
        клавишей Tab и проверьте видимость фокуса.
      </p>
    </main>
  ),
};
