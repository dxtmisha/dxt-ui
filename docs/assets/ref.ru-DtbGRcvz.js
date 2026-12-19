import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/5. Реактивные классы (Ref)`}),`
`,c.jsx(n.h1,{id:`реактивные-классы-ref`,children:`Реактивные классы (Ref)`}),`
`,c.jsxs(n.p,{children:[`Реактивные версии базовых классов созданы для бесшовной интеграции с `,c.jsx(n.strong,{children:`Vue 3 (Composition API)`}),`.`]}),`
`,c.jsx(n.h2,{id:`особенности`,children:`Особенности`}),`
`,c.jsxs(n.p,{children:[`Основная идея заключается в том, что класс сам следит за изменениями входных данных и предоставляет готовые `,c.jsx(n.code,{children:`ComputedRef`}),` для использования в шаблонах. Это избавляет от необходимости вручную пересчитывать значения при смене локали или входных переменных.`]}),`
`,c.jsx(n.h2,{id:`доступные-классы`,children:`Доступные классы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`GeoRef`}),` — Управление глобальной локалью (страна, язык) и ее реактивным состоянием.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`DatetimeRef`}),` — Реактивная работа с датами, форматирование и вычисление компонентов времени.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`GeoIntlRef`}),` — Реактивное форматирование чисел, валют, списков и относительного времени.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`EventRef`}),` — Управление слушателями событий с автоматической привязкой к реактивным элементам.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`GeoFlagRef`}),` — Реактивное получение ссылок на флаги стран и списков государств.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`как-с-ними-работать`,children:`Как с ними работать`}),`
`,c.jsxs(n.p,{children:[`В отличие от базовых классов из `,c.jsx(n.code,{children:`functional-basic`}),`, которые работают с прямыми значениями, классы с суффиксом `,c.jsx(n.code,{children:`Ref`}),` принимают на вход как обычные данные, так и `,c.jsx(n.code,{children:`ref`}),`. Внутри они настраивают наблюдение (`,c.jsx(n.code,{children:`watch`}),`) таким образом, что любое изменение источника автоматически обновляет все зависимые вычисляемые свойства.`]}),`
`,c.jsxs(n.p,{children:[`Глобальное состояние приложения управляется через статический класс `,c.jsx(n.code,{children:`GeoRef`}),`. Его методы возвращают реактивные данные о текущей стране и языке, а вызов `,c.jsx(n.code,{children:`GeoRef.set()`}),` мгновенно обновляет форматирование во всех остальных классах, таких как `,c.jsx(n.code,{children:`GeoIntlRef`}),` или `,c.jsx(n.code,{children:`DatetimeRef`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { ref } from 'vue'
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
`,c.jsxs(n.p,{children:[`Этот же подход используется в `,c.jsx(n.code,{children:`EventRef`}),` для работы с событиями. Если целевой элемент (`,c.jsx(n.code,{children:`ref`}),`) меняется или временно становится `,c.jsx(n.code,{children:`null`}),`, класс сам переподключит слушатели, как только элемент снова появится в DOM. Вам не нужно следить за жизненным циклом элементов вручную — достаточно передать ссылку на объект.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { ref } from 'vue'
import { EventRef } from '@dxtmisha/functional'

const buttonRef = ref(null)

// Слушатель сам найдет кнопку, когда Vue привяжет ее к buttonRef
new EventRef(buttonRef, null, 'click', () => {
  console.log('Клик обработан реактивно')
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};