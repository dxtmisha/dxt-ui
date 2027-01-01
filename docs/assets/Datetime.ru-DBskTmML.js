import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/Datetime - Утилита для Даты и Времени`}),`
`,c.jsx(n.h1,{id:`класс-datetime`,children:`Класс Datetime`}),`
`,c.jsxs(n.p,{children:[`Универсальная обертка вокруг нативного объекта JavaScript `,c.jsx(n.code,{children:`Date`}),`, предназначенная для упрощения работы с датами и временем. Она объединяет возможности форматирования, вычислений (перемещение по датам) и клонирования, опираясь на настройки локализации `,c.jsx(n.code,{children:`Geo`}),` и `,c.jsx(n.code,{children:`GeoIntl`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Упрощенное управление`}),` — интуитивно понятные методы для навигации по датам (переход к началу месяца, инкремент дней и т.д.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Локализация "из коробки"`}),` — автоматическая работа с часовыми поясами и форматами согласно настройкам `,c.jsx(n.code,{children:`Geo`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Цепочка вызовов (Chaining)`}),` — большинство методов возвращают `,c.jsx(n.code,{children:`this`}),`, что позволяет создавать сложные манипуляции в одну строку.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка различных типов`}),` — конструктор и методы принимают строки (ISO), числа (timestamp) или объекты `,c.jsx(n.code,{children:`Date`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Умное клонирование`}),` — легкое создание новых экземпляров на основе текущих со сдвигом во времени.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(n.code,{children:`Datetime(date, type, code)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`date?: NumberOrStringOrDate`}),` — дата для инициализации (ISO строка, timestamp или объект `,c.jsx(n.code,{children:`Date`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: GeoDate = 'date'`}),` — формат вывода по умолчанию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string = Geo.getLocation()`}),` — код локали (например, 'ru-RU').`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Datetime } from '@dxtmisha/functional-basic'

// 1. Текущее время
const now = new Datetime()

// 2. Конкретная дата
const dt = new Datetime('2024-03-15', 'datetime', 'ru-RU')

// 3. Из timestamp
const fromTs = new Datetime(1710460800000)
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`общая-информация`,children:`Общая информация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getIntl(): GeoIntl`}),` — Возвращает объект `,c.jsx(n.code,{children:`GeoIntl`}),` для работы с форматированием.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDate(): Date`}),` — Возвращает оригинальный нативный объект `,c.jsx(n.code,{children:`Date`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getType(): GeoDate`}),` — Возвращает установленный тип вывода (`,c.jsx(n.code,{children:`date`}),`, `,c.jsx(n.code,{children:`datetime`}),` и т.д.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCode(): string`}),` — Возвращает код страны и языка.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getHoursType(): GeoHours`}),` — Определяет формат часов (12 или 24) для текущей локали.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getHour24(): boolean`}),` — Возвращает текущую настройку отображения 24-часового формата.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTimeZoneOffset(): number`}),` — Возвращает смещение часового пояса в минутах.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTimeZone(style?: GeoTimeZoneStyle): string`}),` — Возвращает часовой пояс (поддерживает стили `,c.jsx(n.code,{children:`minute`}),`, `,c.jsx(n.code,{children:`hour`}),`, `,c.jsx(n.code,{children:`ISO8601`}),`, `,c.jsx(n.code,{children:`RFC`}),`; по умолчанию формат с двоеточием).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFirstDayCode(): GeoFirstDay`}),` — Возвращает код первого дня недели (0 для воскресенья, 1 для понедельника, 6 для субботы).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`получение-значений`,children:`Получение значений`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getYear(): number`}),` — Возвращает полный год.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMonth(): number`}),` — Возвращает месяц (человекочитаемый, от 1 до 12).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDay(): number`}),` — Возвращает число месяца (1-31).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getWeekday(): number`}),` — Возвращает день недели (0-6).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getHour(): number`}),` — Возвращает часы (0-23).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMinute(): number`}),` — Возвращает минуты (0-59).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSecond(): number`}),` — Возвращает секунды (0-59).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMaxDay(): number`}),` — Возвращает число последнего дня текущего месяца (28-31).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`установка-значений`,children:`Установка значений`}),`
`,c.jsxs(n.p,{children:[`Позволяют точечно изменять компоненты даты. Методы (кроме `,c.jsx(n.code,{children:`setWatch`}),`) инициируют вызов `,c.jsx(n.code,{children:`watch`}),` колбэка.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setDate(value?: NumberOrStringOrDate): this`}),` — Полностью перезаписывает дату.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setType(value: GeoDate): this`}),` — Устанавливает тип вывода.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setHour24(value: boolean): this`}),` — Включает/выключает 24-часовой формат.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCode(code?: string): this`}),` — Меняет код локали (по умолчанию `,c.jsx(n.code,{children:`Geo.getLocation()`}),`) и уведомляет наблюдателя.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setWatch(watch?: (date: Date, type: GeoDate, hour24: boolean) => void): this`}),` — Устанавливает функцию обратного вызова при изменении данных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setYear(value: number): this`}),` — Устанавливает год (ограничивает день максимальным числом дней текущего месяца целевого года).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setMonth(value: number): this`}),` — Устанавливает месяц (1-12, ограничивает день максимальным числом дней целевого месяца).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setDay(value: number): this`}),` — Устанавливает число месяца.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setHour(value: number): this`}),` — Устанавливает часы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setMinute(value: number): this`}),` — Устанавливает минуты.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setSecond(value: number): this`}),` — Устанавливает секунды.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`навигация-перемещение`,children:`Навигация (Перемещение)`}),`
`,c.jsxs(n.p,{children:[`Изменяют текущий объект `,c.jsx(n.code,{children:`Datetime`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveByYear(value: number): this`}),` — Смещение на указанное количество лет.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveByMonth(value: number): this`}),` — Смещение на количество месяцев.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveByDay(value: number): this`}),` — Смещение на количество дней.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveByHour(value: number): this`}),` — Смещение на количество часов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveByMinute(value: number): this`}),` — Смещение на количество минут.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveBySecond(value: number): this`}),` — Смещение на количество секунд.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveMonthFirst(): this`}),` — Переход к январю текущего года.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveMonthLast(): this`}),` — Переход к декабрю текущего года.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveMonthNext(): this`}),` — Переход к первому числу следующего месяца.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveMonthPrevious(): this`}),` — Переход к первому числу предыдущего месяца.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveWeekdayFirst(): this`}),` — Переход к первому дню текущей недели.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveWeekdayLast(): this`}),` — Переход к последнему дню текущей недели.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveWeekdayFirstByMonth(): this`}),` — Переход к первому дню первой недели месяца.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveWeekdayLastByMonth(): this`}),` — Переход к последнему дню последней недели текущего месяца.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveWeekdayNext(): this`}),` — Смещение на одну неделю вперед.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveWeekdayPrevious(): this`}),` — Смещение на одну неделю назад.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveDayFirst(): this`}),` — Переход к первому числу текущего месяца.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveDayLast(): this`}),` — Переход к последнему числу текущего месяца.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveDayNext(): this`}),` — Смещение на один день вперед.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveDayPrevious(): this`}),` — Смещение на один день назад.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`клонирование`,children:`Клонирование`}),`
`,c.jsx(n.p,{children:`Создают копии данных.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clone(): Date`}),` — Создает независимую копию нативного объекта `,c.jsx(n.code,{children:`Date`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneClass(): Datetime`}),` — Создает копию текущего экземпляра `,c.jsx(n.code,{children:`Datetime`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneMonthFirst(): Datetime`}),` — Копия с переходом к январю.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneMonthLast(): Datetime`}),` — Копия с переходом к декабрю.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneMonthNext(): Datetime`}),` — Копия с переходом к следующему месяцу.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneMonthPrevious(): Datetime`}),` — Копия с переходом к предыдущему месяцу.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneWeekdayFirst(): Datetime`}),` — Копия, установленная на начало текущей недели.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneWeekdayLast(): Datetime`}),` — Копия, установленная на конец текущей недели.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneWeekdayFirstByMonth(): Datetime`}),` — Копия на начало первой недели месяца.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneWeekdayLastByMonth(): Datetime`}),` — Копия на конец последней недели месяца.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneWeekdayNext(): Datetime`}),` — Копия со сдвигом на неделю вперед.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneWeekdayPrevious(): Datetime`}),` — Копия со сдвигом на неделю назад.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneDayFirst(): Datetime`}),` — Копия на первое число текущего месяца.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneDayLast(): Datetime`}),` — Копия на последнее число текущего месяца.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneDayNext(): Datetime`}),` — Копия со сдвигом на один день вперед.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneDayPrevious(): Datetime`}),` — Копия со сдвигом на один день назад.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`части-форматирования`,children:`Части форматирования`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`localeToParts(type?: GeoDate, styleOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions): Intl.DateTimeFormatPart[]`}),` — Возвращает части локализованного форматирования даты и времени.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`форматирование-и-вывод`,children:`Форматирование и вывод`}),`
`,c.jsx(n.h3,{id:`locale`,children:c.jsx(n.code,{children:`locale`})}),`
`,c.jsx(n.p,{children:`Основной метод для получения локализованной строки.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: GeoDate`}),` — формат вывода (по умолчанию берется из настроек экземпляра).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styleOptions?: Intl.DateTimeFormatOptions`}),` — переопределение настроек отображения (например, стиль месяца).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`}),` — текстовое представление даты.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const dt = new Datetime('2024-03-15')
dt.locale('full') // "15 марта 2024 г."
dt.locale('date', { month: 'short' }) // "15 мар. 2024 г."
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Дополнительные методы форматирования:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`localeYear(style?: 'numeric' | '2-digit'): string`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`localeMonth(style?: 'long' | 'short' | 'narrow' | 'numeric' | '2-digit'): string`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`localeDay(style?: 'numeric' | '2-digit'): string`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`localeHour(style?: 'numeric' | '2-digit'): string`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`localeMinute(style?: 'numeric' | '2-digit'): string`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`localeSecond(style?: 'numeric' | '2-digit'): string`})}),`
`]}),`
`,c.jsx(n.h3,{id:`standard`,children:c.jsx(n.code,{children:`standard`})}),`
`,c.jsxs(n.p,{children:[`Возвращает дату/время в стандартном ISO-подобном формате согласно установленному `,c.jsx(n.code,{children:`type`}),` (`,c.jsx(n.code,{children:`YYYY-MM-DDTHH:mm:ss±HH:mm`}),` для `,c.jsx(n.code,{children:`full`}),`/`,c.jsx(n.code,{children:`datetime`}),`, `,c.jsx(n.code,{children:`YYYY-MM-DD`}),` для `,c.jsx(n.code,{children:`date`}),`, `,c.jsx(n.code,{children:`HH:mm:ss±HH:mm`}),` для `,c.jsx(n.code,{children:`time`}),` и т.д.), либо пустую строку `,c.jsx(n.code,{children:`''`}),`, если дата невалидна.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timeZone: boolean = true`}),` — добавлять ли информацию о часовом поясе (применяется для типов `,c.jsx(n.code,{children:`full`}),`, `,c.jsx(n.code,{children:`datetime`}),` и `,c.jsx(n.code,{children:`time`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const dt = new Datetime('2024-03-15T00:00:00', 'datetime')
dt.standard() // "2024-03-15T00:00:00+03:00"
dt.standard(false) // "2024-03-15T00:00:00"
`})}),`
`,c.jsx(n.h2,{id:`ssr-и-гидратация`,children:`SSR и Гидратация`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внимание (SSR):`}),` Создание экземпляра `,c.jsx(n.code,{children:`Datetime`}),` без указания конкретной даты (использование текущего времени) для отрисовки в SSR может привести к ошибкам гидратации, так как время или часовой пояс сервера могут отличаться от времени на стороне клиента.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`рекомендуемые-практики`,children:`Рекомендуемые практики`}),`
`,c.jsxs(n.p,{children:[`При использовании `,c.jsx(n.code,{children:`Datetime`}),` в SSR-окружениях:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Всегда указывайте конкретные даты`}),`: Передавайте явные даты в конструктор вместо использования текущего времени.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Используйте инициализацию даты на сервере`}),`: Инициализируйте даты на сервере с конкретными значениями для обеспечения согласованности.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Только клиентская инициализация для динамических дат`}),`: Для дат, которые должны показывать текущее время, инициализируйте их только на стороне клиента (например, в `,c.jsx(n.code,{children:`useEffect`}),`).`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Учитывайте различия часовых поясов`}),`: Помните, что часовые пояса сервера и клиента могут отличаться, что влияет на вычисления и форматирование дат.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`пример-безопасного-использования-в-ssr`,children:`Пример безопасного использования в SSR`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// ✅ Хорошо: Конкретная дата для SSR
const serverDate = new Datetime('2024-03-15')

// ✅ Хорошо: Инициализация на клиенте для текущего времени
useEffect(() => {
  const now = new Datetime()
  setCurrentTime(now.locale('datetime'))
}, [])

// ❌ Избегайте: Текущее время в SSR
const now = new Datetime() // Может вызвать ошибку гидратации
`})}),`
`,c.jsx(n.h2,{id:`примеры-использования`,children:`Примеры использования`}),`
`,c.jsx(n.h3,{id:`работа-с-интервалами-и-навигацией`,children:`Работа с интервалами и навигацией`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Datetime } from '@dxtmisha/functional-basic'

// Получаем последний день текущего месяца
const lastDay = new Datetime().moveDayLast().getDay()

// Создаем календарную сетку (находим понедельник первой недели месяца)
const startOfCalendar = new Datetime().moveWeekdayFirstByMonth()

// Вычисляем дату через неделю в это же время
const nextWeek = new Datetime().moveByDay(7).locale('datetime')
`})}),`
`,c.jsx(n.h3,{id:`форматирование-и-локали`,children:`Форматирование и локали`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const event = new Datetime('2024-12-31T23:59:59')

// Английская локаль
event.setCode('en-US')
console.log(event.locale('full')) // "Tuesday, December 31, 2024"

// Вьетнамская локаль
event.setCode('vi-VN')
console.log(event.locale('full')) // "Thứ Ba, 31 tháng 12, 2024"

// Вывод только времени
console.log(event.locale('time')) // "23:59:59"
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};