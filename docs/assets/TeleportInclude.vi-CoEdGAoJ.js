import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/TeleportInclude - Trợ giúp dịch chuyển DOM hỗ trợ SSR`}),`
`,c.jsx(t.h1,{id:`lớp-teleportinclude`,children:`Lớp TeleportInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`TeleportInclude`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` quản lý việc xác định đích Vue `,c.jsx(t.code,{children:`<Teleport>`}),`, tiêm đích thân thiện SSR qua khóa `,c.jsx(t.code,{children:`__ui-teleport-ssr-body__`}),`, kiểm tra phần tử DOM đích và kết xuất nút ảo cho các thành phần lớp phủ (`,c.jsx(t.code,{children:`Window`}),`, `,c.jsx(t.code,{children:`Tooltip`}),`, `,c.jsx(t.code,{children:`Snackbar`}),`, `,c.jsx(t.code,{children:`MotionTransform`}),`).`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tiêm đích cho SSR`}),` — đọc khóa `,c.jsx(t.code,{children:`__ui-teleport-ssr-body__`}),` khi được khởi tạo trong `,c.jsx(t.code,{children:`setup`}),` của thành phần Vue, định tuyến đích mặc định `,c.jsx(t.code,{children:`'body'`}),` tới vùng chứa SSR dùng chung (như `,c.jsx(t.code,{children:`'#teleports'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dự phòng bộ chọn không rỗng an toàn`}),` — cắt khoảng trắng thừa và tự động quay về `,c.jsx(t.code,{children:`'body'`}),` khi đích mặc định hoặc đích được tiêm bị rỗng, chỉ chứa khoảng trắng hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Hỗ trợ linh hoạt `,c.jsx(t.code,{children:`RefOrNormalOrFunction`})]}),` — chấp nhận chuỗi bộ chọn CSS, Vue `,c.jsx(t.code,{children:`Ref`}),`/`,c.jsx(t.code,{children:`ComputedRef`}),` hoặc hàm getter cho cả đích mặc định và đích SSR.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiểm tra phần tử đích an toàn SSR`}),` — phương thức `,c.jsx(t.code,{children:`isTeleportElement()`}),` kiểm tra phần tử DOM khớp với `,c.jsx(t.code,{children:`domQuerySelector(this.to)`}),`, bảo vệ khỏi `,c.jsx(t.code,{children:`null`}),`/`,c.jsx(t.code,{children:`undefined`}),` và tránh kết quả sai trong SSR.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Kết xuất `,c.jsx(t.code,{children:`<Teleport>`}),` không ghi đè phá hủy`]}),` — bọc nội dung không rỗng (bao gồm số `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`'0'`}),` và `,c.jsx(t.code,{children:`'false'`}),`) trong VNode `,c.jsx(t.code,{children:`<Teleport>`}),`, đồng thời hỗ trợ ghi đè `,c.jsx(t.code,{children:`key`}),` và `,c.jsx(t.code,{children:`to`}),` qua `,c.jsx(t.code,{children:`props`}),` mà không để `,c.jsx(t.code,{children:`undefined`}),` hay chuỗi rỗng làm hỏng giá trị mặc định.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo lớp trợ giúp dịch chuyển với bộ chọn, `,c.jsx(t.code,{children:`Ref`}),` hoặc hàm getter đích mặc định tùy chọn và đọc đích SSR thông qua Vue `,c.jsx(t.code,{children:`inject`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toDefault?: RefOrNormalOrFunction<string | undefined>`}),` — Bộ chọn, `,c.jsx(t.code,{children:`Ref`}),` hoặc hàm getter đích mặc định (mặc định là `,c.jsx(t.code,{children:`'body'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`TeleportInclude`}),` — Thực thể trợ giúp dịch chuyển đã khởi tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { TeleportInclude } from '@dxtmisha/constructor'

const teleport = new TeleportInclude('#modals')
`})}),`
`,c.jsx(t.h3,{id:`xác-định-đích-và-kiểm-tra`,children:`Xác định đích và kiểm tra`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get to(): string`}),` — Trả về bộ chọn đích dịch chuyển hiện hành; khi `,c.jsx(t.code,{children:`toDefault`}),` là `,c.jsx(t.code,{children:`'body'`}),` hoặc rỗng, trả về đích SSR được tiêm (hoặc `,c.jsx(t.code,{children:`'body'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isTeleportElement(element?: Element | null): boolean`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` nếu `,c.jsx(t.code,{children:`element`}),` khác null/undefined và khớp với phần tử DOM từ `,c.jsx(t.code,{children:`domQuerySelector(this.to)`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`kết-xuất`,children:`Kết xuất`}),`
`,c.jsx(t.h4,{id:`render`,children:c.jsx(t.code,{children:`render`})}),`
`,c.jsxs(t.p,{children:[`Kết xuất VNode Vue `,c.jsx(t.code,{children:`<Teleport>`}),` bọc `,c.jsx(t.code,{children:`slotsChildren`}),` khi có nội dung (`,c.jsx(t.code,{children:`0`}),`, chuỗi, VNode, mảng không rỗng hoặc đối tượng slot), hoặc trả về `,c.jsx(t.code,{children:`[]`}),` cho nội dung rỗng/nullish/false.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`slotsChildren?: RawChildren | RawSlots`}),` — Nội dung bên trong cần kết xuất trong `,c.jsx(t.code,{children:`<Teleport>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: ConstrBind`}),` — Các thuộc tính bổ sung truyền cho `,c.jsx(t.code,{children:`<Teleport>`}),` (ví dụ `,c.jsx(t.code,{children:`{ disabled: true }`}),`, `,c.jsx(t.code,{children:`key`}),` tùy chỉnh hoặc ghi đè `,c.jsx(t.code,{children:`to`}),`). Mặc định là `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`VNode[]`}),` — Mảng chứa VNode `,c.jsx(t.code,{children:`<Teleport>`}),`, hoặc mảng rỗng.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const nodes = teleport.render(
  h('div', { class: 'overlay' }, 'Content'),
  { disabled: !isOpen.value }
)
`})}),`
`,c.jsx(t.h2,{id:`kiến-trúc-tiêm-đích-ssr`,children:`Kiến trúc tiêm đích SSR`}),`
`,c.jsxs(t.p,{children:[`Trong ứng dụng Nitro/SSR (`,c.jsx(t.code,{children:`@dxtmisha/nitro-basic`}),`), `,c.jsx(t.code,{children:`uiCreateApp`}),` cung cấp đích dịch chuyển SSR dùng chung qua `,c.jsx(t.code,{children:`app.provide('__ui-teleport-ssr-body__', '#teleports')`}),`. Các lớp điều phối lớp phủ đăng ký `,c.jsx(t.code,{children:`TeleportInclude`}),` trong `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` (và khởi tạo sớm trong `,c.jsx(t.code,{children:`setup()`}),` khi cần để `,c.jsx(t.code,{children:`inject()`}),` nhận đúng ngữ cảnh ứng dụng):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { TeleportInclude } from '@dxtmisha/constructor'

export class CustomOverlay extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    teleport: {
      item: TeleportInclude
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};