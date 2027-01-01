import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/RegistryInstance - Thực thể sổ đăng ký toàn cục`}),`
`,c.jsx(n.h1,{id:`lớp-registryinstance`,children:`Lớp RegistryInstance`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`RegistryInstance`}),` lưu trữ và thực thi các bản ghi có độ ưu tiên, được gom theo `,c.jsx(n.code,{children:`group`}),` và định danh duy nhất bằng `,c.jsx(n.code,{children:`id`}),`. Mỗi bản ghi có thể chứa dữ liệu tùy ý `,c.jsx(n.code,{children:`data`}),`, hàm kiểm tra hoạt động tùy chọn `,c.jsx(n.code,{children:`isActive`}),` (mặc định `,c.jsx(n.code,{children:`true`}),`), độ ưu tiên số `,c.jsx(n.code,{children:`priority`}),` (mặc định `,c.jsx(n.code,{children:`500`}),`) và hàm thực thi tùy chọn `,c.jsx(n.code,{children:`execute`}),` nhận `,c.jsx(n.code,{children:`data`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Bạn có thể tạo các thực thể `,c.jsx(n.code,{children:`RegistryInstance`}),` độc lập khi cần tách biệt, hoặc sử dụng lớp tĩnh `,c.jsx(n.code,{children:`Registry`}),` để dùng một thực thể duy nhất trên toàn tiến trình.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`ID duy nhất & Nhóm`}),` — tra cứu, thực thi hoặc xóa bản ghi theo `,c.jsx(n.code,{children:`id`}),` duy nhất hoặc theo `,c.jsx(n.code,{children:`group`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Sắp xếp theo độ ưu tiên`}),` — bản ghi được sắp xếp theo `,c.jsx(n.code,{children:`priority`}),` giảm dần (giá trị cao chạy trước); cùng độ ưu tiên giữ nguyên thứ tự thêm vào.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểm tra hoạt động động`}),` — `,c.jsx(n.code,{children:`isActive(data)`}),` được đánh giá khi đọc và khi thực thi (nếu bỏ qua, bản ghi được coi là hoạt động).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`API nối chuỗi`}),` — các phương thức thay đổi trả về `,c.jsx(n.code,{children:`this`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Để tạo thực thể, gọi `,c.jsx(n.code,{children:`new RegistryInstance(items)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items?: ReadonlyArray<RegistryItem<unknown, unknown>>`}),` — danh sách bản ghi ban đầu tùy chọn.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { RegistryInstance } from '@dxtmisha/functional-basic'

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
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`kiểm-tra--truy-cập`,children:`Kiểm tra & Truy cập`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(id: RegistryId): boolean`}),` — Kiểm tra bản ghi có tồn tại và đang hoạt động hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`has(id: RegistryId, includeInactive?: boolean): boolean`}),` — Kiểm tra bản ghi có `,c.jsx(n.code,{children:`id`}),` có tồn tại không (mặc định tính cả bản ghi không hoạt động; `,c.jsx(n.code,{children:`includeInactive = true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasGroup(group: RegistryGroup, includeInactive?: boolean): boolean`}),` — Kiểm tra có bản ghi nào thuộc `,c.jsx(n.code,{children:`group`}),` không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get<Data = Record<string, unknown>, Result = unknown>(id: RegistryId, includeInactive?: boolean): RegistryItem<Data, Result> | undefined`}),` — Trả về bản ghi theo `,c.jsx(n.code,{children:`id`}),` (mặc định chỉ bản ghi đang hoạt động).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByGroup<Data = Record<string, unknown>, Result = unknown>(group: RegistryGroup, includeInactive?: boolean): RegistryItem<Data, Result>[]`}),` — Trả về các bản ghi thuộc `,c.jsx(n.code,{children:`group`}),`, sắp xếp theo độ ưu tiên giảm dần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList<Data = Record<string, unknown>, Result = unknown>(includeInactive?: boolean): RegistryItem<Data, Result>[]`}),` — Trả về bản sao nông các bản ghi đã sắp xếp theo độ ưu tiên giảm dần.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`đăng-ký--dọn-dẹp`,children:`Đăng ký & Dọn dẹp`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add<Data = Record<string, unknown>, Result = unknown>(item: RegistryItem<Data, Result>): this`}),` — Thêm bản ghi mới hoặc thay thế bản ghi cùng `,c.jsx(n.code,{children:`id`}),`, rồi sắp xếp lại theo độ ưu tiên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addCallback(callback: RegistryChangeCallback): this`}),` — Đăng ký hàm callback được gọi khi có thay đổi thực tế (`,c.jsx(n.code,{children:`'add' | 'addList' | 'remove' | 'removeByGroup' | 'reset'`}),`); tham chiếu trùng lặp sẽ bị bỏ qua.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addList<Data = Record<string, unknown>, Result = unknown>(items: ReadonlyArray<RegistryItem<Data, Result>>): this`}),` / `,c.jsx(n.code,{children:`addList(items: ReadonlyArray<RegistryItem<unknown, unknown>>): this`}),` — Thêm nhiều bản ghi đồng nhất hoặc không đồng nhất, thay thế các `,c.jsx(n.code,{children:`id`}),` trùng và sắp xếp một lần sau khi cập nhật.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(id: RegistryId): this`}),` — Xóa bản ghi theo `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeByGroup(group: RegistryGroup): this`}),` — Xóa tất cả bản ghi thuộc `,c.jsx(n.code,{children:`group`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeCallback(callback: RegistryChangeCallback): this`}),` — Hủy đăng ký hàm theo dõi thay đổi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Xóa tất cả bản ghi khỏi sổ đăng ký nhưng giữ nguyên các callback đã đăng ký.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`thực-thi`,children:`Thực thi`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`execute<Result = unknown>(id: RegistryId): Result | undefined`}),` — Gọi `,c.jsx(n.code,{children:`item.execute(item.data)`}),` nếu bản ghi tồn tại, đang hoạt động và có `,c.jsx(n.code,{children:`execute`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executeByGroup<Result = unknown>(group: RegistryGroup): Result[]`}),` — Gọi `,c.jsx(n.code,{children:`item.execute(item.data)`}),` cho tất cả bản ghi đang hoạt động có `,c.jsx(n.code,{children:`execute`}),` trong `,c.jsx(n.code,{children:`group`}),` theo thứ tự độ ưu tiên giảm dần và trả về mảng kết quả.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`registryitem`,children:`RegistryItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: RegistryId`}),` — định danh duy nhất bắt buộc (`,c.jsx(n.code,{children:`string`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group: RegistryGroup`}),` — định danh nhóm bắt buộc (`,c.jsx(n.code,{children:`string`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isActive?: (data?: Data) => boolean`}),` — hàm kiểm tra hoạt động tùy chọn (mặc định `,c.jsx(n.code,{children:`true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`priority?: number`}),` — độ ưu tiên số tùy chọn (mặc định `,c.jsx(n.code,{children:`500`}),`, càng cao càng ưu tiên).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: Data`}),` — dữ liệu tùy ý truyền vào `,c.jsx(n.code,{children:`isActive`}),` và `,c.jsx(n.code,{children:`execute`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`execute?: (data?: Data) => Result`}),` — hàm thực thi tùy chọn nhận `,c.jsx(n.code,{children:`data`}),`.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};