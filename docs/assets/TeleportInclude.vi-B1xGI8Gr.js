import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/Classes/TeleportInclude - Trợ giúp dịch chuyển DOM hỗ trợ SSR`}),`
`,c.jsx(n.h1,{id:`lớp-teleportinclude`,children:`Lớp TeleportInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`TeleportInclude`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` quản lý việc xác định đích Vue `,c.jsx(n.code,{children:`<Teleport>`}),`, tiêm đích thân thiện SSR qua khóa `,c.jsx(n.code,{children:`__ui-teleport-ssr-body__`}),`, kiểm tra phần tử DOM đích và kết xuất nút ảo cho các thành phần lớp phủ (`,c.jsx(n.code,{children:`Window`}),`, `,c.jsx(n.code,{children:`Tooltip`}),`, `,c.jsx(n.code,{children:`Snackbar`}),`, `,c.jsx(n.code,{children:`MotionTransform`}),`).`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tiêm đích cho SSR`}),` — đọc khóa `,c.jsx(n.code,{children:`__ui-teleport-ssr-body__`}),` khi được khởi tạo trong `,c.jsx(n.code,{children:`setup`}),` của thành phần Vue, định tuyến đích mặc định `,c.jsx(n.code,{children:`'body'`}),` tới vùng chứa SSR dùng chung (như `,c.jsx(n.code,{children:`'#teleports'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dự phòng bộ chọn không rỗng an toàn`}),` — cắt khoảng trắng thừa và tự động quay về `,c.jsx(n.code,{children:`'body'`}),` khi đích mặc định hoặc đích được tiêm bị rỗng, chỉ chứa khoảng trắng hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Hỗ trợ linh hoạt `,c.jsx(n.code,{children:`RefOrNormalOrFunction`})]}),` — chấp nhận chuỗi bộ chọn CSS, Vue `,c.jsx(n.code,{children:`Ref`}),`/`,c.jsx(n.code,{children:`ComputedRef`}),` hoặc hàm getter cho cả đích mặc định và đích SSR.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểm tra phần tử đích an toàn SSR`}),` — phương thức `,c.jsx(n.code,{children:`isTeleportElement()`}),` kiểm tra phần tử DOM khớp với `,c.jsx(n.code,{children:`domQuerySelector(this.to)`}),`, bảo vệ khỏi `,c.jsx(n.code,{children:`null`}),`/`,c.jsx(n.code,{children:`undefined`}),` và tránh kết quả sai trong SSR.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Kết xuất `,c.jsx(n.code,{children:`<Teleport>`}),` không ghi đè phá hủy`]}),` — bọc nội dung không rỗng (bao gồm số `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`'0'`}),` và `,c.jsx(n.code,{children:`'false'`}),`) trong VNode `,c.jsx(n.code,{children:`<Teleport>`}),`, đồng thời hỗ trợ ghi đè `,c.jsx(n.code,{children:`key`}),` và `,c.jsx(n.code,{children:`to`}),` qua `,c.jsx(n.code,{children:`props`}),` mà không để `,c.jsx(n.code,{children:`undefined`}),` hay chuỗi rỗng làm hỏng giá trị mặc định.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo lớp trợ giúp dịch chuyển với bộ chọn, `,c.jsx(n.code,{children:`Ref`}),` hoặc hàm getter đích mặc định tùy chọn và đọc đích SSR thông qua Vue `,c.jsx(n.code,{children:`inject`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toDefault?: RefOrNormalOrFunction<string | undefined>`}),` — Bộ chọn, `,c.jsx(n.code,{children:`Ref`}),` hoặc hàm getter đích mặc định (mặc định là `,c.jsx(n.code,{children:`'body'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`TeleportInclude`}),` — Thực thể trợ giúp dịch chuyển đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { TeleportInclude } from '@dxtmisha/constructor'

const teleport = new TeleportInclude('#modals')
`})}),`
`,c.jsx(n.h3,{id:`xác-định-đích-và-kiểm-tra`,children:`Xác định đích và kiểm tra`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get to(): string`}),` — Trả về bộ chọn đích dịch chuyển hiện hành; khi `,c.jsx(n.code,{children:`toDefault`}),` là `,c.jsx(n.code,{children:`'body'`}),` hoặc rỗng, trả về đích SSR được tiêm (hoặc `,c.jsx(n.code,{children:`'body'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isTeleportElement(element?: Element | null): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` nếu `,c.jsx(n.code,{children:`element`}),` khác null/undefined và khớp với phần tử DOM từ `,c.jsx(n.code,{children:`domQuerySelector(this.to)`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`kết-xuất`,children:`Kết xuất`}),`
`,c.jsx(n.h4,{id:`render`,children:c.jsx(n.code,{children:`render`})}),`
`,c.jsxs(n.p,{children:[`Kết xuất VNode Vue `,c.jsx(n.code,{children:`<Teleport>`}),` bọc `,c.jsx(n.code,{children:`slotsChildren`}),` khi có nội dung (`,c.jsx(n.code,{children:`0`}),`, chuỗi, VNode, mảng không rỗng hoặc đối tượng slot), hoặc trả về `,c.jsx(n.code,{children:`[]`}),` cho nội dung rỗng/nullish/false.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`slotsChildren?: RawChildren | RawSlots`}),` — Nội dung bên trong cần kết xuất trong `,c.jsx(n.code,{children:`<Teleport>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: ConstrBind`}),` — Các thuộc tính bổ sung truyền cho `,c.jsx(n.code,{children:`<Teleport>`}),` (ví dụ `,c.jsx(n.code,{children:`{ disabled: true }`}),`, `,c.jsx(n.code,{children:`key`}),` tùy chỉnh hoặc ghi đè `,c.jsx(n.code,{children:`to`}),`). Mặc định là `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`VNode[]`}),` — Mảng chứa VNode `,c.jsx(n.code,{children:`<Teleport>`}),`, hoặc mảng rỗng.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const nodes = teleport.render(
  h('div', { class: 'overlay' }, 'Content'),
  { disabled: !isOpen.value }
)
`})}),`
`,c.jsx(n.h2,{id:`kiến-trúc-tiêm-đích-ssr`,children:`Kiến trúc tiêm đích SSR`}),`
`,c.jsxs(n.p,{children:[`Trong ứng dụng Nitro/SSR (`,c.jsx(n.code,{children:`@dxtmisha/nitro-basic`}),`), `,c.jsx(n.code,{children:`uiCreateApp`}),` cung cấp đích dịch chuyển SSR dùng chung qua `,c.jsx(n.code,{children:`app.provide('__ui-teleport-ssr-body__', '#teleports')`}),`. Các lớp điều phối lớp phủ đăng ký `,c.jsx(n.code,{children:`TeleportInclude`}),` trong `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` (và khởi tạo sớm trong `,c.jsx(n.code,{children:`setup()`}),` khi cần để `,c.jsx(n.code,{children:`inject()`}),` nhận đúng ngữ cảnh ứng dụng):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { TeleportInclude } from '@dxtmisha/constructor'

export class CustomOverlay extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    teleport: {
      item: TeleportInclude
    }
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};