import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Classes/DatetimeRef - Реактивное управление датой и временем`}),`
`,c.jsx(t.h1,{id:`класс-datetimeref`,children:`Класс DatetimeRef`}),`
`,c.jsxs(t.p,{children:[`Реактивная обёртка над `,c.jsx(t.code,{children:`Datetime`}),`. Синхронизирует входную дату с рабочим `,c.jsx(t.code,{children:`Date`}),`, предоставляет вычисляемые поля календаря и обновляет их после изменений через `,c.jsx(t.code,{children:`getDatetime()`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Обязательная дата`}),` — строка, временная метка или `,c.jsx(t.code,{children:`Date`}),`, напрямую либо в ссылке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Календарные поля`}),` — месяцы нумеруются от 1 до 12.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Форматирование`}),` — локализованный и стандартный вывод представлены вычисляемыми ссылками.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`constructor( date: RefOrNormal<NumberOrStringOrDate>, type: RefOrNormal<GeoDate> = 'date', code: RefOrNormal<string> = GeoRef.getLocation() )`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`date: RefOrNormal<NumberOrStringOrDate>`}),` — Обязательная дата, временная метка либо строка даты.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: RefOrNormal<GeoDate> = 'date'`}),` — Формат вывода даты; конструктор использует date по умолчанию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: RefOrNormal<string> = GeoRef.getLocation()`}),` — Код локали, страны или языка; ссылка поддерживается согласно сигнатуре.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`поведение-и-жизненный-цикл`,children:`Поведение и жизненный цикл`}),`
`,c.jsxs(t.p,{children:[`Локаль по умолчанию реактивно отслеживает `,c.jsx(t.code,{children:`GeoRef.getLocation()`}),`, если явно не передана своя локаль или ссылка на локаль. Наблюдатели даты, типа и локали используют планировщик Vue: после изменения ссылок дождитесь `,c.jsx(t.code,{children:`nextTick()`}),`. Изменения через `,c.jsx(t.code,{children:`getDatetime()`}),` уведомляют синхронно. Прямое изменение `,c.jsx(t.code,{children:`type`}),` и `,c.jsx(t.code,{children:`code`}),` через `,c.jsx(t.code,{children:`getDatetime()`}),` (`,c.jsx(t.code,{children:`setType`}),`, `,c.jsx(t.code,{children:`setCode`}),`) запрещено, так как эти значения управляются обёрткой и будут сброшены. Методы, возвращающие `,c.jsx(t.code,{children:`ComputedRef`}),`, создают новый экземпляр `,c.jsx(t.code,{children:`computed`}),` при каждом вызове — объявляйте и сохраняйте их один раз (например, в `,c.jsx(t.code,{children:`setup`}),`). `,c.jsx(t.code,{children:`getItem()`}),` сохраняет исходную ссылку и не перезаписывается изменениями базового класса. Для очистки наблюдателей используйте область эффектов. Присваивайте новый `,c.jsx(t.code,{children:`Date`}),` в `,c.jsx(t.code,{children:`getDate().value`}),` либо меняйте дату через `,c.jsx(t.code,{children:`getDatetime()`}),`: встроенные мутации `,c.jsx(t.code,{children:`Date`}),` сами не уведомляют Vue.`]}),`
`,c.jsx(t.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DatetimeRef } from '@dxtmisha/functional'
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
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`исходное-состояние`,children:`Исходное состояние`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getItem(): Ref<NumberOrStringOrDate>`}),` — Возвращает исходную входную ссылку.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getDate(): Ref<Date>`}),` — Возвращает ссылку на рабочий Date, синхронизированную с базовым классом.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getDatetime(): Datetime`}),` — Возвращает изменяемую базовую утилиту для календарных операций.`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`календарные-поля`,children:`Календарные поля`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getYear(): ComputedRef<number>`}),` — Возвращает полный год по местному времени.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getMonth(): ComputedRef<number>`}),` — Возвращает месяц по местному времени, от 1 до 12.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getDay(): ComputedRef<number>`}),` — Возвращает день месяца по местному времени.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getHour(): ComputedRef<number>`}),` — Возвращает час по местному времени, от 0 до 23.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getMinute(): ComputedRef<number>`}),` — Возвращает минуты по местному времени, от 0 до 59.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getSecond(): ComputedRef<number>`}),` — Возвращает секунды по местному времени, от 0 до 59.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getMaxDay(): ComputedRef<number>`}),` — Возвращает число дней текущего месяца с учётом високосного года.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getHoursType(): ComputedRef<GeoHours>`}),` — Возвращает формат часов локали: строку `,c.jsx(t.code,{children:`12`}),` или `,c.jsx(t.code,{children:`24`}),`.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getFirstDayCode(): ComputedRef<GeoFirstDay>`}),` — Возвращает код первого дня недели локали: воскресенье — 0.`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`форматирование`,children:`Форматирование`}),`
`,c.jsx(t.h4,{id:`locale`,children:c.jsx(t.code,{children:`locale`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`locale( type?: GeoDate, styleOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions ): ComputedRef<string>`})}),`
`,c.jsx(t.p,{children:`Возвращает локализованный вывод текущего типа формата, если тип не указан явно.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: GeoDate`}),` — Формат вывода даты; конструктор использует date по умолчанию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`styleOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions`}),` — Стиль Intl либо параметры форматирования.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`ComputedRef<string>`}),` — Вычисляемый результат; читайте через .value.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const formatted = /*#__PURE__*/ datetime?.locale('date', 'long')
`})}),`
`,c.jsx(t.h4,{id:`standard`,children:c.jsx(t.code,{children:`standard`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`standard(timeZone = true): ComputedRef<string>`})}),`
`,c.jsxs(t.p,{children:[`Возвращает стандартное представление базовой утилиты для текущего типа. `,c.jsx(t.code,{children:`timeZone`}),` управляет выводом часового пояса в форматах со временем.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timeZone = true`}),` — Выводить ли часовой пояс; по умолчанию true.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`ComputedRef<string>`}),` — Вычисляемый результат; читайте через .value.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const standard = /*#__PURE__*/ datetime?.standard(false)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};