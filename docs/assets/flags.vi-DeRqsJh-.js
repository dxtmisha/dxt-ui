import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/media/3. Quốc kỳ`}),`
`,c.jsx(n.h1,{id:`quốc-kỳ-kết-nối-và-tích-hợp`,children:`Quốc kỳ: Kết nối và tích hợp`}),`
`,c.jsxs(n.p,{children:[`Gói `,c.jsx(n.code,{children:`@dxtmisha/media`}),` cung cấp hệ thống tài nguyên quốc kỳ và siêu dữ liệu địa lý toàn diện với hiệu năng cao, bao phủ hơn 250 quốc gia và vùng lãnh thổ theo chuẩn ISO 3166-1 alpha-2. Gói hỗ trợ hai cơ chế hiển thị linh hoạt — nhập trực tiếp vector SVG và sprite raster WebP siêu nhẹ kết hợp các lớp CSS, đồng thời tích hợp bộ dữ liệu địa lý chi tiết (`,c.jsx(n.code,{children:`geo.json`}),`).`]}),`
`,c.jsx(n.h2,{id:`các-cách-tiếp-cận-kết-nối`,children:`Các cách tiếp cận kết nối`}),`
`,c.jsx(n.p,{children:`Tùy thuộc vào yêu cầu giao diện và tối ưu hóa hiệu năng, bạn có thể kết nối quốc kỳ theo hai phương thức chính:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Nhập trực tiếp SVG Vector (`,c.jsx(n.code,{children:`@dxtmisha/media/flags`}),`)`]}),` — lý tưởng cho các phần tử độc lập, biểu ngữ lớn, phần hero banner và các màn hình yêu cầu độ phân giải vector sắc nét ở mọi kích thước.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Sprite WebP kết hợp lớp CSS (`,c.jsx(n.code,{children:`@dxtmisha/media/style.css`}),`)`]}),` — tối ưu hóa cho danh sách chọn quốc gia, trường nhập số điện thoại (`,c.jsx(n.code,{children:`D1InputPhone`}),`) và bảng dữ liệu dày đặc, nơi việc tải hàng trăm tệp SVG riêng lẻ sẽ gây nghẽn mạng hoặc làm phình to DOM.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`1-nhập-trực-tiếp-tệp-svg-vector`,children:`1. Nhập trực tiếp tệp SVG Vector`}),`
`,c.jsxs(n.p,{children:[`Bạn có thể nhập trực tiếp các chuỗi mã SVG vector từ đường dẫn phụ `,c.jsx(n.code,{children:`@dxtmisha/media/flags`}),`. Mỗi quốc kỳ được đặt tên theo mã quốc gia ISO 3166-1 alpha-2 kèm hậu tố `,c.jsx(n.code,{children:`Svg`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
  UsSvg,
  VnSvg,
  DeSvg,
  GbSvg,
  FrSvg,
  JpSvg
} from '@dxtmisha/media/flags'

// Sử dụng trực tiếp trong mã
const vietnamFlag = VnSvg
`})}),`
`,c.jsx(n.p,{children:`Trong template Vue 3:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-html`,children:`<template>
  <div class="country-badge">
    <span class="flag-icon" v-html="VnSvg" />
    <span class="country-name">Việt Nam</span>
  </div>
</template>

<script setup lang="ts">
import { VnSvg } from '@dxtmisha/media/flags'
<\/script>
`})}),`
`,c.jsx(n.p,{children:`Bạn cũng có thể nhập đối tượng xuất mặc định chứa toàn bộ hơn 250 cờ SVG:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import flags from '@dxtmisha/media/flags'

const svgMarkup = flags.UsSvg
`})}),`
`,c.jsxs(n.h2,{id:`2-sprite-webp-hiệu-năng-cao-stylecss`,children:[`2. Sprite WebP hiệu năng cao (`,c.jsx(n.code,{children:`style.css`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Đối với trường nhập số điện thoại quốc tế, bộ chuyển đổi ngôn ngữ và các menu thả xuống với hàng trăm quốc gia, việc nhập nhiều tệp SVG riêng biệt tạo ra chi phí lớn. `,c.jsx(n.code,{children:`@dxtmisha/media`}),` tích hợp sẵn ảnh sprite WebP tối ưu hóa cao mà không cần JavaScript khi hiển thị.`]}),`
`,c.jsx(n.h3,{id:`cài-đặt-và-nhập-kiểu-dáng`,children:`Cài đặt và nhập kiểu dáng`}),`
`,c.jsx(n.p,{children:`Nhập tệp CSS đã biên dịch một lần tại điểm bắt đầu ứng dụng:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Trong main.ts, App.vue hoặc tệp kiểu dáng
import '@dxtmisha/media/style.css'
`})}),`
`,c.jsx(n.h3,{id:`sử-dụng-với-các-lớp-css`,children:`Sử dụng với các lớp CSS`}),`
`,c.jsxs(n.p,{children:[`Hiển thị bất kỳ quốc kỳ nào bằng lớp cơ sở `,c.jsx(n.code,{children:`.ui-sys-flags`}),` kết hợp với lớp sửa đổi quốc gia `,c.jsx(n.code,{children:`.ui-sys-flags--<MÃ>`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-html`,children:`<!-- Quốc kỳ Việt Nam -->
<span class="ui-sys-flags ui-sys-flags--VN" />

<!-- Quốc kỳ Hoa Kỳ -->
<span class="ui-sys-flags ui-sys-flags--US" />

<!-- Quốc kỳ Đức -->
<span class="ui-sys-flags ui-sys-flags--DE" />

<!-- Quốc kỳ Nhật Bản -->
<span class="ui-sys-flags ui-sys-flags--JP" />
`})}),`
`,c.jsx(n.h3,{id:`điều-chỉnh-kích-thước-và-tùy-biến`,children:`Điều chỉnh kích thước và tùy biến`}),`
`,c.jsx(n.p,{children:`Kích thước của ảnh sprite có thể được điều chỉnh linh hoạt bằng các biến tùy chỉnh CSS:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-css`,children:`.custom-flag {
  --sys-flags-width: 32px;
  --sys-flags-height: 24px;
}
`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-html`,children:`<span class="ui-sys-flags ui-sys-flags--VN custom-flag" />
`})}),`
`,c.jsxs(n.h2,{id:`3-siêu-dữ-liệu-địa-lý-geojson`,children:[`3. Siêu dữ liệu địa lý (`,c.jsx(n.code,{children:`geo.json`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Thư viện xuất toàn bộ tập dữ liệu `,c.jsx(n.code,{children:`geo`}),` chứa thông tin chi tiết về quốc gia, mã điện thoại, mặt nạ nhập liệu số điện thoại và múi giờ:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { geo } from '@dxtmisha/media'

// Tìm kiếm thông tin quốc gia
const vietnam = geo.find(item => item.country === 'VN')

console.log(vietnam?.country)   // 'VN'
console.log(vietnam?.phoneCode) // '84'
console.log(vietnam?.phoneMask) // ['+84-**-***-****', ...]
console.log(vietnam?.zone)      // 'Asia/Ho_Chi_Minh'
`})}),`
`,c.jsx(n.h3,{id:`xây-dựng-bộ-chọn-quốc-gia-động`,children:`Xây dựng bộ chọn quốc gia động`}),`
`,c.jsxs(n.p,{children:[`Kết hợp dữ liệu `,c.jsx(n.code,{children:`geo`}),` với ảnh sprite CSS cho phép bạn tạo ra các menu chọn quốc gia cực kỳ gọn nhẹ:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-html`,children:`<template>
  <div class="country-list">
    <div
      v-for="item in geo"
      :key="item.country"
      class="country-option"
      @click="selectCountry(item.country)"
    >
      <span :class="['ui-sys-flags', \`ui-sys-flags--\${item.country}\`]" />
      <span class="country-code">+{{ item.phoneCode }}</span>
      <span class="country-name">{{ item.country }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { geo } from '@dxtmisha/media'
import '@dxtmisha/media/style.css'

function selectCountry(code: string) {
  console.log('Quốc gia đã chọn:', code)
}
<\/script>
`})}),`
`,c.jsx(n.h2,{id:`4-tích-hợp-với-các-thành-phần-dxt-ui`,children:`4. Tích hợp với các thành phần DXT UI`}),`
`,c.jsxs(n.p,{children:[`Hệ thống quốc kỳ được tích hợp nguyên bản trong các thành phần của thư viện `,c.jsx(n.code,{children:`@dxtmisha/d1`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`D1InputPhone`})}),` — tự động hiển thị quốc kỳ tương ứng từ sprite dựa trên mã số điện thoại đã nhập hoặc quốc gia được chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`D1MenuCountry`})}),` — danh mục chọn quốc gia tải tức thì qua sprite và hỗ trợ điều hướng bàn phím đầy đủ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`danh-mục-các-mã-quốc-gia-phổ-biến`,children:`Danh mục các mã quốc gia phổ biến`}),`
`,c.jsx(n.p,{children:`Các mã quốc gia phổ biến và định danh xuất tương ứng:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Việt Nam (`,c.jsx(n.code,{children:`VN`}),`)`]}),` — `,c.jsx(n.code,{children:`VnSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--VN`}),`, mã vùng điện thoại `,c.jsx(n.code,{children:`+84`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Hoa Kỳ (`,c.jsx(n.code,{children:`US`}),`)`]}),` — `,c.jsx(n.code,{children:`UsSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--US`}),`, mã vùng điện thoại `,c.jsx(n.code,{children:`+1`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Vương quốc Anh (`,c.jsx(n.code,{children:`GB`}),`)`]}),` — `,c.jsx(n.code,{children:`GbSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--GB`}),`, mã vùng điện thoại `,c.jsx(n.code,{children:`+44`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Đức (`,c.jsx(n.code,{children:`DE`}),`)`]}),` — `,c.jsx(n.code,{children:`DeSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--DE`}),`, mã vùng điện thoại `,c.jsx(n.code,{children:`+49`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Pháp (`,c.jsx(n.code,{children:`FR`}),`)`]}),` — `,c.jsx(n.code,{children:`FrSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--FR`}),`, mã vùng điện thoại `,c.jsx(n.code,{children:`+33`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Nhật Bản (`,c.jsx(n.code,{children:`JP`}),`)`]}),` — `,c.jsx(n.code,{children:`JpSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--JP`}),`, mã vùng điện thoại `,c.jsx(n.code,{children:`+81`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Trung Quốc (`,c.jsx(n.code,{children:`CN`}),`)`]}),` — `,c.jsx(n.code,{children:`CnSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--CN`}),`, mã vùng điện thoại `,c.jsx(n.code,{children:`+86`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Hàn Quốc (`,c.jsx(n.code,{children:`KR`}),`)`]}),` — `,c.jsx(n.code,{children:`KrSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--KR`}),`, mã vùng điện thoại `,c.jsx(n.code,{children:`+82`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Úc (`,c.jsx(n.code,{children:`AU`}),`)`]}),` — `,c.jsx(n.code,{children:`AuSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--AU`}),`, mã vùng điện thoại `,c.jsx(n.code,{children:`+61`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Canada (`,c.jsx(n.code,{children:`CA`}),`)`]}),` — `,c.jsx(n.code,{children:`CaSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--CA`}),`, mã vùng điện thoại `,c.jsx(n.code,{children:`+1`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Brazil (`,c.jsx(n.code,{children:`BR`}),`)`]}),` — `,c.jsx(n.code,{children:`BrSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--BR`}),`, mã vùng điện thoại `,c.jsx(n.code,{children:`+55`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Ấn Độ (`,c.jsx(n.code,{children:`IN`}),`)`]}),` — `,c.jsx(n.code,{children:`InSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--IN`}),`, mã vùng điện thoại `,c.jsx(n.code,{children:`+91`})]}),`
`,c.jsx(n.li,{children:`cùng toàn bộ hơn 240 mã quốc gia khác theo chuẩn ISO 3166-1 alpha-2.`}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};