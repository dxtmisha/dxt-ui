import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/RegistryInstance - Thực thể sổ đăng ký toàn cục`}),`
`,c.jsx(t.h1,{id:`lớp-registryinstance`,children:`Lớp RegistryInstance`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`RegistryInstance`}),` lưu trữ và thực thi các bản ghi có độ ưu tiên, được gom theo `,c.jsx(t.code,{children:`group`}),` và định danh duy nhất bằng `,c.jsx(t.code,{children:`id`}),`. Mỗi bản ghi có thể chứa dữ liệu tùy ý `,c.jsx(t.code,{children:`data`}),`, hàm kiểm tra hoạt động tùy chọn `,c.jsx(t.code,{children:`isActive`}),` (mặc định `,c.jsx(t.code,{children:`true`}),`), độ ưu tiên số `,c.jsx(t.code,{children:`priority`}),` (mặc định `,c.jsx(t.code,{children:`500`}),`) và hàm thực thi tùy chọn `,c.jsx(t.code,{children:`execute`}),` nhận `,c.jsx(t.code,{children:`data`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Bạn có thể tạo các thực thể `,c.jsx(t.code,{children:`RegistryInstance`}),` độc lập khi cần tách biệt, hoặc sử dụng lớp tĩnh `,c.jsx(t.code,{children:`Registry`}),` để dùng một thực thể duy nhất trên toàn tiến trình.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`ID duy nhất & Nhóm`}),` — tra cứu, thực thi hoặc xóa bản ghi theo `,c.jsx(t.code,{children:`id`}),` duy nhất hoặc theo `,c.jsx(t.code,{children:`group`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Sắp xếp theo độ ưu tiên`}),` — bản ghi được sắp xếp theo `,c.jsx(t.code,{children:`priority`}),` giảm dần (giá trị cao chạy trước); cùng độ ưu tiên giữ nguyên thứ tự thêm vào.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiểm tra hoạt động động`}),` — `,c.jsx(t.code,{children:`isActive(data)`}),` được đánh giá khi đọc và khi thực thi (nếu bỏ qua, bản ghi được coi là hoạt động).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`API nối chuỗi`}),` — các phương thức thay đổi trả về `,c.jsx(t.code,{children:`this`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Để tạo thực thể, gọi `,c.jsx(t.code,{children:`new RegistryInstance(items)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items?: ReadonlyArray<RegistryItem<unknown, unknown>>`}),` — danh sách bản ghi ban đầu tùy chọn.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { RegistryInstance } from '@dxtmisha/functional-basic'

const registry = new RegistryInstance([
  {
    id: 'feature-analytics',
    group: 'analytics',
    priority: 100,
    data: { provider: 'ga' },
    execute: data => console.log('Init:', data?.provider)
  }
])
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`kiểm-tra--truy-cập`,children:`Kiểm tra & Truy cập`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(id: RegistryId): boolean`}),` — Kiểm tra bản ghi có tồn tại và đang hoạt động hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`has(id: RegistryId, includeInactive?: boolean): boolean`}),` — Kiểm tra bản ghi có `,c.jsx(t.code,{children:`id`}),` có tồn tại không (mặc định tính cả bản ghi không hoạt động; `,c.jsx(t.code,{children:`includeInactive = true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasGroup(group: RegistryGroup, includeInactive?: boolean): boolean`}),` — Kiểm tra có bản ghi nào thuộc `,c.jsx(t.code,{children:`group`}),` không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get<Data = Record<string, unknown>, Result = unknown>(id: RegistryId, includeInactive?: boolean): RegistryItem<Data, Result> | undefined`}),` — Trả về bản ghi theo `,c.jsx(t.code,{children:`id`}),` (mặc định chỉ bản ghi đang hoạt động).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByGroup<Data = Record<string, unknown>, Result = unknown>(group: RegistryGroup, includeInactive?: boolean): RegistryItem<Data, Result>[]`}),` — Trả về các bản ghi thuộc `,c.jsx(t.code,{children:`group`}),`, sắp xếp theo độ ưu tiên giảm dần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList<Data = Record<string, unknown>, Result = unknown>(includeInactive?: boolean): RegistryItem<Data, Result>[]`}),` — Trả về bản sao nông các bản ghi đã sắp xếp theo độ ưu tiên giảm dần.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`đăng-ký--dọn-dẹp`,children:`Đăng ký & Dọn dẹp`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add<Data = Record<string, unknown>, Result = unknown>(item: RegistryItem<Data, Result>): this`}),` — Thêm bản ghi mới hoặc thay thế bản ghi cùng `,c.jsx(t.code,{children:`id`}),`, rồi sắp xếp lại theo độ ưu tiên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addCallback(callback: RegistryChangeCallback): this`}),` — Đăng ký hàm callback được gọi khi có thay đổi thực tế (`,c.jsx(t.code,{children:`'add' | 'addList' | 'remove' | 'removeByGroup' | 'reset'`}),`); tham chiếu trùng lặp sẽ bị bỏ qua.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addList<Data = Record<string, unknown>, Result = unknown>(items: ReadonlyArray<RegistryItem<Data, Result>>): this`}),` / `,c.jsx(t.code,{children:`addList(items: ReadonlyArray<RegistryItem<unknown, unknown>>): this`}),` — Thêm nhiều bản ghi đồng nhất hoặc không đồng nhất, thay thế các `,c.jsx(t.code,{children:`id`}),` trùng và sắp xếp một lần sau khi cập nhật.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(id: RegistryId): this`}),` — Xóa bản ghi theo `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeByGroup(group: RegistryGroup): this`}),` — Xóa tất cả bản ghi thuộc `,c.jsx(t.code,{children:`group`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeCallback(callback: RegistryChangeCallback): this`}),` — Hủy đăng ký hàm theo dõi thay đổi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Xóa tất cả bản ghi khỏi sổ đăng ký nhưng giữ nguyên các callback đã đăng ký.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`thực-thi`,children:`Thực thi`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`execute<Result = unknown>(id: RegistryId): Result | undefined`}),` — Gọi `,c.jsx(t.code,{children:`item.execute(item.data)`}),` nếu bản ghi tồn tại, đang hoạt động và có `,c.jsx(t.code,{children:`execute`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executeByGroup<Result = unknown>(group: RegistryGroup): Result[]`}),` — Gọi `,c.jsx(t.code,{children:`item.execute(item.data)`}),` cho tất cả bản ghi đang hoạt động có `,c.jsx(t.code,{children:`execute`}),` trong `,c.jsx(t.code,{children:`group`}),` theo thứ tự độ ưu tiên giảm dần và trả về mảng kết quả.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`registryitem`,children:`RegistryItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: RegistryId`}),` — định danh duy nhất bắt buộc (`,c.jsx(t.code,{children:`string`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group: RegistryGroup`}),` — định danh nhóm bắt buộc (`,c.jsx(t.code,{children:`string`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isActive?: (data?: Data) => boolean`}),` — hàm kiểm tra hoạt động tùy chọn (mặc định `,c.jsx(t.code,{children:`true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`priority?: number`}),` — độ ưu tiên số tùy chọn (mặc định `,c.jsx(t.code,{children:`500`}),`, càng cao càng ưu tiên).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: Data`}),` — dữ liệu tùy ý truyền vào `,c.jsx(t.code,{children:`isActive`}),` và `,c.jsx(t.code,{children:`execute`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`execute?: (data?: Data) => Result`}),` — hàm thực thi tùy chọn nhận `,c.jsx(t.code,{children:`data`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};