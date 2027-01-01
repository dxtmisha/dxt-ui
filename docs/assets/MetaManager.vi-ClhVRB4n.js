import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/MetaManager - Quản lý thẻ meta`}),`
`,c.jsx(t.h1,{id:`lớp-metamanager`,children:`Lớp MetaManager`}),`
`,c.jsx(t.p,{children:`Lớp generic cơ sở để đồng bộ hóa các thẻ meta HTML của tài liệu. Đọc các thẻ hiện có từ DOM khi khởi tạo và cung cấp giao diện thống nhất để đọc và ghi chúng.`}),`
`,c.jsxs(t.p,{children:[`Lớp này là lớp cha của `,c.jsx(t.code,{children:`MetaOg`}),`, `,c.jsx(t.code,{children:`MetaTwitter`}),` và `,c.jsx(t.code,{children:`Meta`}),`.`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Lớp này có thể được khởi tạo trực tiếp qua `,c.jsx(t.code,{children:`new MetaManager(listMeta, isProperty)`}),` hoặc được kế thừa bởi các lớp con (`,c.jsx(t.code,{children:`MetaOg`}),`, `,c.jsx(t.code,{children:`MetaTwitter`}),`, `,c.jsx(t.code,{children:`Meta`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số constructor:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`listMeta: T`}),` — danh sách tên các thẻ meta được quản lý bởi instance này.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isProperty?: boolean`}),` — xác định thuộc tính được sử dụng: `,c.jsx(t.code,{children:`true`}),` cho `,c.jsx(t.code,{children:`property`}),` (Open Graph), `,c.jsx(t.code,{children:`false`}),` cho `,c.jsx(t.code,{children:`name`}),` (thẻ tiêu chuẩn). Mặc định: `,c.jsx(t.code,{children:`false`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MetaManager } from '@dxtmisha/functional-basic'

// Ví dụ kế thừa
class MyMeta extends MetaManager<string[]> {
  constructor() {
    super(['description', 'keywords'])
  }
}

const myMeta = new MyMeta()
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(name): string`}),` — trả về nội dung thẻ theo tên. Trả về `,c.jsx(t.code,{children:`''`}),` nếu chưa đặt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItems(): MetaList<T>`}),` — trả về đối tượng với tất cả thẻ: `,c.jsx(t.code,{children:`{ [name]: content }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getListMeta(): T`}),` — trả về danh sách tên thẻ được quản lý.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(name, content): this`}),` — đặt thẻ trong DOM (tạo nếu chưa có). Hỗ trợ chuỗi phương thức.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setByList(metaList): this`}),` — đặt nhiều thẻ từ một đối tượng. Hỗ trợ chuỗi phương thức.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`tạo-html`,children:`Tạo HTML`}),`
`,c.jsx(t.h3,{id:`html-string`,children:c.jsx(t.code,{children:`html(): string`})}),`
`,c.jsxs(t.p,{children:[`Tạo chuỗi HTML cho tất cả thẻ có nội dung (mã hóa thuộc tính qua `,c.jsx(t.code,{children:`encodeAttribute`}),` và tạo `,c.jsx(t.code,{children:`<link rel="canonical" href="...">`}),` cho `,c.jsx(t.code,{children:`canonical`}),`). Dùng cho SSR.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`manager.set('description', 'Mô tả của tôi').set('keywords', 'vue, typescript')

manager.html()
// '<meta name="description" content="Mô tả của tôi"><meta name="keywords" content="vue, typescript">'
`})}),`
`,c.jsx(t.h3,{id:`protected-tohtmltitletitle-string-string`,children:c.jsx(t.code,{children:`protected toHtmlTitle(title: string): string`})}),`
`,c.jsxs(t.p,{children:[`Phương thức protected giúp mã hóa an toàn các ký tự đặc biệt HTML (`,c.jsx(t.code,{children:`<`}),`, `,c.jsx(t.code,{children:`>`}),`, `,c.jsx(t.code,{children:`&`}),`) trong chuỗi tiêu đề qua `,c.jsx(t.code,{children:`encodeLiteAttribute`}),` trong khi vẫn giữ nguyên dấu ngoặc kép.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};