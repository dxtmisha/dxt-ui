import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsCreatedOriginItem - Thực thể nguồn tạo bản ghi`}),`
`,c.jsx(n.h1,{id:`lớp-cmscreatedoriginitem`,children:`Lớp CmsCreatedOriginItem`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` đại diện cho một thực thể `,c.jsx(n.strong,{children:`Nguồn tạo bản ghi CMS`}),` gắn với schema Drizzle `,c.jsx(n.code,{children:`createdOrigins`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Lớp kế thừa `,c.jsx(n.code,{children:`CmsDbBasicInfoAbstract<typeof createdOrigins, CmsCreatedOrigin>`}),` và định tuyến lỗi vận hành qua nhóm `,c.jsx(n.code,{children:`ErrorCenter`}),` `,c.jsx(n.code,{children:`'cms-created-origin'`}),` (`,c.jsx(n.code,{children:`CMS_CREATED_ORIGIN_ERROR_GROUP`}),`).`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ bản nháp và bản ghi đã lưu`}),` — có thể khởi tạo rỗng (`,c.jsx(n.code,{children:`new CmsCreatedOriginItem()`}),`), với dữ liệu một phần hoặc với bản chụp đầy đủ từ CSDL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vòng đời CRUD và tìm kiếm đầy đủ`}),` — kế thừa `,c.jsx(n.code,{children:`load(id)`}),`, `,c.jsx(n.code,{children:`loadByCode(code)`}),`, `,c.jsx(n.code,{children:`reload()`}),`, `,c.jsx(n.code,{children:`existsInDatabase()`}),`, `,c.jsx(n.code,{children:`setData()`}),`, `,c.jsx(n.code,{children:`create()`}),`, `,c.jsx(n.code,{children:`update()`}),`, `,c.jsx(n.code,{children:`save()`}),`, `,c.jsx(n.code,{children:`delete()`}),` và `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xác thực trường và chuyển đổi trạng thái`}),` — tự động chuẩn hóa và xác thực `,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`name`}),`, `,c.jsx(n.code,{children:`description`}),`, `,c.jsx(n.code,{children:`systemStatus`}),`, cùng `,c.jsx(n.code,{children:`createdAt`}),` / `,c.jsx(n.code,{children:`updatedAt`}),`; hỗ trợ gọi nối chuỗi đồng bộ `,c.jsx(n.code,{children:`activate()`}),`, `,c.jsx(n.code,{children:`block()`}),` và `,c.jsx(n.code,{children:`softDelete()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thu hẹp kiểu cho getter & bảo vệ bản ghi hệ thống`}),` — bên trong khối `,c.jsx(n.code,{children:`if (item.hasId())`}),`, tự động thu hẹp kiểu trả về của `,c.jsx(n.code,{children:`getId()`}),`, `,c.jsx(n.code,{children:`getCode()`}),`, `,c.jsx(n.code,{children:`getName()`}),`, `,c.jsx(n.code,{children:`getDescription()`}),`, `,c.jsx(n.code,{children:`getSystemStatus()`}),`, `,c.jsx(n.code,{children:`getCreatedAt()`}),` và `,c.jsx(n.code,{children:`getUpdatedAt()`}),`, đồng thời ghi đè `,c.jsx(n.code,{children:`isSystem()`}),` để nhận diện nguồn tạo hệ thống đã lưu (`,c.jsx(n.code,{children:`hasId() && code === 'system'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.h3,{id:`new-cmscreatedoriginitem`,children:c.jsx(n.code,{children:`new CmsCreatedOriginItem`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo lớp bọc thực thể nguồn tạo bản ghi gắn với bảng `,c.jsx(n.code,{children:`createdOrigins`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: Partial<CmsCreatedOrigin>`}),` — Bản chụp một phần hoặc đầy đủ tùy chọn của bản ghi nguồn tạo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý thực thể CSDL CMS tùy chọn (mặc định `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` — Thực thể bọc bản ghi.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsCreatedOriginItem } from '@dxtmisha/cms-api'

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
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`phương-thức-công-khai`,children:`Phương thức công khai`}),`
`,c.jsx(n.h4,{id:`issystem`,children:c.jsx(n.code,{children:`isSystem`})}),`
`,c.jsxs(n.p,{children:[`Ghi đè `,c.jsx(n.code,{children:`CmsDbCreatedOriginAbstract.isSystem()`}),` để kiểm tra xem nguồn tạo đã lưu này có phải là nguồn hệ thống hay không (`,c.jsx(n.code,{children:`this.hasId() && (super.isSystem() || CmsVerification.normalizeCode(this.getCode(), false) === 'system')`}),`). Trả về `,c.jsx(n.code,{children:`false`}),` đối với bản nháp chưa lưu (`,c.jsx(n.code,{children:`!hasId()`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu bản ghi đã lưu và `,c.jsx(n.code,{children:`code === 'system'`}),`, ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.h2,{id:`api-kế-thừa`,children:`API kế thừa`}),`
`,c.jsx(n.p,{children:`Toàn bộ các getter, setter và thao tác CSDL công khai khác được kế thừa từ hệ thống lớp trừu tượng thực thể CMS:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Getter`}),`: `,c.jsx(n.code,{children:`hasId()`}),`, `,c.jsx(n.code,{children:`getId()`}),`, `,c.jsx(n.code,{children:`getData()`}),`, `,c.jsx(n.code,{children:`getCode()`}),`, `,c.jsx(n.code,{children:`getName()`}),`, `,c.jsx(n.code,{children:`getDescription()`}),`, `,c.jsx(n.code,{children:`getSystemStatus()`}),`, `,c.jsx(n.code,{children:`getCreatedAt()`}),`, `,c.jsx(n.code,{children:`getUpdatedAt()`}),`, `,c.jsx(n.code,{children:`toJSON()`}),`, `,c.jsx(n.code,{children:`toJSONString()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thay đổi cục bộ`}),`: `,c.jsx(n.code,{children:`setData(data?)`}),`, `,c.jsx(n.code,{children:`activate()`}),`, `,c.jsx(n.code,{children:`block()`}),`, `,c.jsx(n.code,{children:`softDelete()`}),`, `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thao tác CSDL`}),`: `,c.jsx(n.code,{children:`load(id)`}),`, `,c.jsx(n.code,{children:`loadByCode(code)`}),`, `,c.jsx(n.code,{children:`reload()`}),`, `,c.jsx(n.code,{children:`existsInDatabase()`}),`, `,c.jsx(n.code,{children:`create()`}),`, `,c.jsx(n.code,{children:`update()`}),`, `,c.jsx(n.code,{children:`save()`}),`, `,c.jsx(n.code,{children:`delete()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xây dựng payload`}),`: `,c.jsx(n.code,{children:`buildCreateValues(input?)`}),`, `,c.jsx(n.code,{children:`buildUpdateValues(input?)`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};