import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/seedCmsByCode - Khởi tạo bảng theo mã bất biến`}),`
`,c.jsx(t.h1,{id:`seedcmsbycode`,children:c.jsx(t.code,{children:`seedCmsByCode`})}),`
`,c.jsxs(t.p,{children:[`Hàm trợ giúp tổng quát chèn dữ liệu bất biến vào mọi bảng Drizzle có cột `,c.jsx(t.code,{children:`code`}),` duy nhất (`,c.jsx(t.code,{children:`CmsDbCodeTable`}),`) bằng `,c.jsx(t.code,{children:`onConflictDoNothing({ target: table.code })`}),` và trả về toàn bộ bản ghi đã lưu khớp với danh sách mã.`]}),`
`,c.jsx(t.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Trả về `,c.jsx(t.code,{children:`[]`}),` ngay lập tức mà không truy vấn DB nếu mảng `,c.jsx(t.code,{children:`items`}),` rỗng.`]}),`
`,c.jsxs(t.li,{children:[`Thực thi một truy vấn chèn hàng loạt `,c.jsx(t.code,{children:`.insert(table).values([...items]).onConflictDoNothing({ target: table.code })`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Loại bỏ trùng lặp danh sách `,c.jsx(t.code,{children:`code`}),` bằng `,c.jsx(t.code,{children:`uniqueArray`}),` và chọn các bản ghi tương ứng qua `,c.jsx(t.code,{children:`inArray(table.code, codes)`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`database: CmsDbExecutor`}),` — Thực thể Drizzle database đã định kiểu hoặc transaction executor đang hoạt động.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: TTable`}),` — Schema bảng Drizzle có cột `,c.jsx(t.code,{children:`code`}),` duy nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items: readonly TItem[]`}),` — Danh sách bản ghi chỉ đọc cần chèn có chứa trường `,c.jsx(t.code,{children:`code`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ràng-buộc-generic-generic-constraints`,children:`Ràng buộc Generic (Generic Constraints)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TTable extends CmsDbCodeTable`}),` — Schema bảng PostgreSQL đích có cột `,c.jsx(t.code,{children:`id`}),` và `,c.jsx(t.code,{children:`code`}),` duy nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TItem extends TTable['$inferInsert'] & { code: string } = TTable['$inferInsert'] & { code: string }`}),` — Kiểu dữ liệu chèn bắt buộc có `,c.jsx(t.code,{children:`code: string`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<TTable['$inferSelect'][]>`}),` — Danh sách các hàng đã lưu trong bảng khớp với mã đầu vào.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { createdOrigins, seedCmsByCode } from '@dxtmisha/cms-api'

const records = await seedCmsByCode(db, createdOrigins, [
  { code: 'system', name: 'System' },
  { code: 'api', name: 'API' }
])
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};