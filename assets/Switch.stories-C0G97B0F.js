import{j as n}from"./iframe-BDB_5j51.js";import{b as t}from"./index-D2vebBfH.js";import"./preload-helper-PPVm8Dsz.js";const{useArgs:i}=__STORYBOOK_MODULE_PREVIEW_API__,g={component:t,title:"Components/Switch",id:"mizu-switch",argTypes:{label:{description:"Название переключателя для скринридера и видимая подпись при отсутствии children."},checked:{description:"Текущее состояние. Передайте true для включённого режима."},onChange:{description:"Возвращает следующее логическое значение."},disabled:{description:"Запрещает переключение."},children:{description:"Альтернативная видимая подпись, например иконка."}},parameters:{docs:{description:{component:"Переключатель с управляемым состоянием."}}},args:{label:"Ночная тема",checked:!1,disabled:!1},render:function(c){const[,o]=i();return n.jsx(t,{...c,onChange:d=>o({checked:d})})}},e={},r={args:{checked:!0,disabled:!0}},s={args:{checked:!0}},a={args:{disabled:!0}},h=["Default","ActiveDisabled","Active","Disabled"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:"{}",...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    checked: true,
    disabled: true
  }
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    checked: true
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...a.parameters?.docs?.source}}};export{s as Active,r as ActiveDisabled,e as Default,a as Disabled,h as __namedExportsOrder,g as default};
