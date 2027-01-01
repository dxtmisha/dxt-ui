import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/TabIndexInclude - Quản lý tiêu điểm và bẫy Tab`}),`
`,c.jsx(t.h1,{id:`lớp-tabindexinclude`,children:`Lớp TabIndexInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`TabIndexInclude`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` kế thừa `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` để quản lý bẫy tiêu điểm bàn phím chuẩn trợ năng (`,c.jsx(t.code,{children:`Tab`}),` / `,c.jsx(t.code,{children:`Shift+Tab`}),`), đặt tiêu điểm ban đầu và khôi phục tiêu điểm an toàn cho các lớp phủ như `,c.jsx(t.code,{children:`Window`}),` và `,c.jsx(t.code,{children:`MotionTransform`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bẫy tiêu điểm chuẩn trợ năng và bảo vệ IME`}),` — xoay vòng `,c.jsx(t.code,{children:`Tab`}),` và `,c.jsx(t.code,{children:`Shift+Tab`}),` giữa phần tử có thể nhận tiêu điểm đầu tiên và cuối cùng đang hiển thị trong vùng chứa, đồng thời bỏ qua phiên gõ `,c.jsx(t.code,{children:`event.isComposing`}),` và trạng thái không hoạt động.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khôi phục tiêu điểm hỗ trợ Shadow DOM`}),` — lưu `,c.jsx(t.code,{children:`document.activeElement`}),` (bao gồm phần tử đang nhận tiêu điểm trong `,c.jsx(t.code,{children:`ShadowRoot`}),` mở) qua `,c.jsx(t.code,{children:`updateOldElement()`}),` và khôi phục bất đồng bộ qua `,c.jsx(t.code,{children:`requestAnimationFrame`}),` chỉ khi tiêu điểm bị mất về `,c.jsx(t.code,{children:`document.body`}),` hoặc nút đã tách khỏi DOM.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tiêu điểm dự phòng an toàn cho vùng chứa`}),` — khi vùng chứa không có phần tử con nhận tiêu điểm, tạm thời gán `,c.jsx(t.code,{children:`tabindex="-1"`}),`, đặt tiêu điểm vào vùng chứa và đảm bảo khôi phục thuộc tính `,c.jsx(t.code,{children:`tabindex`}),` ban đầu ở khung hình tiếp theo, khi gọi `,c.jsx(t.code,{children:`reset()`}),`, `,c.jsx(t.code,{children:`destroy()`}),` hoặc đổi vùng chứa.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Hỗ trợ linh hoạt `,c.jsx(t.code,{children:`RefOrNormalOrFunction`})]}),` — chấp nhận Vue `,c.jsx(t.code,{children:`Ref`}),`, `,c.jsx(t.code,{children:`ComputedRef`}),`, hàm getter hoặc phần tử `,c.jsx(t.code,{children:`HTMLElement`}),` trực tiếp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đẳng cấu SSR và dọn dẹp tự động`}),` — bảo vệ mọi thao tác DOM bằng `,c.jsx(t.code,{children:`isDomRuntime()`}),` và tự động giải phóng trình lắng nghe, khung hình hoạt ảnh và thuộc tính tạm trong `,c.jsx(t.code,{children:`onUnmounted()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Khởi tạo trình quản lý bẫy tiêu điểm với tham chiếu vùng chứa đích và các hàm điều kiện kích hoạt tùy chọn.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: RefOrNormalOrFunction<E | undefined>`}),` — Phần tử vùng chứa đích (`,c.jsx(t.code,{children:`Ref`}),`, `,c.jsx(t.code,{children:`ComputedRef`}),`, hàm getter hoặc `,c.jsx(t.code,{children:`HTMLElement`}),` trực tiếp).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`active?: () => boolean`}),` — Hàm kiểm soát trạng thái hoạt động của quản lý tiêu điểm (mặc định `,c.jsx(t.code,{children:`() => true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`activeOpen?: () => boolean`}),` — Hàm kiểm soát việc chuyển tiêu điểm vào vùng chứa khi mở (mặc định `,c.jsx(t.code,{children:`() => true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`activeClose?: () => boolean`}),` — Hàm kiểm soát việc khôi phục tiêu điểm về `,c.jsx(t.code,{children:`oldElement`}),` khi đóng (mặc định `,c.jsx(t.code,{children:`() => true`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`TabIndexInclude<E>`}),` — Thực thể quản lý tiêu điểm đã khởi tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { TabIndexInclude } from '@dxtmisha/constructor'

const containerElement = ref<HTMLElement>()
const tabIndex = new TabIndexInclude(
  containerElement,
  () => true,
  () => true,
  () => true
)
`})}),`
`,c.jsx(t.h3,{id:`điều-khiển-tiêu-điểm`,children:`Điều khiển tiêu điểm`}),`
`,c.jsx(t.h4,{id:`goto`,children:c.jsx(t.code,{children:`goTo`})}),`
`,c.jsxs(t.p,{children:[`Hủy khung hình đặt lại tiêu điểm đang chờ (nếu có), chuyển tiêu điểm sang phần tử con nhận tiêu điểm đầu tiên (hoặc tạm thời đặt tiêu điểm lên chính vùng chứa) và kích hoạt trình lắng nghe `,c.jsx(t.code,{children:`keydown`}),` trên `,c.jsx(t.code,{children:`document.body`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thực thể `,c.jsx(t.code,{children:`TabIndexInclude`}),` hiện tại để gọi nối tiếp.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`tabIndex.updateOldElement()
tabIndex.goTo()
`})}),`
`,c.jsx(t.h4,{id:`reset`,children:c.jsx(t.code,{children:`reset`})}),`
`,c.jsxs(t.p,{children:[`Hủy các khung hình đang chờ, khôi phục thuộc tính `,c.jsx(t.code,{children:`tabindex`}),` tạm của vùng chứa, dừng trình lắng nghe `,c.jsx(t.code,{children:`keydown`}),` và lên lịch khôi phục tiêu điểm về `,c.jsx(t.code,{children:`oldElement`}),` qua `,c.jsx(t.code,{children:`requestAnimationFrame`}),` khi `,c.jsx(t.code,{children:`active()`}),` và `,c.jsx(t.code,{children:`activeClose()`}),` đều bật.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thực thể `,c.jsx(t.code,{children:`TabIndexInclude`}),` hiện tại để gọi nối tiếp.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`tabIndex.reset()
`})}),`
`,c.jsx(t.h4,{id:`toggle`,children:c.jsx(t.code,{children:`toggle`})}),`
`,c.jsxs(t.p,{children:[`Bật hoặc tắt quản lý tiêu điểm bằng cách gọi `,c.jsx(t.code,{children:`goTo()`}),` khi `,c.jsx(t.code,{children:`status`}),` là `,c.jsx(t.code,{children:`true`}),` hoặc `,c.jsx(t.code,{children:`reset()`}),` khi là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status: boolean`}),` — Trạng thái kích hoạt mong muốn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thực thể `,c.jsx(t.code,{children:`TabIndexInclude`}),` hiện tại để gọi nối tiếp.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`tabIndex.toggle(isOpen.value)
`})}),`
`,c.jsx(t.h3,{id:`truy-vấn-phần-tử-và-vòng-đời`,children:`Truy vấn phần tử và vòng đời`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updateOldElement(): void`}),` — Lưu phần tử đang nhận tiêu điểm hiện tại (bao gồm phần tử bên trong `,c.jsx(t.code,{children:`ShadowRoot`}),` mở) để khôi phục sau đó. Nếu không có phần tử nào đang được focus và có tham số thứ năm `,c.jsx(t.code,{children:`control`}),` của constructor, phần tử có thể focus của control đó sẽ được lưu thay thế.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`findFirstElement(): HTMLElement | undefined`}),` — Tìm phần tử nhận tiêu điểm đầu tiên đang hiển thị, không bị vô hiệu hóa và không nằm trong `,c.jsx(t.code,{children:`[inert]`}),` bên trong vùng chứa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`findLastElement(): HTMLElement | undefined`}),` — Tìm phần tử nhận tiêu điểm cuối cùng đang hiển thị, không bị vô hiệu hóa và không nằm trong `,c.jsx(t.code,{children:`[inert]`}),` bên trong vùng chứa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`destroy(): this`}),` — Hủy các khung hình hoạt ảnh đang chờ, khôi phục `,c.jsx(t.code,{children:`tabindex`}),` tạm, xóa `,c.jsx(t.code,{children:`oldElement`}),`, dừng và giải phóng trình lắng nghe `,c.jsx(t.code,{children:`keydown`}),` toàn cục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onUnmounted: () => void`}),` — Hook của `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` tự động gọi `,c.jsx(t.code,{children:`destroy()`}),` khi thành phần bị gỡ bỏ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`TabIndexInclude`}),` được tích hợp trong `,c.jsx(t.code,{children:`Window`}),` và `,c.jsx(t.code,{children:`MotionTransform`}),` thông qua `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { TabIndexInclude } from '@dxtmisha/constructor'

export class CustomOverlay extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    tabIndex: {
      item: TabIndexInclude,
      parameters: () => [
        () => this.i('element').getBody(),
        undefined,
        () => Boolean(this.props.autoTabIndex),
        () => !this.props.disableFocusReturn
      ]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};