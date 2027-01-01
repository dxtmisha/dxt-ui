import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsCreatedOriginItem - Thực thể nguồn tạo bản ghi`}),`
`,c.jsx(t.h1,{id:`lớp-cmscreatedoriginitem`,children:`Lớp CmsCreatedOriginItem`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` đại diện cho một thực thể `,c.jsx(t.strong,{children:`Nguồn tạo bản ghi CMS`}),` gắn với schema Drizzle `,c.jsx(t.code,{children:`createdOrigins`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Lớp kế thừa `,c.jsx(t.code,{children:`CmsDbBasicInfoAbstract<typeof createdOrigins, CmsCreatedOrigin>`}),` và định tuyến lỗi vận hành qua nhóm `,c.jsx(t.code,{children:`ErrorCenter`}),` `,c.jsx(t.code,{children:`'cms-created-origin'`}),` (`,c.jsx(t.code,{children:`CMS_CREATED_ORIGIN_ERROR_GROUP`}),`).`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ bản nháp và bản ghi đã lưu`}),` — có thể khởi tạo rỗng (`,c.jsx(t.code,{children:`new CmsCreatedOriginItem()`}),`), với dữ liệu một phần hoặc với bản chụp đầy đủ từ CSDL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Vòng đời CRUD và tìm kiếm đầy đủ`}),` — kế thừa `,c.jsx(t.code,{children:`load(id)`}),`, `,c.jsx(t.code,{children:`loadByCode(code)`}),`, `,c.jsx(t.code,{children:`reload()`}),`, `,c.jsx(t.code,{children:`existsInDatabase()`}),`, `,c.jsx(t.code,{children:`setData()`}),`, `,c.jsx(t.code,{children:`create()`}),`, `,c.jsx(t.code,{children:`update()`}),`, `,c.jsx(t.code,{children:`save()`}),`, `,c.jsx(t.code,{children:`delete()`}),` và `,c.jsx(t.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xác thực trường và chuyển đổi trạng thái`}),` — tự động chuẩn hóa và xác thực `,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`name`}),`, `,c.jsx(t.code,{children:`description`}),`, `,c.jsx(t.code,{children:`systemStatus`}),`, cùng `,c.jsx(t.code,{children:`createdAt`}),` / `,c.jsx(t.code,{children:`updatedAt`}),`; hỗ trợ gọi nối chuỗi đồng bộ `,c.jsx(t.code,{children:`activate()`}),`, `,c.jsx(t.code,{children:`block()`}),` và `,c.jsx(t.code,{children:`softDelete()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thu hẹp kiểu cho getter & bảo vệ bản ghi hệ thống`}),` — bên trong khối `,c.jsx(t.code,{children:`if (item.hasId())`}),`, tự động thu hẹp kiểu trả về của `,c.jsx(t.code,{children:`getId()`}),`, `,c.jsx(t.code,{children:`getCode()`}),`, `,c.jsx(t.code,{children:`getName()`}),`, `,c.jsx(t.code,{children:`getDescription()`}),`, `,c.jsx(t.code,{children:`getSystemStatus()`}),`, `,c.jsx(t.code,{children:`getCreatedAt()`}),` và `,c.jsx(t.code,{children:`getUpdatedAt()`}),`, đồng thời ghi đè `,c.jsx(t.code,{children:`isSystem()`}),` để nhận diện nguồn tạo hệ thống đã lưu (`,c.jsx(t.code,{children:`hasId() && code === 'system'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.h3,{id:`new-cmscreatedoriginitem`,children:c.jsx(t.code,{children:`new CmsCreatedOriginItem`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo lớp bọc thực thể nguồn tạo bản ghi gắn với bảng `,c.jsx(t.code,{children:`createdOrigins`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: Partial<CmsCreatedOrigin>`}),` — Bản chụp một phần hoặc đầy đủ tùy chọn của bản ghi nguồn tạo.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý thực thể CSDL CMS tùy chọn (mặc định `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` — Thực thể bọc bản ghi.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsCreatedOriginItem } from '@dxtmisha/cms-api'

// Tạo nguồn tạo mới
const origin = new CmsCreatedOriginItem()
await origin
  .setData({
    code: 'web-portal',
    name: 'Web Portal',
    description: 'Bản ghi tạo từ cổng web'
  })
  .save()

// Tải theo mã duy nhất và khóa
const existing = new CmsCreatedOriginItem()
await existing.loadByCode('web-portal')
if (existing.hasId()) {
  await existing.block().save()
}
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`phương-thức-công-khai`,children:`Phương thức công khai`}),`
`,c.jsx(t.h4,{id:`issystem`,children:c.jsx(t.code,{children:`isSystem`})}),`
`,c.jsxs(t.p,{children:[`Ghi đè `,c.jsx(t.code,{children:`CmsDbCreatedOriginAbstract.isSystem()`}),` để kiểm tra xem nguồn tạo đã lưu này có phải là nguồn hệ thống hay không (`,c.jsx(t.code,{children:`this.hasId() && (super.isSystem() || CmsVerification.normalizeCode(this.getCode(), false) === 'system')`}),`). Trả về `,c.jsx(t.code,{children:`false`}),` đối với bản nháp chưa lưu (`,c.jsx(t.code,{children:`!hasId()`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu bản ghi đã lưu và `,c.jsx(t.code,{children:`code === 'system'`}),`, ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.h2,{id:`api-kế-thừa`,children:`API kế thừa`}),`
`,c.jsx(t.p,{children:`Toàn bộ các getter, setter và thao tác CSDL công khai khác được kế thừa từ hệ thống lớp trừu tượng thực thể CMS:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Getter`}),`: `,c.jsx(t.code,{children:`hasId()`}),`, `,c.jsx(t.code,{children:`getId()`}),`, `,c.jsx(t.code,{children:`getData()`}),`, `,c.jsx(t.code,{children:`getCode()`}),`, `,c.jsx(t.code,{children:`getName()`}),`, `,c.jsx(t.code,{children:`getDescription()`}),`, `,c.jsx(t.code,{children:`getSystemStatus()`}),`, `,c.jsx(t.code,{children:`getCreatedAt()`}),`, `,c.jsx(t.code,{children:`getUpdatedAt()`}),`, `,c.jsx(t.code,{children:`toJSON()`}),`, `,c.jsx(t.code,{children:`toJSONString()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thay đổi cục bộ`}),`: `,c.jsx(t.code,{children:`setData(data?)`}),`, `,c.jsx(t.code,{children:`activate()`}),`, `,c.jsx(t.code,{children:`block()`}),`, `,c.jsx(t.code,{children:`softDelete()`}),`, `,c.jsx(t.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thao tác CSDL`}),`: `,c.jsx(t.code,{children:`load(id)`}),`, `,c.jsx(t.code,{children:`loadByCode(code)`}),`, `,c.jsx(t.code,{children:`reload()`}),`, `,c.jsx(t.code,{children:`existsInDatabase()`}),`, `,c.jsx(t.code,{children:`create()`}),`, `,c.jsx(t.code,{children:`update()`}),`, `,c.jsx(t.code,{children:`save()`}),`, `,c.jsx(t.code,{children:`delete()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xây dựng payload`}),`: `,c.jsx(t.code,{children:`buildCreateValues(input?)`}),`, `,c.jsx(t.code,{children:`buildUpdateValues(input?)`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};