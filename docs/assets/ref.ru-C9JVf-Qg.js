import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/5. Реактивные классы (Ref)`}),`
`,c.jsx(t.h1,{id:`реактивные-классы-ref`,children:`Реактивные классы (Ref)`}),`
`,c.jsxs(t.p,{children:[`Реактивные версии базовых классов созданы для бесшовной интеграции с `,c.jsx(t.strong,{children:`Vue 3 (Composition API)`}),`.`]}),`
`,c.jsx(t.h2,{id:`особенности`,children:`Особенности`}),`
`,c.jsxs(t.p,{children:[`Основная идея заключается в том, что класс сам следит за изменениями входных данных и предоставляет готовые `,c.jsx(t.code,{children:`ComputedRef`}),` для использования в шаблонах. Это избавляет от необходимости вручную пересчитывать значения при смене локали или входных переменных.`]}),`
`,c.jsx(t.h2,{id:`доступные-классы`,children:`Доступные классы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`GeoRef`}),` — Управление глобальной локалью (страна, язык) и ее реактивным состоянием.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`DatetimeRef`}),` — Реактивная работа с датами, форматирование и вычисление компонентов времени.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`GeoIntlRef`}),` — Реактивное форматирование чисел, валют, списков и относительного времени.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`EventRef`}),` — Управление слушателями событий с автоматической привязкой к реактивным элементам.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`GeoFlagRef`}),` — Реактивное получение ссылок на флаги стран и списков государств.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`как-с-ними-работать`,children:`Как с ними работать`}),`
`,c.jsxs(t.p,{children:[`В отличие от базовых классов из `,c.jsx(t.code,{children:`functional-basic`}),`, которые работают с прямыми значениями, классы с суффиксом `,c.jsx(t.code,{children:`Ref`}),` принимают на вход как обычные данные, так и `,c.jsx(t.code,{children:`ref`}),`. Внутри они настраивают наблюдение (`,c.jsx(t.code,{children:`watch`}),`) таким образом, что любое изменение источника автоматически обновляет все зависимые вычисляемые свойства.`]}),`
`,c.jsxs(t.p,{children:[`Глобальное состояние приложения управляется через статический класс `,c.jsx(t.code,{children:`GeoRef`}),`. Его методы возвращают реактивные данные о текущей стране и языке, а вызов `,c.jsx(t.code,{children:`GeoRef.set()`}),` мгновенно обновляет форматирование во всех остальных классах, таких как `,c.jsx(t.code,{children:`GeoIntlRef`}),` или `,c.jsx(t.code,{children:`DatetimeRef`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { ref } from 'vue'
import { GeoRef, DatetimeRef, GeoIntlRef } from '@dxtmisha/functional'

// 1. Глобальное управление (GeoRef)
const country = GeoRef.getCountry() // Всегда актуальный код страны

// 2. Реактивная обертка над датой (DatetimeRef)
const dateRaw = ref('2024-03-21')
const date = new DatetimeRef(dateRaw)
const displayDate = date.locale() // Автоматически обновится при изменении dateRaw или локали

// 3. Форматирование на лету (GeoIntlRef)
const price = ref(12500)
const intl = new GeoIntlRef()
const displayPrice = intl.currency(price, 'RUB')
`})}),`
`,c.jsxs(t.p,{children:[`Этот же подход используется в `,c.jsx(t.code,{children:`EventRef`}),` для работы с событиями. Если целевой элемент (`,c.jsx(t.code,{children:`ref`}),`) меняется или временно становится `,c.jsx(t.code,{children:`null`}),`, класс сам переподключит слушатели, как только элемент снова появится в DOM. Вам не нужно следить за жизненным циклом элементов вручную — достаточно передать ссылку на объект.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { ref } from 'vue'
import { EventRef } from '@dxtmisha/functional'

const buttonRef = ref(null)

// Слушатель сам найдет кнопку, когда Vue привяжет ее к buttonRef
new EventRef(buttonRef, null, 'click', () => {
  console.log('Клик обработан реактивно')
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};