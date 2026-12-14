import{I as u}from"./index-D2vebBfH.js";import"./iframe-BDB_5j51.js";import"./preload-helper-PPVm8Dsz.js";const n={component:u,title:"Components/Input",id:"mizu-input",argTypes:{label:{description:"Видимая подпись, связанная с полем."},placeholder:{description:"Пример значения, видимый до ввода."},disabled:{description:"Отключает ввод и фокусировку."},error:{description:"Текст ошибки под полем. При непустом значении устанавливается aria-invalid."},defaultValue:{description:"Начальное значение для редактируемого поля."}},parameters:{docs:{description:{component:"Поле с подписью и сообщением об ошибке."}}},args:{label:"Имя файла",placeholder:"Эскиз",disabled:!1,error:""}},r={},e={args:{defaultValue:"Летний этюд"}},a={args:{required:!0,label:"Имя файла *"}},s={args:{error:"Введите имя"}},o={args:{disabled:!0}},i=["Default","Filled","Required","Error","Disabled"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: "Летний этюд"
  }
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    required: true,
    label: "Имя файла *"
  }
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    error: "Введите имя"
  }
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...o.parameters?.docs?.source}}};export{r as Default,o as Disabled,s as Error,e as Filled,a as Required,i as __namedExportsOrder,n as default};
