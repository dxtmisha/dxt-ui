import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/13. Icons`}),`
`,c.jsx(t.h1,{id:`icons`,children:`Icons`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`Icons`}),` là một registry tập trung để đăng ký, lưu trữ và tải chậm (lazy-loading) các icon. Nó quản lý đường dẫn tài nguyên, hỗ trợ import động và đồng bộ hóa trạng thái giữa các phần khác nhau của ứng dụng thông qua một đối tượng toàn cục.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Icons } from '@dxtmisha/functional-basic'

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
`,c.jsxs(t.p,{children:[`Trình tải bất đồng bộ có thể trả về chuỗi hoặc mô-đun có `,c.jsx(t.code,{children:`default: string`}),`, bao gồm kết quả của `,c.jsx(t.code,{children:`import()`}),`. `,c.jsx(t.code,{children:`get()`}),` lấy và lưu chuỗi vào bộ nhớ đệm. Khi trình tải bị lỗi hoặc trả về kết quả khác sẽ trả về `,c.jsx(t.code,{children:`''`}),` và báo tới `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`icons`}),` / `,c.jsx(t.code,{children:`error`}),` hoặc `,c.jsx(t.code,{children:`icons`}),` / `,c.jsx(t.code,{children:`invalid`}),`).`]}),`
`,c.jsx(t.h2,{id:`tải-chậm-lazy-loading`,children:`Tải chậm (Lazy Loading)`}),`
`,c.jsxs(t.p,{children:[`Một tính năng chính là hỗ trợ `,c.jsx(t.code,{children:`Promise`}),` và các hàm, cho phép các icon chỉ được tải khi chúng thực sự cần thiết, giúp giảm dung lượng tải ban đầu của ứng dụng.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Đăng ký qua import động
Icons.add('user', () => import('./user.svg'))

// Tự động đợi khi gọi get
const iconData = await Icons.get('user')
`})}),`
`,c.jsx(t.h2,{id:`đồng-bộ-hóa-toàn-cục`,children:`Đồng bộ hóa toàn cục`}),`
`,c.jsxs(t.p,{children:[`Các icon được lưu trong registry tĩnh của lớp `,c.jsx(t.code,{children:`Icons`}),`. Mọi nơi sử dụng lớp này trong ứng dụng đều có thể truy cập các đăng ký; việc lưu trữ không sử dụng đối tượng `,c.jsx(t.code,{children:`window`}),` của trình duyệt.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Thêm icon tương đối với đường dẫn toàn cục
Icons.addGlobal('logo', 'logo.svg')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};