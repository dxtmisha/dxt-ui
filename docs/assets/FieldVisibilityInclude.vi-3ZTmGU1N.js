import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/Classes/FieldVisibilityInclude - Quản lý hiển thị mật khẩu`}),`
`,c.jsx(n.h1,{id:`lớp-fieldvisibilityinclude`,children:`Lớp FieldVisibilityInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`FieldVisibilityInclude`}),` trong gói `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` quản lý trạng thái hiển thị mật khẩu phản ứng cho các thành phần trường nhập liệu. Lớp cung cấp một cờ boolean cô lập (`,c.jsx(n.code,{children:`item`}),`) được khởi tạo là `,c.jsx(n.code,{children:`false`}),` (ẩn theo mặc định) và phương thức `,c.jsx(n.code,{children:`toggle()`}),` có thể gọi nối chuỗi, được dùng bởi `,c.jsx(n.code,{children:`InputPassword`}),` và `,c.jsx(n.code,{children:`FieldTypeInclude`}),` để hiện hoặc ẩn giá trị mật khẩu.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trạng thái mặc định an toàn`}),` — khởi tạo `,c.jsx(n.code,{children:`item`}),` (`,c.jsx(n.code,{children:`Ref<boolean>`}),`) bằng `,c.jsx(n.code,{children:`false`}),`, giữ trường mật khẩu luôn được che cho tới khi chuyển đổi rõ ràng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phản ứng Vue 3`}),` — cung cấp `,c.jsx(n.code,{children:`readonly item`}),` dưới dạng `,c.jsx(n.code,{children:`Ref<boolean>`}),` để các thuộc tính tính toán như `,c.jsx(n.code,{children:`FieldTypeInclude.item`}),` và `,c.jsx(n.code,{children:`InputPassword.icon`}),` tự động cập nhật.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`API nối chuỗi`}),` — `,c.jsx(n.code,{children:`toggle()`}),` đảo ngược cờ hiển thị và trả về `,c.jsx(n.code,{children:`this`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`An toàn & Cô lập SSR`}),` — không lưu trạng thái dùng chung ở cấp mô-đun và không truy cập API trình duyệt, đảm bảo cô lập hoàn toàn giữa các yêu cầu SSR.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`thuộc-tính`,children:`Thuộc tính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly item: Ref<boolean>`}),` — Cờ trạng thái hiển thị phản ứng (`,c.jsx(n.code,{children:`false`}),` = ẩn/che, `,c.jsx(n.code,{children:`true`}),` = hiển thị).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`toggle`,children:c.jsx(n.code,{children:`toggle`})}),`
`,c.jsxs(n.p,{children:[`Chuyển đổi trạng thái hiển thị mật khẩu giữa `,c.jsx(n.code,{children:`false`}),` và `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),`
Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — Thực thể `,c.jsx(n.code,{children:`FieldVisibilityInclude`}),` hiện tại để gọi nối chuỗi.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FieldTypeInclude, FieldVisibilityInclude } from '@dxtmisha/constructor'

const visibility = new FieldVisibilityInclude()
const fieldType = new FieldTypeInclude({ type: 'password' }, () => visibility)

fieldType.item // 'password'

visibility.toggle()
fieldType.item // 'text'

visibility.toggle()
fieldType.item // 'password'
`})}),`
`,c.jsx(n.h2,{id:`kiến-trúc-tích-hợp`,children:`Kiến trúc tích hợp`}),`
`,c.jsxs(n.p,{children:[`Trong `,c.jsx(n.code,{children:`Input`}),` và các lớp điều phối trường tùy chỉnh, `,c.jsx(n.code,{children:`FieldVisibilityInclude`}),` được đăng ký trong `,c.jsx(n.code,{children:`constructorItems`}),` và truyền vào cả `,c.jsx(n.code,{children:`FieldTypeInclude`}),` (để chuyển đổi thuộc tính `,c.jsx(n.code,{children:`type`}),` giữa `,c.jsx(n.code,{children:`'password'`}),` và `,c.jsx(n.code,{children:`'text'`}),`) lẫn `,c.jsx(n.code,{children:`InputPassword`}),` (để hiển thị biểu tượng và xử lý sự kiện nhấp):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { FieldTypeInclude, FieldVisibilityInclude } from '@dxtmisha/constructor'

export class CustomPasswordInput extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    type: {
      item: FieldTypeInclude,
      parameters: () => [
        this.props,
        () => this.i('visibility')
      ]
    },
    visibility: {
      item: FieldVisibilityInclude
    }
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};