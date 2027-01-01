import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Classes/GeoIntlRef - Реактивное форматирование чисел и дат`}),`
`,c.jsx(n.h1,{id:`класс-geointlref`,children:`Класс GeoIntlRef`}),`
`,c.jsxs(n.p,{children:[`Реактивный фасад `,c.jsx(n.code,{children:`GeoIntl`}),` для чисел, валют, дат, названий и сортировки с учётом локали. Методы возвращают вычисляемые ссылки, отслеживающие поддерживаемые входные ссылки и явную локаль либо резервную локаль `,c.jsx(n.code,{children:`GeoRef`}),`. Используйте нереактивный GeoIntl, если вычисляемые обновления не нужны.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Вычисляемые результаты`}),` — читайте значение через `,c.jsx(n.code,{children:`.value`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция Intl`}),` — опции чисел, дат, названий и относительного времени.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сортировка без мутаций`}),` — исходные массивы копируются.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor(code?: RefOrNormal<string | undefined>)`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: RefOrNormal<string | undefined>`}),` — Код локали, страны или языка; ссылка поддерживается согласно сигнатуре.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`поведение-и-жизненный-цикл`,children:`Поведение и жизненный цикл`}),`
`,c.jsxs(n.p,{children:[`Используйте обычный `,c.jsx(n.code,{children:`GeoIntl`}),`, если реактивность не нужна. `,c.jsx(n.code,{children:`RefOrNormal<T>`}),` принимает значение либо ref/computed Vue, но не функцию-геттер. Опции передаются обычными объектами, если сигнатура явно не содержит `,c.jsx(n.code,{children:`RefOrNormal`}),`. Относительное время пересчитывается при изменении зависимостей, без таймера. Передайте `,c.jsx(n.code,{children:`todayValue`}),` для фиксированной точки отсчёта. Списки месяцев и дней недели начинаются с `,c.jsx(n.code,{children:`{ label: "", value: undefined }`}),`; затем месяцы используют 1–12, дни недели — стандартные коды в порядке локали. Единицы размера файла повышаются при значении больше 1024, а не равном 1024. Преобразование чисел и резервные значения определяет `,c.jsx(n.code,{children:`GeoIntl`}),`.`]}),`
`,c.jsx(n.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { GeoIntlRef } from '@dxtmisha/functional'
import { ref } from 'vue'

const locale = /*#__PURE__*/ ref('en-US')
const amount = /*#__PURE__*/ ref(0)
const formatter = /*#__PURE__*/ new GeoIntlRef(locale)
const formatted = /*#__PURE__*/ formatter.currency(amount, ref('USD'))
amount.value = 1234.5
locale.value = 'vi-VN'
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`отображаемые-названия`,children:`Отображаемые названия`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`display( value?: RefOrNormal<string | undefined>, typeOptions?: Intl.DisplayNamesOptions['type'] | Intl.DisplayNamesOptions ): ComputedRef<string>`}),` — Возвращает локализованное название для указанного типа Intl.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`languageName( value?: RefOrNormal<string | undefined>, style?: Intl.RelativeTimeFormatStyle ): ComputedRef<string>`}),` — Возвращает локализованное название языка.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`countryName( value?: RefOrNormal<string | undefined>, style?: Intl.RelativeTimeFormatStyle ): ComputedRef<string>`}),` — Возвращает локализованное название региона.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`числа`,children:`Числа`}),`
`,c.jsx(n.h4,{id:`number`,children:c.jsx(n.code,{children:`number`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`number( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`})}),`
`,c.jsx(n.p,{children:`Форматирует число или числовую строку по правилам локали и числовым опциям.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrString>`}),` — Значение для форматирования; ссылка поддерживается согласно сигнатуре.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: Intl.NumberFormatOptions`}),` — Параметры настройки.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Вычисляемый результат; читайте через .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const number = /*#__PURE__*/ formatter.number(amount, { maximumFractionDigits: 2 })
`})}),`
`,c.jsx(n.h4,{id:`percent`,children:c.jsx(n.code,{children:`percent`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`percent( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`})}),`
`,c.jsx(n.p,{children:`Форматирует долю в проценты: 0.25 превращается в 25%.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrString>`}),` — Значение для форматирования; ссылка поддерживается согласно сигнатуре.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: Intl.NumberFormatOptions`}),` — Параметры настройки.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Вычисляемый результат; читайте через .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const percent = /*#__PURE__*/ formatter.percent(0.25)
`})}),`
`,c.jsx(n.h4,{id:`percentby100`,children:c.jsx(n.code,{children:`percentBy100`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`percentBy100( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`})}),`
`,c.jsx(n.p,{children:`Делит на 100 перед форматированием процентов: 25 превращается в 25%.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrString>`}),` — Значение для форматирования; ссылка поддерживается согласно сигнатуре.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: Intl.NumberFormatOptions`}),` — Параметры настройки.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Вычисляемый результат; читайте через .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const percent = /*#__PURE__*/ formatter.percentBy100(25)
`})}),`
`,c.jsx(n.h4,{id:`plural`,children:c.jsx(n.code,{children:`plural`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`plural( value: RefOrNormal<NumberOrString>, words: string, options?: Intl.PluralRulesOptions, optionsNumber?: Intl.NumberFormatOptions ): ComputedRef<string>`})}),`
`,c.jsxs(n.p,{children:[`Выбирает форму множественного числа и форматирует количество. Передавайте варианты слов через вертикальную черту по правилам `,c.jsx(n.code,{children:`GeoIntl`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrString>`}),` — Значение для форматирования; ссылка поддерживается согласно сигнатуре.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`words: string`}),` — Формы слова через вертикальную черту.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: Intl.PluralRulesOptions`}),` — Параметры настройки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`optionsNumber?: Intl.NumberFormatOptions`}),` — Опции форматирования числового количества.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Вычисляемый результат; читайте через .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const label = /*#__PURE__*/ formatter.plural(amount, 'item|items')
`})}),`
`,c.jsx(n.h4,{id:`list`,children:c.jsx(n.code,{children:`list`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`list( values: RefOrNormal<readonly string[]>, options?: Intl.ListFormatOptions ): ComputedRef<string>`})}),`
`,c.jsx(n.p,{children:`Объединяет элементы в перечень по правилам локали.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const names = ref(['Hanoi', 'Hue'])
const label = /*#__PURE__*/ formatter.list(names, { type: 'conjunction' })
`})}),`
`,c.jsx(n.h3,{id:`десятичный-разделитель`,children:`Десятичный разделитель`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`decimal(): ComputedRef<string>`}),` — Возвращает десятичный разделитель локали.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`валюты-и-единицы`,children:`Валюты и единицы`}),`
`,c.jsx(n.h4,{id:`currency`,children:c.jsx(n.code,{children:`currency`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`currency( value: RefOrNormal<NumberOrString>, currencyOptions?: RefOrNormal<string | Intl.NumberFormatOptions | undefined>, numberOnly = false ): ComputedRef<string>`})}),`
`,c.jsxs(n.p,{children:[`Форматирует сумму с кодом валюты или реактивным объектом опций. `,c.jsx(n.code,{children:`numberOnly`}),` убирает обозначение валюты.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrString>`}),` — Значение для форматирования; ссылка поддерживается согласно сигнатуре.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`currencyOptions?: RefOrNormal<string | Intl.NumberFormatOptions | undefined>`}),` — Код валюты либо числовые опции Intl.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`numberOnly = false`}),` — Убрать обозначение валюты; по умолчанию false.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Вычисляемый результат; читайте через .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const money = /*#__PURE__*/ formatter.currency(amount, ref('USD'), false)
`})}),`
`,c.jsx(n.h4,{id:`unit`,children:c.jsx(n.code,{children:`unit`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`unit( value: RefOrNormal<NumberOrString>, unitOptions?: string | Intl.NumberFormatOptions ): ComputedRef<string>`})}),`
`,c.jsx(n.p,{children:`Форматирует число с единицей Intl; не выполняет региональную конвертацию единиц.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrString>`}),` — Значение для форматирования; ссылка поддерживается согласно сигнатуре.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unitOptions?: string | Intl.NumberFormatOptions`}),` — Идентификатор единицы либо числовые опции Intl.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Вычисляемый результат; читайте через .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const distance = /*#__PURE__*/ formatter.unit(amount, 'meter')
`})}),`
`,c.jsx(n.h4,{id:`sizefile`,children:c.jsx(n.code,{children:`sizeFile`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`sizeFile( value: RefOrNormal<NumberOrString>, unitOptions: 'byte' | 'kilobyte' | 'megabyte' | 'gigabyte' | 'terabyte' | 'petabyte' | Intl.NumberFormatOptions = 'byte' ): ComputedRef<string>`})}),`
`,c.jsx(n.p,{children:`Форматирует размер файла начиная с переданной единицы. Строковые единицы повышаются при значении больше 1024; объект опций передаётся форматированию единиц.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrString>`}),` — Значение для форматирования; ссылка поддерживается согласно сигнатуре.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unitOptions: 'byte'     | 'kilobyte'     | 'megabyte'     | 'gigabyte'     | 'terabyte'     | 'petabyte'     | Intl.NumberFormatOptions = 'byte'`}),` — Идентификатор единицы либо числовые опции Intl.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Вычисляемый результат; читайте через .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const size = /*#__PURE__*/ formatter.sizeFile(2048, 'byte')
`})}),`
`,c.jsx(n.h3,{id:`символы-валют`,children:`Символы валют`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`currencySymbol( currency: RefOrNormal<string>, currencyDisplay: keyof Intl.NumberFormatOptionsCurrencyDisplayRegistry = 'symbol' ): ComputedRef<string>`}),` — Возвращает запрошенное представление валюты с резервным возвратом кода.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`форматирование-дат`,children:`Форматирование дат`}),`
`,c.jsx(n.h4,{id:`date`,children:c.jsx(n.code,{children:`date`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`date( value: RefOrNormal<NumberOrStringOrDate>, type?: GeoDate, styleOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions, hour24?: boolean ): ComputedRef<string>`})}),`
`,c.jsx(n.p,{children:`Форматирует дату с типом Geo, опциями даты и необязательным переключением на 24-часовые часы.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrStringOrDate>`}),` — Значение для форматирования; ссылка поддерживается согласно сигнатуре.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: GeoDate`}),` — Формат вывода либо типы событий согласно сигнатуре.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styleOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions`}),` — Стиль Intl либо параметры форматирования.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hour24?: boolean`}),` — Использовать ли 24-часовые часы.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Вычисляемый результат; читайте через .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const date = /*#__PURE__*/ formatter.date(ref('2025-01-01'), 'date', 'long')
`})}),`
`,c.jsx(n.h3,{id:`календарные-названия-и-время`,children:`Календарные названия и время`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`month( value?: RefOrNormal<NumberOrStringOrDate | undefined>, style?: Intl.DateTimeFormatOptions['month'] ): ComputedRef<string>`}),` — Возвращает название месяца переданной даты.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`months( style?: Intl.DateTimeFormatOptions['month'] ): ComputedRef<ItemValue<number | undefined>[]>`}),` — Возвращает пустую запись и 12 месяцев с номерами 1–12.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`weekday( value?: RefOrNormal<NumberOrStringOrDate | undefined>, style?: Intl.DateTimeFormatOptions['weekday'] ): ComputedRef<string>`}),` — Возвращает название дня недели переданной даты.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`weekdays( style?: Intl.DateTimeFormatOptions['weekday'] ): ComputedRef<ItemValue<number | undefined>[]>`}),` — Возвращает пустую запись и семь дней недели в порядке локали.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`time(value: RefOrNormal<NumberOrStringOrDate>): ComputedRef<string>`}),` — Форматирует переданную дату как местное время.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`относительное-время`,children:`Относительное время`}),`
`,c.jsx(n.h4,{id:`relative`,children:c.jsx(n.code,{children:`relative`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`relative( value: RefOrNormal<NumberOrStringOrDate>, styleOptions?: Intl.RelativeTimeFormatStyle | Intl.RelativeTimeFormatOptions, todayValue?: Date ): ComputedRef<string>`})}),`
`,c.jsx(n.p,{children:`Форматирует дату относительно точки отсчёта с выбором единицы по правилам GeoIntl.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrStringOrDate>`}),` — Значение для форматирования; ссылка поддерживается согласно сигнатуре.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styleOptions?: Intl.RelativeTimeFormatStyle | Intl.RelativeTimeFormatOptions`}),` — Стиль Intl либо параметры форматирования.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`todayValue?: Date`}),` — Дата отсчёта; при отсутствии используется текущая дата в момент вычисления.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Вычисляемый результат; читайте через .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const relative = /*#__PURE__*/ formatter.relative('2025-01-03', 'long', new Date(2025, 0, 1))
`})}),`
`,c.jsx(n.h4,{id:`relativelimit`,children:c.jsx(n.code,{children:`relativeLimit`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`relativeLimit( value: RefOrNormal<NumberOrStringOrDate>, limit: number, todayValue?: Date, relativeOptions?: Intl.RelativeTimeFormatStyle | Intl.RelativeTimeFormatOptions, dateOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions, type?: GeoDate, hour24?: boolean ): ComputedRef<string>`})}),`
`,c.jsx(n.p,{children:`Использует относительное время внутри включительного интервала ±limit дней. Снаружи форматирует дату со всеми переданными опциями даты.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrStringOrDate>`}),` — Значение для форматирования; ссылка поддерживается согласно сигнатуре.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit: number`}),` — Включительный лимит относительного времени в днях.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`todayValue?: Date`}),` — Дата отсчёта; при отсутствии используется текущая дата в момент вычисления.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`relativeOptions?: Intl.RelativeTimeFormatStyle | Intl.RelativeTimeFormatOptions`}),` — Стиль либо опции Intl относительного времени.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dateOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions`}),` — Стиль либо опции Intl даты за пределами лимита.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: GeoDate`}),` — Формат вывода либо типы событий согласно сигнатуре.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hour24?: boolean`}),` — Использовать ли 24-часовые часы.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Вычисляемый результат; читайте через .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const label = /*#__PURE__*/ formatter.relativeLimit('2025-01-05', 2, new Date(2025, 0, 1), 'long', 'long', 'date', true)
`})}),`
`,c.jsx(n.h4,{id:`relativebyvalue`,children:c.jsx(n.code,{children:`relativeByValue`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`relativeByValue( value: RefOrNormal<NumberOrString>, unit: Intl.RelativeTimeFormatUnit, styleOptions?: Intl.RelativeTimeFormatStyle | Intl.RelativeTimeFormatOptions ): ComputedRef<string>`})}),`
`,c.jsx(n.p,{children:`Форматирует явный интервал со знаком в переданной единице относительного времени.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrString>`}),` — Значение для форматирования; ссылка поддерживается согласно сигнатуре.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unit: Intl.RelativeTimeFormatUnit`}),` — Идентификатор единицы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styleOptions?: Intl.RelativeTimeFormatStyle | Intl.RelativeTimeFormatOptions`}),` — Стиль Intl либо параметры форматирования.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Вычисляемый результат; читайте через .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const relative = /*#__PURE__*/ formatter.relativeByValue(-5, 'minute')
`})}),`
`,c.jsx(n.h3,{id:`сортировка-по-локали`,children:`Сортировка по локали`}),`
`,c.jsx(n.h4,{id:`sort`,children:c.jsx(n.code,{children:`sort`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`sort<T>( data: RefOrNormal<T[]>, compareFn: (a: T, b: T) => [string, string] = (a, b) => [a as string, b as string] ): ComputedRef<T[]>`})}),`
`,c.jsx(n.p,{children:`Возвращает отсортированную копию по правилам локали. Для массива объектов передайте функцию, возвращающую две сравниваемые строки.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: RefOrNormal<T[]>`}),` — Входной массив; не изменяется.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`compareFn: (a: T, b: T) => [string, string] = (a, b) => [a as string, b as string]`}),` — Преобразует две записи в две строки для сравнения Intl.Collator.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ComputedRef<T[]>`}),` — Вычисляемый результат; читайте через .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const sorted = /*#__PURE__*/ formatter.sort(ref([{ label: 'café' }, { label: 'apple' }]), (first, second) => [first.label, second.label])
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};