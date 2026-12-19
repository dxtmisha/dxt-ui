import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/media/3. Флаги стран`}),`
`,c.jsx(n.h1,{id:`флаги-стран-подключение-и-интеграция`,children:`Флаги стран: подключение и интеграция`}),`
`,c.jsxs(n.p,{children:[`Пакет `,c.jsx(n.code,{children:`@dxtmisha/media`}),` предоставляет полноценную высокопроизводительную подсистему работы с флагами стран и географическими метаданными, охватывающую более 250 стран и территорий (стандарт ISO 3166-1 alpha-2). Она предлагает два подхода к отображению — точечный импорт векторных SVG и ультрабыстрый растровый WebP-спрайт с CSS-классами, объединенные с подробным географическим справочником (`,c.jsx(n.code,{children:`geo.json`}),`).`]}),`
`,c.jsx(n.h2,{id:`способы-подключения`,children:`Способы подключения`}),`
`,c.jsx(n.p,{children:`В зависимости от интерфейса и требований к производительности флаги можно подключать двумя основными путями:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Векторный импорт SVG (`,c.jsx(n.code,{children:`@dxtmisha/media/flags`}),`)`]}),` — оптимален для одиночных элементов, крупных баннеров, промо-блоков и ситуаций, когда требуется идеальная четкость векторов на любых экранах.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`WebP-спрайт с CSS-классами (`,c.jsx(n.code,{children:`@dxtmisha/media/style.css`}),`)`]}),` — оптимален для списков выбора стран, телефонных полей ввода (`,c.jsx(n.code,{children:`D1InputPhone`}),`) и плотных таблиц, где импорт сотен отдельных SVG привел бы к избыточным HTTP-запросам или загромождению DOM.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`1-прямой-векторный-импорт-svg`,children:`1. Прямой векторный импорт SVG`}),`
`,c.jsxs(n.p,{children:[`Вы можете импортировать конкретные векторные SVG-строки напрямую из субпути `,c.jsx(n.code,{children:`@dxtmisha/media/flags`}),`. Каждый флаг назван по коду страны ISO 3166-1 alpha-2 с суффиксом `,c.jsx(n.code,{children:`Svg`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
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
`,c.jsx(n.p,{children:`В шаблонах Vue 3:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-html`,children:`<template>
  <div class="country-badge">
    <span class="flag-icon" v-html="VnSvg" />
    <span class="country-name">Вьетнам</span>
  </div>
</template>

<script setup lang="ts">
import { VnSvg } from '@dxtmisha/media/flags'
<\/script>
`})}),`
`,c.jsx(n.p,{children:`Также доступен экспорт по умолчанию, содержащий объект со всеми 250+ SVG-флагами:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import flags from '@dxtmisha/media/flags'

const svgMarkup = flags.UsSvg
`})}),`
`,c.jsxs(n.h2,{id:`2-высокопроизводительный-webp-спрайт-stylecss`,children:[`2. Высокопроизводительный WebP-спрайт (`,c.jsx(n.code,{children:`style.css`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Для международных полей ввода телефонов, переключателей языков и селекторов с сотнями вариантов стран импорт сотен отдельных SVG создает лишнюю нагрузку. В `,c.jsx(n.code,{children:`@dxtmisha/media`}),` предусмотрен готовый оптимизированный WebP-спрайт без накладных расходов в JavaScript.`]}),`
`,c.jsx(n.h3,{id:`подключение-стилей`,children:`Подключение стилей`}),`
`,c.jsx(n.p,{children:`Подключите скомпилированную таблицу стилей один раз в точке входа вашего приложения:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// В main.ts, App.vue или стилях компонента
import '@dxtmisha/media/style.css'
`})}),`
`,c.jsx(n.h3,{id:`использование-css-классов`,children:`Использование CSS-классов`}),`
`,c.jsxs(n.p,{children:[`Отображайте любой флаг с помощью базового класса `,c.jsx(n.code,{children:`.ui-sys-flags`}),` и модификатора страны `,c.jsx(n.code,{children:`.ui-sys-flags--<CODE>`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-html`,children:`<!-- Флаг Вьетнама -->
<span class="ui-sys-flags ui-sys-flags--VN" />

<!-- Флаг США -->
<span class="ui-sys-flags ui-sys-flags--US" />

<!-- Флаг Германии -->
<span class="ui-sys-flags ui-sys-flags--DE" />

<!-- Флаг Японии -->
<span class="ui-sys-flags ui-sys-flags--JP" />
`})}),`
`,c.jsx(n.h3,{id:`масштабирование-и-размеры`,children:`Масштабирование и размеры`}),`
`,c.jsx(n.p,{children:`Размеры спрайта можно легко регулировать через CSS-переменные:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-css`,children:`.custom-flag {
  --sys-flags-width: 32px;
  --sys-flags-height: 24px;
}
`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-html`,children:`<span class="ui-sys-flags ui-sys-flags--VN custom-flag" />
`})}),`
`,c.jsxs(n.h2,{id:`3-географические-метаданные-geojson`,children:[`3. Географические метаданные (`,c.jsx(n.code,{children:`geo.json`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Пакет экспортирует полный набор данных `,c.jsx(n.code,{children:`geo`}),`, содержащий информацию о странах, телефонных кодах, масках ввода номеров и часовых поясах:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { geo } from '@dxtmisha/media'

// Поиск информации по стране
const vietnam = geo.find(item => item.country === 'VN')

console.log(vietnam?.country)   // 'VN'
console.log(vietnam?.phoneCode) // '84'
console.log(vietnam?.phoneMask) // ['+84-**-***-****', ...]
console.log(vietnam?.zone)      // 'Asia/Ho_Chi_Minh'
`})}),`
`,c.jsx(n.h3,{id:`построение-динамического-селектора-стран`,children:`Построение динамического селектора стран`}),`
`,c.jsxs(n.p,{children:[`Связка данных `,c.jsx(n.code,{children:`geo`}),` с CSS-спрайтом позволяет создавать легковесные списки выбора стран:`]}),`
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
  console.log('Выбрана страна:', code)
}
<\/script>
`})}),`
`,c.jsx(n.h2,{id:`4-интеграция-с-компонентами-dxt-ui`,children:`4. Интеграция с компонентами DXT UI`}),`
`,c.jsxs(n.p,{children:[`Подсистема флагов напрямую задействована в компонентах библиотеки `,c.jsx(n.code,{children:`@dxtmisha/d1`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`D1InputPhone`})}),` — автоматически отрисовывает нужный флаг страны из спрайта на основе распознанного телефонного кода или выбранного региона.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`D1MenuCountry`})}),` — селектор стран со мгновенным рендерингом через спрайт и поддержкой навигации с клавиатуры.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`справочник-популярных-кодов-стран`,children:`Справочник популярных кодов стран`}),`
`,c.jsx(n.p,{children:`Часто используемые коды стран и соответствующие идентификаторы экспорта:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Вьетнам (`,c.jsx(n.code,{children:`VN`}),`)`]}),` — `,c.jsx(n.code,{children:`VnSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--VN`}),`, телефонный код `,c.jsx(n.code,{children:`+84`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`США (`,c.jsx(n.code,{children:`US`}),`)`]}),` — `,c.jsx(n.code,{children:`UsSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--US`}),`, телефонный код `,c.jsx(n.code,{children:`+1`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Великобритания (`,c.jsx(n.code,{children:`GB`}),`)`]}),` — `,c.jsx(n.code,{children:`GbSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--GB`}),`, телефонный код `,c.jsx(n.code,{children:`+44`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Германия (`,c.jsx(n.code,{children:`DE`}),`)`]}),` — `,c.jsx(n.code,{children:`DeSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--DE`}),`, телефонный код `,c.jsx(n.code,{children:`+49`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Франция (`,c.jsx(n.code,{children:`FR`}),`)`]}),` — `,c.jsx(n.code,{children:`FrSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--FR`}),`, телефонный код `,c.jsx(n.code,{children:`+33`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Япония (`,c.jsx(n.code,{children:`JP`}),`)`]}),` — `,c.jsx(n.code,{children:`JpSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--JP`}),`, телефонный код `,c.jsx(n.code,{children:`+81`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Китай (`,c.jsx(n.code,{children:`CN`}),`)`]}),` — `,c.jsx(n.code,{children:`CnSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--CN`}),`, телефонный код `,c.jsx(n.code,{children:`+86`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Южная Корея (`,c.jsx(n.code,{children:`KR`}),`)`]}),` — `,c.jsx(n.code,{children:`KrSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--KR`}),`, телефонный код `,c.jsx(n.code,{children:`+82`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Австралия (`,c.jsx(n.code,{children:`AU`}),`)`]}),` — `,c.jsx(n.code,{children:`AuSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--AU`}),`, телефонный код `,c.jsx(n.code,{children:`+61`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Канада (`,c.jsx(n.code,{children:`CA`}),`)`]}),` — `,c.jsx(n.code,{children:`CaSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--CA`}),`, телефонный код `,c.jsx(n.code,{children:`+1`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Бразилия (`,c.jsx(n.code,{children:`BR`}),`)`]}),` — `,c.jsx(n.code,{children:`BrSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--BR`}),`, телефонный код `,c.jsx(n.code,{children:`+55`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Индия (`,c.jsx(n.code,{children:`IN`}),`)`]}),` — `,c.jsx(n.code,{children:`InSvg`}),`, `,c.jsx(n.code,{children:`.ui-sys-flags--IN`}),`, телефонный код `,c.jsx(n.code,{children:`+91`})]}),`
`,c.jsx(n.li,{children:`и все остальные 240+ кодов стран стандарта ISO 3166-1 alpha-2.`}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};