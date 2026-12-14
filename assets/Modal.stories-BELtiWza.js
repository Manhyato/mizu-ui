import{j as e}from"./iframe-BDB_5j51.js";import{M as t,B as n}from"./index-D2vebBfH.js";import"./preload-helper-PPVm8Dsz.js";const{useArgs:i}=__STORYBOOK_MODULE_PREVIEW_API__,l={component:t,title:"Components/Modal",id:"mizu-modal",argTypes:{title:{description:"Видимый заголовок и доступное имя диалога."},open:{description:"Открывает диалог при true. При закрытии установите false."},onClose:{description:"Вызывается при нажатии Escape или кнопки закрытия."},size:{description:"Максимальная ширина диалога составляет 400 px для sm и 600 px для md."},children:{description:"Содержимое окна, например форма или поясняющий текст."}},parameters:{docs:{description:{component:"Нативный диалог с закрытием по Escape."}}},args:{title:"Мой эскиз",children:"Рисунок готов к экспорту.",size:"sm",open:!1},render:function(a){const[,o]=i();return e.jsxs(e.Fragment,{children:[e.jsx(n,{onClick:()=>o({open:!0}),children:"Открыть"}),e.jsx(t,{...a,onClose:()=>o({open:!1})})]})}},r={},s={args:{title:"Очистить холст?",children:"Отменить очистку можно стрелкой под холстом."}},u={args:{size:"md"}},E=["Default","Confirmation","Wide"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Очистить холст?",
    children: "Отменить очистку можно стрелкой под холстом."
  }
}`,...s.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    size: "md"
  }
}`,...u.parameters?.docs?.source}}};export{s as Confirmation,r as Default,u as Wide,E as __namedExportsOrder,l as default};
