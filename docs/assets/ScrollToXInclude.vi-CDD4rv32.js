import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/Classes/ScrollToXInclude - Trợ giúp cuộn ngang bằng con lăn chuột`}),`
`,c.jsx(n.h1,{id:`lớp-scrolltoxinclude`,children:`Lớp ScrollToXInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`ScrollToXInclude`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` chuyển đổi thao tác cuộn dọc bằng con lăn chuột (`,c.jsx(n.code,{children:`deltaY`}),`) thành chuyển động ngang `,c.jsx(n.code,{children:`scrollLeft`}),` trên phần tử chứa mục tiêu, đồng thời tôn trọng CSS `,c.jsx(n.code,{children:`scroll-snap-type: x mandatory`}),` và cơ chế gắn sự kiện khai báo của Vue.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Liên kết `,c.jsx(n.code,{children:`onWheel`}),` khai báo không thụ động`]}),` — cung cấp `,c.jsx(n.code,{children:`{ onWheel: this.onScrollToX }`}),` qua `,c.jsx(n.code,{children:`binds`}),` để Vue tự động gắn và gỡ trình lắng nghe mà không rò rỉ bộ nhớ, đồng thời cho phép gọi `,c.jsx(n.code,{children:`event.preventDefault()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bảo vệ cử chỉ bàn di chuột và thu phóng`}),` — tự động bỏ qua cử chỉ chụm thu phóng (`,c.jsx(n.code,{children:`event.ctrlKey`}),`) và thao tác vuốt ngang tự nhiên (`,c.jsx(n.code,{children:`event.deltaX !== 0`}),`) để không cản trở zoom trình duyệt và cuộn 2D gốc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Giải phóng cuộn dọc tại biên`}),` — kiểm tra tràn ngang (`,c.jsx(n.code,{children:`scrollWidth > clientWidth`}),`) và các biên cuộn (`,c.jsx(n.code,{children:`0`}),` và `,c.jsx(n.code,{children:`scrollWidth - clientWidth`}),`) để cuộn dọc của phần tử cha hoạt động mượt mà khi chạm biên.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Tương thích `,c.jsx(n.code,{children:`scroll-snap`})]}),` — kiểm tra `,c.jsx(n.code,{children:`scrollSnapType`}),` qua `,c.jsx(n.code,{children:`getComputedStyle`}),` dưới lớp bảo vệ `,c.jsx(n.code,{children:`isDomRuntime()`}),` và bỏ qua can thiệp khi `,c.jsx(n.code,{children:`'x mandatory'`}),` đang hoạt động.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Mục tiêu phần tử linh hoạt (`,c.jsx(n.code,{children:`RefOrNormalOrFunction`}),`)`]}),` — chấp nhận Vue `,c.jsx(n.code,{children:`Ref<HTMLElement | undefined>`}),`, đối tượng `,c.jsx(n.code,{children:`HTMLElement`}),` trực tiếp hoặc hàm getter qua `,c.jsx(n.code,{children:`executeFunctionRef`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trình xử lý gắn ngữ cảnh ổn định`}),` — khai báo `,c.jsx(n.code,{children:`onScrollToX`}),` dưới dạng thuộc tính hàm mũi tên `,c.jsx(n.code,{children:`readonly`}),` nhằm duy trì độ ổn định tham chiếu giữa các lần kết xuất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đẳng cấu SSR`}),` — không gọi bất kỳ API trình duyệt nào trong quá trình kết xuất phía máy chủ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Khởi tạo cơ chế cuộn ngang bằng con lăn chuột cho phần tử chứa mục tiêu.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: RefOrNormalOrFunction<HTMLElement | undefined>`}),` — Phần tử `,c.jsx(n.code,{children:`HTMLElement`}),` có thể cuộn, Vue `,c.jsx(n.code,{children:`Ref`}),`, hoặc hàm getter.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ScrollToXInclude`}),` — Thực thể trợ giúp cuộn ngang đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { ScrollToXInclude } from '@dxtmisha/constructor'

const container = ref<HTMLElement>()
const scrollToX = new ScrollToXInclude(container)
`})}),`
`,c.jsx(n.h3,{id:`liên-kết-và-xử-lý-sự-kiện`,children:`Liên kết và xử lý sự kiện`}),`
`,c.jsx(n.h4,{id:`binds`,children:c.jsx(n.code,{children:`binds`})}),`
`,c.jsxs(n.p,{children:[`Getter trả về đối tượng liên kết sự kiện VNode để gắn trình lắng nghe `,c.jsx(n.code,{children:`onWheel`}),` không thụ động vào phần tử cuộn.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ConstrBind`}),` — Đối tượng `,c.jsx(n.code,{children:`{ onWheel: this.onScrollToX }`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const binds = scrollToX.binds
`})}),`
`,c.jsx(n.h4,{id:`onscrolltox`,children:c.jsx(n.code,{children:`onScrollToX`})}),`
`,c.jsxs(n.p,{children:[`Hàm xử lý sự kiện `,c.jsx(n.code,{children:`wheel`}),` gắn sẵn ngữ cảnh `,c.jsx(n.code,{children:`this`}),`. Khi phần tử tồn tại, `,c.jsx(n.code,{children:`event.ctrlKey`}),` là `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`event.deltaX === 0`}),`, `,c.jsx(n.code,{children:`event.deltaY !== 0`}),`, `,c.jsx(n.code,{children:`scrollSnapType !== 'x mandatory'`}),` và chưa chạm biên cuộn, hàm gọi `,c.jsx(n.code,{children:`event.preventDefault()`}),` và cộng `,c.jsx(n.code,{children:`Number(event.deltaY)`}),` vào `,c.jsx(n.code,{children:`element.scrollLeft`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event: WheelEvent`}),` — Sự kiện con lăn chuột gốc của trình duyệt.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`scrollToX.onScrollToX(wheelEvent)
`})}),`
`,c.jsx(n.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ScrollToXInclude`}),` được tích hợp trong `,c.jsx(n.code,{children:`HorizontalScroll`}),` thông qua `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrBind, type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { ScrollToXInclude } from '@dxtmisha/constructor'

export class CustomHorizontalScroll extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    scroll: {
      item: ScrollToXInclude,
      parameters: () => [this.element]
    }
  }

  get binds(): ConstrBind {
    return this.i('scroll').binds
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};