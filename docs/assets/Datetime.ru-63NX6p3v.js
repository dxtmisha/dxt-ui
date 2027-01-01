import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/Datetime - Утилита для Даты и Времени`}),`
`,c.jsx(t.h1,{id:`класс-datetime`,children:`Класс Datetime`}),`
`,c.jsxs(t.p,{children:[`Универсальная обертка вокруг нативного объекта JavaScript `,c.jsx(t.code,{children:`Date`}),`, предназначенная для упрощения работы с датами и временем. Она объединяет возможности форматирования, вычислений (перемещение по датам) и клонирования, опираясь на настройки локализации `,c.jsx(t.code,{children:`Geo`}),` и `,c.jsx(t.code,{children:`GeoIntl`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Упрощенное управление`}),` — интуитивно понятные методы для навигации по датам (переход к началу месяца, инкремент дней и т.д.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Локализация "из коробки"`}),` — автоматическая работа с часовыми поясами и форматами согласно настройкам `,c.jsx(t.code,{children:`Geo`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Цепочка вызовов (Chaining)`}),` — большинство методов возвращают `,c.jsx(t.code,{children:`this`}),`, что позволяет создавать сложные манипуляции в одну строку.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка различных типов`}),` — конструктор и методы принимают строки (ISO), числа (timestamp) или объекты `,c.jsx(t.code,{children:`Date`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Умное клонирование`}),` — легкое создание новых экземпляров на основе текущих со сдвигом во времени.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(t.code,{children:`Datetime(date, type, code)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`date?: NumberOrStringOrDate`}),` — дата для инициализации (ISO строка, timestamp или объект `,c.jsx(t.code,{children:`Date`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: GeoDate = 'date'`}),` — формат вывода по умолчанию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string = Geo.getLocation()`}),` — код локали (например, 'ru-RU').`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Datetime } from '@dxtmisha/functional-basic'

// 1. Текущее время
const now = new Datetime()

// 2. Конкретная дата
const dt = new Datetime('2024-03-15', 'datetime', 'ru-RU')

// 3. Из timestamp
const fromTs = new Datetime(1710460800000)
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`общая-информация`,children:`Общая информация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getIntl(): GeoIntl`}),` — Возвращает объект `,c.jsx(t.code,{children:`GeoIntl`}),` для работы с форматированием.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDate(): Date`}),` — Возвращает оригинальный нативный объект `,c.jsx(t.code,{children:`Date`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getType(): GeoDate`}),` — Возвращает установленный тип вывода (`,c.jsx(t.code,{children:`date`}),`, `,c.jsx(t.code,{children:`datetime`}),` и т.д.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCode(): string`}),` — Возвращает код страны и языка.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getHoursType(): GeoHours`}),` — Определяет формат часов (12 или 24) для текущей локали.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getHour24(): boolean`}),` — Возвращает текущую настройку отображения 24-часового формата.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTimeZoneOffset(): number`}),` — Возвращает смещение часового пояса в минутах.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTimeZone(style?: GeoTimeZoneStyle): string`}),` — Возвращает часовой пояс (поддерживает стили `,c.jsx(t.code,{children:`minute`}),`, `,c.jsx(t.code,{children:`hour`}),`, `,c.jsx(t.code,{children:`ISO8601`}),`, `,c.jsx(t.code,{children:`RFC`}),`; по умолчанию формат с двоеточием).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFirstDayCode(): GeoFirstDay`}),` — Возвращает код первого дня недели (0 для воскресенья, 1 для понедельника, 6 для субботы).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`получение-значений`,children:`Получение значений`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getYear(): number`}),` — Возвращает полный год.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMonth(): number`}),` — Возвращает месяц (человекочитаемый, от 1 до 12).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDay(): number`}),` — Возвращает число месяца (1-31).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getWeekday(): number`}),` — Возвращает день недели (0-6).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getHour(): number`}),` — Возвращает часы (0-23).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMinute(): number`}),` — Возвращает минуты (0-59).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSecond(): number`}),` — Возвращает секунды (0-59).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMaxDay(): number`}),` — Возвращает число последнего дня текущего месяца (28-31).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`установка-значений`,children:`Установка значений`}),`
`,c.jsxs(t.p,{children:[`Позволяют точечно изменять компоненты даты. Методы (кроме `,c.jsx(t.code,{children:`setWatch`}),`) инициируют вызов `,c.jsx(t.code,{children:`watch`}),` колбэка.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setDate(value?: NumberOrStringOrDate): this`}),` — Полностью перезаписывает дату.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setType(value: GeoDate): this`}),` — Устанавливает тип вывода.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setHour24(value: boolean): this`}),` — Включает/выключает 24-часовой формат.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCode(code?: string): this`}),` — Меняет код локали (по умолчанию `,c.jsx(t.code,{children:`Geo.getLocation()`}),`) и уведомляет наблюдателя.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setWatch(watch?: (date: Date, type: GeoDate, hour24: boolean) => void): this`}),` — Устанавливает функцию обратного вызова при изменении данных.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setYear(value: number): this`}),` — Устанавливает год (ограничивает день максимальным числом дней текущего месяца целевого года).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setMonth(value: number): this`}),` — Устанавливает месяц (1-12, ограничивает день максимальным числом дней целевого месяца).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setDay(value: number): this`}),` — Устанавливает число месяца.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setHour(value: number): this`}),` — Устанавливает часы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setMinute(value: number): this`}),` — Устанавливает минуты.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setSecond(value: number): this`}),` — Устанавливает секунды.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`навигация-перемещение`,children:`Навигация (Перемещение)`}),`
`,c.jsxs(t.p,{children:[`Изменяют текущий объект `,c.jsx(t.code,{children:`Datetime`}),`.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveByYear(value: number): this`}),` — Смещение на указанное количество лет.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveByMonth(value: number): this`}),` — Смещение на количество месяцев.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveByDay(value: number): this`}),` — Смещение на количество дней.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveByHour(value: number): this`}),` — Смещение на количество часов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveByMinute(value: number): this`}),` — Смещение на количество минут.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveBySecond(value: number): this`}),` — Смещение на количество секунд.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveMonthFirst(): this`}),` — Переход к январю текущего года.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveMonthLast(): this`}),` — Переход к декабрю текущего года.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveMonthNext(): this`}),` — Переход к первому числу следующего месяца.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveMonthPrevious(): this`}),` — Переход к первому числу предыдущего месяца.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveWeekdayFirst(): this`}),` — Переход к первому дню текущей недели.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveWeekdayLast(): this`}),` — Переход к последнему дню текущей недели.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveWeekdayFirstByMonth(): this`}),` — Переход к первому дню первой недели месяца.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveWeekdayLastByMonth(): this`}),` — Переход к последнему дню последней недели текущего месяца.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveWeekdayNext(): this`}),` — Смещение на одну неделю вперед.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveWeekdayPrevious(): this`}),` — Смещение на одну неделю назад.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveDayFirst(): this`}),` — Переход к первому числу текущего месяца.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveDayLast(): this`}),` — Переход к последнему числу текущего месяца.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveDayNext(): this`}),` — Смещение на один день вперед.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`moveDayPrevious(): this`}),` — Смещение на один день назад.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`клонирование`,children:`Клонирование`}),`
`,c.jsx(t.p,{children:`Создают копии данных.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clone(): Date`}),` — Создает независимую копию нативного объекта `,c.jsx(t.code,{children:`Date`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cloneClass(): Datetime`}),` — Создает копию текущего экземпляра `,c.jsx(t.code,{children:`Datetime`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cloneMonthFirst(): Datetime`}),` — Копия с переходом к январю.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cloneMonthLast(): Datetime`}),` — Копия с переходом к декабрю.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cloneMonthNext(): Datetime`}),` — Копия с переходом к следующему месяцу.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cloneMonthPrevious(): Datetime`}),` — Копия с переходом к предыдущему месяцу.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cloneWeekdayFirst(): Datetime`}),` — Копия, установленная на начало текущей недели.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cloneWeekdayLast(): Datetime`}),` — Копия, установленная на конец текущей недели.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cloneWeekdayFirstByMonth(): Datetime`}),` — Копия на начало первой недели месяца.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cloneWeekdayLastByMonth(): Datetime`}),` — Копия на конец последней недели месяца.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cloneWeekdayNext(): Datetime`}),` — Копия со сдвигом на неделю вперед.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cloneWeekdayPrevious(): Datetime`}),` — Копия со сдвигом на неделю назад.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cloneDayFirst(): Datetime`}),` — Копия на первое число текущего месяца.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cloneDayLast(): Datetime`}),` — Копия на последнее число текущего месяца.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cloneDayNext(): Datetime`}),` — Копия со сдвигом на один день вперед.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cloneDayPrevious(): Datetime`}),` — Копия со сдвигом на один день назад.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`части-форматирования`,children:`Части форматирования`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`localeToParts(type?: GeoDate, styleOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions): Intl.DateTimeFormatPart[]`}),` — Возвращает части локализованного форматирования даты и времени.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`форматирование-и-вывод`,children:`Форматирование и вывод`}),`
`,c.jsx(t.h3,{id:`locale`,children:c.jsx(t.code,{children:`locale`})}),`
`,c.jsx(t.p,{children:`Основной метод для получения локализованной строки.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: GeoDate`}),` — формат вывода (по умолчанию берется из настроек экземпляра).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`styleOptions?: Intl.DateTimeFormatOptions`}),` — переопределение настроек отображения (например, стиль месяца).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`}),` — текстовое представление даты.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const dt = new Datetime('2024-03-15')
dt.locale('full') // "15 марта 2024 г."
dt.locale('date', { month: 'short' }) // "15 мар. 2024 г."
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Дополнительные методы форматирования:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`localeYear(style?: 'numeric' | '2-digit'): string`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`localeMonth(style?: 'long' | 'short' | 'narrow' | 'numeric' | '2-digit'): string`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`localeDay(style?: 'numeric' | '2-digit'): string`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`localeHour(style?: 'numeric' | '2-digit'): string`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`localeMinute(style?: 'numeric' | '2-digit'): string`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`localeSecond(style?: 'numeric' | '2-digit'): string`})}),`
`]}),`
`,c.jsx(t.h3,{id:`standard`,children:c.jsx(t.code,{children:`standard`})}),`
`,c.jsxs(t.p,{children:[`Возвращает дату/время в стандартном ISO-подобном формате согласно установленному `,c.jsx(t.code,{children:`type`}),` (`,c.jsx(t.code,{children:`YYYY-MM-DDTHH:mm:ss±HH:mm`}),` для `,c.jsx(t.code,{children:`full`}),`/`,c.jsx(t.code,{children:`datetime`}),`, `,c.jsx(t.code,{children:`YYYY-MM-DD`}),` для `,c.jsx(t.code,{children:`date`}),`, `,c.jsx(t.code,{children:`HH:mm:ss±HH:mm`}),` для `,c.jsx(t.code,{children:`time`}),` и т.д.), либо пустую строку `,c.jsx(t.code,{children:`''`}),`, если дата невалидна.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timeZone: boolean = true`}),` — добавлять ли информацию о часовом поясе (применяется для типов `,c.jsx(t.code,{children:`full`}),`, `,c.jsx(t.code,{children:`datetime`}),` и `,c.jsx(t.code,{children:`time`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const dt = new Datetime('2024-03-15T00:00:00', 'datetime')
dt.standard() // "2024-03-15T00:00:00+03:00"
dt.standard(false) // "2024-03-15T00:00:00"
`})}),`
`,c.jsx(t.h2,{id:`ssr-и-гидратация`,children:`SSR и Гидратация`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внимание (SSR):`}),` Создание экземпляра `,c.jsx(t.code,{children:`Datetime`}),` без указания конкретной даты (использование текущего времени) для отрисовки в SSR может привести к ошибкам гидратации, так как время или часовой пояс сервера могут отличаться от времени на стороне клиента.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`рекомендуемые-практики`,children:`Рекомендуемые практики`}),`
`,c.jsxs(t.p,{children:[`При использовании `,c.jsx(t.code,{children:`Datetime`}),` в SSR-окружениях:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Всегда указывайте конкретные даты`}),`: Передавайте явные даты в конструктор вместо использования текущего времени.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Используйте инициализацию даты на сервере`}),`: Инициализируйте даты на сервере с конкретными значениями для обеспечения согласованности.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Только клиентская инициализация для динамических дат`}),`: Для дат, которые должны показывать текущее время, инициализируйте их только на стороне клиента (например, в `,c.jsx(t.code,{children:`useEffect`}),`).`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Учитывайте различия часовых поясов`}),`: Помните, что часовые пояса сервера и клиента могут отличаться, что влияет на вычисления и форматирование дат.`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`пример-безопасного-использования-в-ssr`,children:`Пример безопасного использования в SSR`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// ✅ Хорошо: Конкретная дата для SSR
const serverDate = new Datetime('2024-03-15')

// ✅ Хорошо: Инициализация на клиенте для текущего времени
useEffect(() => {
  const now = new Datetime()
  setCurrentTime(now.locale('datetime'))
}, [])

// ❌ Избегайте: Текущее время в SSR
const now = new Datetime() // Может вызвать ошибку гидратации
`})}),`
`,c.jsx(t.h2,{id:`примеры-использования`,children:`Примеры использования`}),`
`,c.jsx(t.h3,{id:`работа-с-интервалами-и-навигацией`,children:`Работа с интервалами и навигацией`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Datetime } from '@dxtmisha/functional-basic'

// Получаем последний день текущего месяца
const lastDay = new Datetime().moveDayLast().getDay()

// Создаем календарную сетку (находим понедельник первой недели месяца)
const startOfCalendar = new Datetime().moveWeekdayFirstByMonth()

// Вычисляем дату через неделю в это же время
const nextWeek = new Datetime().moveByDay(7).locale('datetime')
`})}),`
`,c.jsx(t.h3,{id:`форматирование-и-локали`,children:`Форматирование и локали`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const event = new Datetime('2024-12-31T23:59:59')

// Английская локаль
event.setCode('en-US')
console.log(event.locale('full')) // "Tuesday, December 31, 2024"

// Вьетнамская локаль
event.setCode('vi-VN')
console.log(event.locale('full')) // "Thứ Ba, 31 tháng 12, 2024"

// Вывод только времени
console.log(event.locale('time')) // "23:59:59"
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};