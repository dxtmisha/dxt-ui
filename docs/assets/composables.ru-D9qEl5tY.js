import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/4. Реактивные хуки (Composables)`}),`
`,c.jsx(t.h1,{id:`реактивные-хуки-composables`,children:`Реактивные хуки (Composables)`}),`
`,c.jsxs(t.p,{children:[`Набор инструментов для работы с браузерными API, хранилищами и интернационализацией в реактивном стиле `,c.jsx(t.strong,{children:`Vue 3 (Composition API)`}),`.`]}),`
`,c.jsx(t.h2,{id:`особенности`,children:`Особенности`}),`
`,c.jsx(t.p,{children:`Основная идея данных хуков — предоставить простой и надежный интерфейс для работы с внешними данными и состоянием. Они автоматически синхронизируют значения с хранилищами, следят за изменениями в других вкладках и обеспечивают мгновенное обновление интерфейса при смене глобальных настроек (например, языка или валюты).`}),`
`,c.jsx(t.h2,{id:`доступные-хуки`,children:`Доступные хуки`}),`
`,c.jsx(t.h3,{id:`хранение-данных`,children:`Хранение данных`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useStorageRef`}),` — Реактивная обертка над `,c.jsx(t.code,{children:`localStorage`}),`. Поддерживает время жизни (cache) и синхронизацию между вкладками.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useSessionRef`}),` — Работа с `,c.jsx(t.code,{children:`sessionStorage`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useCookieRef`}),` — Управление куками (Cookies) в реактивном стиле.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`интернационализация-i18n`,children:`Интернационализация (I18n)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useTranslateRef`}),` — Реактивное получение строк перевода. Автоматически обновляется при смене языка в `,c.jsx(t.code,{children:`GeoRef`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useGeoIntlRef`}),` — Форматирование чисел, валют и дат с учетом текущей локали.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`работа-с-данными-и-поиск`,children:`Работа с данными и поиск`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useSearchRef`}),` — Клиентский поиск по массивам данных с поддержкой фильтрации по нескольким колонкам.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useFormattersRef`}),` — Массовое форматирование списков объектов по заданным правилам.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`браузерные-api-и-состояние`,children:`Браузерные API и Состояние`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useBroadcastValueRef`}),` — Передача и синхронизация данных между окнами/вкладками браузера через `,c.jsx(t.code,{children:`BroadcastChannel`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useHashRef`}),` — Реактивное управление хешем в URL (`,c.jsx(t.code,{children:`window.location.hash`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useQueryRef`}),` — Реактивное управление query-параметрами в URL (`,c.jsx(t.code,{children:`window.location.search`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useLoadingRef`}),` — Удобное управление состояниями загрузки (локальными и глобальными).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useScope`}),` — Управление жизненным циклом и выполнением операций в контексте Vue 3 EffectScope.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useTimerRef`}),` — Реактивный таймер обратного отсчёта с форматированием времени и автоочисткой.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`как-с-ними-работать`,children:`Как с ними работать`}),`
`,c.jsxs(t.p,{children:[`Хуки разработаны так, чтобы минимизировать количество шаблонного кода. Например, при работе с локальным хранилищем вам не нужно вручную вызывать `,c.jsx(t.code,{children:`getItem`}),` и `,c.jsx(t.code,{children:`setItem`}),`. Достаточно создать переменную, и любые изменения в ней будут автоматически сохранены в `,c.jsx(t.code,{children:`localStorage`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useStorageRef } from '@dxtmisha/functional'

// Значение 'theme' будет автоматически сохраняться и загружаться
const theme = useStorageRef('theme', 'light')

const toggleTheme = () => {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
}
`})}),`
`,c.jsxs(t.p,{children:[`Для интернационализации используется связка управляющих классов и хуков. Если вы измените язык через `,c.jsx(t.code,{children:`GeoRef.set()`}),`, все переменные, созданные через `,c.jsx(t.code,{children:`useTranslateRef`}),`, моментально обновят свои значения во всем приложении без перезагрузки страницы.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useTranslateRef, useGeoIntlRef } from '@dxtmisha/functional'

const title = useTranslateRef(['main.title'] as const)
const intl = useGeoIntlRef()

// Отформатированная цена будет сама меняться при смене валюты или языка
const priceDisplay = intl.currency(12500, 'RUB')
`})}),`
`,c.jsxs(t.p,{children:[`Хуки поиска и форматирования (`,c.jsx(t.code,{children:`useSearchRef`}),`, `,c.jsx(t.code,{children:`useFormattersRef`}),`) часто используются как строительные блоки для более сложных инструментов, таких как `,c.jsx(t.code,{children:`useApiManagementRef`}),`, но могут применяться и самостоятельно для обработки локальных массивов данных.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { useSearchRef } from '@dxtmisha/functional'

const items = ref([{ name: 'Яблоко' }, { name: 'Банан' }])
const search = ref('')

const { listSearch } = useSearchRef(items, ['name'], search)
// listSearch всегда содержит только отфильтрованные элементы
`})}),`
`,c.jsx(t.p,{children:`Такой подход позволяет строить интерфейсы декларативно: вы описываете, какие данные вам нужны и как они должны быть связаны, а хуки берут на себя всю работу по синхронизации и обновлению.`})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};