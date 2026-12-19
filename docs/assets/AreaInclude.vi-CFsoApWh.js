import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/Classes/AreaInclude - Nhà cung cấp ngữ cảnh vùng bố cục`}),`
`,c.jsx(n.h1,{id:`lớp-areainclude`,children:`Lớp AreaInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AreaInclude`}),` là `,c.jsx(n.strong,{children:`lớp hỗ trợ tiêm phụ thuộc (Dependency Injection)`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, dùng để quản lý giá trị vùng bố cục (area) của thành phần và truyền giá trị đó một cách phản hồi (reactive) xuống các thành phần con thông qua cơ chế `,c.jsx(n.code,{children:`provide/inject`}),` của Vue.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đăng ký ngữ cảnh đồng bộ`}),` — gọi `,c.jsx(n.code,{children:`setAreaValue(this.value)`}),` ngay trong `,c.jsx(n.code,{children:`setup()`}),`, ngay cả khi `,c.jsx(n.code,{children:`props.area`}),` ban đầu là `,c.jsx(n.code,{children:`undefined`}),`, đảm bảo các cập nhật phản hồi sau này vẫn hoạt động.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đồng bộ hóa phản hồi`}),` — theo dõi thay đổi của `,c.jsx(n.code,{children:`props.area`}),` qua `,c.jsx(n.code,{children:`watch`}),` và cập nhật trực tiếp `,c.jsx(n.code,{children:`Ref<string | undefined>`}),` mà không cần gọi lại `,c.jsx(n.code,{children:`provide`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ kế thừa từ thành phần cha (Fallback)`}),` — phối hợp với `,c.jsx(n.code,{children:`getAreaValue()`}),` (`,c.jsx(n.code,{children:`getInjectNearest`}),`), cho phép các thành phần con có `,c.jsx(n.code,{children:`area: undefined`}),` kế thừa vùng từ thành phần cha gần nhất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp DI với lớp điều phối`}),` — kết nối vào các lớp con của `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` thông qua `,c.jsx(n.code,{children:`constructorItems`}),` và hỗ trợ ghi đè constructor để tùy biến hoặc kiểm thử.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đẳng cấu SSR (SSR Isomorphism)`}),` — chỉ sử dụng `,c.jsx(n.code,{children:`ref`}),`, `,c.jsx(n.code,{children:`provide`}),` và `,c.jsx(n.code,{children:`watch`}),` gắn với từng phiên bản thành phần Vue, đảm bảo cách ly hoàn toàn giữa các yêu cầu SSR đồng thời.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo tham chiếu phản hồi của vùng từ `,c.jsx(n.code,{children:`props.area`}),`, đăng ký vào ngữ cảnh tiêm phụ thuộc Vue qua `,c.jsx(n.code,{children:`setAreaValue`}),` và đăng ký theo dõi thay đổi phản hồi của `,c.jsx(n.code,{children:`props.area`}),`. Phải được khởi tạo đồng bộ trong giai đoạn `,c.jsx(n.code,{children:`setup()`}),` của thành phần.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<AreaPropsInclude>`}),` — Đối tượng thuộc tính đầu vào của thành phần chứa định danh vùng tùy chọn `,c.jsx(n.code,{children:`area`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`AreaInclude`}),` — Phiên bản trình quản lý vùng đã được khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { defineComponent } from 'vue'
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
`,c.jsx(n.h3,{id:`vòng-đời`,children:`Vòng đời`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`destroy(): void`}),` — Dừng trình theo dõi phản hồi `,c.jsx(n.code,{children:`props.area`}),` và giải phóng tham chiếu `,c.jsx(n.code,{children:`WatchStopHandle`}),` đã lưu. An toàn khi gọi nhiều lần.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`areapropsinclude`,children:`AreaPropsInclude`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`area?: string`}),` — Định danh vùng bố cục tùy chọn được truyền xuống các thành phần con.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-tiêm-phụ-thuộc`,children:`Kiến trúc tiêm phụ thuộc`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`AreaInclude`}),` đóng vai trò cầu nối phản hồi giữa props của thành phần và `,c.jsx(n.code,{children:`setAreaValue`}),`:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Khởi tạo (`,c.jsx(n.code,{children:`setup()`}),`)`]}),`: gán giá trị ban đầu vào `,c.jsx(n.code,{children:`protected readonly value: Ref<string | undefined>`}),` qua `,c.jsx(n.code,{children:`updateValue()`}),`, gọi `,c.jsx(n.code,{children:`setAreaValue(this.value)`}),` (`,c.jsx(n.code,{children:`provide(AREA_PROP_NAME, this.value)`}),`) và gắn `,c.jsx(n.code,{children:`watch(() => props.area, this.updateValue)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khởi tạo ngay trong lớp điều phối`}),`: các lớp con của `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` (`,c.jsx(n.code,{children:`Header`}),`, `,c.jsx(n.code,{children:`Block`}),`, `,c.jsx(n.code,{children:`Actions`}),`, `,c.jsx(n.code,{children:`Section`}),`, `,c.jsx(n.code,{children:`Container`}),`, `,c.jsx(n.code,{children:`SnackbarItem`}),`, v.v.) khởi tạo `,c.jsx(n.code,{children:`AreaInclude`}),` ngay trong constructor qua `,c.jsx(n.code,{children:`this.i('area')`}),` mà không dùng `,c.jsx(n.code,{children:`canCreate`}),`, vì Vue yêu cầu `,c.jsx(n.code,{children:`provide()`}),` phải chạy đồng bộ trong `,c.jsx(n.code,{children:`setup()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kế thừa và ghi đè`}),`: khi `,c.jsx(n.code,{children:`props.area`}),` là `,c.jsx(n.code,{children:`undefined`}),`, `,c.jsx(n.code,{children:`getAreaValue()`}),` bỏ qua cấp này và tìm giá trị ở thành phần cha cao hơn; khi `,c.jsx(n.code,{children:`props.area`}),` nhận giá trị chuỗi (bao gồm `,c.jsx(n.code,{children:`''`}),`), ngữ cảnh cho toàn bộ thành phần con sẽ được ghi đè ngay lập tức.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};