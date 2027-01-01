import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/ScrollToXInclude - Trợ giúp cuộn ngang bằng con lăn chuột`}),`
`,c.jsx(t.h1,{id:`lớp-scrolltoxinclude`,children:`Lớp ScrollToXInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`ScrollToXInclude`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` chuyển đổi thao tác cuộn dọc bằng con lăn chuột (`,c.jsx(t.code,{children:`deltaY`}),`) thành chuyển động ngang `,c.jsx(t.code,{children:`scrollLeft`}),` trên phần tử chứa mục tiêu, đồng thời tôn trọng CSS `,c.jsx(t.code,{children:`scroll-snap-type: x mandatory`}),` và cơ chế gắn sự kiện khai báo của Vue.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Liên kết `,c.jsx(t.code,{children:`onWheel`}),` khai báo không thụ động`]}),` — cung cấp `,c.jsx(t.code,{children:`{ onWheel: this.onScrollToX }`}),` qua `,c.jsx(t.code,{children:`binds`}),` để Vue tự động gắn và gỡ trình lắng nghe mà không rò rỉ bộ nhớ, đồng thời cho phép gọi `,c.jsx(t.code,{children:`event.preventDefault()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bảo vệ cử chỉ bàn di chuột và thu phóng`}),` — tự động bỏ qua cử chỉ chụm thu phóng (`,c.jsx(t.code,{children:`event.ctrlKey`}),`) và thao tác vuốt ngang tự nhiên (`,c.jsx(t.code,{children:`event.deltaX !== 0`}),`) để không cản trở zoom trình duyệt và cuộn 2D gốc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giải phóng cuộn dọc tại biên`}),` — kiểm tra tràn ngang (`,c.jsx(t.code,{children:`scrollWidth > clientWidth`}),`) và các biên cuộn (`,c.jsx(t.code,{children:`0`}),` và `,c.jsx(t.code,{children:`scrollWidth - clientWidth`}),`) để cuộn dọc của phần tử cha hoạt động mượt mà khi chạm biên.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Tương thích `,c.jsx(t.code,{children:`scroll-snap`})]}),` — kiểm tra `,c.jsx(t.code,{children:`scrollSnapType`}),` qua `,c.jsx(t.code,{children:`getComputedStyle`}),` dưới lớp bảo vệ `,c.jsx(t.code,{children:`isDomRuntime()`}),` và bỏ qua can thiệp khi `,c.jsx(t.code,{children:`'x mandatory'`}),` đang hoạt động.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Mục tiêu phần tử linh hoạt (`,c.jsx(t.code,{children:`RefOrNormalOrFunction`}),`)`]}),` — chấp nhận Vue `,c.jsx(t.code,{children:`Ref<HTMLElement | undefined>`}),`, đối tượng `,c.jsx(t.code,{children:`HTMLElement`}),` trực tiếp hoặc hàm getter qua `,c.jsx(t.code,{children:`executeFunctionRef`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trình xử lý gắn ngữ cảnh ổn định`}),` — khai báo `,c.jsx(t.code,{children:`onScrollToX`}),` dưới dạng thuộc tính hàm mũi tên `,c.jsx(t.code,{children:`readonly`}),` nhằm duy trì độ ổn định tham chiếu giữa các lần kết xuất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đẳng cấu SSR`}),` — không gọi bất kỳ API trình duyệt nào trong quá trình kết xuất phía máy chủ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Khởi tạo cơ chế cuộn ngang bằng con lăn chuột cho phần tử chứa mục tiêu.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: RefOrNormalOrFunction<HTMLElement | undefined>`}),` — Phần tử `,c.jsx(t.code,{children:`HTMLElement`}),` có thể cuộn, Vue `,c.jsx(t.code,{children:`Ref`}),`, hoặc hàm getter.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`ScrollToXInclude`}),` — Thực thể trợ giúp cuộn ngang đã khởi tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { ScrollToXInclude } from '@dxtmisha/constructor'

const container = ref<HTMLElement>()
const scrollToX = new ScrollToXInclude(container)
`})}),`
`,c.jsx(t.h3,{id:`liên-kết-và-xử-lý-sự-kiện`,children:`Liên kết và xử lý sự kiện`}),`
`,c.jsx(t.h4,{id:`binds`,children:c.jsx(t.code,{children:`binds`})}),`
`,c.jsxs(t.p,{children:[`Getter trả về đối tượng liên kết sự kiện VNode để gắn trình lắng nghe `,c.jsx(t.code,{children:`onWheel`}),` không thụ động vào phần tử cuộn.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`ConstrBind`}),` — Đối tượng `,c.jsx(t.code,{children:`{ onWheel: this.onScrollToX }`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const binds = scrollToX.binds
`})}),`
`,c.jsx(t.h4,{id:`onscrolltox`,children:c.jsx(t.code,{children:`onScrollToX`})}),`
`,c.jsxs(t.p,{children:[`Hàm xử lý sự kiện `,c.jsx(t.code,{children:`wheel`}),` gắn sẵn ngữ cảnh `,c.jsx(t.code,{children:`this`}),`. Khi phần tử tồn tại, `,c.jsx(t.code,{children:`event.ctrlKey`}),` là `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`event.deltaX === 0`}),`, `,c.jsx(t.code,{children:`event.deltaY !== 0`}),`, `,c.jsx(t.code,{children:`scrollSnapType !== 'x mandatory'`}),` và chưa chạm biên cuộn, hàm gọi `,c.jsx(t.code,{children:`event.preventDefault()`}),` và cộng `,c.jsx(t.code,{children:`Number(event.deltaY)`}),` vào `,c.jsx(t.code,{children:`element.scrollLeft`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event: WheelEvent`}),` — Sự kiện con lăn chuột gốc của trình duyệt.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`scrollToX.onScrollToX(wheelEvent)
`})}),`
`,c.jsx(t.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ScrollToXInclude`}),` được tích hợp trong `,c.jsx(t.code,{children:`HorizontalScroll`}),` thông qua `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrBind, type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};