import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Functions/seedCmsByCode - Khởi tạo bảng theo mã bất biến`}),`
`,c.jsx(n.h1,{id:`seedcmsbycode`,children:c.jsx(n.code,{children:`seedCmsByCode`})}),`
`,c.jsxs(n.p,{children:[`Hàm trợ giúp tổng quát chèn dữ liệu bất biến vào mọi bảng Drizzle có cột `,c.jsx(n.code,{children:`code`}),` duy nhất (`,c.jsx(n.code,{children:`CmsDbCodeTable`}),`) bằng `,c.jsx(n.code,{children:`onConflictDoNothing({ target: table.code })`}),` và trả về toàn bộ bản ghi đã lưu khớp với danh sách mã.`]}),`
`,c.jsx(n.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Trả về `,c.jsx(n.code,{children:`[]`}),` ngay lập tức mà không truy vấn DB nếu mảng `,c.jsx(n.code,{children:`items`}),` rỗng.`]}),`
`,c.jsxs(n.li,{children:[`Thực thi một truy vấn chèn hàng loạt `,c.jsx(n.code,{children:`.insert(table).values([...items]).onConflictDoNothing({ target: table.code })`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Loại bỏ trùng lặp danh sách `,c.jsx(n.code,{children:`code`}),` bằng `,c.jsx(n.code,{children:`uniqueArray`}),` và chọn các bản ghi tương ứng qua `,c.jsx(n.code,{children:`inArray(table.code, codes)`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`database: CmsDbExecutor`}),` — Thực thể Drizzle database đã định kiểu hoặc transaction executor đang hoạt động.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`table: TTable`}),` — Schema bảng Drizzle có cột `,c.jsx(n.code,{children:`code`}),` duy nhất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items: readonly TItem[]`}),` — Danh sách bản ghi chỉ đọc cần chèn có chứa trường `,c.jsx(n.code,{children:`code`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ràng-buộc-generic-generic-constraints`,children:`Ràng buộc Generic (Generic Constraints)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TTable extends CmsDbCodeTable`}),` — Schema bảng PostgreSQL đích có cột `,c.jsx(n.code,{children:`id`}),` và `,c.jsx(n.code,{children:`code`}),` duy nhất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TItem extends TTable['$inferInsert'] & { code: string } = TTable['$inferInsert'] & { code: string }`}),` — Kiểu dữ liệu chèn bắt buộc có `,c.jsx(n.code,{children:`code: string`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<TTable['$inferSelect'][]>`}),` — Danh sách các hàng đã lưu trong bảng khớp với mã đầu vào.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { createdOrigins, seedCmsByCode } from '@dxtmisha/cms-api'

const records = await seedCmsByCode(db, createdOrigins, [
  { code: 'system', name: 'System' },
  { code: 'api', name: 'API' }
])
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};