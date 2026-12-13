import{j as c}from"./iframe-B2-Xui-o.js";import{S as s}from"./index-IF2_5IK3.js";import"./preload-helper-PPVm8Dsz.js";const{useArgs:d}=__STORYBOOK_MODULE_PREVIEW_API__,l={component:s,title:"MIZU/Slider",parameters:{docs:{description:{component:"Ползунок с границами и единицами измерения."}}},args:{label:"Размер",value:12,min:1,max:60,unit:" px",disabled:!1},render:function(o){const[,t]=d();return c.jsx(s,{...o,onChange:n=>t({value:n})})}},e={},r={args:{value:48}},a={args:{disabled:!0}},g=["Default","Large","Disabled"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:"{}",...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    value: 48
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...a.parameters?.docs?.source}}};export{e as Default,a as Disabled,r as Large,g as __namedExportsOrder,l as default};
