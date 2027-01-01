import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/SchemaStaticInclude - Построители микроразметки schema.org`}),`
`,c.jsx(n.h1,{id:`класс-schemastaticinclude`,children:`Класс SchemaStaticInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`SchemaStaticInclude`}),` формирует `,c.jsx(n.strong,{children:`статическую микроразметку schema.org`}),`: атрибуты и скрытые теги. Не хранит состояния и безопасен для SSR.`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`атрибуты`,children:`Атрибуты`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`scope(type: SchemaType): SchemaList`}),` — открывает элемент указанного типа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`property(name: string): SchemaList`}),` — помечает элемент как свойство.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item(name: string, type: SchemaType): SchemaList`}),` — свойство с вложенным элементом.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`meta(name, value?) / link(name, href?): SchemaList`}),` — атрибуты тегов `,c.jsx(n.code,{children:`meta`}),` и `,c.jsx(n.code,{children:`link`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`рендеринг`,children:`Рендеринг`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`renderMeta(name, value?) / renderLink(name, href?): VNode[]`}),` — рендерят тег только при наличии значения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url(term: string): string`}),` — полный адрес термина schema.org.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { SchemaStaticInclude } from '@dxtmisha/constructor'

SchemaStaticInclude.scope('Brand') // { itemscope: '', itemtype: 'https://schema.org/Brand' }
SchemaStaticInclude.property('name') // { itemprop: 'name' }
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};