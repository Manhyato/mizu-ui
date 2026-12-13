import{j as n}from"./iframe-B2-Xui-o.js";import{b as a}from"./index-IF2_5IK3.js";import"./preload-helper-PPVm8Dsz.js";const{useArgs:d}=__STORYBOOK_MODULE_PREVIEW_API__,l={component:a,title:"MIZU/Switch",parameters:{docs:{description:{component:"Переключатель с управляемым состоянием."}}},args:{label:"Ночная тема",checked:!1,disabled:!1},render:function(t){const[,o]=d();return n.jsx(a,{...t,onChange:c=>o({checked:c})})}},e={},r={args:{checked:!0}},s={args:{disabled:!0}},g=["Default","Active","Disabled"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:"{}",...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    checked: true
  }
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...s.parameters?.docs?.source}}};export{r as Active,e as Default,s as Disabled,g as __namedExportsOrder,l as default};
