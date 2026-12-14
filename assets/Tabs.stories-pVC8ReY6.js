import{j as c}from"./iframe-BDB_5j51.js";import{T as o}from"./index-D2vebBfH.js";import"./preload-helper-PPVm8Dsz.js";const{useArgs:u}=__STORYBOOK_MODULE_PREVIEW_API__,g={component:o,title:"Components/Tabs",id:"mizu-tabs",argTypes:{options:{description:"Уникальные названия доступных инструментов."},label:{description:"Доступное название группы выбора для скринридера."},value:{description:"Активный пункт. Передайте одно из значений options."},variant:{description:"Solid выделяет выбор заливкой, line подчёркивает его."},onChange:{description:"Возвращает название выбранного пункта при нажатии или переключении стрелками."}},parameters:{docs:{description:{component:"Выбор одного инструмента. Перемещайтесь стрелками."}}},args:{options:["Тушь","Маркер","Ластик"],value:"Тушь",label:"Кисти",variant:"solid"},render:function(n){const[,t]=u();return c.jsx(o,{...n,onChange:i=>t({value:i})})}},e={},r={args:{value:"Маркер"}},s={args:{options:["Тушь","Маркер"]}},a={args:{variant:"line"}},v=["Default","Marker","TwoOptions","Line"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:"{}",...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    value: "Маркер"
  }
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    options: ["Тушь", "Маркер"]
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "line"
  }
}`,...a.parameters?.docs?.source}}};export{e as Default,a as Line,r as Marker,s as TwoOptions,v as __namedExportsOrder,g as default};
