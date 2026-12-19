import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Classes/DatetimeRef - Реактивное управление датой и временем`}),`
`,c.jsx(n.h1,{id:`класс-datetimeref`,children:`Класс DatetimeRef`}),`
`,c.jsxs(n.p,{children:[`Реактивная обёртка над `,c.jsx(n.code,{children:`Datetime`}),`. Синхронизирует входную дату с рабочим `,c.jsx(n.code,{children:`Date`}),`, предоставляет вычисляемые поля календаря и обновляет их после изменений через `,c.jsx(n.code,{children:`getDatetime()`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обязательная дата`}),` — строка, временная метка или `,c.jsx(n.code,{children:`Date`}),`, напрямую либо в ссылке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Календарные поля`}),` — месяцы нумеруются от 1 до 12.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Форматирование`}),` — локализованный и стандартный вывод представлены вычисляемыми ссылками.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor( date: RefOrNormal<NumberOrStringOrDate>, type: RefOrNormal<GeoDate> = 'date', code: RefOrNormal<string> = GeoRef.getLocation() )`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`date: RefOrNormal<NumberOrStringOrDate>`}),` — Обязательная дата, временная метка либо строка даты.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: RefOrNormal<GeoDate> = 'date'`}),` — Формат вывода даты; конструктор использует date по умолчанию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: RefOrNormal<string> = GeoRef.getLocation()`}),` — Код локали, страны или языка; ссылка поддерживается согласно сигнатуре.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`поведение-и-жизненный-цикл`,children:`Поведение и жизненный цикл`}),`
`,c.jsxs(n.p,{children:[`Локаль по умолчанию реактивно отслеживает `,c.jsx(n.code,{children:`GeoRef.getLocation()`}),`, если явно не передана своя локаль или ссылка на локаль. Наблюдатели даты, типа и локали используют планировщик Vue: после изменения ссылок дождитесь `,c.jsx(n.code,{children:`nextTick()`}),`. Изменения через `,c.jsx(n.code,{children:`getDatetime()`}),` уведомляют синхронно. Прямое изменение `,c.jsx(n.code,{children:`type`}),` и `,c.jsx(n.code,{children:`code`}),` через `,c.jsx(n.code,{children:`getDatetime()`}),` (`,c.jsx(n.code,{children:`setType`}),`, `,c.jsx(n.code,{children:`setCode`}),`) запрещено, так как эти значения управляются обёрткой и будут сброшены. Методы, возвращающие `,c.jsx(n.code,{children:`ComputedRef`}),`, создают новый экземпляр `,c.jsx(n.code,{children:`computed`}),` при каждом вызове — объявляйте и сохраняйте их один раз (например, в `,c.jsx(n.code,{children:`setup`}),`). `,c.jsx(n.code,{children:`getItem()`}),` сохраняет исходную ссылку и не перезаписывается изменениями базового класса. Для очистки наблюдателей используйте область эффектов. Присваивайте новый `,c.jsx(n.code,{children:`Date`}),` в `,c.jsx(n.code,{children:`getDate().value`}),` либо меняйте дату через `,c.jsx(n.code,{children:`getDatetime()`}),`: встроенные мутации `,c.jsx(n.code,{children:`Date`}),` сами не уведомляют Vue.`]}),`
`,c.jsx(n.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DatetimeRef } from '@dxtmisha/functional'
import { effectScope, nextTick, ref } from 'vue'

const source = /*#__PURE__*/ ref('2024-02-29T12:00:00')
const code = /*#__PURE__*/ ref('en-US')
const scope = /*#__PURE__*/ effectScope()
const datetime = /*#__PURE__*/ scope.run(() => new DatetimeRef(source, 'date', code))
const formatted = /*#__PURE__*/ datetime?.locale()
source.value = '2025-01-01T00:00:00'
await nextTick()
code.value = 'vi-VN'
await nextTick()
scope.stop()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`исходное-состояние`,children:`Исходное состояние`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getItem(): Ref<NumberOrStringOrDate>`}),` — Возвращает исходную входную ссылку.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getDate(): Ref<Date>`}),` — Возвращает ссылку на рабочий Date, синхронизированную с базовым классом.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getDatetime(): Datetime`}),` — Возвращает изменяемую базовую утилиту для календарных операций.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`календарные-поля`,children:`Календарные поля`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getYear(): ComputedRef<number>`}),` — Возвращает полный год по местному времени.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getMonth(): ComputedRef<number>`}),` — Возвращает месяц по местному времени, от 1 до 12.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getDay(): ComputedRef<number>`}),` — Возвращает день месяца по местному времени.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getHour(): ComputedRef<number>`}),` — Возвращает час по местному времени, от 0 до 23.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getMinute(): ComputedRef<number>`}),` — Возвращает минуты по местному времени, от 0 до 59.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getSecond(): ComputedRef<number>`}),` — Возвращает секунды по местному времени, от 0 до 59.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getMaxDay(): ComputedRef<number>`}),` — Возвращает число дней текущего месяца с учётом високосного года.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getHoursType(): ComputedRef<GeoHours>`}),` — Возвращает формат часов локали: строку `,c.jsx(n.code,{children:`12`}),` или `,c.jsx(n.code,{children:`24`}),`.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getFirstDayCode(): ComputedRef<GeoFirstDay>`}),` — Возвращает код первого дня недели локали: воскресенье — 0.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`форматирование`,children:`Форматирование`}),`
`,c.jsx(n.h4,{id:`locale`,children:c.jsx(n.code,{children:`locale`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`locale( type?: GeoDate, styleOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions ): ComputedRef<string>`})}),`
`,c.jsx(n.p,{children:`Возвращает локализованный вывод текущего типа формата, если тип не указан явно.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: GeoDate`}),` — Формат вывода даты; конструктор использует date по умолчанию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styleOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions`}),` — Стиль Intl либо параметры форматирования.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Вычисляемый результат; читайте через .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const formatted = /*#__PURE__*/ datetime?.locale('date', 'long')
`})}),`
`,c.jsx(n.h4,{id:`standard`,children:c.jsx(n.code,{children:`standard`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`standard(timeZone = true): ComputedRef<string>`})}),`
`,c.jsxs(n.p,{children:[`Возвращает стандартное представление базовой утилиты для текущего типа. `,c.jsx(n.code,{children:`timeZone`}),` управляет выводом часового пояса в форматах со временем.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timeZone = true`}),` — Выводить ли часовой пояс; по умолчанию true.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Вычисляемый результат; читайте через .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const standard = /*#__PURE__*/ datetime?.standard(false)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};