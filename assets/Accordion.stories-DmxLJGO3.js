import{A as o}from"./index-D2vebBfH.js";import"./iframe-BDB_5j51.js";import"./preload-helper-PPVm8Dsz.js";const n={component:o,title:"Components/Accordion",id:"mizu-accordion",argTypes:{items:{description:"Список разделов. Используйте уникальный заголовок title и содержимое content."},multiple:{description:"Разрешает оставить открытыми сразу несколько ответов."},compact:{description:"Уменьшает вертикальные отступы заголовков с 22 до 10 px."}},parameters:{docs:{description:{component:"Раскрывающиеся ответы. В режиме multiple можно открыть несколько."}}},args:{items:[{title:"Как начать?",content:"Выберите кисть."},{title:"Как сохранить?",content:"Нажмите «Сохранить»."}],multiple:!1,compact:!1}},u={},e={args:{items:[{title:"Сохранится ли эскиз после обновления страницы?",content:"Перед обновлением скачайте PNG. После перезагрузки память вкладки очистится."}]}},t={args:{multiple:!0}},r={args:{compact:!0}},p=["Default","LongAnswer","Multiple","Compact"];u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:"{}",...u.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      title: "Сохранится ли эскиз после обновления страницы?",
      content: "Перед обновлением скачайте PNG. После перезагрузки память вкладки очистится."
    }]
  }
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    multiple: true
  }
}`,...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    compact: true
  }
}`,...r.parameters?.docs?.source}}};export{r as Compact,u as Default,e as LongAnswer,t as Multiple,p as __namedExportsOrder,n as default};
