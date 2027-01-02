import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/GeoIntl - Интернационализация (Intl)`}),`
`,c.jsx(t.h1,{id:`класс-geointl`,children:`Класс GeoIntl`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`GeoIntl`}),` представляет собой высокоуровневую оптимизированную обертку над нативным браузерным API `,c.jsx(t.code,{children:`Intl`}),`, разработанную специально для интеграции с возможностями геолокации `,c.jsx(t.code,{children:`Geo`}),`. Он предоставляет единый локаль-зависимый интерфейс для форматирования чисел, валют, единиц измерения, дат, времени и географических имен, автоматически управляя определением локали и кэшированием экземпляров.`]}),`
`,c.jsxs(t.p,{children:[`Класс реализует паттерн `,c.jsx(t.strong,{children:`Singleton на уровне локали`}),`, гарантируя создание и кэширование только одного экземпляра для каждого уникального кода локали, что значительно снижает накладные расходы на повторное создание объектов `,c.jsx(t.code,{children:`Intl`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Кэширование экземпляров`}),` — Автоматическое управление и повторное использование инстансов на основе стандартизированной строки локали.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Унифицированный API форматирования`}),` — Упрощает сложные конфигурации `,c.jsx(t.code,{children:`Intl`}),` до понятных высокоуровневых методов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Адаптивная геолокация`}),` — Автоматически подтягивает значения по умолчанию из глобального состояния `,c.jsx(t.code,{children:`Geo`}),`, если локаль не указана явно.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Культурные особенности`}),` — Корректно обрабатывает различные конвенции имен, первые дни недели в календарях и правила склонения числительных.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Обработка ошибок в SSR`}),` — По умолчанию ошибки форматирования не отправляются. При явном подключении используйте центр ошибок уровня приложения.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внимание (Один объект на локацию):`}),` `,c.jsx(t.code,{children:`GeoIntl`}),` всегда создаёт и кэширует `,c.jsx(t.strong,{children:`только один объект в зависимости от стандартной локации`}),` (`,c.jsx(t.code,{children:`location`}),`). Повторный вызов `,c.jsx(t.code,{children:`new GeoIntl(code)`}),` или `,c.jsx(t.code,{children:`GeoIntl.getInstance(code)`}),` для уже созданной локации всегда возвращает существующий экземпляр из кэша. Из-за этого параметр `,c.jsx(t.code,{children:`errorCenter`}),` в конструкторе учитывается только при первом создании объекта для конкретной локации, а вызов `,c.jsx(t.code,{children:`setErrorCenter()`}),` изменяет этот общий экземпляр локации глобально (в том числе между запросами в SSR для одной и той же локации).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`getinstance`,children:c.jsx(t.code,{children:`getInstance`})}),`
`,c.jsx(t.p,{children:`Возвращает кэшированный экземпляр или создает новый для указанного кода локали.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: string`}),` — Стандартизированная строка локали (например, `,c.jsx(t.code,{children:`'ru-RU'`}),`, `,c.jsx(t.code,{children:`'en-US'`}),`). По умолчанию используется `,c.jsx(t.code,{children:`Geo.getLocation()`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`GeoIntl`}),` — Синглтон-экземпляр для запрошенной локали.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoIntl } from '@dxtmisha/functional-basic'

const intl = GeoIntl.getInstance('ru-RU')
const currentIntl = new GeoIntl() // Также использует синглтон-кэш внутри
`})}),`
`,c.jsx(t.h3,{id:`seterrorcenter`,children:c.jsx(t.code,{children:`setErrorCenter`})}),`
`,c.jsxs(t.p,{children:[`Устанавливает `,c.jsx(t.code,{children:`ErrorCenterInstance`}),` для отправки ошибок форматирования.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внимание для SSR.`}),` Не передавайте центр текущего запроса, например `,c.jsx(t.code,{children:`ErrorCenter.getItem()`}),`. Запросы с той же кешированной локалью будут отправлять ошибки в этот центр.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorCenter?: ErrorCenterInstance`}),` — Экземпляр центра ошибок (или `,c.jsx(t.code,{children:`undefined`}),` для отключения отправки ошибок).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(t.code,{children:`GeoIntl`}),`.`]}),`
`,c.jsxs(t.h3,{id:`setmaxitems-статический`,children:[c.jsx(t.code,{children:`setMaxItems`}),` (Статический)`]}),`
`,c.jsxs(t.p,{children:[`Устанавливает максимальное количество кэшируемых записей для локаций и экземпляров `,c.jsx(t.code,{children:`GeoIntl`}),` (по умолчанию `,c.jsx(t.code,{children:`32`}),`). При превышении этого лимита соответствующий кэш полностью очищается.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`max?: number`}),` — Максимальное количество кэшируемых записей (по умолчанию `,c.jsx(t.code,{children:`32`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoIntl } from '@dxtmisha/functional-basic'

GeoIntl.setMaxItems(64)
`})}),`
`,c.jsx(t.h2,{id:`методы-локализации-и-географии`,children:`Методы локализации и географии`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocation(): string`}),` — Возвращает нормализованную строку стандартной локали (например, `,c.jsx(t.code,{children:`'ru-RU'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFirstDay(): string`}),` — Возвращает спецификацию первого дня недели для локали (например, `,c.jsx(t.code,{children:`'Mo'`}),`, `,c.jsx(t.code,{children:`'Su'`}),`, `,c.jsx(t.code,{children:`'Sa'`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`дополнительные-методы`,children:`Дополнительные методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`numberToParts(value, options?): Intl.NumberFormatPart[]`}),` — Части локализованного форматирования числа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`currencySymbol(currency: string, currencyDisplay = 'symbol'): string`}),` — Символ валюты или её код, если символа нет.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`currencyFractionDigits(currency: string): number`}),` — Максимальное количество дробных знаков валюты (ISO 4217).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`percent(value, options?): string`}),` — Форматирует число как процент.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`percentBy100(value, options?): string`}),` — Форматирует число как процент через единицу «percent».`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dateToParts(value, type?, styleOptions?, hour24?): Intl.DateTimeFormatPart[]`}),` — Части локализованного форматирования даты и времени.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`relativeByValue(value, unit, styleOptions?): string`}),` — Относительное время по готовому значению и единице измерения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`weekday(value?, style?): string`}),` — Локализованное название дня недели.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static isItem(code?: string): boolean`}),` — Проверяет, есть ли экземпляр для кода локали.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`имена-и-регионы`,children:`Имена и регионы`}),`
`,c.jsx(t.h3,{id:`display`,children:c.jsx(t.code,{children:`display`})}),`
`,c.jsxs(t.p,{children:[`Предоставляет локализованные переводы для языков, регионов и скриптов, используя движок `,c.jsx(t.code,{children:`Intl.DisplayNames`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: string`}),` — Идентификационный код (например, `,c.jsx(t.code,{children:`'en'`}),`, `,c.jsx(t.code,{children:`'RU'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`typeOptions?`}),` — Строка, представляющая тип отображения (`,c.jsx(t.code,{children:`'language'`}),`, `,c.jsx(t.code,{children:`'region'`}),`, `,c.jsx(t.code,{children:`'script'`}),`), или полный объект `,c.jsx(t.code,{children:`Intl.DisplayNamesOptions`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`}),` — Локализованное название.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`intl.display('en', 'language') // 'английский'
intl.display('DE', 'region')   // 'Германия'
`})}),`
`,c.jsxs(t.h3,{id:`languagename--countryname`,children:[c.jsx(t.code,{children:`languageName`}),` / `,c.jsx(t.code,{children:`countryName`})]}),`
`,c.jsx(t.p,{children:`Удобные методы для получения локализованных названий языков и стран.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: string`}),` — Код языка или страны.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`style?`}),` — Стиль форматирования: `,c.jsx(t.code,{children:`'long'`}),`, `,c.jsx(t.code,{children:`'short'`}),` или `,c.jsx(t.code,{children:`'narrow'`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`})]}),`
`,c.jsx(t.h3,{id:`fullname`,children:c.jsx(t.code,{children:`fullName`})}),`
`,c.jsxs(t.p,{children:[`Форматирует полное имя человека в соответствии с культурными традициями текущей локали. Порядок компонентов (Имя-Отчество-Фамилия или Фамилия-Имя-Отчество) определяется полем `,c.jsx(t.code,{children:`nameFormat`}),` в географических данных.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`last: string`}),` — Фамилия.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`first: string`}),` — Имя.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`surname?: string`}),` — Отчество (опционально).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`short?: boolean`}),` — Если `,c.jsx(t.code,{children:`true`}),`, сокращает все части после первой до инициала (например, `,c.jsx(t.code,{children:`Иванов И. И.`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`})]}),`
`,c.jsx(t.h2,{id:`форматирование-чисел`,children:`Форматирование чисел`}),`
`,c.jsx(t.h3,{id:`number`,children:c.jsx(t.code,{children:`number`})}),`
`,c.jsxs(t.p,{children:[`Форматирует число, используя возможности `,c.jsx(t.code,{children:`Intl.NumberFormat`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: NumberOrString`}),` — Числовое значение для форматирования.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: Intl.NumberFormatOptions`}),` — Конфигурация десятичных знаков, группировки и т.д.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`})]}),`
`,c.jsx(t.h3,{id:`currency`,children:c.jsx(t.code,{children:`currency`})}),`
`,c.jsx(t.p,{children:`Специализированный форматер валют с автоматическим размещением символа.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: NumberOrString`}),` — Сумма. Также парсит строки с суффиксами валют (например, `,c.jsx(t.code,{children:`'1500 RUB'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`currencyOptions?: string | Intl.NumberFormatOptions`}),` — Код валюты (`,c.jsx(t.code,{children:`'RUB'`}),`) или детальные опции форматирования.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`numberOnly?: boolean`}),` — Если `,c.jsx(t.code,{children:`true`}),`, возвращает только отформатированные цифры без символа валюты.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`intl.currency(1500, 'RUB') // '1 500,00 ₽'
intl.currency('1500 USD')  // '1 500,00 $'
`})}),`
`,c.jsxs(t.h3,{id:`unit--sizefile`,children:[c.jsx(t.code,{children:`unit`}),` / `,c.jsx(t.code,{children:`sizeFile`})]}),`
`,c.jsxs(t.p,{children:[`Форматирует числа с единицами измерения. `,c.jsx(t.code,{children:`sizeFile`}),` обеспечивает рекурсивное масштабирование байтов (автоматическое переключение на КБ, МБ, ГБ).`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Параметры (`,c.jsx(t.code,{children:`sizeFile`}),`):`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: NumberOrString`}),` — Размер в байтах.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`unitOptions?`}),` — Начальная единица измерения (по умолчанию `,c.jsx(t.code,{children:`'byte'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`})]}),`
`,c.jsx(t.h3,{id:`plural`,children:c.jsx(t.code,{children:`plural`})}),`
`,c.jsx(t.p,{children:`Применяет правила склонения числительных с учетом локали.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: NumberOrString`}),` — Число.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`words: string`}),` — Формы слова, разделенные `,c.jsx(t.code,{children:`|`}),`: `,c.jsx(t.code,{children:`one|two|few|many|other|zero`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?`}),` — `,c.jsx(t.code,{children:`Intl.PluralRulesOptions`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`}),` — Отформатированное число, за которым следует правильная словоформа.`]}),`
`,c.jsx(t.h3,{id:`list`,children:c.jsx(t.code,{children:`list`})}),`
`,c.jsxs(t.p,{children:[`Объединяет элементы в перечень по правилам локали через `,c.jsx(t.code,{children:`Intl.ListFormat`}),`. Если `,c.jsx(t.code,{children:`Intl`}),` недоступен или вызвал ошибку, элементы объединяются через запятую.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`list( values: readonly string[], options?: Intl.ListFormatOptions ): string`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`intl.list(['A', 'B', 'C']) // 'A, B, and C' для en-US
intl.list(['A', 'B'], { type: 'disjunction' }) // 'A or B'
`})}),`
`,c.jsx(t.h2,{id:`даты-и-время`,children:`Даты и время`}),`
`,c.jsxs(t.h3,{id:`date--time`,children:[c.jsx(t.code,{children:`date`}),` / `,c.jsx(t.code,{children:`time`})]}),`
`,c.jsxs(t.p,{children:[`Основной движок форматирования дат, предоставляющий локализованные представления на основе предустановленных пресетов `,c.jsx(t.code,{children:`GeoDate`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: NumberOrStringOrDate`}),` — Входящая дата.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: GeoDate`}),` — Идентификатор пресета: `,c.jsx(t.code,{children:`'date'`}),`, `,c.jsx(t.code,{children:`'time'`}),`, `,c.jsx(t.code,{children:`'datetime'`}),`, `,c.jsx(t.code,{children:`'full'`}),`, и др.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`styleOptions?`}),` — Кастомные `,c.jsx(t.code,{children:`Intl.DateTimeFormatOptions`}),` или строка стиля месяца.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hour24?: boolean`}),` — Принудительное 24-часовое представление времени.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`})]}),`
`,c.jsxs(t.h3,{id:`months--weekdays`,children:[c.jsx(t.code,{children:`months`}),` / `,c.jsx(t.code,{children:`weekdays`})]}),`
`,c.jsx(t.p,{children:`Возвращает массивы локализованных названий месяцев или дней недели, идеально подходит для заполнения компонентов выбора в UI.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`ItemValue<number | undefined>[]`}),` — Массив объектов с полями `,c.jsx(t.code,{children:`label`}),` и `,c.jsx(t.code,{children:`value`}),`.`]}),`
`,c.jsx(t.h3,{id:`hourstype`,children:c.jsx(t.code,{children:`hoursType`})}),`
`,c.jsx(t.p,{children:`Определяет формат часов по умолчанию (12-часовой или 24-часовой) для текущей локали.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`GeoHours`}),` (`,c.jsx(t.code,{children:`'12'`}),` или `,c.jsx(t.code,{children:`'24'`}),`)`]}),`
`,c.jsx(t.h2,{id:`относительное-время`,children:`Относительное время`}),`
`,c.jsx(t.h3,{id:`relative`,children:c.jsx(t.code,{children:`relative`})}),`
`,c.jsx(t.p,{children:`Вычисляет и форматирует относительную разницу во времени от контрольной точки (сейчас), автоматически выбирая наиболее подходящую единицу измерения.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: NumberOrStringOrDate`}),` — Прошедшая или будущая дата.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`styleOptions?`}),` — Стиль форматирования (например, `,c.jsx(t.code,{children:`'long'`}),`, `,c.jsx(t.code,{children:`'short'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`todayValue?: Date`}),` — Явная точка отсчета (по умолчанию `,c.jsx(t.code,{children:`new Date()`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`}),` (например, `,c.jsx(t.code,{children:`'2 часа назад'`}),`, `,c.jsx(t.code,{children:`'через 3 дня'`}),`)`]}),`
`,c.jsx(t.h3,{id:`relativelimit`,children:c.jsx(t.code,{children:`relativeLimit`})}),`
`,c.jsxs(t.p,{children:[`Комбинированный форматер для относительного и абсолютного времени. Если дата находится в пределах определенного лимита (`,c.jsx(t.code,{children:`limit`}),`) дней, возвращается относительное время; в противном случае происходит переключение на стандартный формат абсолютной даты.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`})]}),`
`,c.jsx(t.h2,{id:`сортировка`,children:`Сортировка`}),`
`,c.jsx(t.h3,{id:`sort`,children:c.jsx(t.code,{children:`sort`})}),`
`,c.jsxs(t.p,{children:[`Сортирует массив элементов, используя локаль-зависимое сравнение через `,c.jsx(t.code,{children:`Intl.Collator`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: T[]`}),` — Целевой массив.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`compareFn?`}),` — Опциональная функция трансформации для извлечения ключей сортировки из сложных объектов.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`T[]`}),` — Отсортированный массив.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`intl.sort(['яблоко', 'апельсин', 'банан'])
// ['апельсин', 'банан', 'яблоко']
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};