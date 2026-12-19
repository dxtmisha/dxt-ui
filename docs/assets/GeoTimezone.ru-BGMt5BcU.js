import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/GeoTimezone - Менеджер часового пояса`}),`
`,c.jsx(n.h1,{id:`класс-geotimezone`,children:`Класс GeoTimezone`}),`
`,c.jsxs(n.p,{children:[`Специализированный класс для управления, нормализации и форматирования смещений часовых поясов как в рамках географического контекста (`,c.jsx(n.code,{children:`GeoInstance`}),`), так и в качестве самостоятельного объекта значений. Класс хранит смещение в минутах по семантике `,c.jsx(n.code,{children:`Date.prototype.getTimezoneOffset()`}),` (отрицательное для зон восточнее UTC, положительное для зон западнее UTC) и преобразует его в формат ISO 8601.`]}),`
`,c.jsx(n.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Стандартная семантика`}),` — полное соответствие правилам ECMAScript `,c.jsx(n.code,{children:`Date.prototype.getTimezoneOffset()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Надежная нормализация`}),` — автоматическое приведение входных данных к конечным целым числам, безопасная обработка чисел с плавающей точкой, отрицательного нуля (`,c.jsx(n.code,{children:`-0`}),`) и некорректных значений (`,c.jsx(n.code,{children:`NaN`}),`, `,c.jsx(n.code,{children:`Infinity`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Форматирование по ISO 8601`}),` — преобразование смещения в минутах в стандартизированную строку вида `,c.jsx(n.code,{children:`'+03:00'`}),`, `,c.jsx(n.code,{children:`'-05:00'`}),`, `,c.jsx(n.code,{children:`'+00:00'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Текучий интерфейс (Fluent API)`}),` — поддержка цепочки вызовов через метод `,c.jsx(n.code,{children:`set()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изоморфизм и безопасность SSR`}),` — отсутствие обращения к глобальным объектам браузера, полная безопасность для серверного рендеринга.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`базовое-использование`,children:`Базовое использование`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { GeoTimezone } from '@dxtmisha/functional-basic'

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
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): number`}),` — Возвращает текущее смещение часового пояса в минутах.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(timezone: number): this`}),` — Обновляет и нормализует смещение часового пояса в минутах, возвращая текущий экземпляр для цепочки вызовов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFormat(configuredOnly?: boolean): string`}),` — Возвращает текущее смещение часового пояса в виде отформатированной строки стандарта ISO 8601 (например, `,c.jsx(n.code,{children:`'+03:00'`}),`, `,c.jsx(n.code,{children:`'-05:00'`}),`). При `,c.jsx(n.code,{children:`configuredOnly = true`}),` возвращает `,c.jsx(n.code,{children:`''`}),`, если смещение не задано явно.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};