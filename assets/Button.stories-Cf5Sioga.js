import{B as c}from"./index-D2vebBfH.js";import"./iframe-BDB_5j51.js";import"./preload-helper-PPVm8Dsz.js";const m={component:c,title:"Components/Button",id:"mizu-button",argTypes:{variant:{description:"Выберите primary для главного действия, outline для второстепенного или ghost для кнопки без рамки."},size:{description:"Меняет размер текста и внутренние отступы. Варианты sm, md и lg."},loading:{description:"Показывает «Загрузка…» и блокирует повторный клик."},disabled:{description:"Запрещает нажатие и исключает кнопку из порядка Tab."},children:{description:"Текст или иконка. Для кнопки без текста передайте aria-label."},className:{description:"Дополнительный CSS-класс корневой кнопки."},onClick:{description:"Обработчик нажатия мышью или активации с клавиатуры.",action:"click"}},parameters:{docs:{description:{component:"Кнопка действия. Настройте размер, оформление и состояние."}}},args:{children:"Рисовать",variant:"primary",size:"md",disabled:!1,loading:!1}},r={},e={args:{size:"sm"}},a={args:{size:"lg"}},s={args:{children:"Нажми Tab"},parameters:{docs:{description:{story:"Нажмите Tab для фокуса, затем Enter или пробел. Наведите указатель и удерживайте кнопку мыши для проверки активного состояния."}}}},u={args:{variant:"outline"}},o={args:{variant:"ghost"}},t={args:{disabled:!0}},n={args:{loading:!0}},l=["Default","Small","Large","Keyboard","Outline","Ghost","Disabled","Loading"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    size: "sm"
  }
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    size: "lg"
  }
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Нажми Tab"
  },
  parameters: {
    docs: {
      description: {
        story: "Нажмите Tab для фокуса, затем Enter или пробел. Наведите указатель и удерживайте кнопку мыши для проверки активного состояния."
      }
    }
  }
}`,...s.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "outline"
  }
}`,...u.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "ghost"
  }
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    loading: true
  }
}`,...n.parameters?.docs?.source}}};export{r as Default,t as Disabled,o as Ghost,s as Keyboard,a as Large,n as Loading,u as Outline,e as Small,l as __namedExportsOrder,m as default};
