import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/seedCmsRelationByCode - Gán liên kết theo mã bất biến`}),`
`,c.jsx(t.h1,{id:`seedcmsrelationbycode`,children:c.jsx(t.code,{children:`seedCmsRelationByCode`})}),`
`,c.jsxs(t.p,{children:[`Gán liên kết một cách bất biến (idempotent) giữa mã định danh thực thể nguồn (`,c.jsx(t.code,{children:`sourceId`}),`) và các bản ghi đích theo mã (`,c.jsx(t.code,{children:`code`}),`) thông qua bảng trung gian nhiều-nhiều trong PostgreSQL. Hàm xác định tên thuộc tính cột qua `,c.jsx(t.code,{children:`toColumnKey`}),`, truy vấn hàng loạt ID của bản ghi đích, loại bỏ cặp trùng lặp và chèn dữ liệu bằng `,c.jsx(t.code,{children:`onConflictDoNothing({ target: [sourceColumn, targetColumn] })`}),`.`]}),`
`,c.jsx(t.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Trích xuất và loại bỏ trùng lặp toàn bộ `,c.jsx(t.code,{children:`targetCodes`}),` từ `,c.jsx(t.code,{children:`options.links`}),`; thoát sớm mà không truy vấn DB nếu danh sách mã rỗng.`]}),`
`,c.jsxs(t.li,{children:[`Xác định khóa thuộc tính TypeScript của `,c.jsx(t.code,{children:`sourceColumn`}),` và `,c.jsx(t.code,{children:`targetColumn`}),` trên `,c.jsx(t.code,{children:`relationTable`}),` qua `,c.jsx(t.code,{children:`toColumnKey`}),`, thoát an toàn nếu cột không khớp bảng.`]}),`
`,c.jsxs(t.li,{children:[`Truy vấn `,c.jsx(t.code,{children:`targetTable`}),` một lần bằng `,c.jsx(t.code,{children:`inArray(targetTable.code, targetCodes)`}),` để ánh xạ từng `,c.jsx(t.code,{children:`code`}),` sang `,c.jsx(t.code,{children:`id`}),` số.`]}),`
`,c.jsxs(t.li,{children:[`Tạo danh sách hàng liên kết đã khử trùng lặp (bỏ qua các mã không tìm thấy) và thực hiện chèn hàng loạt `,c.jsx(t.code,{children:`.insert(relationTable).values(rows).onConflictDoNothing({ target: [sourceColumn, targetColumn] })`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`database: CmsDbExecutor`}),` — Thực thể Drizzle database đã định kiểu hoặc transaction executor đang hoạt động.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsSeedRelationByCodeOptions<TRelationTable, TTargetTable>`}),` — Cấu hình khởi tạo liên kết:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`relationTable: TRelationTable`}),` — Schema của bảng liên kết trung gian.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sourceColumn: PgColumn`}),` — Cột ID thực thể nguồn trên `,c.jsx(t.code,{children:`relationTable`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`targetColumn: PgColumn`}),` — Cột ID thực thể đích trên `,c.jsx(t.code,{children:`relationTable`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`targetTable: TTargetTable`}),` — Schema bảng đích có cột `,c.jsx(t.code,{children:`id`}),` và `,c.jsx(t.code,{children:`code`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`links: readonly CmsSeedRelationByCodeLink[]`}),` — Danh sách liên kết ghép cặp `,c.jsx(t.code,{children:`sourceId: number`}),` với `,c.jsx(t.code,{children:`targetCodes: readonly string[]`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ràng-buộc-generic-generic-constraints`,children:`Ràng buộc Generic (Generic Constraints)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TRelationTable extends PgTable = PgTable`}),` — Schema bảng liên kết kế thừa từ Drizzle `,c.jsx(t.code,{children:`PgTable`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TTargetTable extends CmsDbCodeTable = CmsDbCodeTable`}),` — Schema bảng đích có cột `,c.jsx(t.code,{children:`id`}),` và cột `,c.jsx(t.code,{children:`code`}),` duy nhất.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<void>`}),` — Hoàn tất sau khi chèn tất cả liên kết hợp lệ và bỏ qua các xung đột đã tồn tại.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { seedCmsRelationByCode } from '@dxtmisha/cms-api'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};