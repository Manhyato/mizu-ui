import{N as s}from"./index-D2vebBfH.js";import"./iframe-BDB_5j51.js";import"./preload-helper-PPVm8Dsz.js";const n={component:s,title:"Components/Navigation",id:"mizu-navigation",argTypes:{links:{description:"Ссылки с подписями label и уникальными адресами href."},vertical:{description:"Располагает ссылки в столбец. Горизонтальная версия сворачивается в меню при ширине до 800 px."}},parameters:{docs:{description:{component:"Ссылки разделов. На узких экранах появляется кнопка меню."}}},args:{links:[{label:"Кисти",href:"#tools"},{label:"Вопросы",href:"#faq"}],vertical:!1}},e={},r={args:{links:[{label:"Открыть Mizu",href:"https://manhyato.github.io/mizu-web/"}]}},a={args:{vertical:!0}},c=["Default","SingleLink","Vertical"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:"{}",...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    links: [{
      label: "Открыть Mizu",
      href: "https://manhyato.github.io/mizu-web/"
    }]
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    vertical: true
  }
}`,...a.parameters?.docs?.source}}};export{e as Default,r as SingleLink,a as Vertical,c as __namedExportsOrder,n as default};
