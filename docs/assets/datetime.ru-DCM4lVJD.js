import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/5. Работа с датами`}),`
`,c.jsx(n.h1,{id:`работа-с-датами`,children:`Работа с датами`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`Datetime`}),` — это продвинутый инструмент для манипуляции, навигации и локализованного форматирования дат. Он расширяет стандартный `,c.jsx(n.code,{children:`Date`}),`, добавляя умные методы перемещения (по дням, неделям, месяцам) и бесшовную интеграцию с системой интернационализации.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Datetime } from '@dxtmisha/functional-basic'

// 1. Инициализация (из строки, числа или объекта Date)
const date = new Datetime('2024-03-21')

// 2. Локализованное форматирование
date.locale()           // '21.03.2024' (зависит от Geo)
date.localeMonth('long') // 'март'

// 3. Получение часового пояса
date.getTimeZone() // '+03:00'
`})}),`
`,c.jsx(n.h2,{id:`манипуляция-и-сдвиги`,children:`Манипуляция и сдвиги`}),`
`,c.jsxs(n.p,{children:[`Методы `,c.jsx(n.code,{children:`moveBy...`}),` позволяют изменять дату относительно текущего значения. Все методы поддерживают цепочки вызовов (chaining).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const date = new Datetime()

// Сдвиг на 2 года вперед и 1 месяц назад
date.moveByYear(2).moveByMonth(-1)

// Установка конкретных значений
date.setDay(15).setHour(12)
`})}),`
`,c.jsx(n.h2,{id:`навигация`,children:`Навигация`}),`
`,c.jsx(n.p,{children:`Специальные методы для быстрого перехода к границам периодов (начало месяца, следующая неделя и т.д.).`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const date = new Datetime()

// Переход к первому дню текущего месяца
date.moveDayFirst()

// Переход к первому дню следующего месяца
date.moveMonthNext()

// Переход к первому дню недели (учитывает локаль)
date.moveWeekdayFirst()
`})}),`
`,c.jsx(n.h2,{id:`клонирование-иммутабельность`,children:`Клонирование (Иммутабельность)`}),`
`,c.jsxs(n.p,{children:[`Если вам нужно получить измененную дату, не меняя исходный объект, используйте методы `,c.jsx(n.code,{children:`clone...`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const start = new Datetime()
const nextMonth = start.cloneMonthNext() // Новый объект Datetime

console.log(start.locale())     // Сегодня
console.log(nextMonth.locale()) // +1 месяц
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};