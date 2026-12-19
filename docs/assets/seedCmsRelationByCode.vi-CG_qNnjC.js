import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Functions/seedCmsRelationByCode - Gán liên kết theo mã bất biến`}),`
`,c.jsx(n.h1,{id:`seedcmsrelationbycode`,children:c.jsx(n.code,{children:`seedCmsRelationByCode`})}),`
`,c.jsxs(n.p,{children:[`Gán liên kết một cách bất biến (idempotent) giữa mã định danh thực thể nguồn (`,c.jsx(n.code,{children:`sourceId`}),`) và các bản ghi đích theo mã (`,c.jsx(n.code,{children:`code`}),`) thông qua bảng trung gian nhiều-nhiều trong PostgreSQL. Hàm xác định tên thuộc tính cột qua `,c.jsx(n.code,{children:`toColumnKey`}),`, truy vấn hàng loạt ID của bản ghi đích, loại bỏ cặp trùng lặp và chèn dữ liệu bằng `,c.jsx(n.code,{children:`onConflictDoNothing({ target: [sourceColumn, targetColumn] })`}),`.`]}),`
`,c.jsx(n.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Trích xuất và loại bỏ trùng lặp toàn bộ `,c.jsx(n.code,{children:`targetCodes`}),` từ `,c.jsx(n.code,{children:`options.links`}),`; thoát sớm mà không truy vấn DB nếu danh sách mã rỗng.`]}),`
`,c.jsxs(n.li,{children:[`Xác định khóa thuộc tính TypeScript của `,c.jsx(n.code,{children:`sourceColumn`}),` và `,c.jsx(n.code,{children:`targetColumn`}),` trên `,c.jsx(n.code,{children:`relationTable`}),` qua `,c.jsx(n.code,{children:`toColumnKey`}),`, thoát an toàn nếu cột không khớp bảng.`]}),`
`,c.jsxs(n.li,{children:[`Truy vấn `,c.jsx(n.code,{children:`targetTable`}),` một lần bằng `,c.jsx(n.code,{children:`inArray(targetTable.code, targetCodes)`}),` để ánh xạ từng `,c.jsx(n.code,{children:`code`}),` sang `,c.jsx(n.code,{children:`id`}),` số.`]}),`
`,c.jsxs(n.li,{children:[`Tạo danh sách hàng liên kết đã khử trùng lặp (bỏ qua các mã không tìm thấy) và thực hiện chèn hàng loạt `,c.jsx(n.code,{children:`.insert(relationTable).values(rows).onConflictDoNothing({ target: [sourceColumn, targetColumn] })`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`database: CmsDbExecutor`}),` — Thực thể Drizzle database đã định kiểu hoặc transaction executor đang hoạt động.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsSeedRelationByCodeOptions<TRelationTable, TTargetTable>`}),` — Cấu hình khởi tạo liên kết:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`relationTable: TRelationTable`}),` — Schema của bảng liên kết trung gian.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sourceColumn: PgColumn`}),` — Cột ID thực thể nguồn trên `,c.jsx(n.code,{children:`relationTable`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`targetColumn: PgColumn`}),` — Cột ID thực thể đích trên `,c.jsx(n.code,{children:`relationTable`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`targetTable: TTargetTable`}),` — Schema bảng đích có cột `,c.jsx(n.code,{children:`id`}),` và `,c.jsx(n.code,{children:`code`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`links: readonly CmsSeedRelationByCodeLink[]`}),` — Danh sách liên kết ghép cặp `,c.jsx(n.code,{children:`sourceId: number`}),` với `,c.jsx(n.code,{children:`targetCodes: readonly string[]`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ràng-buộc-generic-generic-constraints`,children:`Ràng buộc Generic (Generic Constraints)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TRelationTable extends PgTable = PgTable`}),` — Schema bảng liên kết kế thừa từ Drizzle `,c.jsx(n.code,{children:`PgTable`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TTargetTable extends CmsDbCodeTable = CmsDbCodeTable`}),` — Schema bảng đích có cột `,c.jsx(n.code,{children:`id`}),` và cột `,c.jsx(n.code,{children:`code`}),` duy nhất.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<void>`}),` — Hoàn tất sau khi chèn tất cả liên kết hợp lệ và bỏ qua các xung đột đã tồn tại.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { seedCmsRelationByCode } from '@dxtmisha/cms-api'

await db.transaction(async (tx) => {
  await seedCmsRelationByCode(tx, {
    relationTable: rolePermissions,
    sourceColumn: rolePermissions.roleId,
    targetColumn: rolePermissions.permissionId,
    targetTable: permissions,
    links: [
      { sourceId: adminRole.id, targetCodes: ['users:read', 'users:write'] },
      { sourceId: viewerRole.id, targetCodes: ['users:read'] }
    ]
  })
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};