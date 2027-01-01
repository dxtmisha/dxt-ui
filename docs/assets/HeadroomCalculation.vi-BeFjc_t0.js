import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/HeadroomCalculation - Trình tính toán cuộn và độ lệch phản hồi`}),`
`,c.jsx(t.h1,{id:`lớp-headroomcalculation`,children:`Lớp HeadroomCalculation`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`HeadroomCalculation`}),` là `,c.jsx(t.strong,{children:`lớp trợ giúp tính toán phản hồi`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, được sử dụng bởi `,c.jsx(t.code,{children:`HeadroomInclude`}),` để theo dõi vị trí và độ chênh lệch cuộn, suy ra trạng thái bám dính (`,c.jsx(t.code,{children:`isSticky`}),`), các chỉ số biến đổi đã chuẩn hóa (`,c.jsx(t.code,{children:`transformValue`}),`, `,c.jsx(t.code,{children:`transformPercent`}),`), và tính toán độ lệch đỉnh dọc bị giới hạn cho chế độ ẩn `,c.jsx(t.code,{children:`disappears`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trạng thái cuộn phản hồi`}),` — cung cấp các `,c.jsx(t.code,{children:`ref`}),` và `,c.jsx(t.code,{children:`computed`}),` của Vue (`,c.jsx(t.code,{children:`value`}),`, `,c.jsx(t.code,{children:`disappearsValue`}),`, `,c.jsx(t.code,{children:`isSticky`}),`, `,c.jsx(t.code,{children:`transformValue`}),`, `,c.jsx(t.code,{children:`transformPercent`}),`), tự động cập nhật theo vị trí cuộn và `,c.jsx(t.code,{children:`props`}),` phản hồi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chỉ số biến đổi chuẩn hóa`}),` — chuẩn hóa `,c.jsx(t.code,{children:`transformThreshold`}),` thành số hữu hạn không âm, giới hạn `,c.jsx(t.code,{children:`transformValue`}),` trong `,c.jsx(t.code,{children:`[0, transformThreshold]`}),` và tính `,c.jsx(t.code,{children:`transformPercent`}),` chính xác trong `,c.jsx(t.code,{children:`[0, 1]`}),` bằng phép chia trực tiếp (`,c.jsx(t.code,{children:`transformValue / transformThreshold`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Độ lệch ẩn mượt mà `,c.jsx(t.code,{children:`disappears`})]}),` — tính toán độ lệch ẩn/hiện mượt mà bị giới hạn giữa `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`-value`}),` và `,c.jsx(t.code,{children:`-(height + 64)`}),` (`,c.jsx(t.code,{children:`DISAPPEARS_OFFSET_BUFFER`}),`), trì hoãn việc ẩn cho đến khi đạt ngưỡng `,c.jsx(t.code,{children:`transformThreshold`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tránh reflow dư thừa và an toàn overscroll`}),` — trả về `,c.jsx(t.code,{children:`0`}),` ngay trước khi gọi `,c.jsx(t.code,{children:`element.getPosition()`}),` khi thiếu phần tử đích, chưa bám dính (`,c.jsx(t.code,{children:`scroll <= 0`}),`, bao gồm overscroll đàn hồi trên iOS/macOS) hoặc chưa đạt `,c.jsx(t.code,{children:`transformThreshold`}),`; luôn đảm bảo `,c.jsx(t.code,{children:`+0`}),` (không bao giờ `,c.jsx(t.code,{children:`-0`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bản chụp sự kiện bất biến`}),` — getter `,c.jsx(t.code,{children:`eventItem`}),` trả về đối tượng `,c.jsx(t.code,{children:`HeadroomEventItem`}),` tách biệt giúp bên tiêu thụ không làm biến đổi trạng thái nội bộ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuỗi gọi phương thức và khả năng mở rộng`}),` — `,c.jsx(t.code,{children:`update()`}),`, `,c.jsx(t.code,{children:`updateValue()`}),`, `,c.jsx(t.code,{children:`updateDisappears()`}),` và `,c.jsx(t.code,{children:`reset()`}),` đều trả về `,c.jsx(t.code,{children:`this`}),`, trong khi `,c.jsx(t.code,{children:`protected getDisappearsOffset()`}),`, `,c.jsx(t.code,{children:`valuePrevious`}),` và `,c.jsx(t.code,{children:`valueDifference`}),` cho phép mở rộng ở lớp con.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đẳng cấu SSR`}),` — không gọi trực tiếp API trình duyệt, ủy thác toàn bộ thao tác đọc DOM cho `,c.jsx(t.code,{children:`HeadroomElement`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Khởi tạo trạng thái phản hồi cho cuộn, biến đổi và ẩn dần gắn với thuộc tính headroom và trình trợ giúp DOM.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<HeadroomPropsInclude>`}),` — Thuộc tính cấu hình headroom đầu vào (`,c.jsx(t.code,{children:`scrollElement`}),`, `,c.jsx(t.code,{children:`disappears`}),`, `,c.jsx(t.code,{children:`transformThreshold`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: HeadroomElement`}),` — Trình trợ giúp phần tử DOM headroom cung cấp vị trí cuộn và hình học phần tử.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`HeadroomCalculation`}),` — Thực thể tính toán phản hồi đã khởi tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'
import { HeadroomCalculation, HeadroomElement } from '@dxtmisha/constructor'

const props = { disappears: true, transformThreshold: 100 }
const element = ref<HTMLElement>()
const headroomElement = new HeadroomElement(props, element, new DesignName('d1.headroom'))
const calculation = new HeadroomCalculation(props, headroomElement)
`})}),`
`,c.jsx(t.h3,{id:`thuộc-tính-phản-hồi-công-khai-và-getter`,children:`Thuộc tính phản hồi công khai và Getter`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly value: Ref<number>`}),` — Vị trí cuộn dọc hiện tại theo pixel (giá trị khởi đầu `,c.jsx(t.code,{children:`0`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly disappearsValue: Ref<number>`}),` — Độ lệch đỉnh dọc đã tính theo pixel cho chế độ `,c.jsx(t.code,{children:`disappears`}),` (`,c.jsx(t.code,{children:`<= 0`}),`, giá trị khởi đầu `,c.jsx(t.code,{children:`0`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly isSticky: ComputedRef<boolean>`}),` — Cờ phản hồi cho biết `,c.jsx(t.code,{children:`value.value > 0`}),` hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly transformValue: ComputedRef<number>`}),` — Độ lệch biến đổi theo pixel được giới hạn trong khoảng từ `,c.jsx(t.code,{children:`0`}),` đến `,c.jsx(t.code,{children:`transformThreshold`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly transformPercent: ComputedRef<number>`}),` — Tỷ lệ tiến trình biến đổi đã chuẩn hóa trong `,c.jsx(t.code,{children:`[0, 1]`}),` (`,c.jsx(t.code,{children:`transformValue / transformThreshold`}),` khi `,c.jsx(t.code,{children:`transformThreshold > 0`}),`, ngược lại là `,c.jsx(t.code,{children:`0`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get eventItem(): HeadroomEventItem`}),` — Trả về đối tượng bản chụp chứa đầy đủ `,c.jsx(t.code,{children:`value`}),`, `,c.jsx(t.code,{children:`disappearsValue`}),`, `,c.jsx(t.code,{children:`isSticky`}),`, `,c.jsx(t.code,{children:`transformThreshold`}),`, `,c.jsx(t.code,{children:`transformValue`}),`, `,c.jsx(t.code,{children:`transformPercent`}),` và `,c.jsx(t.code,{children:`valueDifference`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get transformThreshold(): number`}),` — Trả về `,c.jsx(t.code,{children:`props.transformThreshold`}),` đã chuẩn hóa thành số hữu hạn không âm (`,c.jsx(t.code,{children:`0`}),` khi bỏ trống, `,c.jsx(t.code,{children:`<= 0`}),`, `,c.jsx(t.code,{children:`NaN`}),` hoặc `,c.jsx(t.code,{children:`±Infinity`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cập-nhật-và-đặt-lại-trạng-thái`,children:`Cập nhật và đặt lại trạng thái`}),`
`,c.jsx(t.h4,{id:`update`,children:c.jsx(t.code,{children:`update`})}),`
`,c.jsxs(t.p,{children:[`Cập nhật tuần tự vị trí cuộn hiện tại (`,c.jsx(t.code,{children:`updateValue()`}),`) và tính lại độ lệch ẩn dần (`,c.jsx(t.code,{children:`updateDisappears()`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thực thể `,c.jsx(t.code,{children:`HeadroomCalculation`}),` hiện tại để nối chuỗi lệnh.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`calculation.update()
console.log(calculation.eventItem)
`})}),`
`,c.jsx(t.h4,{id:`updatedisappears`,children:c.jsx(t.code,{children:`updateDisappears`})}),`
`,c.jsxs(t.p,{children:[`Tính lại `,c.jsx(t.code,{children:`disappearsValue`}),` bằng `,c.jsx(t.code,{children:`getDisappearsOffset()`}),` khi phần tử đích tồn tại và `,c.jsx(t.code,{children:`props.disappears`}),` được bật; ngược lại đặt `,c.jsx(t.code,{children:`disappearsValue`}),` về `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thực thể `,c.jsx(t.code,{children:`HeadroomCalculation`}),` hiện tại để nối chuỗi lệnh.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`calculation.updateDisappears()
`})}),`
`,c.jsx(t.h4,{id:`updatevalue`,children:c.jsx(t.code,{children:`updateValue`})}),`
`,c.jsxs(t.p,{children:[`Lưu giá trị `,c.jsx(t.code,{children:`value`}),` trước đó vào `,c.jsx(t.code,{children:`valuePrevious`}),` và đọc vị trí cuộn mới nhất từ `,c.jsx(t.code,{children:`element.getScroll()`}),`. Hữu ích khi gọi trước `,c.jsx(t.code,{children:`update()`}),` lúc gắn kết (mount) để đồng bộ trang đã cuộn sẵn với `,c.jsx(t.code,{children:`valueDifference === 0`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thực thể `,c.jsx(t.code,{children:`HeadroomCalculation`}),` hiện tại để nối chuỗi lệnh.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`calculation.updateValue().update()
`})}),`
`,c.jsx(t.h4,{id:`reset`,children:c.jsx(t.code,{children:`reset`})}),`
`,c.jsxs(t.p,{children:[`Đặt lại `,c.jsx(t.code,{children:`value`}),`, `,c.jsx(t.code,{children:`valuePrevious`}),` và `,c.jsx(t.code,{children:`disappearsValue`}),` về `,c.jsx(t.code,{children:`0`}),` (tự động đặt lại các giá trị suy dẫn `,c.jsx(t.code,{children:`isSticky`}),`, `,c.jsx(t.code,{children:`transformValue`}),`, `,c.jsx(t.code,{children:`transformPercent`}),` và `,c.jsx(t.code,{children:`valueDifference`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thực thể `,c.jsx(t.code,{children:`HeadroomCalculation`}),` hiện tại để nối chuỗi lệnh.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`calculation.reset()
`})}),`
`,c.jsx(t.h3,{id:`thành-viên-được-bảo-vệ-và-khả-năng-mở-rộng`,children:`Thành viên được bảo vệ và khả năng mở rộng`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly valuePrevious: Ref<number>`}),` — Vị trí cuộn trước đó theo pixel được lưu ở lần gọi `,c.jsx(t.code,{children:`updateValue()`}),` gần nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly valueDifference: ComputedRef<number>`}),` — Độ chênh lệch cuộn được tính bằng `,c.jsx(t.code,{children:`valuePrevious.value - value.value`}),` (âm khi cuộn xuống, dương khi cuộn lên).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getDisappearsOffset(): number`}),` — Tính độ lệch ẩn dọc bị giới hạn theo pixel; trả về `,c.jsx(t.code,{children:`0`}),` sớm mà không đọc hình học phần tử khi phần tử chưa gắn kết, `,c.jsx(t.code,{children:`isSticky`}),` là `,c.jsx(t.code,{children:`false`}),` hoặc chưa đạt ngưỡng `,c.jsx(t.code,{children:`transformThreshold`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`headroomeventitem`,children:`HeadroomEventItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: number`}),` — Vị trí cuộn hiện tại theo pixel.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`disappearsValue: number`}),` — Độ lệch đỉnh ẩn dần đã tính theo pixel.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSticky: boolean`}),` — Vị trí cuộn có lớn hơn `,c.jsx(t.code,{children:`0`}),` hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`transformThreshold: number`}),` — Ngưỡng biến đổi không âm đã chuẩn hóa theo pixel.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`transformValue: number`}),` — Giá trị cuộn biến đổi đã giới hạn theo pixel.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`transformPercent: number`}),` — Tỷ lệ biến đổi chuẩn hóa từ `,c.jsx(t.code,{children:`0`}),` đến `,c.jsx(t.code,{children:`1`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`valueDifference: number`}),` — Độ chênh lệch giữa vị trí cuộn trước đó và hiện tại theo pixel.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};