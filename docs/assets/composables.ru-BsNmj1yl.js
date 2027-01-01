import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/4. Реактивные хуки (Composables)`}),`
`,c.jsx(n.h1,{id:`реактивные-хуки-composables`,children:`Реактивные хуки (Composables)`}),`
`,c.jsxs(n.p,{children:[`Набор инструментов для работы с браузерными API, хранилищами и интернационализацией в реактивном стиле `,c.jsx(n.strong,{children:`Vue 3 (Composition API)`}),`.`]}),`
`,c.jsx(n.h2,{id:`особенности`,children:`Особенности`}),`
`,c.jsx(n.p,{children:`Основная идея данных хуков — предоставить простой и надежный интерфейс для работы с внешними данными и состоянием. Они автоматически синхронизируют значения с хранилищами, следят за изменениями в других вкладках и обеспечивают мгновенное обновление интерфейса при смене глобальных настроек (например, языка или валюты).`}),`
`,c.jsx(n.h2,{id:`доступные-хуки`,children:`Доступные хуки`}),`
`,c.jsx(n.h3,{id:`хранение-данных`,children:`Хранение данных`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`useStorageRef`}),` — Реактивная обертка над `,c.jsx(n.code,{children:`localStorage`}),`. Поддерживает время жизни (cache) и синхронизацию между вкладками.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`useSessionRef`}),` — Работа с `,c.jsx(n.code,{children:`sessionStorage`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`useCookieRef`}),` — Управление куками (Cookies) в реактивном стиле.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`интернационализация-i18n`,children:`Интернационализация (I18n)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`useTranslateRef`}),` — Реактивное получение строк перевода. Автоматически обновляется при смене языка в `,c.jsx(n.code,{children:`GeoRef`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`useGeoIntlRef`}),` — Форматирование чисел, валют и дат с учетом текущей локали.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`работа-с-данными-и-поиск`,children:`Работа с данными и поиск`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`useSearchRef`}),` — Клиентский поиск по массивам данных с поддержкой фильтрации по нескольким колонкам.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`useFormattersRef`}),` — Массовое форматирование списков объектов по заданным правилам.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`браузерные-api-и-состояние`,children:`Браузерные API и Состояние`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`useBroadcastValueRef`}),` — Передача и синхронизация данных между окнами/вкладками браузера через `,c.jsx(n.code,{children:`BroadcastChannel`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`useHashRef`}),` — Реактивное управление хешем в URL (`,c.jsx(n.code,{children:`window.location.hash`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`useQueryRef`}),` — Реактивное управление query-параметрами в URL (`,c.jsx(n.code,{children:`window.location.search`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`useLoadingRef`}),` — Удобное управление состояниями загрузки (локальными и глобальными).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`useScope`}),` — Управление жизненным циклом и выполнением операций в контексте Vue 3 EffectScope.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`useTimerRef`}),` — Реактивный таймер обратного отсчёта с форматированием времени и автоочисткой.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`как-с-ними-работать`,children:`Как с ними работать`}),`
`,c.jsxs(n.p,{children:[`Хуки разработаны так, чтобы минимизировать количество шаблонного кода. Например, при работе с локальным хранилищем вам не нужно вручную вызывать `,c.jsx(n.code,{children:`getItem`}),` и `,c.jsx(n.code,{children:`setItem`}),`. Достаточно создать переменную, и любые изменения в ней будут автоматически сохранены в `,c.jsx(n.code,{children:`localStorage`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useStorageRef } from '@dxtmisha/functional'

// Значение 'theme' будет автоматически сохраняться и загружаться
const theme = useStorageRef('theme', 'light')

const toggleTheme = () => {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
}
`})}),`
`,c.jsxs(n.p,{children:[`Для интернационализации используется связка управляющих классов и хуков. Если вы измените язык через `,c.jsx(n.code,{children:`GeoRef.set()`}),`, все переменные, созданные через `,c.jsx(n.code,{children:`useTranslateRef`}),`, моментально обновят свои значения во всем приложении без перезагрузки страницы.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useTranslateRef, useGeoIntlRef } from '@dxtmisha/functional'

const title = useTranslateRef(['main.title'] as const)
const intl = useGeoIntlRef()

// Отформатированная цена будет сама меняться при смене валюты или языка
const priceDisplay = intl.currency(12500, 'RUB')
`})}),`
`,c.jsxs(n.p,{children:[`Хуки поиска и форматирования (`,c.jsx(n.code,{children:`useSearchRef`}),`, `,c.jsx(n.code,{children:`useFormattersRef`}),`) часто используются как строительные блоки для более сложных инструментов, таких как `,c.jsx(n.code,{children:`useApiManagementRef`}),`, но могут применяться и самостоятельно для обработки локальных массивов данных.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { useSearchRef } from '@dxtmisha/functional'

const items = ref([{ name: 'Яблоко' }, { name: 'Банан' }])
const search = ref('')

const { listSearch } = useSearchRef(items, ['name'], search)
// listSearch всегда содержит только отфильтрованные элементы
`})}),`
`,c.jsx(n.p,{children:`Такой подход позволяет строить интерфейсы декларативно: вы описываете, какие данные вам нужны и как они должны быть связаны, а хуки берут на себя всю работу по синхронизации и обновлению.`})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};