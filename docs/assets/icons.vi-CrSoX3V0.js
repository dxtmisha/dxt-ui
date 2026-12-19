import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/13. Icons`}),`
`,c.jsx(n.h1,{id:`icons`,children:`Icons`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`Icons`}),` là một registry tập trung để đăng ký, lưu trữ và tải chậm (lazy-loading) các icon. Nó quản lý đường dẫn tài nguyên, hỗ trợ import động và đồng bộ hóa trạng thái giữa các phần khác nhau của ứng dụng thông qua một đối tượng toàn cục.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Icons } from '@dxtmisha/functional-basic'

// 1. Thiết lập đường dẫn cơ sở (mặc định là /icons/)
Icons.setUrl('/assets/icons/')

// 2. Đăng ký icon
Icons.add('home', 'home-icon.svg')
Icons.addByList({
  'search': 'search.svg',
  'close': 'close.svg'
})

// 3. Kiểm tra và lấy dữ liệu
if (Icons.is('home')) {
  const path = await Icons.get('home')
}

// 4. Lấy dữ liệu đồng bộ
const fastPath = Icons.getAsync('search') // trả về chuỗi hoặc chuỗi rỗng
`})}),`
`,c.jsxs(n.p,{children:[`Trình tải bất đồng bộ có thể trả về chuỗi hoặc mô-đun có `,c.jsx(n.code,{children:`default: string`}),`, bao gồm kết quả của `,c.jsx(n.code,{children:`import()`}),`. `,c.jsx(n.code,{children:`get()`}),` lấy và lưu chuỗi vào bộ nhớ đệm. Khi trình tải bị lỗi hoặc trả về kết quả khác sẽ trả về `,c.jsx(n.code,{children:`''`}),` và báo tới `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`icons`}),` / `,c.jsx(n.code,{children:`error`}),` hoặc `,c.jsx(n.code,{children:`icons`}),` / `,c.jsx(n.code,{children:`invalid`}),`).`]}),`
`,c.jsx(n.h2,{id:`tải-chậm-lazy-loading`,children:`Tải chậm (Lazy Loading)`}),`
`,c.jsxs(n.p,{children:[`Một tính năng chính là hỗ trợ `,c.jsx(n.code,{children:`Promise`}),` và các hàm, cho phép các icon chỉ được tải khi chúng thực sự cần thiết, giúp giảm dung lượng tải ban đầu của ứng dụng.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// Đăng ký qua import động
Icons.add('user', () => import('./user.svg'))

// Tự động đợi khi gọi get
const iconData = await Icons.get('user')
`})}),`
`,c.jsx(n.h2,{id:`đồng-bộ-hóa-toàn-cục`,children:`Đồng bộ hóa toàn cục`}),`
`,c.jsxs(n.p,{children:[`Các icon được lưu trong registry tĩnh của lớp `,c.jsx(n.code,{children:`Icons`}),`. Mọi nơi sử dụng lớp này trong ứng dụng đều có thể truy cập các đăng ký; việc lưu trữ không sử dụng đối tượng `,c.jsx(n.code,{children:`window`}),` của trình duyệt.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// Thêm icon tương đối với đường dẫn toàn cục
Icons.addGlobal('logo', 'logo.svg')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};