import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/DescriptionInclude - Trợ giúp kết xuất mô tả`}),`
`,c.jsx(n.h1,{id:`lớp-descriptioninclude`,children:`Lớp DescriptionInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`DescriptionInclude`}),` là `,c.jsx(n.strong,{children:`lớp tiện ích tích hợp (Inclusion Class)`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, dùng để kiểm tra sự tồn tại của nội dung mô tả, xác định mã định danh phần tử ổn định cho thuộc tính trợ năng (`,c.jsx(n.code,{children:`aria-describedby`}),`), áp dụng lớp CSS của skeleton khi đang tải và kết xuất VNode mô tả từ props, slot và các phần tử con bổ sung.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vị từ kiểm tra tĩnh`}),` — cung cấp `,c.jsx(n.code,{children:`DescriptionInclude.is(props, slots)`}),` cho cơ chế khởi tạo lười (`,c.jsx(n.code,{children:`canCreate`}),`) trong các lớp điều phối `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` mà không cấp phát bộ nhớ cho thực thể chưa dùng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đầu vào phản hồi linh hoạt`}),` — chấp nhận đối tượng thường, Vue `,c.jsx(n.code,{children:`Ref`}),` hoặc hàm getter thông qua `,c.jsx(n.code,{children:`RefOrNormalOrFunction`}),`, cùng thẻ HTML phản hồi `,c.jsx(n.code,{children:`RefOrNormal<string | undefined>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Bảo toàn giá trị số `,c.jsx(n.code,{children:`0`})]}),` — sử dụng `,c.jsx(n.code,{children:`isFilledOrNumber`}),` để giá trị số `,c.jsx(n.code,{children:`0`}),` và chuỗi `,c.jsx(n.code,{children:`'0'`}),` được kết xuất hợp lệ, đồng thời bỏ qua chuỗi rỗng hoặc chỉ chứa khoảng trắng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mã định danh dự phòng xác định`}),` — ưu tiên `,c.jsx(n.code,{children:`props.descriptionId`}),` hoặc dùng `,c.jsx(n.code,{children:`getElementId()`}),` theo từng thực thể để đảm bảo an toàn SSR cho liên kết `,c.jsx(n.code,{children:`aria-describedby`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp Skeleton`}),` — chỉ gọi hàm `,c.jsx(n.code,{children:`skeleton`}),` tùy chọn khi `,c.jsx(n.code,{children:`SkeletonInclude.is(props)`}),` đang bật.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đẳng cấu SSR`}),` — chỉ sử dụng cơ chế phân giải props, `,c.jsx(n.code,{children:`mergeProps`}),`/`,c.jsx(n.code,{children:`unref`}),` của Vue và `,c.jsx(n.code,{children:`getElementId()`}),` mà không truy cập trực tiếp biến toàn cục của trình duyệt.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`vị-từ-tĩnh`,children:`Vị từ tĩnh`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static is(props?: DescriptionProps, slots?: DescriptionSlots): boolean`}),` — Kiểm tra xem `,c.jsx(n.code,{children:`props?.description`}),` có giá trị hợp lệ (bao gồm số `,c.jsx(n.code,{children:`0`}),`) hoặc khóa `,c.jsx(n.code,{children:`'description'`}),` có tồn tại trong `,c.jsx(n.code,{children:`slots`}),` hay không.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Khởi tạo lớp trợ giúp mô tả với thuộc tính phản hồi hoặc hàm getter, trình đặt tên thành phần, danh sách slot tùy chọn, hàm lấy skeleton tùy chọn và thẻ HTML bao bọc.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: RefOrNormalOrFunction<DescriptionProps & SkeletonPropsInclude>`}),` — Thuộc tính đầu vào của thành phần (đối tượng thường, `,c.jsx(n.code,{children:`Ref`}),` hoặc hàm getter).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`naming: DesignName`}),` — Trình hỗ trợ đặt tên thành phần để tạo lớp con `,c.jsx(n.code,{children:`__description`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`slots?: DescriptionSlots`}),` — Đối tượng slot Vue tùy chọn chứa slot `,c.jsx(n.code,{children:`description`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`skeleton?: () => SkeletonInclude | undefined`}),` — Hàm gọi lại tùy chọn trả về thực thể `,c.jsx(n.code,{children:`SkeletonInclude`}),` cho các lớp trạng thái tải.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tag?: RefOrNormal<string | undefined>`}),` — Thẻ HTML hoặc `,c.jsx(n.code,{children:`Ref`}),` tùy chọn cho phần tử bao bọc (mặc định là `,c.jsx(n.code,{children:`'div'`}),` khi bỏ trống hoặc chỉ chứa khoảng trắng).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`DescriptionInclude`}),` — Thực thể trợ giúp mô tả đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toRef } from 'vue'
import { DesignName } from '@dxtmisha/functional'
import { DescriptionInclude } from '@dxtmisha/constructor'

const description = new DescriptionInclude(
  props,
  new DesignName('d1.alert'),
  slots,
  () => skeletonInstance,
  toRef(props, 'tag')
)
`})}),`
`,c.jsx(n.h3,{id:`thuộc-tính-công-khai`,children:`Thuộc tính công khai`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get id(): string`}),` — Trả về `,c.jsx(n.code,{children:`this.getProps().descriptionId`}),` hoặc giá trị dự phòng `,c.jsx(n.code,{children:`elementIdDefault`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get is(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`DescriptionInclude.is(this.getProps(), this.slots)`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`kết-xuất`,children:`Kết xuất`}),`
`,c.jsx(n.h4,{id:`render`,children:c.jsx(n.code,{children:`render`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra `,c.jsx(n.code,{children:`this.is`}),`, thu thập nội dung từ `,c.jsx(n.code,{children:`props.description`}),`, `,c.jsx(n.code,{children:`slots.description`}),` và `,c.jsx(n.code,{children:`slotsChildren`}),`, sau đó kết xuất VNode bao bọc nếu có phần tử con.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`slotsChildren?: VNodeArrayChildren`}),` — Các phần tử con bổ sung được chèn sau nội dung từ `,c.jsx(n.code,{children:`props`}),` và slot.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: ConstrBind = {}`}),` — Các thuộc tính HTML hoặc trình lắng nghe sự kiện bổ sung được hợp nhất qua `,c.jsx(n.code,{children:`mergeProps`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`VNode[]`}),` — Mảng chứa VNode mô tả đã kết xuất, hoặc `,c.jsx(n.code,{children:`[]`}),` khi không hoạt động hoặc rỗng.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const nodes = description.render(undefined, { 'aria-live': 'polite' })
`})}),`
`,c.jsx(n.h3,{id:`mục-constructoritems`,children:`Mục constructorItems`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getConstrItem(props, ...)`}),` — Trả về mục `,c.jsx(n.code,{children:`constructorItems`}),` chỉ tạo `,c.jsx(n.code,{children:`DescriptionInclude`}),` khi thành phần cần đến.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`descriptionprops`,children:`DescriptionProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`description?: string | number`}),` — Văn bản hoặc giá trị số của phần mô tả.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`descriptionId?: string`}),` — Mã định danh tùy chỉnh cho phần tử mô tả được kết xuất.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`descriptionslots`,children:`DescriptionSlots`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`description?(props: any): any`}),` — Slot có tên cho nội dung HTML tùy chỉnh của mô tả.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`DescriptionInclude`}),` được thiết kế để kết hợp với cơ chế khởi tạo lười của `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` (`,c.jsx(n.code,{children:`canCreate`}),` + `,c.jsx(n.code,{children:`callInstance`}),`) và `,c.jsx(n.code,{children:`AriaStaticInclude.describedby`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toRef } from 'vue'
import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { AriaStaticInclude, DescriptionInclude } from '@dxtmisha/constructor'

export class CustomBlock extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    description: {
      item: DescriptionInclude,
      canCreate: () => DescriptionInclude.is(this.props, this.slots),
      parameters: () => [
        this.props,
        this.naming,
        this.slots,
        () => this.callInstance('skeleton', item => item),
        toRef(this.props, 'tag')
      ]
    }
  }

  get aria() {
    return {
      ...AriaStaticInclude.describedby(
        this.callInstance('description', item => (item.is ? item.id : undefined))
      )
    }
  }
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};