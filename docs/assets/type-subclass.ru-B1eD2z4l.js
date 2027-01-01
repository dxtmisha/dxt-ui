import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/properties/types/Подкласс (subclass)`}),`
`,c.jsx(t.h1,{id:`подкласс-subclass`,children:`Подкласс (subclass)`}),`
`,c.jsxs(t.p,{children:[`Тип `,c.jsx(t.code,{children:`subclass`}),` используется для создания вложенных структурных элементов по методологии BEM (Блок-Элемент-Модификатор). Привязка этого типа к узлу предписывает компилятору сгенерировать дочерний CSS-класс, используя родительское имя как основу (например, `,c.jsx(t.code,{children:`&__element`}),`).`]}),`
`,c.jsxs(t.p,{children:[`Наиболее частый и лаконичный способ создать подкласс — использование префикса `,c.jsx(t.code,{children:`#`}),`. Для строгой, развернутой структурной разметки тип `,c.jsx(t.code,{children:`subclass`}),` можно объявить явно через свойство `,c.jsx(t.code,{children:`_type`}),`. Оба подхода генерируют идентичный результат.`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Входная конфигурация (`,c.jsx(t.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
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
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Ожидаемый результат генерации (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.card {
  padding: 16px;

  &__icon {
    width: 24px;
  }

  &__content {
    display: flex;
  }
}
`})}),`
`,c.jsxs(t.p,{children:[`Использование типа `,c.jsx(t.code,{children:`subclass`}),` гарантирует надежную инкапсуляцию стилей и предотвращает глобальное загрязнение CSS, жестко привязывая внутренние элементы к их компоненту-родителю.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};