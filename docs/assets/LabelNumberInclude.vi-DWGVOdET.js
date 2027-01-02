import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/LabelNumberInclude - Trợ giúp định dạng và giới hạn nhãn số`}),`
`,c.jsx(t.h1,{id:`lớp-labelnumberinclude`,children:`Lớp LabelNumberInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`LabelNumberInclude`}),` kế thừa `,c.jsx(t.code,{children:`LabelInclude`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, cung cấp khả năng chuyển đổi, giới hạn giá trị tối đa (`,c.jsx(t.code,{children:`labelMax`}),`) và tùy chọn định dạng số theo ngôn ngữ/khu vực trong khi vẫn giữ nguyên cơ chế hiển thị văn bản thuần cho các giá trị không phải số.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Kế thừa đầy đủ tính năng của `,c.jsx(t.code,{children:`LabelInclude`})]}),` — giữ nguyên vị từ tĩnh `,c.jsx(t.code,{children:`is`}),`, mã định danh ổn định `,c.jsx(t.code,{children:`id`}),`, kết xuất slot, phần tử VNode bổ sung, tích hợp lười với `,c.jsx(t.code,{children:`skeleton`}),` và đẳng cấu SSR.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giới hạn ngưỡng tối đa`}),` — xử lý các số hữu hạn và chuỗi số (bao gồm `,c.jsx(t.code,{children:`0`}),` và `,c.jsx(t.code,{children:`'0'`}),`) thông qua `,c.jsx(t.code,{children:`toNumberByMax`}),`, tự động giới hạn giá trị vượt quá `,c.jsx(t.code,{children:`labelMax`}),` kèm hậu tố `,c.jsx(t.code,{children:`+`}),` (ví dụ: `,c.jsx(t.code,{children:`99+`}),`, `,c.jsx(t.code,{children:`0+`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Định dạng theo ngôn ngữ với `,c.jsx(t.code,{children:`GeoRef`}),` lười`]}),` — áp dụng định dạng số theo khu vực qua `,c.jsx(t.code,{children:`GeoIntl`}),` khi bật `,c.jsx(t.code,{children:`formatting`}),`, tự động dùng `,c.jsx(t.code,{children:`GeoRef.getLanguage()`}),` khi không truyền `,c.jsx(t.code,{children:`language`}),`, và không truy vấn `,c.jsx(t.code,{children:`GeoRef`}),` khi tắt định dạng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dự phòng văn bản thuần an toàn`}),` — bỏ qua `,c.jsx(t.code,{children:`toNumberByMax`}),` đối với nhãn không phải số (bao gồm giá trị không hữu hạn và văn bản thông thường), để `,c.jsx(t.code,{children:`LabelInclude`}),` kết xuất an toàn dưới dạng nút văn bản Vue đã thoát ký tự.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Hỗ trợ `,c.jsx(t.code,{children:`RefOrNormalOrFunction`})]}),` — hoạt động linh hoạt với đối tượng thường, Vue `,c.jsx(t.code,{children:`Ref`}),` hoặc hàm getter thông qua kế thừa `,c.jsx(t.code,{children:`LabelInclude<LabelNumberProps & SkeletonPropsInclude>`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo lớp trợ giúp nhãn số và truyền tham chiếu phản hồi `,c.jsx(t.code,{children:`computed(() => this.getNumber())`}),` vào hàm khởi tạo của lớp cha `,c.jsx(t.code,{children:`LabelInclude`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: RefOrNormalOrFunction<LabelNumberProps & SkeletonPropsInclude>`}),` — Thuộc tính thành phần (đối tượng thường, `,c.jsx(t.code,{children:`Ref`}),` hoặc hàm getter).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`naming: DesignName`}),` — Trình hỗ trợ đặt tên thành phần để tạo lớp con `,c.jsx(t.code,{children:`__label`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`classesExtra?: ConstrClass`}),` — Các lớp CSS bổ sung áp dụng cho phần tử bao bọc nhãn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`slots?: LabelNumberSlots`}),` — Đối tượng slot Vue tùy chọn chứa slot `,c.jsx(t.code,{children:`default`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementsExtra?: () => VNode[]`}),` — Hàm gọi lại tùy chọn trả về các phần tử VNode bổ sung.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`skeleton?: RefOrNormalOrFunction<SkeletonInclude | undefined>`}),` — Thực thể hoặc hàm lấy skeleton tùy chọn cho trạng thái tải.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`LabelNumberInclude`}),` — Thực thể trợ giúp nhãn số đã khởi tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignName } from '@dxtmisha/functional'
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
`,c.jsxs(t.h3,{id:`api-kế-thừa-labelinclude`,children:[`API kế thừa (`,c.jsx(t.code,{children:`LabelInclude`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static is(props?: LabelProps, slots?: LabelSlots | LabelAlternativeSlots): boolean`}),` — Kiểm tra xem nhãn hoặc slot có nội dung hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get is(): boolean`}),` — Kiểm tra trạng thái hiển thị của nhãn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get id(): string`}),` — Trả về `,c.jsx(t.code,{children:`props.labelId`}),` hoặc mã định danh dự phòng được tạo.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`render(slotsChildren?: VNodeArrayChildren, props?: ConstrBind): VNode[]`}),` — Kết xuất phần tử bao bọc nhãn với số đã giới hạn/định dạng hoặc văn bản thuần dự phòng.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`labelnumberprops`,children:`LabelNumberProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`label?: NumberOrString`}),` — Văn bản hoặc giá trị số của nhãn (kế thừa từ `,c.jsx(t.code,{children:`LabelProps`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`labelId?: string`}),` — Mã định danh tùy chỉnh cho phần tử nhãn (kế thừa từ `,c.jsx(t.code,{children:`LabelProps`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`labelMax?: NumberOrString`}),` — Ngưỡng số tối đa; khi vượt quá, nhãn được hiển thị theo dạng `,c.jsx(t.code,{children:`<labelMax>+`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`formatting?: boolean`}),` — Bật chế độ định dạng số theo khu vực bằng `,c.jsx(t.code,{children:`GeoIntl`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`language?: string`}),` — Mã ngôn ngữ/khu vực cụ thể để định dạng (khi `,c.jsx(t.code,{children:`formatting`}),` bật, mặc định dùng `,c.jsx(t.code,{children:`GeoRef.getLanguage().value`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`labelnumberslots`,children:`LabelNumberSlots`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`default?(props: any): any`}),` — Slot mặc định cho nội dung HTML tùy chỉnh của nhãn (mở rộng `,c.jsx(t.code,{children:`LabelSlots`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`LabelNumberInclude`}),` được tích hợp trong `,c.jsx(t.code,{children:`Badge`}),` để kết xuất bộ đếm số có giới hạn tràn (`,c.jsx(t.code,{children:`99+`}),`) cùng với biểu tượng và cơ chế tự động ẩn:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};