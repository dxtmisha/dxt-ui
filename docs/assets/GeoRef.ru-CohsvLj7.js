import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Classes/GeoRef - Реактивный менеджер географии`}),`
`,c.jsx(n.h1,{id:`класс-georef`,children:`Класс GeoRef`}),`
`,c.jsxs(n.p,{children:[`Статический реактивный фасад текущего географического контекста. Кэширует поверхностную ссылку на `,c.jsx(n.code,{children:`Geo.get()`}),` и вычисляемые проекции через `,c.jsx(n.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Общие ссылки`}),` — повторные вызовы используют кэш текущего контекста.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изменение локали`}),` — `,c.jsx(n.code,{children:`set()`}),` заменяет географические данные и обновляет проекции.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Контекст SSR`}),` — владелец кэша определяется `,c.jsx(n.code,{children:`ServerStorage`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`поведение-и-жизненный-цикл`,children:`Поведение и жизненный цикл`}),`
`,c.jsxs(n.p,{children:[`Данные страны и запрошенная локаль различаются: у `,c.jsx(n.code,{children:`en-VN`}),` язык страны — `,c.jsx(n.code,{children:`vi`}),`, а язык местоположения — `,c.jsx(n.code,{children:`en`}),`. `,c.jsx(n.code,{children:`getFirstDay()`}),` возвращает обозначение дня, например `,c.jsx(n.code,{children:`Mo`}),` или `,c.jsx(n.code,{children:`Su`}),`, а не числовой код. `,c.jsx(n.code,{children:`setValueDefault()`}),` задаёт резервное значение; существующая cookie локали может иметь приоритет. Перед SSR инициализируйте хранилище запроса и читайте ссылки в контексте их владельца.`]}),`
`,c.jsx(n.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { GeoRef } from '@dxtmisha/functional'

const country = /*#__PURE__*/ GeoRef.getCountry()
const language = /*#__PURE__*/ GeoRef.getLocationLanguage()
GeoRef.set('en-VN')
country.value // 'VN'
language.value // 'en'
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`текущий-контекст`,children:`Текущий контекст`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`get(): Ref<GeoItemFull>`}),` — Возвращает кэшированную ссылку на географические данные.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getCountry(): ComputedRef<string>`}),` — Возвращает код страны.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getLanguage(): ComputedRef<string>`}),` — Возвращает язык из данных страны.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getStandard(): ComputedRef<string>`}),` — Возвращает стандартный код локали.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getFirstDay(): ComputedRef<string>`}),` — Возвращает обозначение первого дня недели из данных страны.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getLocation(): ComputedRef<string>`}),` — Возвращает текущую локаль местоположения.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getLocationCountry(): ComputedRef<string>`}),` — Возвращает сегмент страны запрошенного местоположения.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getLocationLanguage(): ComputedRef<string>`}),` — Возвращает языковой сегмент запрошенного местоположения.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`настройка-локали`,children:`Настройка локали`}),`
`,c.jsx(n.h4,{id:`set`,children:c.jsx(n.code,{children:`set`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`set(code: string): void`})}),`
`,c.jsx(n.p,{children:`Устанавливает текущую локаль Geo с сохранением и заменяет реактивные данные.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string`}),` — Код локали, страны или языка.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`}),` — Нет возвращаемого значения.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`GeoRef.set('vi-VN')
`})}),`
`,c.jsx(n.h4,{id:`setvaluedefault`,children:c.jsx(n.code,{children:`setValueDefault`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`setValueDefault(code?: string | (() => string | undefined)): void`})}),`
`,c.jsx(n.p,{children:`Устанавливает резервный код Geo либо фабрику и обновляет реактивные данные из Geo.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: string | (() => string | undefined)`}),` — Резервный код локали либо фабрика.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`}),` — Нет возвращаемого значения.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`GeoRef.setValueDefault(() => 'vi-VN')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};