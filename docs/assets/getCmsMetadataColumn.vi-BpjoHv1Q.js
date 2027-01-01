import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/getCmsMetadataColumn - Cột JSONB Metadata`}),`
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};