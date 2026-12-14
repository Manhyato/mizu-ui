import{j as m}from"./iframe-BDB_5j51.js";import{S as t}from"./index-D2vebBfH.js";import"./preload-helper-PPVm8Dsz.js";const{useArgs:d}=__STORYBOOK_MODULE_PREVIEW_API__,v={component:t,title:"Components/Slider",id:"mizu-slider",argTypes:{label:{description:"Подпись рядом с ползунком."},min:{description:"Нижняя граница диапазона включительно."},max:{description:"Верхняя граница диапазона включительно."},value:{description:"Текущее число в пределах min и max."},unit:{description:"Суффикс после значения, например « px» или «%»."},disabled:{description:"Блокирует изменение значения."},onChange:{description:"Возвращает новое число при перетаскивании или нажатии стрелок."}},parameters:{docs:{description:{component:"Ползунок с границами и единицами измерения."}}},args:{label:"Размер",value:12,min:1,max:60,unit:" px",disabled:!1},render:function(u){const[,c]=d();return m.jsx(t,{...u,onChange:i=>c({value:i})})}},e={},r={args:{value:1}},a={args:{value:60}},s={args:{label:"Непрозрачность",unit:"%",min:0,max:100,value:65}},o={args:{value:48}},n={args:{disabled:!0}},b=["Default","Minimum","Maximum","Percent","Large","Disabled"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:"{}",...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    value: 1
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    value: 60
  }
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Непрозрачность",
    unit: "%",
    min: 0,
    max: 100,
    value: 65
  }
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    value: 48
  }
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...n.parameters?.docs?.source}}};export{e as Default,n as Disabled,o as Large,a as Maximum,r as Minimum,s as Percent,b as __namedExportsOrder,v as default};
