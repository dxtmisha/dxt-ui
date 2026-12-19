import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Composables/useMeta - Quản lý thẻ meta`}),`
`,c.jsx(n.h1,{id:`usemeta`,children:c.jsx(n.code,{children:`useMeta`})}),`
`,c.jsx(n.p,{children:`Composable để quản lý phản ứng các thẻ meta (HTML, Open Graph, Twitter Card) với khả năng tự động đồng bộ hóa DOM. Sử dụng pattern singleton - tất cả các component đều chia sẻ cùng một trạng thái meta.`}),`
`,c.jsxs(n.p,{children:[`Nên sử dụng `,c.jsx(n.code,{children:`setTitle()`}),`, `,c.jsx(n.code,{children:`setDescription()`}),` và các phương thức `,c.jsx(n.code,{children:`set…`}),` khác để thay đổi giá trị. Vẫn hỗ trợ gán trực tiếp vào các ref công khai: metadata được cập nhật đồng bộ khi SSR, còn các thay đổi trong trình duyệt được gộp thành một lần cập nhật.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Trả về:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`title: Ref<string>`}),` — tiêu đề trang phản ứng (không có hậu tố).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`description: Ref<string>`}),` — thẻ meta description phản ứng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`keyword: Ref<string>`}),` — thẻ meta keywords phản ứng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`image: Ref<string>`}),` — URL hình ảnh phản ứng cho Open Graph / Twitter Card.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`canonical: Ref<string>`}),` — URL canonical phản ứng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`robots: Ref<MetaRobots>`}),` — chỉ thị robots phản ứng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`author: Ref<string>`}),` — thẻ meta author phản ứng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`siteName: Ref<string>`}),` — tên trang web phản ứng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getHtmlMeta(): string`}),` — tạo chuỗi HTML cho tất cả các thẻ meta (hữu ích cho SSR).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sync(): void`}),` — đồng bộ hóa tất cả các giá trị phản ứng với trạng thái hiện tại của `,c.jsx(n.code,{children:`MetaStatic`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`update(): void`}),` — cập nhật các giá trị `,c.jsx(n.code,{children:`MetaStatic`}),` bằng trạng thái phản ứng hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updateSsr(): void`}),` — cập nhật các giá trị `,c.jsx(n.code,{children:`MetaStatic`}),` nếu môi trường hiện tại là SSR (không phải môi trường DOM).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setTitle(value: string): void`}),` — thiết lập tiêu đề trang.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setKeywords(value: string): void`}),` — thiết lập từ khóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setDescription(value: string): void`}),` — thiết lập mô tả trang.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setImage(value: string): void`}),` — thiết lập URL hình ảnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCanonical(value: string): void`}),` — thiết lập URL canonical.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setRobots(value: MetaRobots): void`}),` — thiết lập chỉ thị robots.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setAuthor(value: string): void`}),` — thiết lập tác giả.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setSiteName(value: string): void`}),` — thiết lập tên trang web.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setSuffix(suffix: string): Meta`}),` — thiết lập hậu tố cho tiêu đề trang và trả về thực thể `,c.jsx(n.code,{children:`Meta`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`meta: Meta`}),` — thực thể `,c.jsx(n.code,{children:`Meta`}),` cơ sở.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useMeta } from '@dxtmisha/functional'

const { setTitle, setDescription } = useMeta()

setTitle('Tiêu đề trang của tôi')
setDescription('Mô tả về trang web tuyệt vời của tôi')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};