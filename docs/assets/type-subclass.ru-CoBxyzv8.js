import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/properties/types/Подкласс (subclass)`}),`
`,c.jsx(n.h1,{id:`подкласс-subclass`,children:`Подкласс (subclass)`}),`
`,c.jsxs(n.p,{children:[`Тип `,c.jsx(n.code,{children:`subclass`}),` используется для создания вложенных структурных элементов по методологии BEM (Блок-Элемент-Модификатор). Привязка этого типа к узлу предписывает компилятору сгенерировать дочерний CSS-класс, используя родительское имя как основу (например, `,c.jsx(n.code,{children:`&__element`}),`).`]}),`
`,c.jsxs(n.p,{children:[`Наиболее частый и лаконичный способ создать подкласс — использование префикса `,c.jsx(n.code,{children:`#`}),`. Для строгой, развернутой структурной разметки тип `,c.jsx(n.code,{children:`subclass`}),` можно объявить явно через свойство `,c.jsx(n.code,{children:`_type`}),`. Оба подхода генерируют идентичный результат.`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Входная конфигурация (`,c.jsx(n.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "card": {
    "padding": "16px",
    
    "#icon": {                   // Использование алиаса #
      "width": "24px"
    },
    
    "content": {                 // Явное объявление типа
      "_type": "subclass",
      "display": "flex"
    }
  }
}
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ожидаемый результат генерации (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.card {
  padding: 16px;

  &__icon {
    width: 24px;
  }

  &__content {
    display: flex;
  }
}
`})}),`
`,c.jsxs(n.p,{children:[`Использование типа `,c.jsx(n.code,{children:`subclass`}),` гарантирует надежную инкапсуляцию стилей и предотвращает глобальное загрязнение CSS, жестко привязывая внутренние элементы к их компоненту-родителю.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};