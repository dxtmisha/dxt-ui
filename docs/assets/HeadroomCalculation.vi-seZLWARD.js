import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/Classes/HeadroomCalculation - Trình tính toán cuộn và độ lệch phản hồi`}),`
`,c.jsx(n.h1,{id:`lớp-headroomcalculation`,children:`Lớp HeadroomCalculation`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`HeadroomCalculation`}),` là `,c.jsx(n.strong,{children:`lớp trợ giúp tính toán phản hồi`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, được sử dụng bởi `,c.jsx(n.code,{children:`HeadroomInclude`}),` để theo dõi vị trí và độ chênh lệch cuộn, suy ra trạng thái bám dính (`,c.jsx(n.code,{children:`isSticky`}),`), các chỉ số biến đổi đã chuẩn hóa (`,c.jsx(n.code,{children:`transformValue`}),`, `,c.jsx(n.code,{children:`transformPercent`}),`), và tính toán độ lệch đỉnh dọc bị giới hạn cho chế độ ẩn `,c.jsx(n.code,{children:`disappears`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trạng thái cuộn phản hồi`}),` — cung cấp các `,c.jsx(n.code,{children:`ref`}),` và `,c.jsx(n.code,{children:`computed`}),` của Vue (`,c.jsx(n.code,{children:`value`}),`, `,c.jsx(n.code,{children:`disappearsValue`}),`, `,c.jsx(n.code,{children:`isSticky`}),`, `,c.jsx(n.code,{children:`transformValue`}),`, `,c.jsx(n.code,{children:`transformPercent`}),`), tự động cập nhật theo vị trí cuộn và `,c.jsx(n.code,{children:`props`}),` phản hồi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chỉ số biến đổi chuẩn hóa`}),` — chuẩn hóa `,c.jsx(n.code,{children:`transformThreshold`}),` thành số hữu hạn không âm, giới hạn `,c.jsx(n.code,{children:`transformValue`}),` trong `,c.jsx(n.code,{children:`[0, transformThreshold]`}),` và tính `,c.jsx(n.code,{children:`transformPercent`}),` chính xác trong `,c.jsx(n.code,{children:`[0, 1]`}),` bằng phép chia trực tiếp (`,c.jsx(n.code,{children:`transformValue / transformThreshold`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Độ lệch ẩn mượt mà `,c.jsx(n.code,{children:`disappears`})]}),` — tính toán độ lệch ẩn/hiện mượt mà bị giới hạn giữa `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`-value`}),` và `,c.jsx(n.code,{children:`-(height + 64)`}),` (`,c.jsx(n.code,{children:`DISAPPEARS_OFFSET_BUFFER`}),`), trì hoãn việc ẩn cho đến khi đạt ngưỡng `,c.jsx(n.code,{children:`transformThreshold`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tránh reflow dư thừa và an toàn overscroll`}),` — trả về `,c.jsx(n.code,{children:`0`}),` ngay trước khi gọi `,c.jsx(n.code,{children:`element.getPosition()`}),` khi thiếu phần tử đích, chưa bám dính (`,c.jsx(n.code,{children:`scroll <= 0`}),`, bao gồm overscroll đàn hồi trên iOS/macOS) hoặc chưa đạt `,c.jsx(n.code,{children:`transformThreshold`}),`; luôn đảm bảo `,c.jsx(n.code,{children:`+0`}),` (không bao giờ `,c.jsx(n.code,{children:`-0`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bản chụp sự kiện bất biến`}),` — getter `,c.jsx(n.code,{children:`eventItem`}),` trả về đối tượng `,c.jsx(n.code,{children:`HeadroomEventItem`}),` tách biệt giúp bên tiêu thụ không làm biến đổi trạng thái nội bộ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuỗi gọi phương thức và khả năng mở rộng`}),` — `,c.jsx(n.code,{children:`update()`}),`, `,c.jsx(n.code,{children:`updateValue()`}),`, `,c.jsx(n.code,{children:`updateDisappears()`}),` và `,c.jsx(n.code,{children:`reset()`}),` đều trả về `,c.jsx(n.code,{children:`this`}),`, trong khi `,c.jsx(n.code,{children:`protected getDisappearsOffset()`}),`, `,c.jsx(n.code,{children:`valuePrevious`}),` và `,c.jsx(n.code,{children:`valueDifference`}),` cho phép mở rộng ở lớp con.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đẳng cấu SSR`}),` — không gọi trực tiếp API trình duyệt, ủy thác toàn bộ thao tác đọc DOM cho `,c.jsx(n.code,{children:`HeadroomElement`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Khởi tạo trạng thái phản hồi cho cuộn, biến đổi và ẩn dần gắn với thuộc tính headroom và trình trợ giúp DOM.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<HeadroomPropsInclude>`}),` — Thuộc tính cấu hình headroom đầu vào (`,c.jsx(n.code,{children:`scrollElement`}),`, `,c.jsx(n.code,{children:`disappears`}),`, `,c.jsx(n.code,{children:`transformThreshold`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: HeadroomElement`}),` — Trình trợ giúp phần tử DOM headroom cung cấp vị trí cuộn và hình học phần tử.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`HeadroomCalculation`}),` — Thực thể tính toán phản hồi đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'
import { HeadroomCalculation, HeadroomElement } from '@dxtmisha/constructor'

const props = { disappears: true, transformThreshold: 100 }
const element = ref<HTMLElement>()
const headroomElement = new HeadroomElement(props, element, new DesignName('d1.headroom'))
const calculation = new HeadroomCalculation(props, headroomElement)
`})}),`
`,c.jsx(n.h3,{id:`thuộc-tính-phản-hồi-công-khai-và-getter`,children:`Thuộc tính phản hồi công khai và Getter`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly value: Ref<number>`}),` — Vị trí cuộn dọc hiện tại theo pixel (giá trị khởi đầu `,c.jsx(n.code,{children:`0`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly disappearsValue: Ref<number>`}),` — Độ lệch đỉnh dọc đã tính theo pixel cho chế độ `,c.jsx(n.code,{children:`disappears`}),` (`,c.jsx(n.code,{children:`<= 0`}),`, giá trị khởi đầu `,c.jsx(n.code,{children:`0`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly isSticky: ComputedRef<boolean>`}),` — Cờ phản hồi cho biết `,c.jsx(n.code,{children:`value.value > 0`}),` hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly transformValue: ComputedRef<number>`}),` — Độ lệch biến đổi theo pixel được giới hạn trong khoảng từ `,c.jsx(n.code,{children:`0`}),` đến `,c.jsx(n.code,{children:`transformThreshold`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly transformPercent: ComputedRef<number>`}),` — Tỷ lệ tiến trình biến đổi đã chuẩn hóa trong `,c.jsx(n.code,{children:`[0, 1]`}),` (`,c.jsx(n.code,{children:`transformValue / transformThreshold`}),` khi `,c.jsx(n.code,{children:`transformThreshold > 0`}),`, ngược lại là `,c.jsx(n.code,{children:`0`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get eventItem(): HeadroomEventItem`}),` — Trả về đối tượng bản chụp chứa đầy đủ `,c.jsx(n.code,{children:`value`}),`, `,c.jsx(n.code,{children:`disappearsValue`}),`, `,c.jsx(n.code,{children:`isSticky`}),`, `,c.jsx(n.code,{children:`transformThreshold`}),`, `,c.jsx(n.code,{children:`transformValue`}),`, `,c.jsx(n.code,{children:`transformPercent`}),` và `,c.jsx(n.code,{children:`valueDifference`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get transformThreshold(): number`}),` — Trả về `,c.jsx(n.code,{children:`props.transformThreshold`}),` đã chuẩn hóa thành số hữu hạn không âm (`,c.jsx(n.code,{children:`0`}),` khi bỏ trống, `,c.jsx(n.code,{children:`<= 0`}),`, `,c.jsx(n.code,{children:`NaN`}),` hoặc `,c.jsx(n.code,{children:`±Infinity`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cập-nhật-và-đặt-lại-trạng-thái`,children:`Cập nhật và đặt lại trạng thái`}),`
`,c.jsx(n.h4,{id:`update`,children:c.jsx(n.code,{children:`update`})}),`
`,c.jsxs(n.p,{children:[`Cập nhật tuần tự vị trí cuộn hiện tại (`,c.jsx(n.code,{children:`updateValue()`}),`) và tính lại độ lệch ẩn dần (`,c.jsx(n.code,{children:`updateDisappears()`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — Thực thể `,c.jsx(n.code,{children:`HeadroomCalculation`}),` hiện tại để nối chuỗi lệnh.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`calculation.update()
console.log(calculation.eventItem)
`})}),`
`,c.jsx(n.h4,{id:`updatedisappears`,children:c.jsx(n.code,{children:`updateDisappears`})}),`
`,c.jsxs(n.p,{children:[`Tính lại `,c.jsx(n.code,{children:`disappearsValue`}),` bằng `,c.jsx(n.code,{children:`getDisappearsOffset()`}),` khi phần tử đích tồn tại và `,c.jsx(n.code,{children:`props.disappears`}),` được bật; ngược lại đặt `,c.jsx(n.code,{children:`disappearsValue`}),` về `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — Thực thể `,c.jsx(n.code,{children:`HeadroomCalculation`}),` hiện tại để nối chuỗi lệnh.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`calculation.updateDisappears()
`})}),`
`,c.jsx(n.h4,{id:`updatevalue`,children:c.jsx(n.code,{children:`updateValue`})}),`
`,c.jsxs(n.p,{children:[`Lưu giá trị `,c.jsx(n.code,{children:`value`}),` trước đó vào `,c.jsx(n.code,{children:`valuePrevious`}),` và đọc vị trí cuộn mới nhất từ `,c.jsx(n.code,{children:`element.getScroll()`}),`. Hữu ích khi gọi trước `,c.jsx(n.code,{children:`update()`}),` lúc gắn kết (mount) để đồng bộ trang đã cuộn sẵn với `,c.jsx(n.code,{children:`valueDifference === 0`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — Thực thể `,c.jsx(n.code,{children:`HeadroomCalculation`}),` hiện tại để nối chuỗi lệnh.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`calculation.updateValue().update()
`})}),`
`,c.jsx(n.h4,{id:`reset`,children:c.jsx(n.code,{children:`reset`})}),`
`,c.jsxs(n.p,{children:[`Đặt lại `,c.jsx(n.code,{children:`value`}),`, `,c.jsx(n.code,{children:`valuePrevious`}),` và `,c.jsx(n.code,{children:`disappearsValue`}),` về `,c.jsx(n.code,{children:`0`}),` (tự động đặt lại các giá trị suy dẫn `,c.jsx(n.code,{children:`isSticky`}),`, `,c.jsx(n.code,{children:`transformValue`}),`, `,c.jsx(n.code,{children:`transformPercent`}),` và `,c.jsx(n.code,{children:`valueDifference`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — Thực thể `,c.jsx(n.code,{children:`HeadroomCalculation`}),` hiện tại để nối chuỗi lệnh.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`calculation.reset()
`})}),`
`,c.jsx(n.h3,{id:`thành-viên-được-bảo-vệ-và-khả-năng-mở-rộng`,children:`Thành viên được bảo vệ và khả năng mở rộng`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly valuePrevious: Ref<number>`}),` — Vị trí cuộn trước đó theo pixel được lưu ở lần gọi `,c.jsx(n.code,{children:`updateValue()`}),` gần nhất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly valueDifference: ComputedRef<number>`}),` — Độ chênh lệch cuộn được tính bằng `,c.jsx(n.code,{children:`valuePrevious.value - value.value`}),` (âm khi cuộn xuống, dương khi cuộn lên).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getDisappearsOffset(): number`}),` — Tính độ lệch ẩn dọc bị giới hạn theo pixel; trả về `,c.jsx(n.code,{children:`0`}),` sớm mà không đọc hình học phần tử khi phần tử chưa gắn kết, `,c.jsx(n.code,{children:`isSticky`}),` là `,c.jsx(n.code,{children:`false`}),` hoặc chưa đạt ngưỡng `,c.jsx(n.code,{children:`transformThreshold`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`headroomeventitem`,children:`HeadroomEventItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: number`}),` — Vị trí cuộn hiện tại theo pixel.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disappearsValue: number`}),` — Độ lệch đỉnh ẩn dần đã tính theo pixel.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSticky: boolean`}),` — Vị trí cuộn có lớn hơn `,c.jsx(n.code,{children:`0`}),` hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`transformThreshold: number`}),` — Ngưỡng biến đổi không âm đã chuẩn hóa theo pixel.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`transformValue: number`}),` — Giá trị cuộn biến đổi đã giới hạn theo pixel.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`transformPercent: number`}),` — Tỷ lệ biến đổi chuẩn hóa từ `,c.jsx(n.code,{children:`0`}),` đến `,c.jsx(n.code,{children:`1`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`valueDifference: number`}),` — Độ chênh lệch giữa vị trí cuộn trước đó và hiện tại theo pixel.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};