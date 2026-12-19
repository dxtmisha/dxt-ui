import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/Classes/SuffixInclude - Trợ giúp kết xuất phần tử hậu tố`}),`
`,c.jsx(n.h1,{id:`lớp-suffixinclude`,children:`Lớp SuffixInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`SuffixInclude`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` quản lý kiểm tra hiển thị, mã định danh ổn định (`,c.jsx(n.code,{children:`id`}),` và `,c.jsx(n.code,{children:`describedby`}),`), tích hợp lười với `,c.jsx(n.code,{children:`SkeletonInclude`}),` và kết xuất nút DOM ảo cho phần tử hậu tố của thành phần (thuộc tính `,c.jsx(n.code,{children:`suffix`}),` và slot `,c.jsx(n.code,{children:`#suffix`}),`).`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểm tra thống nhất thuộc tính và slot`}),` — kiểm tra cả `,c.jsx(n.code,{children:`props.suffix`}),` bằng `,c.jsx(n.code,{children:`isFilledOrNumber`}),` (hỗ trợ cả `,c.jsx(n.code,{children:`0`}),` và `,c.jsx(n.code,{children:`'0'`}),`) lẫn hàm slot `,c.jsx(n.code,{children:`#suffix`}),` bằng `,c.jsx(n.code,{children:`isFunction`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Định danh ARIA ổn định`}),` — tạo mã định danh dự phòng an toàn SSR qua `,c.jsx(n.code,{children:`getElementId()`}),`, ưu tiên `,c.jsx(n.code,{children:`props.suffixId`}),` tùy chỉnh và cung cấp `,c.jsx(n.code,{children:`describedby`}),` (`,c.jsx(n.code,{children:`id`}),` khi hoạt động, `,c.jsx(n.code,{children:`''`}),` khi không) để kết nối `,c.jsx(n.code,{children:`aria-describedby`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp skeleton lười`}),` — chỉ truy xuất `,c.jsx(n.code,{children:`SkeletonInclude`}),` khi `,c.jsx(n.code,{children:`SkeletonInclude.is(props)`}),` đang bật, tránh khởi tạo skeleton không cần thiết.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Hỗ trợ linh hoạt `,c.jsx(n.code,{children:`RefOrNormalOrFunction`})]}),` — chấp nhận đối tượng thường/phản hồi, Vue `,c.jsx(n.code,{children:`Ref`}),` hoặc hàm getter cho cả `,c.jsx(n.code,{children:`props`}),` và `,c.jsx(n.code,{children:`skeleton`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kết xuất thoát ký tự an toàn và đẳng cấu SSR`}),` — kết xuất `,c.jsx(n.code,{children:`props.suffix`}),` dưới dạng nút văn bản Vue đã thoát ký tự kèm `,c.jsx(n.code,{children:`data-event-type="suffix"`}),` và không phụ thuộc API trình duyệt.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Khởi tạo lớp trợ giúp hậu tố với thuộc tính phản hồi, trình hỗ trợ đặt tên thành phần, danh sách slot tùy chọn và hàm lấy skeleton lười.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: RefOrNormalOrFunction<Readonly<SuffixProps & SkeletonPropsInclude>>`}),` — Thuộc tính thành phần (đối tượng thường/phản hồi, `,c.jsx(n.code,{children:`Ref`}),` hoặc hàm getter).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`naming: DesignName`}),` — Trình hỗ trợ đặt tên thành phần để tạo lớp con `,c.jsx(n.code,{children:`__suffix`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`slots?: SuffixSlots`}),` — Đối tượng slot Vue tùy chọn chứa slot `,c.jsx(n.code,{children:`suffix`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`skeleton?: RefOrNormalOrFunction<SkeletonInclude | undefined>`}),` — Thực thể hoặc hàm lấy skeleton tùy chọn cho trạng thái tải.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`SuffixInclude`}),` — Thực thể trợ giúp hậu tố đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignName } from '@dxtmisha/functional'
import { SuffixInclude } from '@dxtmisha/constructor'

const suffix = new SuffixInclude(
  props,
  new DesignName('d1.field'),
  slots,
  () => skeletonInstance
)
`})}),`
`,c.jsx(n.h3,{id:`kiểm-tra-tĩnh-và-getter-trạng-thái`,children:`Kiểm tra tĩnh và getter trạng thái`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static is(props?: Readonly<SuffixProps>, slots?: SuffixSlots): boolean`}),` — Kiểm tra xem `,c.jsx(n.code,{children:`props.suffix`}),` (bao gồm `,c.jsx(n.code,{children:`0`}),` và `,c.jsx(n.code,{children:`'0'`}),`) hoặc hàm slot `,c.jsx(n.code,{children:`#suffix`}),` có tồn tại hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get is(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` khi nội dung hậu tố đang hiển thị.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get id(): string`}),` — Trả về `,c.jsx(n.code,{children:`props.suffixId`}),` hoặc mã định danh dự phòng được tạo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get describedby(): string`}),` — Trả về `,c.jsx(n.code,{children:`id`}),` khi `,c.jsx(n.code,{children:`is`}),` là `,c.jsx(n.code,{children:`true`}),`, ngược lại là `,c.jsx(n.code,{children:`''`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`kết-xuất`,children:`Kết xuất`}),`
`,c.jsx(n.h4,{id:`render`,children:c.jsx(n.code,{children:`render`})}),`
`,c.jsxs(n.p,{children:[`Kết xuất VNode `,c.jsx(n.code,{children:`<div id="..." class="...__suffix" data-event-type="suffix">`}),` chứa `,c.jsx(n.code,{children:`props.suffix`}),` và/hoặc nội dung slot `,c.jsx(n.code,{children:`#suffix`}),` (kèm lớp skeleton khi kích hoạt), hoặc trả về `,c.jsx(n.code,{children:`[]`}),` khi không có nội dung.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`VNode[]`}),` — Mảng chứa VNode hậu tố đã kết xuất, hoặc mảng rỗng.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const nodes = suffix.render()
`})}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`suffixprops`,children:`SuffixProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`suffix?: string | number`}),` — Văn bản hoặc giá trị số của hậu tố (bao gồm `,c.jsx(n.code,{children:`0`}),` và `,c.jsx(n.code,{children:`'0'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`suffixId?: string`}),` — Mã định danh tùy chỉnh cho phần tử hậu tố.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`suffixslots`,children:`SuffixSlots`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`suffix?(props: any): any`}),` — Slot có tên `,c.jsx(n.code,{children:`#suffix`}),` cho nội dung HTML tùy chỉnh của hậu tố.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`SuffixInclude`}),` được đăng ký lười trong `,c.jsx(n.code,{children:`Field`}),` và `,c.jsx(n.code,{children:`ListItem`}),` thông qua `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { SuffixInclude } from '@dxtmisha/constructor'

export class CustomField extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    suffix: {
      item: SuffixInclude,
      canCreate: () => SuffixInclude.is(this.props, this.slots),
      parameters: () => [
        this.props,
        this.naming,
        this.slots,
        () => this.callInstance('skeleton', item => item)
      ]
    }
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};