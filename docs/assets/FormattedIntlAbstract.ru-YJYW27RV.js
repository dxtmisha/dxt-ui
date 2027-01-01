import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/FormattedIntlAbstract - Базовая логика локального форматирования`}),`
`,c.jsx(t.h1,{id:`класс-formattedintlabstract`,children:`Класс FormattedIntlAbstract`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`FormattedIntlAbstract`}),` наследует `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` и выбирает `,c.jsx(t.strong,{children:`общий форматтер локали`}),` для компонентов с необязательным prop `,c.jsx(t.code,{children:`language`}),`. Это основа `,c.jsx(t.code,{children:`FormattedGeo`}),`, `,c.jsx(t.code,{children:`FormattedPlural`}),` и подобных классов.`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getIntl(): GeoIntl`}),` — форматтер для `,c.jsx(t.code,{children:`props.language`}),` или для реактивной глобальной локали.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsxs(t.p,{children:[`Наследуйте класс и вызывайте `,c.jsx(t.code,{children:`getIntl()`}),` внутри `,c.jsx(t.code,{children:`computed`}),`, чтобы значение обновлялось при смене локали.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};