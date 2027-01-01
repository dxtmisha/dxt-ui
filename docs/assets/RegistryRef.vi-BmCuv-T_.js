import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Classes/RegistryRef - Sổ đăng ký toàn cục phản ứng`}),`
`,c.jsx(t.h1,{id:`lớp-registryref`,children:`Lớp RegistryRef`}),`
`,c.jsxs(t.p,{children:[`Lớp bao tĩnh phản ứng cho `,c.jsx(t.code,{children:`Registry`}),` toàn cục từ `,c.jsx(t.code,{children:`@dxtmisha/functional-basic`}),`. Lớp đăng ký một lần vào `,c.jsx(t.code,{children:`Registry.addCallback(...)`}),` thông qua một bộ đếm phiên bản dùng chung, nên mọi `,c.jsx(t.code,{children:`ComputedRef`}),` trả về đều tự động cập nhật khi sổ đăng ký thay đổi mà không rò rỉ listener theo từng yêu cầu SSR.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phản ứng tự động`}),` — mọi thao tác `,c.jsx(t.code,{children:`add`}),`, `,c.jsx(t.code,{children:`addList`}),`, `,c.jsx(t.code,{children:`remove`}),`, `,c.jsx(t.code,{children:`removeByGroup`}),`, hoặc `,c.jsx(t.code,{children:`reset`}),` trên `,c.jsx(t.code,{children:`Registry`}),` (hoặc `,c.jsx(t.code,{children:`RegistryRef`}),`) đều làm mới các `,c.jsx(t.code,{children:`computed`}),` và `,c.jsx(t.code,{children:`watch`}),` phụ thuộc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tham số phản ứng`}),` — `,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`group`}),`, và `,c.jsx(t.code,{children:`includeInactive`}),` chấp nhận giá trị thường hoặc Vue ref (`,c.jsx(t.code,{children:`RefOrNormal`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Một đăng ký duy nhất`}),` — chỉ đăng ký một lần trên toàn tiến trình, phù hợp vòng đời SSR của `,c.jsx(t.code,{children:`Registry`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Tránh `,c.jsx(t.code,{children:`computed()`}),` lồng nhau`]}),` — có thể đọc `,c.jsx(t.code,{children:`RegistryRef.getVersion().value`}),` bên trong `,c.jsx(t.code,{children:`computed()`}),` hoặc `,c.jsx(t.code,{children:`watch()`}),` hiện có.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`cách-dùng`,children:`Cách dùng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Registry, RegistryRef } from '@dxtmisha/functional'

const theme = RegistryRef.get<{ mode: string }>('theme')
const settings = RegistryRef.getByGroup('settings')

Registry.add({
  id: 'theme',
  group: 'settings',
  data: { mode: 'dark' }
})

theme.value?.data?.mode // 'dark'
settings.value.length // 1
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`đọc-phản-ứng`,children:`Đọc phản ứng`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(id: RefOrNormal<RegistryId>): ComputedRef<boolean>`}),` — Trả về cờ hoạt động dạng computed cho `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`has(id: RefOrNormal<RegistryId>, includeInactive?: RefOrNormal<boolean>): ComputedRef<boolean>`}),` — Trả về cờ tồn tại dạng computed (mặc định `,c.jsx(t.code,{children:`includeInactive = true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasGroup(group: RefOrNormal<RegistryGroup>, includeInactive?: RefOrNormal<boolean>): ComputedRef<boolean>`}),` — Trả về cờ computed cho biết `,c.jsx(t.code,{children:`group`}),` có bản ghi nào không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get<Data = Record<string, unknown>, Result = unknown>(id: RefOrNormal<RegistryId>, includeInactive?: RefOrNormal<boolean>): ComputedRef<RegistryItem<Data, Result> | undefined>`}),` — Trả về bản ghi dạng computed khớp với `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByGroup<Data = Record<string, unknown>, Result = unknown>(group: RefOrNormal<RegistryGroup>, includeInactive?: RefOrNormal<boolean>): ComputedRef<RegistryItem<Data, Result>[]>`}),` — Trả về danh sách computed các bản ghi thuộc `,c.jsx(t.code,{children:`group`}),`, sắp xếp theo độ ưu tiên giảm dần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList<Data = Record<string, unknown>, Result = unknown>(includeInactive?: RefOrNormal<boolean>): ComputedRef<RegistryItem<Data, Result>[]>`}),` — Trả về bản sao nông dạng computed các bản ghi theo độ ưu tiên giảm dần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getVersion(): Readonly<ShallowRef<number>>`}),` — Trả về ref bộ đếm thay đổi chỉ đọc dùng chung.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`đăng-ký-dọn-dẹp--thực-thi`,children:`Đăng ký, dọn dẹp & thực thi`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add<Data = Record<string, unknown>, Result = unknown>(item: RegistryItem<Data, Result>): void`}),` — Thêm hoặc thay thế bản ghi trong `,c.jsx(t.code,{children:`Registry`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addCallback(callback: RegistryChangeCallback): void`}),` — Đăng ký hàm theo dõi thay đổi trên `,c.jsx(t.code,{children:`Registry`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addList<Data = Record<string, unknown>, Result = unknown>(items: ReadonlyArray<RegistryItem<Data, Result>>): void`}),` / `,c.jsx(t.code,{children:`addList(items: ReadonlyArray<RegistryItem<unknown, unknown>>): void`}),` — Thêm nhiều bản ghi đồng nhất hoặc không đồng nhất vào `,c.jsx(t.code,{children:`Registry`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(id: RegistryId): void`}),` — Xóa bản ghi theo `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeByGroup(group: RegistryGroup): void`}),` — Xóa tất cả bản ghi thuộc `,c.jsx(t.code,{children:`group`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeCallback(callback: RegistryChangeCallback): void`}),` — Hủy đăng ký hàm theo dõi thay đổi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): void`}),` — Xóa tất cả bản ghi khỏi `,c.jsx(t.code,{children:`Registry`}),` nhưng giữ nguyên các callback đã đăng ký.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`execute<Result = unknown>(id: RegistryId): Result | undefined`}),` — Thực thi bản ghi đang hoạt động theo `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executeByGroup<Result = unknown>(group: RegistryGroup): Result[]`}),` — Thực thi tất cả bản ghi đang hoạt động trong `,c.jsx(t.code,{children:`group`}),` theo thứ tự độ ưu tiên giảm dần.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};