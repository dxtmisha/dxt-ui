import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/5. Работа с датами`}),`
`,c.jsx(t.h1,{id:`работа-с-датами`,children:`Работа с датами`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`Datetime`}),` — это продвинутый инструмент для манипуляции, навигации и локализованного форматирования дат. Он расширяет стандартный `,c.jsx(t.code,{children:`Date`}),`, добавляя умные методы перемещения (по дням, неделям, месяцам) и бесшовную интеграцию с системой интернационализации.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Datetime } from '@dxtmisha/functional-basic'

// 1. Инициализация (из строки, числа или объекта Date)
const date = new Datetime('2024-03-21')

// 2. Локализованное форматирование
date.locale()           // '21.03.2024' (зависит от Geo)
date.localeMonth('long') // 'март'

// 3. Получение часового пояса
date.getTimeZone() // '+03:00'
`})}),`
`,c.jsx(t.h2,{id:`манипуляция-и-сдвиги`,children:`Манипуляция и сдвиги`}),`
`,c.jsxs(t.p,{children:[`Методы `,c.jsx(t.code,{children:`moveBy...`}),` позволяют изменять дату относительно текущего значения. Все методы поддерживают цепочки вызовов (chaining).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const date = new Datetime()

// Сдвиг на 2 года вперед и 1 месяц назад
date.moveByYear(2).moveByMonth(-1)

// Установка конкретных значений
date.setDay(15).setHour(12)
`})}),`
`,c.jsx(t.h2,{id:`навигация`,children:`Навигация`}),`
`,c.jsx(t.p,{children:`Специальные методы для быстрого перехода к границам периодов (начало месяца, следующая неделя и т.д.).`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const date = new Datetime()

// Переход к первому дню текущего месяца
date.moveDayFirst()

// Переход к первому дню следующего месяца
date.moveMonthNext()

// Переход к первому дню недели (учитывает локаль)
date.moveWeekdayFirst()
`})}),`
`,c.jsx(t.h2,{id:`клонирование-иммутабельность`,children:`Клонирование (Иммутабельность)`}),`
`,c.jsxs(t.p,{children:[`Если вам нужно получить измененную дату, не меняя исходный объект, используйте методы `,c.jsx(t.code,{children:`clone...`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const start = new Datetime()
const nextMonth = start.cloneMonthNext() // Новый объект Datetime

console.log(start.locale())     // Сегодня
console.log(nextMonth.locale()) // +1 месяц
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};