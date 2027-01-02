import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/AreaInclude - Nhà cung cấp ngữ cảnh vùng bố cục`}),`
`,c.jsx(t.h1,{id:`lớp-areainclude`,children:`Lớp AreaInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AreaInclude`}),` là `,c.jsx(t.strong,{children:`lớp hỗ trợ tiêm phụ thuộc (Dependency Injection)`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, dùng để quản lý giá trị vùng bố cục (area) của thành phần và truyền giá trị đó một cách phản hồi (reactive) xuống các thành phần con thông qua cơ chế `,c.jsx(t.code,{children:`provide/inject`}),` của Vue.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đăng ký ngữ cảnh đồng bộ`}),` — gọi `,c.jsx(t.code,{children:`setAreaValue(this.value)`}),` ngay trong `,c.jsx(t.code,{children:`setup()`}),`, ngay cả khi `,c.jsx(t.code,{children:`props.area`}),` ban đầu là `,c.jsx(t.code,{children:`undefined`}),`, đảm bảo các cập nhật phản hồi sau này vẫn hoạt động.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đồng bộ hóa phản hồi`}),` — theo dõi thay đổi của `,c.jsx(t.code,{children:`props.area`}),` qua `,c.jsx(t.code,{children:`watch`}),` và cập nhật trực tiếp `,c.jsx(t.code,{children:`Ref<string | undefined>`}),` mà không cần gọi lại `,c.jsx(t.code,{children:`provide`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ kế thừa từ thành phần cha (Fallback)`}),` — phối hợp với `,c.jsx(t.code,{children:`getAreaValue()`}),` (`,c.jsx(t.code,{children:`getInjectNearest`}),`), cho phép các thành phần con có `,c.jsx(t.code,{children:`area: undefined`}),` kế thừa vùng từ thành phần cha gần nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp DI với lớp điều phối`}),` — kết nối vào các lớp con của `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` thông qua `,c.jsx(t.code,{children:`constructorItems`}),` và hỗ trợ ghi đè constructor để tùy biến hoặc kiểm thử.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đẳng cấu SSR (SSR Isomorphism)`}),` — chỉ sử dụng `,c.jsx(t.code,{children:`ref`}),`, `,c.jsx(t.code,{children:`provide`}),` và `,c.jsx(t.code,{children:`watch`}),` gắn với từng phiên bản thành phần Vue, đảm bảo cách ly hoàn toàn giữa các yêu cầu SSR đồng thời.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo tham chiếu phản hồi của vùng từ `,c.jsx(t.code,{children:`props.area`}),`, đăng ký vào ngữ cảnh tiêm phụ thuộc Vue qua `,c.jsx(t.code,{children:`setAreaValue`}),` và đăng ký theo dõi thay đổi phản hồi của `,c.jsx(t.code,{children:`props.area`}),`. Phải được khởi tạo đồng bộ trong giai đoạn `,c.jsx(t.code,{children:`setup()`}),` của thành phần.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<AreaPropsInclude>`}),` — Đối tượng thuộc tính đầu vào của thành phần chứa định danh vùng tùy chọn `,c.jsx(t.code,{children:`area`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`AreaInclude`}),` — Phiên bản trình quản lý vùng đã được khởi tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { defineComponent } from 'vue'
import { AreaInclude, type AreaPropsInclude } from '@dxtmisha/constructor'

export default defineComponent({
  props: {
    area: String
  },
  setup(props: Readonly<AreaPropsInclude>) {
    new AreaInclude(props)
    return () => null
  }
})
`})}),`
`,c.jsx(t.h3,{id:`vòng-đời`,children:`Vòng đời`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`destroy(): void`}),` — Dừng trình theo dõi phản hồi `,c.jsx(t.code,{children:`props.area`}),` và giải phóng tham chiếu `,c.jsx(t.code,{children:`WatchStopHandle`}),` đã lưu. An toàn khi gọi nhiều lần.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`areapropsinclude`,children:`AreaPropsInclude`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`area?: string`}),` — Định danh vùng bố cục tùy chọn được truyền xuống các thành phần con.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-tiêm-phụ-thuộc`,children:`Kiến trúc tiêm phụ thuộc`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`AreaInclude`}),` đóng vai trò cầu nối phản hồi giữa props của thành phần và `,c.jsx(t.code,{children:`setAreaValue`}),`:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Khởi tạo (`,c.jsx(t.code,{children:`setup()`}),`)`]}),`: gán giá trị ban đầu vào `,c.jsx(t.code,{children:`protected readonly value: Ref<string | undefined>`}),` qua `,c.jsx(t.code,{children:`updateValue()`}),`, gọi `,c.jsx(t.code,{children:`setAreaValue(this.value)`}),` (`,c.jsx(t.code,{children:`provide(AREA_PROP_NAME, this.value)`}),`) và gắn `,c.jsx(t.code,{children:`watch(() => props.area, this.updateValue)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khởi tạo ngay trong lớp điều phối`}),`: các lớp con của `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` (`,c.jsx(t.code,{children:`Header`}),`, `,c.jsx(t.code,{children:`Block`}),`, `,c.jsx(t.code,{children:`Actions`}),`, `,c.jsx(t.code,{children:`Section`}),`, `,c.jsx(t.code,{children:`Container`}),`, `,c.jsx(t.code,{children:`SnackbarItem`}),`, v.v.) khởi tạo `,c.jsx(t.code,{children:`AreaInclude`}),` ngay trong constructor qua `,c.jsx(t.code,{children:`this.i('area')`}),` mà không dùng `,c.jsx(t.code,{children:`canCreate`}),`, vì Vue yêu cầu `,c.jsx(t.code,{children:`provide()`}),` phải chạy đồng bộ trong `,c.jsx(t.code,{children:`setup()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kế thừa và ghi đè`}),`: khi `,c.jsx(t.code,{children:`props.area`}),` là `,c.jsx(t.code,{children:`undefined`}),`, `,c.jsx(t.code,{children:`getAreaValue()`}),` bỏ qua cấp này và tìm giá trị ở thành phần cha cao hơn; khi `,c.jsx(t.code,{children:`props.area`}),` nhận giá trị chuỗi (bao gồm `,c.jsx(t.code,{children:`''`}),`), ngữ cảnh cho toàn bộ thành phần con sẽ được ghi đè ngay lập tức.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
  type ConstrItems,
  DesignLogicAbstract
} from '@dxtmisha/functional'
import { AreaInclude } from '@dxtmisha/constructor'

export class CustomBlock extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    area: {
      item: AreaInclude,
      parameters: () => [this.props]
    }
  }

  constructor(...args) {
    super(...args)
    this.i('area')
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};