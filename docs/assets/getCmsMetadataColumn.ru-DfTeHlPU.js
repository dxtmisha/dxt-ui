import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Functions/getCmsMetadataColumn - JSONB-колонка метаданных`}),`
`,c.jsx(n.h1,{id:`getcmsmetadatacolumn`,children:c.jsx(n.code,{children:`getCmsMetadataColumn`})}),`
`,c.jsxs(n.p,{children:[`Возвращает стандартное определение JSONB-колонки `,c.jsx(n.code,{children:`metadata`}),` (`,c.jsx(n.code,{children:`jsonb('metadata').$type<TMetadata>().notNull().default({} as TMetadata)`}),`) с поддержкой строгой generic-типизации для таблиц CMS в PostgreSQL.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsx(n.h3,{id:`ограничения-дженериков-generic-constraints`,children:`Ограничения дженериков (Generic Constraints)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TMetadata extends Record<string, unknown> = Record<string, unknown>`}),` — структура объекта метаданных, хранящегося в JSONB-колонке.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` объект определений колонок Drizzle со свойством:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`metadata`}),` — обязательная JSONB-колонка со значением по умолчанию `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { pgTable } from 'drizzle-orm/pg-core'
import { getCmsBaseColumns, getCmsMetadataColumn } from '@dxtmisha/cms-api'

interface PostMeta extends Record<string, unknown> {
  locale: string
}

export const posts = pgTable('posts', {
  ...getCmsBaseColumns(),
  ...getCmsMetadataColumn<PostMeta>()
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};