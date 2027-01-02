import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Classes/GeoRef - Реактивный менеджер географии`}),`
`,c.jsx(t.h1,{id:`класс-georef`,children:`Класс GeoRef`}),`
`,c.jsxs(t.p,{children:[`Статический реактивный фасад текущего географического контекста. Кэширует поверхностную ссылку на `,c.jsx(t.code,{children:`Geo.get()`}),` и вычисляемые проекции через `,c.jsx(t.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Общие ссылки`}),` — повторные вызовы используют кэш текущего контекста.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изменение локали`}),` — `,c.jsx(t.code,{children:`set()`}),` заменяет географические данные и обновляет проекции.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Контекст SSR`}),` — владелец кэша определяется `,c.jsx(t.code,{children:`ServerStorage`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`поведение-и-жизненный-цикл`,children:`Поведение и жизненный цикл`}),`
`,c.jsxs(t.p,{children:[`Данные страны и запрошенная локаль различаются: у `,c.jsx(t.code,{children:`en-VN`}),` язык страны — `,c.jsx(t.code,{children:`vi`}),`, а язык местоположения — `,c.jsx(t.code,{children:`en`}),`. `,c.jsx(t.code,{children:`getFirstDay()`}),` возвращает обозначение дня, например `,c.jsx(t.code,{children:`Mo`}),` или `,c.jsx(t.code,{children:`Su`}),`, а не числовой код. `,c.jsx(t.code,{children:`setValueDefault()`}),` задаёт резервное значение; существующая cookie локали может иметь приоритет. Перед SSR инициализируйте хранилище запроса и читайте ссылки в контексте их владельца.`]}),`
`,c.jsx(t.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { GeoRef } from '@dxtmisha/functional'

const country = /*#__PURE__*/ GeoRef.getCountry()
const language = /*#__PURE__*/ GeoRef.getLocationLanguage()
GeoRef.set('en-VN')
country.value // 'VN'
language.value // 'en'
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`текущий-контекст`,children:`Текущий контекст`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`get(): Ref<GeoItemFull>`}),` — Возвращает кэшированную ссылку на географические данные.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getCountry(): ComputedRef<string>`}),` — Возвращает код страны.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getLanguage(): ComputedRef<string>`}),` — Возвращает язык из данных страны.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getStandard(): ComputedRef<string>`}),` — Возвращает стандартный код локали.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getFirstDay(): ComputedRef<string>`}),` — Возвращает обозначение первого дня недели из данных страны.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getLocation(): ComputedRef<string>`}),` — Возвращает текущую локаль местоположения.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getLocationCountry(): ComputedRef<string>`}),` — Возвращает сегмент страны запрошенного местоположения.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getLocationLanguage(): ComputedRef<string>`}),` — Возвращает языковой сегмент запрошенного местоположения.`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`настройка-локали`,children:`Настройка локали`}),`
`,c.jsx(t.h4,{id:`set`,children:c.jsx(t.code,{children:`set`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`set(code: string): void`})}),`
`,c.jsx(t.p,{children:`Устанавливает текущую локаль Geo с сохранением и заменяет реактивные данные.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string`}),` — Код локали, страны или языка.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`}),` — Нет возвращаемого значения.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`GeoRef.set('vi-VN')
`})}),`
`,c.jsx(t.h4,{id:`setvaluedefault`,children:c.jsx(t.code,{children:`setValueDefault`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`setValueDefault(code?: string | (() => string | undefined)): void`})}),`
`,c.jsx(t.p,{children:`Устанавливает резервный код Geo либо фабрику и обновляет реактивные данные из Geo.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: string | (() => string | undefined)`}),` — Резервный код локали либо фабрика.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`}),` — Нет возвращаемого значения.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`GeoRef.setValueDefault(() => 'vi-VN')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};