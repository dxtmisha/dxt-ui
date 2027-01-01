import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/PrefixInclude - Trợ giúp kết xuất phần tử tiền tố`}),`
`,c.jsx(t.h1,{id:`lớp-prefixinclude`,children:`Lớp PrefixInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`PrefixInclude`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` quản lý kiểm tra hiển thị, mã định danh ổn định (`,c.jsx(t.code,{children:`id`}),` và `,c.jsx(t.code,{children:`describedby`}),`), tích hợp lười với `,c.jsx(t.code,{children:`SkeletonInclude`}),` và kết xuất nút DOM ảo cho phần tử tiền tố của thành phần (thuộc tính `,c.jsx(t.code,{children:`prefix`}),` và slot `,c.jsx(t.code,{children:`#prefix`}),`).`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiểm tra thống nhất thuộc tính và slot`}),` — kiểm tra cả `,c.jsx(t.code,{children:`props.prefix`}),` bằng `,c.jsx(t.code,{children:`isFilledOrNumber`}),` (hỗ trợ cả `,c.jsx(t.code,{children:`0`}),` và `,c.jsx(t.code,{children:`'0'`}),`) lẫn hàm slot `,c.jsx(t.code,{children:`#prefix`}),` bằng `,c.jsx(t.code,{children:`isFunction`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Định danh ARIA ổn định`}),` — tạo mã định danh dự phòng an toàn SSR qua `,c.jsx(t.code,{children:`getElementId()`}),`, ưu tiên `,c.jsx(t.code,{children:`props.prefixId`}),` tùy chỉnh và cung cấp `,c.jsx(t.code,{children:`describedby`}),` (`,c.jsx(t.code,{children:`id`}),` khi hoạt động, `,c.jsx(t.code,{children:`''`}),` khi không) để kết nối `,c.jsx(t.code,{children:`aria-describedby`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp skeleton lười`}),` — chỉ truy xuất `,c.jsx(t.code,{children:`SkeletonInclude`}),` khi `,c.jsx(t.code,{children:`SkeletonInclude.is(props)`}),` đang bật, tránh khởi tạo skeleton không cần thiết.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Hỗ trợ linh hoạt `,c.jsx(t.code,{children:`RefOrNormalOrFunction`})]}),` — chấp nhận đối tượng thường/phản hồi, Vue `,c.jsx(t.code,{children:`Ref`}),` hoặc hàm getter cho cả `,c.jsx(t.code,{children:`props`}),` và `,c.jsx(t.code,{children:`skeleton`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kết xuất thoát ký tự an toàn và đẳng cấu SSR`}),` — kết xuất `,c.jsx(t.code,{children:`props.prefix`}),` dưới dạng nút văn bản Vue đã thoát ký tự kèm `,c.jsx(t.code,{children:`data-event-type="prefix"`}),` và không phụ thuộc API trình duyệt.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Khởi tạo lớp trợ giúp tiền tố với thuộc tính phản hồi, trình hỗ trợ đặt tên thành phần, danh sách slot tùy chọn và hàm lấy skeleton lười.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: RefOrNormalOrFunction<Readonly<PrefixProps & SkeletonPropsInclude>>`}),` — Thuộc tính thành phần (đối tượng thường/phản hồi, `,c.jsx(t.code,{children:`Ref`}),` hoặc hàm getter).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`naming: DesignName`}),` — Trình hỗ trợ đặt tên thành phần để tạo lớp con `,c.jsx(t.code,{children:`__prefix`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`slots?: PrefixSlots`}),` — Đối tượng slot Vue tùy chọn chứa slot `,c.jsx(t.code,{children:`prefix`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`skeleton?: RefOrNormalOrFunction<SkeletonInclude | undefined>`}),` — Thực thể hoặc hàm lấy skeleton tùy chọn cho trạng thái tải.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`PrefixInclude`}),` — Thực thể trợ giúp tiền tố đã khởi tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignName } from '@dxtmisha/functional'
import { PrefixInclude } from '@dxtmisha/constructor'

const prefix = new PrefixInclude(
  props,
  new DesignName('d1.field'),
  slots,
  () => skeletonInstance
)
`})}),`
`,c.jsx(t.h3,{id:`kiểm-tra-tĩnh-và-getter-trạng-thái`,children:`Kiểm tra tĩnh và getter trạng thái`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static is(props?: Readonly<PrefixProps>, slots?: PrefixSlots): boolean`}),` — Kiểm tra xem `,c.jsx(t.code,{children:`props.prefix`}),` (bao gồm `,c.jsx(t.code,{children:`0`}),` và `,c.jsx(t.code,{children:`'0'`}),`) hoặc hàm slot `,c.jsx(t.code,{children:`#prefix`}),` có tồn tại hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get is(): boolean`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` khi nội dung tiền tố đang hiển thị.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get id(): string`}),` — Trả về `,c.jsx(t.code,{children:`props.prefixId`}),` hoặc mã định danh dự phòng được tạo.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get describedby(): string`}),` — Trả về `,c.jsx(t.code,{children:`id`}),` khi `,c.jsx(t.code,{children:`is`}),` là `,c.jsx(t.code,{children:`true`}),`, ngược lại là `,c.jsx(t.code,{children:`''`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`kết-xuất`,children:`Kết xuất`}),`
`,c.jsx(t.h4,{id:`render`,children:c.jsx(t.code,{children:`render`})}),`
`,c.jsxs(t.p,{children:[`Kết xuất VNode `,c.jsx(t.code,{children:`<div id="..." class="...__prefix" data-event-type="prefix">`}),` chứa `,c.jsx(t.code,{children:`props.prefix`}),` và/hoặc nội dung slot `,c.jsx(t.code,{children:`#prefix`}),` (kèm lớp skeleton khi kích hoạt), hoặc trả về `,c.jsx(t.code,{children:`[]`}),` khi không có nội dung.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`VNode[]`}),` — Mảng chứa VNode tiền tố đã kết xuất, hoặc mảng rỗng.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const nodes = prefix.render()
`})}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`prefixprops`,children:`PrefixProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string | number`}),` — Văn bản hoặc giá trị số của tiền tố (bao gồm `,c.jsx(t.code,{children:`0`}),` và `,c.jsx(t.code,{children:`'0'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefixId?: string`}),` — Mã định danh tùy chỉnh cho phần tử tiền tố.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`prefixslots`,children:`PrefixSlots`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?(props: any): any`}),` — Slot có tên `,c.jsx(t.code,{children:`#prefix`}),` cho nội dung HTML tùy chỉnh của tiền tố.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`PrefixInclude`}),` được đăng ký lười trong `,c.jsx(t.code,{children:`Field`}),` và `,c.jsx(t.code,{children:`ListItem`}),` thông qua `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { PrefixInclude } from '@dxtmisha/constructor'

export class CustomField extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    prefix: {
      item: PrefixInclude,
      canCreate: () => PrefixInclude.is(this.props, this.slots),
      parameters: () => [
        this.props,
        this.naming,
        this.slots,
        () => this.callInstance('skeleton', item => item)
      ]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};