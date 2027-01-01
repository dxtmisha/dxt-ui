import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/GeoTimezone - Менеджер часового пояса`}),`
`,c.jsx(t.h1,{id:`класс-geotimezone`,children:`Класс GeoTimezone`}),`
`,c.jsxs(t.p,{children:[`Специализированный класс для управления, нормализации и форматирования смещений часовых поясов как в рамках географического контекста (`,c.jsx(t.code,{children:`GeoInstance`}),`), так и в качестве самостоятельного объекта значений. Класс хранит смещение в минутах по семантике `,c.jsx(t.code,{children:`Date.prototype.getTimezoneOffset()`}),` (отрицательное для зон восточнее UTC, положительное для зон западнее UTC) и преобразует его в формат ISO 8601.`]}),`
`,c.jsx(t.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Стандартная семантика`}),` — полное соответствие правилам ECMAScript `,c.jsx(t.code,{children:`Date.prototype.getTimezoneOffset()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Надежная нормализация`}),` — автоматическое приведение входных данных к конечным целым числам, безопасная обработка чисел с плавающей точкой, отрицательного нуля (`,c.jsx(t.code,{children:`-0`}),`) и некорректных значений (`,c.jsx(t.code,{children:`NaN`}),`, `,c.jsx(t.code,{children:`Infinity`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Форматирование по ISO 8601`}),` — преобразование смещения в минутах в стандартизированную строку вида `,c.jsx(t.code,{children:`'+03:00'`}),`, `,c.jsx(t.code,{children:`'-05:00'`}),`, `,c.jsx(t.code,{children:`'+00:00'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Текучий интерфейс (Fluent API)`}),` — поддержка цепочки вызовов через метод `,c.jsx(t.code,{children:`set()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изоморфизм и безопасность SSR`}),` — отсутствие обращения к глобальным объектам браузера, полная безопасность для серверного рендеринга.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`базовое-использование`,children:`Базовое использование`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoTimezone } from '@dxtmisha/functional-basic'

// Инициализация смещением системного часового пояса
const tz = new GeoTimezone()
console.log(tz.get()) // например, -180 (для UTC+3)
console.log(tz.getFormat()) // '+03:00'

// Установка смещения для UTC-5 (300 минут западнее UTC)
tz.set(300)
console.log(tz.getFormat()) // '-05:00'

// Поддержка дробных часовых поясов, например UTC+5:30 (Индия)
tz.set(-330)
console.log(tz.getFormat()) // '+05:30'
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): number`}),` — Возвращает текущее смещение часового пояса в минутах.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(timezone: number): this`}),` — Обновляет и нормализует смещение часового пояса в минутах, возвращая текущий экземпляр для цепочки вызовов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFormat(configuredOnly?: boolean): string`}),` — Возвращает текущее смещение часового пояса в виде отформатированной строки стандарта ISO 8601 (например, `,c.jsx(t.code,{children:`'+03:00'`}),`, `,c.jsx(t.code,{children:`'-05:00'`}),`). При `,c.jsx(t.code,{children:`configuredOnly = true`}),` возвращает `,c.jsx(t.code,{children:`''`}),`, если смещение не задано явно.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};