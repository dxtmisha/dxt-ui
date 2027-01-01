import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/FormattedDesignAbstract - Базовый дизайн форматированных значений`}),`
`,c.jsx(n.h1,{id:`класс-formatteddesignabstract`,children:`Класс FormattedDesignAbstract`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`FormattedDesignAbstract`}),` наследует `,c.jsx(n.code,{children:`DesignConstructorAbstract`}),` и `,c.jsxs(n.strong,{children:[`рендерит отформатированную строку в `,c.jsx(n.code,{children:`span`})]}),`, сохраняя переданный форматтер и привязки корня. Это основа дизайнов `,c.jsx(n.code,{children:`Formatted*`}),`, например `,c.jsx(n.code,{children:`FormattedUnit`}),` и `,c.jsx(n.code,{children:`FormattedPlural`}),`.`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`protected constructor(name, props, options, ItemConstructor)`}),` — `,c.jsx(n.code,{children:`ItemConstructor`}),` — класс форматтера со строковым свойством `,c.jsx(n.code,{children:`item`}),`.`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly item: Formatter`}),` — экземпляр форматтера.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected initRender(): VNode`}),` — рендерит значение и пробрасывает атрибуты.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsxs(n.p,{children:[`Новый форматируемый компонент передаёт класс своего форматтера в базовый конструктор из собственного класса `,c.jsx(n.code,{children:`Design`}),`.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};