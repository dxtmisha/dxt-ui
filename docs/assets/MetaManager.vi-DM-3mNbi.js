import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/MetaManager - Quản lý thẻ meta`}),`
`,c.jsx(n.h1,{id:`lớp-metamanager`,children:`Lớp MetaManager`}),`
`,c.jsx(n.p,{children:`Lớp generic cơ sở để đồng bộ hóa các thẻ meta HTML của tài liệu. Đọc các thẻ hiện có từ DOM khi khởi tạo và cung cấp giao diện thống nhất để đọc và ghi chúng.`}),`
`,c.jsxs(n.p,{children:[`Lớp này là lớp cha của `,c.jsx(n.code,{children:`MetaOg`}),`, `,c.jsx(n.code,{children:`MetaTwitter`}),` và `,c.jsx(n.code,{children:`Meta`}),`.`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Lớp này có thể được khởi tạo trực tiếp qua `,c.jsx(n.code,{children:`new MetaManager(listMeta, isProperty)`}),` hoặc được kế thừa bởi các lớp con (`,c.jsx(n.code,{children:`MetaOg`}),`, `,c.jsx(n.code,{children:`MetaTwitter`}),`, `,c.jsx(n.code,{children:`Meta`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số constructor:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`listMeta: T`}),` — danh sách tên các thẻ meta được quản lý bởi instance này.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isProperty?: boolean`}),` — xác định thuộc tính được sử dụng: `,c.jsx(n.code,{children:`true`}),` cho `,c.jsx(n.code,{children:`property`}),` (Open Graph), `,c.jsx(n.code,{children:`false`}),` cho `,c.jsx(n.code,{children:`name`}),` (thẻ tiêu chuẩn). Mặc định: `,c.jsx(n.code,{children:`false`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MetaManager } from '@dxtmisha/functional-basic'

// Ví dụ kế thừa
class MyMeta extends MetaManager<string[]> {
  constructor() {
    super(['description', 'keywords'])
  }
}

const myMeta = new MyMeta()
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(name): string`}),` — trả về nội dung thẻ theo tên. Trả về `,c.jsx(n.code,{children:`''`}),` nếu chưa đặt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItems(): MetaList<T>`}),` — trả về đối tượng với tất cả thẻ: `,c.jsx(n.code,{children:`{ [name]: content }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getListMeta(): T`}),` — trả về danh sách tên thẻ được quản lý.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(name, content): this`}),` — đặt thẻ trong DOM (tạo nếu chưa có). Hỗ trợ chuỗi phương thức.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setByList(metaList): this`}),` — đặt nhiều thẻ từ một đối tượng. Hỗ trợ chuỗi phương thức.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`tạo-html`,children:`Tạo HTML`}),`
`,c.jsx(n.h3,{id:`html-string`,children:c.jsx(n.code,{children:`html(): string`})}),`
`,c.jsxs(n.p,{children:[`Tạo chuỗi HTML cho tất cả thẻ có nội dung (mã hóa thuộc tính qua `,c.jsx(n.code,{children:`encodeAttribute`}),` và tạo `,c.jsx(n.code,{children:`<link rel="canonical" href="...">`}),` cho `,c.jsx(n.code,{children:`canonical`}),`). Dùng cho SSR.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`manager.set('description', 'Mô tả của tôi').set('keywords', 'vue, typescript')

manager.html()
// '<meta name="description" content="Mô tả của tôi"><meta name="keywords" content="vue, typescript">'
`})}),`
`,c.jsx(n.h3,{id:`protected-tohtmltitletitle-string-string`,children:c.jsx(n.code,{children:`protected toHtmlTitle(title: string): string`})}),`
`,c.jsxs(n.p,{children:[`Phương thức protected giúp mã hóa an toàn các ký tự đặc biệt HTML (`,c.jsx(n.code,{children:`<`}),`, `,c.jsx(n.code,{children:`>`}),`, `,c.jsx(n.code,{children:`&`}),`) trong chuỗi tiêu đề qua `,c.jsx(n.code,{children:`encodeLiteAttribute`}),` trong khi vẫn giữ nguyên dấu ngoặc kép.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};