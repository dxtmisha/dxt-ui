import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/Registry - Sổ đăng ký toàn cục (Static)`}),`
`,c.jsx(t.h1,{id:`lớp-registry`,children:`Lớp Registry`}),`
`,c.jsxs(t.p,{children:[`Lớp bao tĩnh cho một thực thể singleton `,c.jsx(t.code,{children:`RegistryInstance`}),` duy nhất trên toàn tiến trình. Lưu trữ các thiết lập toàn cục của ứng dụng và các bản ghi có thể thực thi, được định danh bằng `,c.jsx(t.code,{children:`id`}),` duy nhất và gom nhóm theo `,c.jsx(t.code,{children:`group`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Sổ đăng ký này `,c.jsx(t.strong,{children:`được chia sẻ có chủ đích trên toàn bộ tiến trình máy chủ`}),` (bao gồm các yêu cầu SSR). Không lưu dữ liệu riêng theo người dùng hoặc yêu cầu trong `,c.jsx(t.code,{children:`Registry`}),`; dùng `,c.jsx(t.code,{children:`ServerStorage`}),` hoặc một `,c.jsx(t.code,{children:`RegistryInstance`}),` riêng khi cần cách ly.`]}),`
`,c.jsx(t.h2,{id:`mối-quan-hệ-với-registryinstance`,children:`Mối quan hệ với RegistryInstance`}),`
`,c.jsxs(t.p,{children:[`Tất cả phương thức tĩnh ủy quyền trực tiếp cho `,c.jsx(t.code,{children:`Registry.getItem()`}),`, vốn khởi tạo lười và trả về một `,c.jsx(t.code,{children:`RegistryInstance`}),` dùng chung duy nhất.`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`kiểm-tra--truy-cập`,children:`Kiểm tra & Truy cập`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(id: RegistryId): boolean`}),` — Kiểm tra bản ghi có tồn tại và đang hoạt động hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`has(id: RegistryId, includeInactive?: boolean): boolean`}),` — Kiểm tra bản ghi có `,c.jsx(t.code,{children:`id`}),` có tồn tại không (mặc định tính cả bản ghi không hoạt động; `,c.jsx(t.code,{children:`includeInactive = true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasGroup(group: RegistryGroup, includeInactive?: boolean): boolean`}),` — Kiểm tra có bản ghi nào thuộc `,c.jsx(t.code,{children:`group`}),` không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get<Data = Record<string, unknown>, Result = unknown>(id: RegistryId, includeInactive?: boolean): RegistryItem<Data, Result> | undefined`}),` — Trả về bản ghi theo `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByGroup<Data = Record<string, unknown>, Result = unknown>(group: RegistryGroup, includeInactive?: boolean): RegistryItem<Data, Result>[]`}),` — Trả về các bản ghi thuộc `,c.jsx(t.code,{children:`group`}),`, sắp xếp theo độ ưu tiên giảm dần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(): RegistryInstance`}),` — Trả về thực thể singleton toàn cục `,c.jsx(t.code,{children:`RegistryInstance`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList<Data = Record<string, unknown>, Result = unknown>(includeInactive?: boolean): RegistryItem<Data, Result>[]`}),` — Trả về bản sao nông các bản ghi đã sắp xếp theo độ ưu tiên giảm dần.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`đăng-ký--dọn-dẹp`,children:`Đăng ký & Dọn dẹp`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add<Data = Record<string, unknown>, Result = unknown>(item: RegistryItem<Data, Result>): void`}),` — Thêm bản ghi hoặc thay thế bản ghi cùng `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addCallback(callback: RegistryChangeCallback): void`}),` — Đăng ký hàm callback được gọi khi có thay đổi thực tế (`,c.jsx(t.code,{children:`'add' | 'addList' | 'remove' | 'removeByGroup' | 'reset'`}),`); tham chiếu trùng lặp sẽ bị bỏ qua.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addList<Data = Record<string, unknown>, Result = unknown>(items: ReadonlyArray<RegistryItem<Data, Result>>): void`}),` / `,c.jsx(t.code,{children:`addList(items: ReadonlyArray<RegistryItem<unknown, unknown>>): void`}),` — Thêm nhiều bản ghi đồng nhất hoặc không đồng nhất, thay thế các `,c.jsx(t.code,{children:`id`}),` trùng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(id: RegistryId): void`}),` — Xóa bản ghi theo `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeByGroup(group: RegistryGroup): void`}),` — Xóa tất cả bản ghi thuộc `,c.jsx(t.code,{children:`group`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeCallback(callback: RegistryChangeCallback): void`}),` — Hủy đăng ký hàm theo dõi thay đổi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): void`}),` — Xóa tất cả bản ghi khỏi sổ đăng ký toàn cục nhưng giữ nguyên các callback đã đăng ký.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`thực-thi`,children:`Thực thi`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`execute<Result = unknown>(id: RegistryId): Result | undefined`}),` — Thực thi bản ghi đang hoạt động theo `,c.jsx(t.code,{children:`id`}),` bằng cách truyền `,c.jsx(t.code,{children:`item.data`}),` vào `,c.jsx(t.code,{children:`item.execute`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executeByGroup<Result = unknown>(group: RegistryGroup): Result[]`}),` — Thực thi tất cả bản ghi đang hoạt động trong `,c.jsx(t.code,{children:`group`}),` theo thứ tự độ ưu tiên giảm dần.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Registry } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};