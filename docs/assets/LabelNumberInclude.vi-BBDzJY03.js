import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/Classes/LabelNumberInclude - Trợ giúp định dạng và giới hạn nhãn số`}),`
`,c.jsx(n.h1,{id:`lớp-labelnumberinclude`,children:`Lớp LabelNumberInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`LabelNumberInclude`}),` kế thừa `,c.jsx(n.code,{children:`LabelInclude`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, cung cấp khả năng chuyển đổi, giới hạn giá trị tối đa (`,c.jsx(n.code,{children:`labelMax`}),`) và tùy chọn định dạng số theo ngôn ngữ/khu vực trong khi vẫn giữ nguyên cơ chế hiển thị văn bản thuần cho các giá trị không phải số.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Kế thừa đầy đủ tính năng của `,c.jsx(n.code,{children:`LabelInclude`})]}),` — giữ nguyên vị từ tĩnh `,c.jsx(n.code,{children:`is`}),`, mã định danh ổn định `,c.jsx(n.code,{children:`id`}),`, kết xuất slot, phần tử VNode bổ sung, tích hợp lười với `,c.jsx(n.code,{children:`skeleton`}),` và đẳng cấu SSR.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Giới hạn ngưỡng tối đa`}),` — xử lý các số hữu hạn và chuỗi số (bao gồm `,c.jsx(n.code,{children:`0`}),` và `,c.jsx(n.code,{children:`'0'`}),`) thông qua `,c.jsx(n.code,{children:`toNumberByMax`}),`, tự động giới hạn giá trị vượt quá `,c.jsx(n.code,{children:`labelMax`}),` kèm hậu tố `,c.jsx(n.code,{children:`+`}),` (ví dụ: `,c.jsx(n.code,{children:`99+`}),`, `,c.jsx(n.code,{children:`0+`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Định dạng theo ngôn ngữ với `,c.jsx(n.code,{children:`GeoRef`}),` lười`]}),` — áp dụng định dạng số theo khu vực qua `,c.jsx(n.code,{children:`GeoIntl`}),` khi bật `,c.jsx(n.code,{children:`formatting`}),`, tự động dùng `,c.jsx(n.code,{children:`GeoRef.getLanguage()`}),` khi không truyền `,c.jsx(n.code,{children:`language`}),`, và không truy vấn `,c.jsx(n.code,{children:`GeoRef`}),` khi tắt định dạng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dự phòng văn bản thuần an toàn`}),` — bỏ qua `,c.jsx(n.code,{children:`toNumberByMax`}),` đối với nhãn không phải số (bao gồm giá trị không hữu hạn và văn bản thông thường), để `,c.jsx(n.code,{children:`LabelInclude`}),` kết xuất an toàn dưới dạng nút văn bản Vue đã thoát ký tự.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Hỗ trợ `,c.jsx(n.code,{children:`RefOrNormalOrFunction`})]}),` — hoạt động linh hoạt với đối tượng thường, Vue `,c.jsx(n.code,{children:`Ref`}),` hoặc hàm getter thông qua kế thừa `,c.jsx(n.code,{children:`LabelInclude<LabelNumberProps & SkeletonPropsInclude>`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo lớp trợ giúp nhãn số và truyền tham chiếu phản hồi `,c.jsx(n.code,{children:`computed(() => this.getNumber())`}),` vào hàm khởi tạo của lớp cha `,c.jsx(n.code,{children:`LabelInclude`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: RefOrNormalOrFunction<LabelNumberProps & SkeletonPropsInclude>`}),` — Thuộc tính thành phần (đối tượng thường, `,c.jsx(n.code,{children:`Ref`}),` hoặc hàm getter).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`naming: DesignName`}),` — Trình hỗ trợ đặt tên thành phần để tạo lớp con `,c.jsx(n.code,{children:`__label`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`classesExtra?: ConstrClass`}),` — Các lớp CSS bổ sung áp dụng cho phần tử bao bọc nhãn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`slots?: LabelNumberSlots`}),` — Đối tượng slot Vue tùy chọn chứa slot `,c.jsx(n.code,{children:`default`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementsExtra?: () => VNode[]`}),` — Hàm gọi lại tùy chọn trả về các phần tử VNode bổ sung.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`skeleton?: RefOrNormalOrFunction<SkeletonInclude | undefined>`}),` — Thực thể hoặc hàm lấy skeleton tùy chọn cho trạng thái tải.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`LabelNumberInclude`}),` — Thực thể trợ giúp nhãn số đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignName } from '@dxtmisha/functional'
import { LabelNumberInclude } from '@dxtmisha/constructor'

const label = new LabelNumberInclude(
  props,
  new DesignName('d1.badge'),
  undefined,
  slots,
  undefined,
  () => skeletonInstance
)
`})}),`
`,c.jsxs(n.h3,{id:`api-kế-thừa-labelinclude`,children:[`API kế thừa (`,c.jsx(n.code,{children:`LabelInclude`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static is(props?: LabelProps, slots?: LabelSlots | LabelAlternativeSlots): boolean`}),` — Kiểm tra xem nhãn hoặc slot có nội dung hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get is(): boolean`}),` — Kiểm tra trạng thái hiển thị của nhãn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get id(): string`}),` — Trả về `,c.jsx(n.code,{children:`props.labelId`}),` hoặc mã định danh dự phòng được tạo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`render(slotsChildren?: VNodeArrayChildren, props?: ConstrBind): VNode[]`}),` — Kết xuất phần tử bao bọc nhãn với số đã giới hạn/định dạng hoặc văn bản thuần dự phòng.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`labelnumberprops`,children:`LabelNumberProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`label?: NumberOrString`}),` — Văn bản hoặc giá trị số của nhãn (kế thừa từ `,c.jsx(n.code,{children:`LabelProps`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`labelId?: string`}),` — Mã định danh tùy chỉnh cho phần tử nhãn (kế thừa từ `,c.jsx(n.code,{children:`LabelProps`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`labelMax?: NumberOrString`}),` — Ngưỡng số tối đa; khi vượt quá, nhãn được hiển thị theo dạng `,c.jsx(n.code,{children:`<labelMax>+`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`formatting?: boolean`}),` — Bật chế độ định dạng số theo khu vực bằng `,c.jsx(n.code,{children:`GeoIntl`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`language?: string`}),` — Mã ngôn ngữ/khu vực cụ thể để định dạng (khi `,c.jsx(n.code,{children:`formatting`}),` bật, mặc định dùng `,c.jsx(n.code,{children:`GeoRef.getLanguage().value`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`labelnumberslots`,children:`LabelNumberSlots`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`default?(props: any): any`}),` — Slot mặc định cho nội dung HTML tùy chỉnh của nhãn (mở rộng `,c.jsx(n.code,{children:`LabelSlots`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`LabelNumberInclude`}),` được tích hợp trong `,c.jsx(n.code,{children:`Badge`}),` để kết xuất bộ đếm số có giới hạn tràn (`,c.jsx(n.code,{children:`99+`}),`) cùng với biểu tượng và cơ chế tự động ẩn:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { LabelNumberInclude } from '@dxtmisha/constructor'

export class CustomBadge extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    label: {
      item: LabelNumberInclude,
      canCreate: () => LabelNumberInclude.is(this.props, this.slots),
      parameters: () => [
        this.props,
        this.naming,
        undefined,
        this.slots
      ]
    }
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};