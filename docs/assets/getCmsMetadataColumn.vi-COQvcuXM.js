import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Functions/getCmsMetadataColumn - Cột JSONB Metadata`}),`
`,c.jsx(n.h1,{id:`getcmsmetadatacolumn`,children:c.jsx(n.code,{children:`getCmsMetadataColumn`})}),`
`,c.jsxs(n.p,{children:[`Trả về định nghĩa cột JSONB `,c.jsx(n.code,{children:`metadata`}),` tiêu chuẩn (`,c.jsx(n.code,{children:`jsonb('metadata').$type<TMetadata>().notNull().default({} as TMetadata)`}),`) với kiểu dữ liệu generic chặt chẽ cho bảng PostgreSQL trong CMS.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsx(n.h3,{id:`ràng-buộc-generic-generic-constraints`,children:`Ràng buộc Generic (Generic Constraints)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TMetadata extends Record<string, unknown> = Record<string, unknown>`}),` — Cấu trúc dữ liệu metadata lưu trong cột JSONB.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` Bản đồ cột Drizzle gồm:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`metadata`}),` — Cột JSONB bắt buộc với giá trị mặc định `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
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