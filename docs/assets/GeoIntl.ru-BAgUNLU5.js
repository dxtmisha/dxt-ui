import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/GeoIntl - Интернационализация (Intl)`}),`
`,c.jsx(n.h1,{id:`класс-geointl`,children:`Класс GeoIntl`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`GeoIntl`}),` представляет собой высокоуровневую оптимизированную обертку над нативным браузерным API `,c.jsx(n.code,{children:`Intl`}),`, разработанную специально для интеграции с возможностями геолокации `,c.jsx(n.code,{children:`Geo`}),`. Он предоставляет единый локаль-зависимый интерфейс для форматирования чисел, валют, единиц измерения, дат, времени и географических имен, автоматически управляя определением локали и кэшированием экземпляров.`]}),`
`,c.jsxs(n.p,{children:[`Класс реализует паттерн `,c.jsx(n.strong,{children:`Singleton на уровне локали`}),`, гарантируя создание и кэширование только одного экземпляра для каждого уникального кода локали, что значительно снижает накладные расходы на повторное создание объектов `,c.jsx(n.code,{children:`Intl`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Кэширование экземпляров`}),` — Автоматическое управление и повторное использование инстансов на основе стандартизированной строки локали.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Унифицированный API форматирования`}),` — Упрощает сложные конфигурации `,c.jsx(n.code,{children:`Intl`}),` до понятных высокоуровневых методов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Адаптивная геолокация`}),` — Автоматически подтягивает значения по умолчанию из глобального состояния `,c.jsx(n.code,{children:`Geo`}),`, если локаль не указана явно.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Культурные особенности`}),` — Корректно обрабатывает различные конвенции имен, первые дни недели в календарях и правила склонения числительных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обработка ошибок в SSR`}),` — По умолчанию ошибки форматирования не отправляются. При явном подключении используйте центр ошибок уровня приложения.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внимание (Один объект на локацию):`}),` `,c.jsx(n.code,{children:`GeoIntl`}),` всегда создаёт и кэширует `,c.jsx(n.strong,{children:`только один объект в зависимости от стандартной локации`}),` (`,c.jsx(n.code,{children:`location`}),`). Повторный вызов `,c.jsx(n.code,{children:`new GeoIntl(code)`}),` или `,c.jsx(n.code,{children:`GeoIntl.getInstance(code)`}),` для уже созданной локации всегда возвращает существующий экземпляр из кэша. Из-за этого параметр `,c.jsx(n.code,{children:`errorCenter`}),` в конструкторе учитывается только при первом создании объекта для конкретной локации, а вызов `,c.jsx(n.code,{children:`setErrorCenter()`}),` изменяет этот общий экземпляр локации глобально (в том числе между запросами в SSR для одной и той же локации).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`getinstance`,children:c.jsx(n.code,{children:`getInstance`})}),`
`,c.jsx(n.p,{children:`Возвращает кэшированный экземпляр или создает новый для указанного кода локали.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: string`}),` — Стандартизированная строка локали (например, `,c.jsx(n.code,{children:`'ru-RU'`}),`, `,c.jsx(n.code,{children:`'en-US'`}),`). По умолчанию используется `,c.jsx(n.code,{children:`Geo.getLocation()`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`GeoIntl`}),` — Синглтон-экземпляр для запрошенной локали.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { GeoIntl } from '@dxtmisha/functional-basic'

const intl = GeoIntl.getInstance('ru-RU')
const currentIntl = new GeoIntl() // Также использует синглтон-кэш внутри
`})}),`
`,c.jsx(n.h3,{id:`seterrorcenter`,children:c.jsx(n.code,{children:`setErrorCenter`})}),`
`,c.jsxs(n.p,{children:[`Устанавливает `,c.jsx(n.code,{children:`ErrorCenterInstance`}),` для отправки ошибок форматирования.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внимание для SSR.`}),` Не передавайте центр текущего запроса, например `,c.jsx(n.code,{children:`ErrorCenter.getItem()`}),`. Запросы с той же кешированной локалью будут отправлять ошибки в этот центр.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorCenter?: ErrorCenterInstance`}),` — Экземпляр центра ошибок (или `,c.jsx(n.code,{children:`undefined`}),` для отключения отправки ошибок).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(n.code,{children:`GeoIntl`}),`.`]}),`
`,c.jsxs(n.h3,{id:`setmaxitems-статический`,children:[c.jsx(n.code,{children:`setMaxItems`}),` (Статический)`]}),`
`,c.jsxs(n.p,{children:[`Устанавливает максимальное количество кэшируемых записей для локаций и экземпляров `,c.jsx(n.code,{children:`GeoIntl`}),` (по умолчанию `,c.jsx(n.code,{children:`32`}),`). При превышении этого лимита соответствующий кэш полностью очищается.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`max?: number`}),` — Максимальное количество кэшируемых записей (по умолчанию `,c.jsx(n.code,{children:`32`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { GeoIntl } from '@dxtmisha/functional-basic'

GeoIntl.setMaxItems(64)
`})}),`
`,c.jsx(n.h2,{id:`методы-локализации-и-географии`,children:`Методы локализации и географии`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLocation(): string`}),` — Возвращает нормализованную строку стандартной локали (например, `,c.jsx(n.code,{children:`'ru-RU'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFirstDay(): string`}),` — Возвращает спецификацию первого дня недели для локали (например, `,c.jsx(n.code,{children:`'Mo'`}),`, `,c.jsx(n.code,{children:`'Su'`}),`, `,c.jsx(n.code,{children:`'Sa'`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`дополнительные-методы`,children:`Дополнительные методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`numberToParts(value, options?): Intl.NumberFormatPart[]`}),` — Части локализованного форматирования числа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`currencySymbol(currency: string, currencyDisplay = 'symbol'): string`}),` — Символ валюты или её код, если символа нет.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`currencyFractionDigits(currency: string): number`}),` — Максимальное количество дробных знаков валюты (ISO 4217).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`percent(value, options?): string`}),` — Форматирует число как процент.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`percentBy100(value, options?): string`}),` — Форматирует число как процент через единицу «percent».`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dateToParts(value, type?, styleOptions?, hour24?): Intl.DateTimeFormatPart[]`}),` — Части локализованного форматирования даты и времени.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`relativeByValue(value, unit, styleOptions?): string`}),` — Относительное время по готовому значению и единице измерения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`weekday(value?, style?): string`}),` — Локализованное название дня недели.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static isItem(code?: string): boolean`}),` — Проверяет, есть ли экземпляр для кода локали.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`имена-и-регионы`,children:`Имена и регионы`}),`
`,c.jsx(n.h3,{id:`display`,children:c.jsx(n.code,{children:`display`})}),`
`,c.jsxs(n.p,{children:[`Предоставляет локализованные переводы для языков, регионов и скриптов, используя движок `,c.jsx(n.code,{children:`Intl.DisplayNames`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: string`}),` — Идентификационный код (например, `,c.jsx(n.code,{children:`'en'`}),`, `,c.jsx(n.code,{children:`'RU'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`typeOptions?`}),` — Строка, представляющая тип отображения (`,c.jsx(n.code,{children:`'language'`}),`, `,c.jsx(n.code,{children:`'region'`}),`, `,c.jsx(n.code,{children:`'script'`}),`), или полный объект `,c.jsx(n.code,{children:`Intl.DisplayNamesOptions`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`}),` — Локализованное название.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`intl.display('en', 'language') // 'английский'
intl.display('DE', 'region')   // 'Германия'
`})}),`
`,c.jsxs(n.h3,{id:`languagename--countryname`,children:[c.jsx(n.code,{children:`languageName`}),` / `,c.jsx(n.code,{children:`countryName`})]}),`
`,c.jsx(n.p,{children:`Удобные методы для получения локализованных названий языков и стран.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: string`}),` — Код языка или страны.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`style?`}),` — Стиль форматирования: `,c.jsx(n.code,{children:`'long'`}),`, `,c.jsx(n.code,{children:`'short'`}),` или `,c.jsx(n.code,{children:`'narrow'`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`})]}),`
`,c.jsx(n.h3,{id:`fullname`,children:c.jsx(n.code,{children:`fullName`})}),`
`,c.jsxs(n.p,{children:[`Форматирует полное имя человека в соответствии с культурными традициями текущей локали. Порядок компонентов (Имя-Отчество-Фамилия или Фамилия-Имя-Отчество) определяется полем `,c.jsx(n.code,{children:`nameFormat`}),` в географических данных.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`last: string`}),` — Фамилия.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`first: string`}),` — Имя.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`surname?: string`}),` — Отчество (опционально).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`short?: boolean`}),` — Если `,c.jsx(n.code,{children:`true`}),`, сокращает все части после первой до инициала (например, `,c.jsx(n.code,{children:`Иванов И. И.`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`})]}),`
`,c.jsx(n.h2,{id:`форматирование-чисел`,children:`Форматирование чисел`}),`
`,c.jsx(n.h3,{id:`number`,children:c.jsx(n.code,{children:`number`})}),`
`,c.jsxs(n.p,{children:[`Форматирует число, используя возможности `,c.jsx(n.code,{children:`Intl.NumberFormat`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: NumberOrString`}),` — Числовое значение для форматирования.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: Intl.NumberFormatOptions`}),` — Конфигурация десятичных знаков, группировки и т.д.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`})]}),`
`,c.jsx(n.h3,{id:`currency`,children:c.jsx(n.code,{children:`currency`})}),`
`,c.jsx(n.p,{children:`Специализированный форматер валют с автоматическим размещением символа.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: NumberOrString`}),` — Сумма. Также парсит строки с суффиксами валют (например, `,c.jsx(n.code,{children:`'1500 RUB'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`currencyOptions?: string | Intl.NumberFormatOptions`}),` — Код валюты (`,c.jsx(n.code,{children:`'RUB'`}),`) или детальные опции форматирования.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`numberOnly?: boolean`}),` — Если `,c.jsx(n.code,{children:`true`}),`, возвращает только отформатированные цифры без символа валюты.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`intl.currency(1500, 'RUB') // '1 500,00 ₽'
intl.currency('1500 USD')  // '1 500,00 $'
`})}),`
`,c.jsxs(n.h3,{id:`unit--sizefile`,children:[c.jsx(n.code,{children:`unit`}),` / `,c.jsx(n.code,{children:`sizeFile`})]}),`
`,c.jsxs(n.p,{children:[`Форматирует числа с единицами измерения. `,c.jsx(n.code,{children:`sizeFile`}),` обеспечивает рекурсивное масштабирование байтов (автоматическое переключение на КБ, МБ, ГБ).`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Параметры (`,c.jsx(n.code,{children:`sizeFile`}),`):`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: NumberOrString`}),` — Размер в байтах.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unitOptions?`}),` — Начальная единица измерения (по умолчанию `,c.jsx(n.code,{children:`'byte'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`})]}),`
`,c.jsx(n.h3,{id:`plural`,children:c.jsx(n.code,{children:`plural`})}),`
`,c.jsx(n.p,{children:`Применяет правила склонения числительных с учетом локали.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: NumberOrString`}),` — Число.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`words: string`}),` — Формы слова, разделенные `,c.jsx(n.code,{children:`|`}),`: `,c.jsx(n.code,{children:`one|two|few|many|other|zero`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?`}),` — `,c.jsx(n.code,{children:`Intl.PluralRulesOptions`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`}),` — Отформатированное число, за которым следует правильная словоформа.`]}),`
`,c.jsx(n.h3,{id:`list`,children:c.jsx(n.code,{children:`list`})}),`
`,c.jsxs(n.p,{children:[`Объединяет элементы в перечень по правилам локали через `,c.jsx(n.code,{children:`Intl.ListFormat`}),`. Если `,c.jsx(n.code,{children:`Intl`}),` недоступен или вызвал ошибку, элементы объединяются через запятую.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`list( values: readonly string[], options?: Intl.ListFormatOptions ): string`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`intl.list(['A', 'B', 'C']) // 'A, B, and C' для en-US
intl.list(['A', 'B'], { type: 'disjunction' }) // 'A or B'
`})}),`
`,c.jsx(n.h2,{id:`даты-и-время`,children:`Даты и время`}),`
`,c.jsxs(n.h3,{id:`date--time`,children:[c.jsx(n.code,{children:`date`}),` / `,c.jsx(n.code,{children:`time`})]}),`
`,c.jsxs(n.p,{children:[`Основной движок форматирования дат, предоставляющий локализованные представления на основе предустановленных пресетов `,c.jsx(n.code,{children:`GeoDate`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: NumberOrStringOrDate`}),` — Входящая дата.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: GeoDate`}),` — Идентификатор пресета: `,c.jsx(n.code,{children:`'date'`}),`, `,c.jsx(n.code,{children:`'time'`}),`, `,c.jsx(n.code,{children:`'datetime'`}),`, `,c.jsx(n.code,{children:`'full'`}),`, и др.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styleOptions?`}),` — Кастомные `,c.jsx(n.code,{children:`Intl.DateTimeFormatOptions`}),` или строка стиля месяца.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hour24?: boolean`}),` — Принудительное 24-часовое представление времени.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`})]}),`
`,c.jsxs(n.h3,{id:`months--weekdays`,children:[c.jsx(n.code,{children:`months`}),` / `,c.jsx(n.code,{children:`weekdays`})]}),`
`,c.jsx(n.p,{children:`Возвращает массивы локализованных названий месяцев или дней недели, идеально подходит для заполнения компонентов выбора в UI.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ItemValue<number | undefined>[]`}),` — Массив объектов с полями `,c.jsx(n.code,{children:`label`}),` и `,c.jsx(n.code,{children:`value`}),`.`]}),`
`,c.jsx(n.h3,{id:`hourstype`,children:c.jsx(n.code,{children:`hoursType`})}),`
`,c.jsx(n.p,{children:`Определяет формат часов по умолчанию (12-часовой или 24-часовой) для текущей локали.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`GeoHours`}),` (`,c.jsx(n.code,{children:`'12'`}),` или `,c.jsx(n.code,{children:`'24'`}),`)`]}),`
`,c.jsx(n.h2,{id:`относительное-время`,children:`Относительное время`}),`
`,c.jsx(n.h3,{id:`relative`,children:c.jsx(n.code,{children:`relative`})}),`
`,c.jsx(n.p,{children:`Вычисляет и форматирует относительную разницу во времени от контрольной точки (сейчас), автоматически выбирая наиболее подходящую единицу измерения.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: NumberOrStringOrDate`}),` — Прошедшая или будущая дата.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styleOptions?`}),` — Стиль форматирования (например, `,c.jsx(n.code,{children:`'long'`}),`, `,c.jsx(n.code,{children:`'short'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`todayValue?: Date`}),` — Явная точка отсчета (по умолчанию `,c.jsx(n.code,{children:`new Date()`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`}),` (например, `,c.jsx(n.code,{children:`'2 часа назад'`}),`, `,c.jsx(n.code,{children:`'через 3 дня'`}),`)`]}),`
`,c.jsx(n.h3,{id:`relativelimit`,children:c.jsx(n.code,{children:`relativeLimit`})}),`
`,c.jsxs(n.p,{children:[`Комбинированный форматер для относительного и абсолютного времени. Если дата находится в пределах определенного лимита (`,c.jsx(n.code,{children:`limit`}),`) дней, возвращается относительное время; в противном случае происходит переключение на стандартный формат абсолютной даты.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`})]}),`
`,c.jsx(n.h2,{id:`сортировка`,children:`Сортировка`}),`
`,c.jsx(n.h3,{id:`sort`,children:c.jsx(n.code,{children:`sort`})}),`
`,c.jsxs(n.p,{children:[`Сортирует массив элементов, используя локаль-зависимое сравнение через `,c.jsx(n.code,{children:`Intl.Collator`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: T[]`}),` — Целевой массив.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`compareFn?`}),` — Опциональная функция трансформации для извлечения ключей сортировки из сложных объектов.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`T[]`}),` — Отсортированный массив.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`intl.sort(['яблоко', 'апельсин', 'банан'])
// ['апельсин', 'банан', 'яблоко']
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};