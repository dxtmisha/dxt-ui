import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/media/3. Флаги стран`}),`
`,c.jsx(t.h1,{id:`флаги-стран-подключение-и-интеграция`,children:`Флаги стран: подключение и интеграция`}),`
`,c.jsxs(t.p,{children:[`Пакет `,c.jsx(t.code,{children:`@dxtmisha/media`}),` предоставляет полноценную высокопроизводительную подсистему работы с флагами стран и географическими метаданными, охватывающую более 250 стран и территорий (стандарт ISO 3166-1 alpha-2). Она предлагает два подхода к отображению — точечный импорт векторных SVG и ультрабыстрый растровый WebP-спрайт с CSS-классами, объединенные с подробным географическим справочником (`,c.jsx(t.code,{children:`geo.json`}),`).`]}),`
`,c.jsx(t.h2,{id:`способы-подключения`,children:`Способы подключения`}),`
`,c.jsx(t.p,{children:`В зависимости от интерфейса и требований к производительности флаги можно подключать двумя основными путями:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Векторный импорт SVG (`,c.jsx(t.code,{children:`@dxtmisha/media/flags`}),`)`]}),` — оптимален для одиночных элементов, крупных баннеров, промо-блоков и ситуаций, когда требуется идеальная четкость векторов на любых экранах.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`WebP-спрайт с CSS-классами (`,c.jsx(t.code,{children:`@dxtmisha/media/style.css`}),`)`]}),` — оптимален для списков выбора стран, телефонных полей ввода (`,c.jsx(t.code,{children:`D1InputPhone`}),`) и плотных таблиц, где импорт сотен отдельных SVG привел бы к избыточным HTTP-запросам или загромождению DOM.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`1-прямой-векторный-импорт-svg`,children:`1. Прямой векторный импорт SVG`}),`
`,c.jsxs(t.p,{children:[`Вы можете импортировать конкретные векторные SVG-строки напрямую из субпути `,c.jsx(t.code,{children:`@dxtmisha/media/flags`}),`. Каждый флаг назван по коду страны ISO 3166-1 alpha-2 с суффиксом `,c.jsx(t.code,{children:`Svg`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
  UsSvg,
  VnSvg,
  DeSvg,
  GbSvg,
  FrSvg,
  JpSvg,
  RuSvg
} from '@dxtmisha/media/flags'

// Использование напрямую в коде
const vietnamFlag = VnSvg
`})}),`
`,c.jsx(t.p,{children:`В шаблонах Vue 3:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-html`,children:`<template>
  <div class="country-badge">
    <span class="flag-icon" v-html="VnSvg" />
    <span class="country-name">Вьетнам</span>
  </div>
</template>

<script setup lang="ts">
import { VnSvg } from '@dxtmisha/media/flags'
<\/script>
`})}),`
`,c.jsx(t.p,{children:`Также доступен экспорт по умолчанию, содержащий объект со всеми 250+ SVG-флагами:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import flags from '@dxtmisha/media/flags'

const svgMarkup = flags.UsSvg
`})}),`
`,c.jsxs(t.h2,{id:`2-высокопроизводительный-webp-спрайт-stylecss`,children:[`2. Высокопроизводительный WebP-спрайт (`,c.jsx(t.code,{children:`style.css`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Для международных полей ввода телефонов, переключателей языков и селекторов с сотнями вариантов стран импорт сотен отдельных SVG создает лишнюю нагрузку. В `,c.jsx(t.code,{children:`@dxtmisha/media`}),` предусмотрен готовый оптимизированный WebP-спрайт без накладных расходов в JavaScript.`]}),`
`,c.jsx(t.h3,{id:`подключение-стилей`,children:`Подключение стилей`}),`
`,c.jsx(t.p,{children:`Подключите скомпилированную таблицу стилей один раз в точке входа вашего приложения:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// В main.ts, App.vue или стилях компонента
import '@dxtmisha/media/style.css'
`})}),`
`,c.jsx(t.h3,{id:`использование-css-классов`,children:`Использование CSS-классов`}),`
`,c.jsxs(t.p,{children:[`Отображайте любой флаг с помощью базового класса `,c.jsx(t.code,{children:`.ui-sys-flags`}),` и модификатора страны `,c.jsx(t.code,{children:`.ui-sys-flags--<CODE>`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-html`,children:`<!-- Флаг Вьетнама -->
<span class="ui-sys-flags ui-sys-flags--VN" />

<!-- Флаг США -->
<span class="ui-sys-flags ui-sys-flags--US" />

<!-- Флаг Германии -->
<span class="ui-sys-flags ui-sys-flags--DE" />

<!-- Флаг Японии -->
<span class="ui-sys-flags ui-sys-flags--JP" />
`})}),`
`,c.jsx(t.h3,{id:`масштабирование-и-размеры`,children:`Масштабирование и размеры`}),`
`,c.jsx(t.p,{children:`Размеры спрайта можно легко регулировать через CSS-переменные:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-css`,children:`.custom-flag {
  --sys-flags-width: 32px;
  --sys-flags-height: 24px;
}
`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-html`,children:`<span class="ui-sys-flags ui-sys-flags--VN custom-flag" />
`})}),`
`,c.jsxs(t.h2,{id:`3-географические-метаданные-geojson`,children:[`3. Географические метаданные (`,c.jsx(t.code,{children:`geo.json`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Пакет экспортирует полный набор данных `,c.jsx(t.code,{children:`geo`}),`, содержащий информацию о странах, телефонных кодах, масках ввода номеров и часовых поясах:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { geo } from '@dxtmisha/media'

// Поиск информации по стране
const vietnam = geo.find(item => item.country === 'VN')

console.log(vietnam?.country)   // 'VN'
console.log(vietnam?.phoneCode) // '84'
console.log(vietnam?.phoneMask) // ['+84-**-***-****', ...]
console.log(vietnam?.zone)      // 'Asia/Ho_Chi_Minh'
`})}),`
`,c.jsx(t.h3,{id:`построение-динамического-селектора-стран`,children:`Построение динамического селектора стран`}),`
`,c.jsxs(t.p,{children:[`Связка данных `,c.jsx(t.code,{children:`geo`}),` с CSS-спрайтом позволяет создавать легковесные списки выбора стран:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-html`,children:`<template>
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
  console.log('Выбрана страна:', code)
}
<\/script>
`})}),`
`,c.jsx(t.h2,{id:`4-интеграция-с-компонентами-dxt-ui`,children:`4. Интеграция с компонентами DXT UI`}),`
`,c.jsxs(t.p,{children:[`Подсистема флагов напрямую задействована в компонентах библиотеки `,c.jsx(t.code,{children:`@dxtmisha/d1`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`D1InputPhone`})}),` — автоматически отрисовывает нужный флаг страны из спрайта на основе распознанного телефонного кода или выбранного региона.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`D1MenuCountry`})}),` — селектор стран со мгновенным рендерингом через спрайт и поддержкой навигации с клавиатуры.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`справочник-популярных-кодов-стран`,children:`Справочник популярных кодов стран`}),`
`,c.jsx(t.p,{children:`Часто используемые коды стран и соответствующие идентификаторы экспорта:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Вьетнам (`,c.jsx(t.code,{children:`VN`}),`)`]}),` — `,c.jsx(t.code,{children:`VnSvg`}),`, `,c.jsx(t.code,{children:`.ui-sys-flags--VN`}),`, телефонный код `,c.jsx(t.code,{children:`+84`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`США (`,c.jsx(t.code,{children:`US`}),`)`]}),` — `,c.jsx(t.code,{children:`UsSvg`}),`, `,c.jsx(t.code,{children:`.ui-sys-flags--US`}),`, телефонный код `,c.jsx(t.code,{children:`+1`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Великобритания (`,c.jsx(t.code,{children:`GB`}),`)`]}),` — `,c.jsx(t.code,{children:`GbSvg`}),`, `,c.jsx(t.code,{children:`.ui-sys-flags--GB`}),`, телефонный код `,c.jsx(t.code,{children:`+44`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Германия (`,c.jsx(t.code,{children:`DE`}),`)`]}),` — `,c.jsx(t.code,{children:`DeSvg`}),`, `,c.jsx(t.code,{children:`.ui-sys-flags--DE`}),`, телефонный код `,c.jsx(t.code,{children:`+49`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Франция (`,c.jsx(t.code,{children:`FR`}),`)`]}),` — `,c.jsx(t.code,{children:`FrSvg`}),`, `,c.jsx(t.code,{children:`.ui-sys-flags--FR`}),`, телефонный код `,c.jsx(t.code,{children:`+33`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Япония (`,c.jsx(t.code,{children:`JP`}),`)`]}),` — `,c.jsx(t.code,{children:`JpSvg`}),`, `,c.jsx(t.code,{children:`.ui-sys-flags--JP`}),`, телефонный код `,c.jsx(t.code,{children:`+81`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Китай (`,c.jsx(t.code,{children:`CN`}),`)`]}),` — `,c.jsx(t.code,{children:`CnSvg`}),`, `,c.jsx(t.code,{children:`.ui-sys-flags--CN`}),`, телефонный код `,c.jsx(t.code,{children:`+86`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Южная Корея (`,c.jsx(t.code,{children:`KR`}),`)`]}),` — `,c.jsx(t.code,{children:`KrSvg`}),`, `,c.jsx(t.code,{children:`.ui-sys-flags--KR`}),`, телефонный код `,c.jsx(t.code,{children:`+82`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Австралия (`,c.jsx(t.code,{children:`AU`}),`)`]}),` — `,c.jsx(t.code,{children:`AuSvg`}),`, `,c.jsx(t.code,{children:`.ui-sys-flags--AU`}),`, телефонный код `,c.jsx(t.code,{children:`+61`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Канада (`,c.jsx(t.code,{children:`CA`}),`)`]}),` — `,c.jsx(t.code,{children:`CaSvg`}),`, `,c.jsx(t.code,{children:`.ui-sys-flags--CA`}),`, телефонный код `,c.jsx(t.code,{children:`+1`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Бразилия (`,c.jsx(t.code,{children:`BR`}),`)`]}),` — `,c.jsx(t.code,{children:`BrSvg`}),`, `,c.jsx(t.code,{children:`.ui-sys-flags--BR`}),`, телефонный код `,c.jsx(t.code,{children:`+55`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Индия (`,c.jsx(t.code,{children:`IN`}),`)`]}),` — `,c.jsx(t.code,{children:`InSvg`}),`, `,c.jsx(t.code,{children:`.ui-sys-flags--IN`}),`, телефонный код `,c.jsx(t.code,{children:`+91`})]}),`
`,c.jsx(t.li,{children:`и все остальные 240+ кодов стран стандарта ISO 3166-1 alpha-2.`}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};