import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/Registry - Sổ đăng ký toàn cục (Static)`}),`
`,c.jsx(n.h1,{id:`lớp-registry`,children:`Lớp Registry`}),`
`,c.jsxs(n.p,{children:[`Lớp bao tĩnh cho một thực thể singleton `,c.jsx(n.code,{children:`RegistryInstance`}),` duy nhất trên toàn tiến trình. Lưu trữ các thiết lập toàn cục của ứng dụng và các bản ghi có thể thực thi, được định danh bằng `,c.jsx(n.code,{children:`id`}),` duy nhất và gom nhóm theo `,c.jsx(n.code,{children:`group`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Sổ đăng ký này `,c.jsx(n.strong,{children:`được chia sẻ có chủ đích trên toàn bộ tiến trình máy chủ`}),` (bao gồm các yêu cầu SSR). Không lưu dữ liệu riêng theo người dùng hoặc yêu cầu trong `,c.jsx(n.code,{children:`Registry`}),`; dùng `,c.jsx(n.code,{children:`ServerStorage`}),` hoặc một `,c.jsx(n.code,{children:`RegistryInstance`}),` riêng khi cần cách ly.`]}),`
`,c.jsx(n.h2,{id:`mối-quan-hệ-với-registryinstance`,children:`Mối quan hệ với RegistryInstance`}),`
`,c.jsxs(n.p,{children:[`Tất cả phương thức tĩnh ủy quyền trực tiếp cho `,c.jsx(n.code,{children:`Registry.getItem()`}),`, vốn khởi tạo lười và trả về một `,c.jsx(n.code,{children:`RegistryInstance`}),` dùng chung duy nhất.`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`kiểm-tra--truy-cập`,children:`Kiểm tra & Truy cập`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(id: RegistryId): boolean`}),` — Kiểm tra bản ghi có tồn tại và đang hoạt động hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`has(id: RegistryId, includeInactive?: boolean): boolean`}),` — Kiểm tra bản ghi có `,c.jsx(n.code,{children:`id`}),` có tồn tại không (mặc định tính cả bản ghi không hoạt động; `,c.jsx(n.code,{children:`includeInactive = true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasGroup(group: RegistryGroup, includeInactive?: boolean): boolean`}),` — Kiểm tra có bản ghi nào thuộc `,c.jsx(n.code,{children:`group`}),` không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get<Data = Record<string, unknown>, Result = unknown>(id: RegistryId, includeInactive?: boolean): RegistryItem<Data, Result> | undefined`}),` — Trả về bản ghi theo `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByGroup<Data = Record<string, unknown>, Result = unknown>(group: RegistryGroup, includeInactive?: boolean): RegistryItem<Data, Result>[]`}),` — Trả về các bản ghi thuộc `,c.jsx(n.code,{children:`group`}),`, sắp xếp theo độ ưu tiên giảm dần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(): RegistryInstance`}),` — Trả về thực thể singleton toàn cục `,c.jsx(n.code,{children:`RegistryInstance`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList<Data = Record<string, unknown>, Result = unknown>(includeInactive?: boolean): RegistryItem<Data, Result>[]`}),` — Trả về bản sao nông các bản ghi đã sắp xếp theo độ ưu tiên giảm dần.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`đăng-ký--dọn-dẹp`,children:`Đăng ký & Dọn dẹp`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add<Data = Record<string, unknown>, Result = unknown>(item: RegistryItem<Data, Result>): void`}),` — Thêm bản ghi hoặc thay thế bản ghi cùng `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addCallback(callback: RegistryChangeCallback): void`}),` — Đăng ký hàm callback được gọi khi có thay đổi thực tế (`,c.jsx(n.code,{children:`'add' | 'addList' | 'remove' | 'removeByGroup' | 'reset'`}),`); tham chiếu trùng lặp sẽ bị bỏ qua.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addList<Data = Record<string, unknown>, Result = unknown>(items: ReadonlyArray<RegistryItem<Data, Result>>): void`}),` / `,c.jsx(n.code,{children:`addList(items: ReadonlyArray<RegistryItem<unknown, unknown>>): void`}),` — Thêm nhiều bản ghi đồng nhất hoặc không đồng nhất, thay thế các `,c.jsx(n.code,{children:`id`}),` trùng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(id: RegistryId): void`}),` — Xóa bản ghi theo `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeByGroup(group: RegistryGroup): void`}),` — Xóa tất cả bản ghi thuộc `,c.jsx(n.code,{children:`group`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeCallback(callback: RegistryChangeCallback): void`}),` — Hủy đăng ký hàm theo dõi thay đổi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): void`}),` — Xóa tất cả bản ghi khỏi sổ đăng ký toàn cục nhưng giữ nguyên các callback đã đăng ký.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`thực-thi`,children:`Thực thi`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`execute<Result = unknown>(id: RegistryId): Result | undefined`}),` — Thực thi bản ghi đang hoạt động theo `,c.jsx(n.code,{children:`id`}),` bằng cách truyền `,c.jsx(n.code,{children:`item.data`}),` vào `,c.jsx(n.code,{children:`item.execute`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executeByGroup<Result = unknown>(group: RegistryGroup): Result[]`}),` — Thực thi tất cả bản ghi đang hoạt động trong `,c.jsx(n.code,{children:`group`}),` theo thứ tự độ ưu tiên giảm dần.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Registry } from '@dxtmisha/functional-basic'

Registry.add({
  id: 'theme-default',
  group: 'settings',
  priority: 800,
  data: { mode: 'dark' },
  isActive: data => Boolean(data?.mode),
  execute: data => data?.mode
})

const mode = Registry.execute<string>('theme-default')
const settings = Registry.getByGroup('settings')
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};