import{j as u,r as p}from"./iframe-BDB_5j51.js";import"./preload-helper-PPVm8Dsz.js";const F={title:"Foundations",tags:["!autodocs"],parameters:{layout:"fullscreen",controls:{disable:!0}}};function n({title:e,description:r,children:s}){return u.jsxs("main",{className:"guide",children:[u.jsx("small",{className:"kicker",children:"Mizu　 /　 Foundations"}),u.jsx("h1",{children:e}),u.jsx("p",{children:r}),s]})}const x={paper:"Фон страницы",surface:"Поверхность",ink:"Основной текст",muted:"Вторичный текст",accent:"Действие",border:"Граница",ring:"Фокус"};function m({theme:e}){const r=p.useRef(null),[s,E]=p.useState([]);return p.useLayoutEffect(()=>{const a=getComputedStyle(r.current);E(Object.keys(x).map(l=>a.getPropertyValue("--"+l).trim()))},[e]),u.jsxs("div",{ref:r,className:"palette","data-theme":e,children:[u.jsx("h2",{children:e==="light"?"Светлая тема":"Тёмная тема"}),Object.entries(x).map(([a,l],B)=>u.jsxs("div",{className:"sample",children:[u.jsx("i",{style:{background:"var(--"+a+")"}}),u.jsxs("div",{children:[l,u.jsxs("code",{children:["--",a]})]}),u.jsx("code",{children:s[B]})]},a))]})}const d={render:()=>u.jsx(n,{title:"Цвета",description:"Значения читаются из CSS-переменных библиотеки. Укажите data-theme на контейнере, чтобы сменить палитру для всех вложенных элементов.",children:u.jsxs("div",{className:"duo",children:[u.jsx(m,{theme:"light"}),u.jsx(m,{theme:"dark"})]})})},i={render:()=>u.jsx(n,{title:"Типографика",description:"Компоненты наследуют шрифт приложения. На лендинге Mizu используется Manrope, а Caveat добавляет рукописные акценты.",children:[["Manrope · 800 · 48 px","Рисуй, как"],["Caveat · 700 · 64 px","чувствуешь"],["Manrope · 700 · 24 px","Кисти и ластик"],["Manrope · 500 · 16 px","Выбери инструмент и сделай первый штрих."],["Manrope · 700 · 14 px","Сохранить рисунок"]].map(([e,r],s)=>u.jsxs("div",{className:"spec",children:[u.jsx("code",{children:e}),u.jsx("div",{style:{fontWeight:[800,700,700,500,700][s],fontSize:[48,64,24,16,14][s]},children:s===1?u.jsx("em",{children:r}):r})]},r))})},t={render:()=>u.jsx(n,{title:"Отступы",description:"В библиотеке базовый отступ --gap равен 16 px. Ниже приведены примеры расстояний из компонентов и лендинга.",children:[[4,"Вкладки"],[8,"Подпись поля"],[10,"Элементы кнопки"],[16,"Базовый интервал"],[20,"Сетка карточек"],[28,"Внутри карточки"],[32,"Пункты меню"]].map(([e,r])=>u.jsxs("div",{className:"sample",children:[u.jsxs("code",{children:[e," px"]}),u.jsx("b",{style:{width:Number(e)*3}}),r]},r))})},o={name:"Border Radius",render:()=>u.jsx(n,{title:"Скругления",description:"Крупные поверхности используют --radius, а кнопки и вкладки используют --pill.",children:u.jsx("div",{className:"shapes",children:[["12px","Поле ввода"],["var(--radius)","Карточка · 22 px"],["var(--pill)","Кнопка · 100 px"],["50%","Цвет палитры"]].map(([e,r])=>u.jsxs("div",{children:[u.jsx("i",{style:{borderRadius:e,width:e==="50%"?76:140}}),r,u.jsx("code",{children:e})]},r))})})},c={render:()=>u.jsx(n,{title:"Тени",description:"Контур отделяет кнопку от фона. Мягкая тень подчёркивает границу холста и положение мобильного меню над страницей.",children:u.jsx("div",{className:"shapes",children:[["inset 0 0 0 1px var(--border)","Контур кнопки"],["0 12px 40px #28305b0c","Холст лендинга"],["0 12px 32px #1112","Мобильное меню"]].map(([e,r])=>u.jsxs("div",{children:[u.jsx("i",{style:{boxShadow:e,background:"var(--surface)",borderRadius:16}}),r,u.jsx("code",{children:e})]},r))})})},A=["Colors","Typography","Spacing","BorderRadius","Shadows"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <Page title="Цвета" description="Значения читаются из CSS-переменных библиотеки. Укажите data-theme на контейнере, чтобы сменить палитру для всех вложенных элементов.">\r
      <div className="duo">\r
        <Palette theme="light" />\r
        <Palette theme="dark" />\r
      </div>\r
    </Page>
}`,...d.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <Page title="Типографика" description="Компоненты наследуют шрифт приложения. На лендинге Mizu используется Manrope, а Caveat добавляет рукописные акценты.">\r
      {[["Manrope · 800 · 48 px", "Рисуй, как"], ["Caveat · 700 · 64 px", "чувствуешь"], ["Manrope · 700 · 24 px", "Кисти и ластик"], ["Manrope · 500 · 16 px", "Выбери инструмент и сделай первый штрих."], ["Manrope · 700 · 14 px", "Сохранить рисунок"]].map(([label, text], i) => <div className="spec" key={text}>\r
          <code>{label}</code>\r
          <div style={{
        fontWeight: [800, 700, 700, 500, 700][i],
        fontSize: [48, 64, 24, 16, 14][i]
      }}>\r
            {i === 1 ? <em>{text}</em> : text}\r
          </div>\r
        </div>)}\r
    </Page>
}`,...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <Page title="Отступы" description="В библиотеке базовый отступ --gap равен 16 px. Ниже приведены примеры расстояний из компонентов и лендинга.">\r
      {[[4, "Вкладки"], [8, "Подпись поля"], [10, "Элементы кнопки"], [16, "Базовый интервал"], [20, "Сетка карточек"], [28, "Внутри карточки"], [32, "Пункты меню"]].map(([size, label]) => <div className="sample" key={label}>\r
          <code>{size} px</code>\r
          <b style={{
        width: Number(size) * 3
      }} />\r
          {label}\r
        </div>)}\r
    </Page>
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Border Radius",
  render: () => <Page title="Скругления" description="Крупные поверхности используют --radius, а кнопки и вкладки используют --pill.">\r
      <div className="shapes">\r
        {[["12px", "Поле ввода"], ["var(--radius)", "Карточка · 22 px"], ["var(--pill)", "Кнопка · 100 px"], ["50%", "Цвет палитры"]].map(([radius, label]) => <div key={label}>\r
            <i style={{
          borderRadius: radius,
          width: radius === "50%" ? 76 : 140
        }} />\r
            {label}\r
            <code>{radius}</code>\r
          </div>)}\r
      </div>\r
    </Page>
}`,...o.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <Page title="Тени" description="Контур отделяет кнопку от фона. Мягкая тень подчёркивает границу холста и положение мобильного меню над страницей.">\r
      <div className="shapes">\r
        {[["inset 0 0 0 1px var(--border)", "Контур кнопки"], ["0 12px 40px #28305b0c", "Холст лендинга"], ["0 12px 32px #1112", "Мобильное меню"]].map(([shadow, label]) => <div key={label}>\r
            <i style={{
          boxShadow: shadow,
          background: "var(--surface)",
          borderRadius: 16
        }} />\r
            {label}\r
            <code>{shadow}</code>\r
          </div>)}\r
      </div>\r
    </Page>
}`,...c.parameters?.docs?.source}}};export{o as BorderRadius,d as Colors,c as Shadows,t as Spacing,i as Typography,A as __namedExportsOrder,F as default};
