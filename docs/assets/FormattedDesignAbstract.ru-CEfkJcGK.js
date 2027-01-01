import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/FormattedDesignAbstract - Базовый дизайн форматированных значений`}),`
`,c.jsx(t.h1,{id:`класс-formatteddesignabstract`,children:`Класс FormattedDesignAbstract`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`FormattedDesignAbstract`}),` наследует `,c.jsx(t.code,{children:`DesignConstructorAbstract`}),` и `,c.jsxs(t.strong,{children:[`рендерит отформатированную строку в `,c.jsx(t.code,{children:`span`})]}),`, сохраняя переданный форматтер и привязки корня. Это основа дизайнов `,c.jsx(t.code,{children:`Formatted*`}),`, например `,c.jsx(t.code,{children:`FormattedUnit`}),` и `,c.jsx(t.code,{children:`FormattedPlural`}),`.`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`protected constructor(name, props, options, ItemConstructor)`}),` — `,c.jsx(t.code,{children:`ItemConstructor`}),` — класс форматтера со строковым свойством `,c.jsx(t.code,{children:`item`}),`.`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly item: Formatter`}),` — экземпляр форматтера.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected initRender(): VNode`}),` — рендерит значение и пробрасывает атрибуты.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsxs(t.p,{children:[`Новый форматируемый компонент передаёт класс своего форматтера в базовый конструктор из собственного класса `,c.jsx(t.code,{children:`Design`}),`.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};