import{j as u}from"./iframe-BDB_5j51.js";import"./preload-helper-PPVm8Dsz.js";const i=""+new URL("koi-BRqr1saW.png",import.meta.url).href,c={title:"Introduction",tags:["!autodocs"],parameters:{layout:"fullscreen",controls:{disable:!0}}},r={render:()=>u.jsxs("main",{className:"guide",children:[u.jsxs("div",{className:"cover",children:[u.jsxs("div",{children:[u.jsx("small",{className:"kicker",children:"MIZU UI　 /　 1.0.0"}),u.jsxs("h1",{children:["Дизайн-система",u.jsx("br",{}),u.jsx("em",{children:"Mizu"})]}),u.jsx("p",{children:"Десять компонентов для онлайн-скетчбука. Собирайте панели инструментов, формы и диалоги на React 19."}),u.jsxs("div",{className:"row",children:[u.jsx("a",{className:"go",href:"https://manhyato.github.io/mizu-web/",target:"_blank",rel:"noreferrer",children:"Открыть скетчбук ↗"}),u.jsx("a",{href:"https://github.com/Manhyato/mizu-ui",target:"_blank",rel:"noreferrer",children:"GitHub ↗"})]})]}),u.jsx("img",{src:i,alt:"Художница на спине огненного карпа"})]}),u.jsx("div",{className:"chapters",children:[["01","Основы","Палитра, шрифты, отступы, скругления и тени.","foundations--colors"],["02","Компоненты","Свойства, состояния и примеры кода.","mizu-button--docs"],["03","Композиции","Панель рисования и форма экспорта.","examples--drawing-toolbar"]].map(([n,t,s,e])=>u.jsxs("a",{target:"_top",href:"./?path=/"+(e.endsWith("docs")?"docs":"story")+"/"+e,children:[u.jsxs("small",{children:[n," ↗"]}),u.jsx("h2",{children:t}),s]},n))}),u.jsx("h2",{children:"Быстрый старт"}),u.jsxs("p",{children:["Установите"," ",u.jsx("a",{href:"https://www.npmjs.com/package/mizu-draw-ui",target:"_blank",rel:"noreferrer",children:"пакет из npm"})," ","и один раз подключите таблицу стилей."]}),u.jsx("pre",{children:u.jsx("code",{children:"npm install mizu-draw-ui@1.0.0"})}),u.jsx("pre",{children:u.jsx("code",{children:`import { Button } from 'mizu-draw-ui'
import 'mizu-draw-ui/style.css'

export function Sketch() {
  return (
    <div data-theme="light">
      <Button onClick={() => window.print()}>Печать</Button>
    </div>
  )
}`})}),u.jsx("h2",{children:"Как проверять компоненты"}),u.jsx("p",{children:"Выберите пример в Components. На панели Controls измените свойства. Значок кисти переключает тему, а вкладка Accessibility показывает результаты автоматических проверок. С клавиатуры пройдите по элементам клавишей Tab и проверьте видимость фокуса."})]})},l=["Introduction"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <main className="guide">\r
      <div className="cover">\r
        <div>\r
          <small className="kicker">MIZU UI　 /　 1.0.0</small>\r
          <h1>\r
            Дизайн-система\r
            <br />\r
            <em>Mizu</em>\r
          </h1>\r
          <p>\r
            Десять компонентов для онлайн-скетчбука. Собирайте панели\r
            инструментов, формы и диалоги на React 19.\r
          </p>\r
          <div className="row">\r
            <a className="go" href="https://manhyato.github.io/mizu-web/" target="_blank" rel="noreferrer">\r
              Открыть скетчбук ↗\r
            </a>\r
            <a href="https://github.com/Manhyato/mizu-ui" target="_blank" rel="noreferrer">\r
              GitHub ↗\r
            </a>\r
          </div>\r
        </div>\r
        <img src={koi} alt="Художница на спине огненного карпа" />\r
      </div>\r
      <div className="chapters">\r
        {[["01", "Основы", "Палитра, шрифты, отступы, скругления и тени.", "foundations--colors"], ["02", "Компоненты", "Свойства, состояния и примеры кода.", "mizu-button--docs"], ["03", "Композиции", "Панель рисования и форма экспорта.", "examples--drawing-toolbar"]].map(([n, title, body, id]) => <a key={n} target="_top" href={"./?path=/" + (id.endsWith("docs") ? "docs" : "story") + "/" + id}>\r
            <small>{n} ↗</small>\r
            <h2>{title}</h2>\r
            {body}\r
          </a>)}\r
      </div>\r
      <h2>Быстрый старт</h2>\r
      <p>\r
        Установите{" "}\r
        <a href="https://www.npmjs.com/package/mizu-draw-ui" target="_blank" rel="noreferrer">\r
          пакет из npm\r
        </a>{" "}\r
        и один раз подключите таблицу стилей.\r
      </p>\r
      <pre>\r
        <code>npm install mizu-draw-ui@1.0.0</code>\r
      </pre>\r
      <pre>\r
        <code>{\`import { Button } from 'mizu-draw-ui'
import 'mizu-draw-ui/style.css'

export function Sketch() {
  return (
    <div data-theme="light">
      <Button onClick={() => window.print()}>Печать</Button>
    </div>
  )
}\`}</code>\r
      </pre>\r
      <h2>Как проверять компоненты</h2>\r
      <p>\r
        Выберите пример в Components. На панели Controls измените свойства.\r
        Значок кисти переключает тему, а вкладка Accessibility показывает\r
        результаты автоматических проверок. С клавиатуры пройдите по элементам\r
        клавишей Tab и проверьте видимость фокуса.\r
      </p>\r
    </main>
}`,...r.parameters?.docs?.source}}};export{r as Introduction,l as __namedExportsOrder,c as default};
