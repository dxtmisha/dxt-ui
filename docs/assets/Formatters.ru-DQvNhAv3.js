import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/Formatters - Утилита для Форматирования Данных`}),`
`,c.jsx(t.h1,{id:`класс-formatters`,children:`Класс Formatters`}),`
`,c.jsxs(t.p,{children:[`Специализированный класс для форматирования списков данных на основе предоставленной конфигурации. Он служит мостом между необработанными данными и локализованными, удобочитаемыми строками, используя синглтон `,c.jsx(t.code,{children:`GeoIntl`}),` для согласованного форматирования в разных локалях.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Декларативная конфигурация`}),` — Определите правила форматирования один раз и примените их ко всему набору данных.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка нескольких типов`}),` — Встроенная поддержка валют, дат, имен, чисел, множественного числа и единиц измерения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Пользовательские трансформации`}),` — Возможность предоставления собственных функций для уникальных нужд форматирования.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Типизация`}),` — Полная поддержка TypeScript для элементов, параметров и результирующих отформатированных списков.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическая генерация ключей`}),` — Автоматически добавляет отформатированные значения к элементам с суффиксом `,c.jsx(t.code,{children:`Format`}),` (например, `,c.jsx(t.code,{children:`price`}),` становится `,c.jsx(t.code,{children:`priceFormat`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(t.code,{children:`Formatters(options, list)`}),`.`]}),`
`,c.jsx(t.h3,{id:`ограничения-дженериков-generic-constraints`,children:`Ограничения дженериков (Generic Constraints)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Options extends FormattersOptionsList`}),` — тип параметров форматирования.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`List extends FormattersListProp`}),` — тип входных данных (массив или один элемент).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Item extends FormattersItemProp<List>`}),` — тип одного элемента в списке.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: Options`}),` — параметры форматирования для каждого столбца/свойства.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list?: List`}),` — начальный список данных для форматирования.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Formatters } from '@dxtmisha/functional-basic'

// 1. Определение параметров форматирования
const options = {
  price: { 
    type: 'currency', 
    options: { currencyPropName: 'currency' } 
  },
  created: { 
    type: 'date', 
    options: { type: 'datetime' } 
  },
  user: {
    type: 'name',
    options: { lastPropName: 'surname', firstPropName: 'name' }
  }
}

// 2. Исходные данные
const data = [
  {
    price: 100,
    currency: 'RUB',
    created: '2024-03-07T12:00:00',
    name: 'Иван',
    surname: 'Иванов'
  }
]

// 3. Инициализация
const formatter = new Formatters(options, data)
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`обработка`,children:`Обработка`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`to(): FormattersReturn<List, Options>`}),` — Для массива возвращает новый массив, для одного элемента — новый объект. Если входные данные не заданы, возвращает `,c.jsx(t.code,{children:`undefined`}),`. Для пустого массива возвращает `,c.jsx(t.code,{children:`[]`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`настройка`,children:`Настройка`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setList(list?: List): this`}),` — Обновляет данные для форматирования. Поддерживает чейнинг.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`информация`,children:`Информация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — Проверяет, установлены ли данные для обработки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isArray(): boolean`}),` — Являются ли текущие данные массивом.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`length(): number`}),` — Возвращает количество записей в списке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList(): FormattersList<Item>`}),` — Возвращает текущий список в виде массива.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getOptions(): Options`}),` — Возвращает текущую конфигурацию форматирования.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы-и-параметры-форматирования`,children:`Типы и параметры форматирования`}),`
`,c.jsxs(t.p,{children:[`Конфигурация `,c.jsx(t.code,{children:`FormattersOptionsList`}),` — это словарь, где ключи соответствуют именам свойств в данных (поддерживается точечная нотация `,c.jsx(t.code,{children:`path.to.prop`}),`), а значения — объекту `,c.jsx(t.code,{children:`FormattersOptionsItem`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Перед добавлением суффикса `,c.jsx(t.code,{children:`Format`}),` имя поля преобразуется через `,c.jsx(t.code,{children:`toCamelCase`}),`. Например, из `,c.jsx(t.code,{children:`created_at`}),` получается `,c.jsx(t.code,{children:`createdAtFormat`}),`. Тип `,c.jsx(t.code,{children:`FormattersKey`}),` учитывает только точки как разделители, поэтому TypeScript выводит для этого поля `,c.jsx(t.code,{children:`created_atFormat`}),`.`]}),`
`,c.jsxs(t.h3,{id:`общая-структура-formattersoptionsitem`,children:[`Общая структура `,c.jsx(t.code,{children:`FormattersOptionsItem`})]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: FormattersType`}),` — Тип форматировщика.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`transformation?: (value, item, options) => string`}),` — Кастомная функция преобразования.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: Options`}),` — Объект параметров, структура которого зависит от выбранного `,c.jsx(t.code,{children:`type`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`подробное-описание-типов`,children:`Подробное описание типов`}),`
`,c.jsxs(t.h4,{id:`1-валюта-currency`,children:[`1. Валюта (`,c.jsx(t.code,{children:`currency`}),`)`]}),`
`,c.jsx(t.p,{children:`Используется для локализованного отображения денежных значений.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`currencyPropName?: string`}),` — Имя свойства в элементе, из которого берется код валюты (по умолчанию `,c.jsx(t.code,{children:`currency`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: string | Intl.NumberFormatOptions`}),` — Можно передать фиксированный код (например, `,c.jsx(t.code,{children:`'USD'`}),`) или объект настроек `,c.jsx(t.code,{children:`Intl.NumberFormat`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`numberOnly?: boolean`}),` — Если `,c.jsx(t.code,{children:`true`}),`, возвращает только отформатированное число без символа валюты.`]}),`
`]}),`
`,c.jsxs(t.h4,{id:`2-дата-date`,children:[`2. Дата (`,c.jsx(t.code,{children:`date`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Форматирование дат и времени через `,c.jsx(t.code,{children:`GeoIntl`}),`.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: GeoDate`}),` — Предустановленный формат:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`full`}),` — Полная дата и время.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`datetime`}),` — Дата и время (без секунд).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`date`}),` — Только дата.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`time`}),` — Только время.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`year-month`}),`, `,c.jsx(t.code,{children:`year`}),`, `,c.jsx(t.code,{children:`month`}),`, `,c.jsx(t.code,{children:`day`}),`, `,c.jsx(t.code,{children:`day-month`}),`, `,c.jsx(t.code,{children:`hour-minute`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: Intl.DateTimeFormatOptions`}),` — Стандартные параметры `,c.jsx(t.code,{children:`Intl`}),` (например, `,c.jsx(t.code,{children:`month: 'long'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hour24?: boolean`}),` — Если `,c.jsx(t.code,{children:`true`}),`, принудительно включает 24-часовой режим.`]}),`
`]}),`
`,c.jsxs(t.h4,{id:`3-имя-name`,children:[`3. Имя (`,c.jsx(t.code,{children:`name`}),`)`]}),`
`,c.jsx(t.p,{children:`Склеивает ФИО в правильном порядке.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lastPropName?: string`}),` — Поле для фамилии (по умолчанию `,c.jsx(t.code,{children:`lastName`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`firstPropName?: string`}),` — Поле для имени (по умолчанию `,c.jsx(t.code,{children:`firstName`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`surname?: string`}),` — Поле для отчества (по умолчанию `,c.jsx(t.code,{children:`surname`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`short?: boolean`}),` — Если `,c.jsx(t.code,{children:`true`}),`, выводит фамилию и инициалы (например, «Иванов И. И.»).`]}),`
`]}),`
`,c.jsxs(t.h4,{id:`4-число-number`,children:[`4. Число (`,c.jsx(t.code,{children:`number`}),`)`]}),`
`,c.jsx(t.p,{children:`Обычное форматирование чисел с разделением разрядов.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: Intl.NumberFormatOptions`}),` — Параметры `,c.jsx(t.code,{children:`Intl`}),` (количество знаков после запятой, стиль и т.д.).`]}),`
`]}),`
`,c.jsxs(t.h4,{id:`5-множественное-число-plural`,children:[`5. Множественное число (`,c.jsx(t.code,{children:`plural`}),`)`]}),`
`,c.jsx(t.p,{children:`Выбор правильной формы слова в зависимости от числа.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`words: string`}),` — Формы слова через разделитель `,c.jsx(t.code,{children:`|`}),`.`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Для русского: `,c.jsx(t.code,{children:`"яблоко|яблока|яблок"`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Для английского: `,c.jsx(t.code,{children:`"apple|apples"`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: Intl.PluralRulesOptions`}),` — Настройки правил плюрализации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`optionsNumber?: Intl.NumberFormatOptions`}),` — Настройки форматирования самого числа, которое выводится перед словом.`]}),`
`]}),`
`,c.jsxs(t.h4,{id:`6-единица-измерения-unit`,children:[`6. Единица измерения (`,c.jsx(t.code,{children:`unit`}),`)`]}),`
`,c.jsx(t.p,{children:`Добавление единиц измерения (км, кг, л).`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`unit: string | Intl.NumberFormatOptions`}),` — Код единицы измерения (например, `,c.jsx(t.code,{children:`'kilometer'`}),`, `,c.jsx(t.code,{children:`'kilogram'`}),`, `,c.jsx(t.code,{children:`'liter'`}),`) или объект параметров `,c.jsx(t.code,{children:`Intl.NumberFormatOptions`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.h3,{id:`использование-точечной-нотации-dot-notation`,children:`Использование точечной нотации (Dot Notation)`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const options = {
  'user.profile.age': { type: 'number' }
}
const data = { user: { profile: { age: 25 } } }
const formatter = new Formatters(options, data)

const result = formatter.to()
// result.userProfileAgeFormat === "25"
`})}),`
`,c.jsx(t.h3,{id:`кастомная-трансформация`,children:`Кастомная трансформация`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const options = {
  status: {
    // Пользовательская функция имеет приоритет над type
    transformation: (value, item) => {
       return value === 'active' ? \`✅ \${item.name} в сети\` : '❌ Оффлайн'
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};