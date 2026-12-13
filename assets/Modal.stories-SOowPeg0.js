import{j as e}from"./iframe-B2-Xui-o.js";import{M as t,B as n}from"./index-IF2_5IK3.js";import"./preload-helper-PPVm8Dsz.js";const{useArgs:c}=__STORYBOOK_MODULE_PREVIEW_API__,l={component:t,title:"MIZU/Modal",parameters:{docs:{description:{component:"Нативный диалог с закрытием по Escape."}}},args:{title:"Мой эскиз",children:"Рисунок готов к экспорту.",size:"sm",open:!1},render:function(a){const[,o]=c();return e.jsxs(e.Fragment,{children:[e.jsx(n,{onClick:()=>o({open:!0}),children:"Открыть"}),e.jsx(t,{...a,onClose:()=>o({open:!1})})]})}},s={},r={args:{size:"md"}},u=["Default","Wide"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    size: "md"
  }
}`,...r.parameters?.docs?.source}}};export{s as Default,r as Wide,u as __namedExportsOrder,l as default};
