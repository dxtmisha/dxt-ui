import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/FieldVisibilityInclude - Quản lý hiển thị mật khẩu`}),`
`,c.jsx(t.h1,{id:`lớp-fieldvisibilityinclude`,children:`Lớp FieldVisibilityInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`FieldVisibilityInclude`}),` trong gói `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` quản lý trạng thái hiển thị mật khẩu phản ứng cho các thành phần trường nhập liệu. Lớp cung cấp một cờ boolean cô lập (`,c.jsx(t.code,{children:`item`}),`) được khởi tạo là `,c.jsx(t.code,{children:`false`}),` (ẩn theo mặc định) và phương thức `,c.jsx(t.code,{children:`toggle()`}),` có thể gọi nối chuỗi, được dùng bởi `,c.jsx(t.code,{children:`InputPassword`}),` và `,c.jsx(t.code,{children:`FieldTypeInclude`}),` để hiện hoặc ẩn giá trị mật khẩu.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trạng thái mặc định an toàn`}),` — khởi tạo `,c.jsx(t.code,{children:`item`}),` (`,c.jsx(t.code,{children:`Ref<boolean>`}),`) bằng `,c.jsx(t.code,{children:`false`}),`, giữ trường mật khẩu luôn được che cho tới khi chuyển đổi rõ ràng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phản ứng Vue 3`}),` — cung cấp `,c.jsx(t.code,{children:`readonly item`}),` dưới dạng `,c.jsx(t.code,{children:`Ref<boolean>`}),` để các thuộc tính tính toán như `,c.jsx(t.code,{children:`FieldTypeInclude.item`}),` và `,c.jsx(t.code,{children:`InputPassword.icon`}),` tự động cập nhật.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`API nối chuỗi`}),` — `,c.jsx(t.code,{children:`toggle()`}),` đảo ngược cờ hiển thị và trả về `,c.jsx(t.code,{children:`this`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`An toàn & Cô lập SSR`}),` — không lưu trạng thái dùng chung ở cấp mô-đun và không truy cập API trình duyệt, đảm bảo cô lập hoàn toàn giữa các yêu cầu SSR.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`thuộc-tính`,children:`Thuộc tính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly item: Ref<boolean>`}),` — Cờ trạng thái hiển thị phản ứng (`,c.jsx(t.code,{children:`false`}),` = ẩn/che, `,c.jsx(t.code,{children:`true`}),` = hiển thị).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`toggle`,children:c.jsx(t.code,{children:`toggle`})}),`
`,c.jsxs(t.p,{children:[`Chuyển đổi trạng thái hiển thị mật khẩu giữa `,c.jsx(t.code,{children:`false`}),` và `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),`
Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thực thể `,c.jsx(t.code,{children:`FieldVisibilityInclude`}),` hiện tại để gọi nối chuỗi.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FieldTypeInclude, FieldVisibilityInclude } from '@dxtmisha/constructor'

const visibility = new FieldVisibilityInclude()
const fieldType = new FieldTypeInclude({ type: 'password' }, () => visibility)

fieldType.item // 'password'

visibility.toggle()
fieldType.item // 'text'

visibility.toggle()
fieldType.item // 'password'
`})}),`
`,c.jsx(t.h2,{id:`kiến-trúc-tích-hợp`,children:`Kiến trúc tích hợp`}),`
`,c.jsxs(t.p,{children:[`Trong `,c.jsx(t.code,{children:`Input`}),` và các lớp điều phối trường tùy chỉnh, `,c.jsx(t.code,{children:`FieldVisibilityInclude`}),` được đăng ký trong `,c.jsx(t.code,{children:`constructorItems`}),` và truyền vào cả `,c.jsx(t.code,{children:`FieldTypeInclude`}),` (để chuyển đổi thuộc tính `,c.jsx(t.code,{children:`type`}),` giữa `,c.jsx(t.code,{children:`'password'`}),` và `,c.jsx(t.code,{children:`'text'`}),`) lẫn `,c.jsx(t.code,{children:`InputPassword`}),` (để hiển thị biểu tượng và xử lý sự kiện nhấp):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};