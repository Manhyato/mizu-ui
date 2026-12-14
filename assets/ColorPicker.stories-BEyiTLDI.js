import{j as n}from"./iframe-BDB_5j51.js";import{a as s}from"./index-D2vebBfH.js";import"./preload-helper-PPVm8Dsz.js";const{useArgs:m}=__STORYBOOK_MODULE_PREVIEW_API__,l={component:s,title:"Components/ColorPicker",id:"mizu-colorpicker",argTypes:{colors:{description:"Набор уникальных HEX-цветов для быстрых кнопок."},value:{description:"Выбранный цвет в формате #rrggbb."},custom:{description:"Добавляет кнопку «+» для выбора цвета средствами браузера."},onChange:{description:"Возвращает выбранный HEX-цвет. Обновите value в родительском компоненте."}},parameters:{docs:{description:{component:"Палитра с возможностью добавить свой цвет."}}},args:{colors:["#254cdd","#ff6143","#fec641"],value:"#254cdd",custom:!0},render:function(a){const[,t]=m();return n.jsx(s,{...a,onChange:c=>t({value:c})})}},r={},e={args:{value:"#19735a"}},o={args:{custom:!1}},g=["Default","CustomColor","Fixed"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    value: "#19735a"
  }
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    custom: false
  }
}`,...o.parameters?.docs?.source}}};export{e as CustomColor,r as Default,o as Fixed,g as __namedExportsOrder,l as default};
