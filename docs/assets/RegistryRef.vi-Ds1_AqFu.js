import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Classes/RegistryRef - Sổ đăng ký toàn cục phản ứng`}),`
`,c.jsx(n.h1,{id:`lớp-registryref`,children:`Lớp RegistryRef`}),`
`,c.jsxs(n.p,{children:[`Lớp bao tĩnh phản ứng cho `,c.jsx(n.code,{children:`Registry`}),` toàn cục từ `,c.jsx(n.code,{children:`@dxtmisha/functional-basic`}),`. Lớp đăng ký một lần vào `,c.jsx(n.code,{children:`Registry.addCallback(...)`}),` thông qua một bộ đếm phiên bản dùng chung, nên mọi `,c.jsx(n.code,{children:`ComputedRef`}),` trả về đều tự động cập nhật khi sổ đăng ký thay đổi mà không rò rỉ listener theo từng yêu cầu SSR.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phản ứng tự động`}),` — mọi thao tác `,c.jsx(n.code,{children:`add`}),`, `,c.jsx(n.code,{children:`addList`}),`, `,c.jsx(n.code,{children:`remove`}),`, `,c.jsx(n.code,{children:`removeByGroup`}),`, hoặc `,c.jsx(n.code,{children:`reset`}),` trên `,c.jsx(n.code,{children:`Registry`}),` (hoặc `,c.jsx(n.code,{children:`RegistryRef`}),`) đều làm mới các `,c.jsx(n.code,{children:`computed`}),` và `,c.jsx(n.code,{children:`watch`}),` phụ thuộc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tham số phản ứng`}),` — `,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`group`}),`, và `,c.jsx(n.code,{children:`includeInactive`}),` chấp nhận giá trị thường hoặc Vue ref (`,c.jsx(n.code,{children:`RefOrNormal`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Một đăng ký duy nhất`}),` — chỉ đăng ký một lần trên toàn tiến trình, phù hợp vòng đời SSR của `,c.jsx(n.code,{children:`Registry`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Tránh `,c.jsx(n.code,{children:`computed()`}),` lồng nhau`]}),` — có thể đọc `,c.jsx(n.code,{children:`RegistryRef.getVersion().value`}),` bên trong `,c.jsx(n.code,{children:`computed()`}),` hoặc `,c.jsx(n.code,{children:`watch()`}),` hiện có.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`cách-dùng`,children:`Cách dùng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Registry, RegistryRef } from '@dxtmisha/functional'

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
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`đọc-phản-ứng`,children:`Đọc phản ứng`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(id: RefOrNormal<RegistryId>): ComputedRef<boolean>`}),` — Trả về cờ hoạt động dạng computed cho `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`has(id: RefOrNormal<RegistryId>, includeInactive?: RefOrNormal<boolean>): ComputedRef<boolean>`}),` — Trả về cờ tồn tại dạng computed (mặc định `,c.jsx(n.code,{children:`includeInactive = true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasGroup(group: RefOrNormal<RegistryGroup>, includeInactive?: RefOrNormal<boolean>): ComputedRef<boolean>`}),` — Trả về cờ computed cho biết `,c.jsx(n.code,{children:`group`}),` có bản ghi nào không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get<Data = Record<string, unknown>, Result = unknown>(id: RefOrNormal<RegistryId>, includeInactive?: RefOrNormal<boolean>): ComputedRef<RegistryItem<Data, Result> | undefined>`}),` — Trả về bản ghi dạng computed khớp với `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByGroup<Data = Record<string, unknown>, Result = unknown>(group: RefOrNormal<RegistryGroup>, includeInactive?: RefOrNormal<boolean>): ComputedRef<RegistryItem<Data, Result>[]>`}),` — Trả về danh sách computed các bản ghi thuộc `,c.jsx(n.code,{children:`group`}),`, sắp xếp theo độ ưu tiên giảm dần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList<Data = Record<string, unknown>, Result = unknown>(includeInactive?: RefOrNormal<boolean>): ComputedRef<RegistryItem<Data, Result>[]>`}),` — Trả về bản sao nông dạng computed các bản ghi theo độ ưu tiên giảm dần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getVersion(): Readonly<ShallowRef<number>>`}),` — Trả về ref bộ đếm thay đổi chỉ đọc dùng chung.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`đăng-ký-dọn-dẹp--thực-thi`,children:`Đăng ký, dọn dẹp & thực thi`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add<Data = Record<string, unknown>, Result = unknown>(item: RegistryItem<Data, Result>): void`}),` — Thêm hoặc thay thế bản ghi trong `,c.jsx(n.code,{children:`Registry`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addCallback(callback: RegistryChangeCallback): void`}),` — Đăng ký hàm theo dõi thay đổi trên `,c.jsx(n.code,{children:`Registry`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addList<Data = Record<string, unknown>, Result = unknown>(items: ReadonlyArray<RegistryItem<Data, Result>>): void`}),` / `,c.jsx(n.code,{children:`addList(items: ReadonlyArray<RegistryItem<unknown, unknown>>): void`}),` — Thêm nhiều bản ghi đồng nhất hoặc không đồng nhất vào `,c.jsx(n.code,{children:`Registry`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(id: RegistryId): void`}),` — Xóa bản ghi theo `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeByGroup(group: RegistryGroup): void`}),` — Xóa tất cả bản ghi thuộc `,c.jsx(n.code,{children:`group`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeCallback(callback: RegistryChangeCallback): void`}),` — Hủy đăng ký hàm theo dõi thay đổi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): void`}),` — Xóa tất cả bản ghi khỏi `,c.jsx(n.code,{children:`Registry`}),` nhưng giữ nguyên các callback đã đăng ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`execute<Result = unknown>(id: RegistryId): Result | undefined`}),` — Thực thi bản ghi đang hoạt động theo `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executeByGroup<Result = unknown>(group: RegistryGroup): Result[]`}),` — Thực thi tất cả bản ghi đang hoạt động trong `,c.jsx(n.code,{children:`group`}),` theo thứ tự độ ưu tiên giảm dần.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};