import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Composables/useMeta - Quản lý thẻ meta`}),`
`,c.jsx(t.h1,{id:`usemeta`,children:c.jsx(t.code,{children:`useMeta`})}),`
`,c.jsx(t.p,{children:`Composable để quản lý phản ứng các thẻ meta (HTML, Open Graph, Twitter Card) với khả năng tự động đồng bộ hóa DOM. Sử dụng pattern singleton - tất cả các component đều chia sẻ cùng một trạng thái meta.`}),`
`,c.jsxs(t.p,{children:[`Nên sử dụng `,c.jsx(t.code,{children:`setTitle()`}),`, `,c.jsx(t.code,{children:`setDescription()`}),` và các phương thức `,c.jsx(t.code,{children:`set…`}),` khác để thay đổi giá trị. Vẫn hỗ trợ gán trực tiếp vào các ref công khai: metadata được cập nhật đồng bộ khi SSR, còn các thay đổi trong trình duyệt được gộp thành một lần cập nhật.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Trả về:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`title: Ref<string>`}),` — tiêu đề trang phản ứng (không có hậu tố).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`description: Ref<string>`}),` — thẻ meta description phản ứng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`keyword: Ref<string>`}),` — thẻ meta keywords phản ứng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`image: Ref<string>`}),` — URL hình ảnh phản ứng cho Open Graph / Twitter Card.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`canonical: Ref<string>`}),` — URL canonical phản ứng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`robots: Ref<MetaRobots>`}),` — chỉ thị robots phản ứng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`author: Ref<string>`}),` — thẻ meta author phản ứng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`siteName: Ref<string>`}),` — tên trang web phản ứng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getHtmlMeta(): string`}),` — tạo chuỗi HTML cho tất cả các thẻ meta (hữu ích cho SSR).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sync(): void`}),` — đồng bộ hóa tất cả các giá trị phản ứng với trạng thái hiện tại của `,c.jsx(t.code,{children:`MetaStatic`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`update(): void`}),` — cập nhật các giá trị `,c.jsx(t.code,{children:`MetaStatic`}),` bằng trạng thái phản ứng hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updateSsr(): void`}),` — cập nhật các giá trị `,c.jsx(t.code,{children:`MetaStatic`}),` nếu môi trường hiện tại là SSR (không phải môi trường DOM).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTitle(value: string): void`}),` — thiết lập tiêu đề trang.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setKeywords(value: string): void`}),` — thiết lập từ khóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setDescription(value: string): void`}),` — thiết lập mô tả trang.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setImage(value: string): void`}),` — thiết lập URL hình ảnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCanonical(value: string): void`}),` — thiết lập URL canonical.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setRobots(value: MetaRobots): void`}),` — thiết lập chỉ thị robots.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setAuthor(value: string): void`}),` — thiết lập tác giả.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setSiteName(value: string): void`}),` — thiết lập tên trang web.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setSuffix(suffix: string): Meta`}),` — thiết lập hậu tố cho tiêu đề trang và trả về thực thể `,c.jsx(t.code,{children:`Meta`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`meta: Meta`}),` — thực thể `,c.jsx(t.code,{children:`Meta`}),` cơ sở.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useMeta } from '@dxtmisha/functional'

const { setTitle, setDescription } = useMeta()

setTitle('Tiêu đề trang của tôi')
setDescription('Mô tả về trang web tuyệt vời của tôi')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};