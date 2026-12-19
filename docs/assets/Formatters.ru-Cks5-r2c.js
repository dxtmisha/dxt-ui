import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/Formatters - Утилита для Форматирования Данных`}),`
`,c.jsx(n.h1,{id:`класс-formatters`,children:`Класс Formatters`}),`
`,c.jsxs(n.p,{children:[`Специализированный класс для форматирования списков данных на основе предоставленной конфигурации. Он служит мостом между необработанными данными и локализованными, удобочитаемыми строками, используя синглтон `,c.jsx(n.code,{children:`GeoIntl`}),` для согласованного форматирования в разных локалях.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Декларативная конфигурация`}),` — Определите правила форматирования один раз и примените их ко всему набору данных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка нескольких типов`}),` — Встроенная поддержка валют, дат, имен, чисел, множественного числа и единиц измерения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Пользовательские трансформации`}),` — Возможность предоставления собственных функций для уникальных нужд форматирования.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Типизация`}),` — Полная поддержка TypeScript для элементов, параметров и результирующих отформатированных списков.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическая генерация ключей`}),` — Автоматически добавляет отформатированные значения к элементам с суффиксом `,c.jsx(n.code,{children:`Format`}),` (например, `,c.jsx(n.code,{children:`price`}),` становится `,c.jsx(n.code,{children:`priceFormat`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(n.code,{children:`Formatters(options, list)`}),`.`]}),`
`,c.jsx(n.h3,{id:`ограничения-дженериков-generic-constraints`,children:`Ограничения дженериков (Generic Constraints)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Options extends FormattersOptionsList`}),` — тип параметров форматирования.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`List extends FormattersListProp`}),` — тип входных данных (массив или один элемент).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Item extends FormattersItemProp<List>`}),` — тип одного элемента в списке.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: Options`}),` — параметры форматирования для каждого столбца/свойства.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list?: List`}),` — начальный список данных для форматирования.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Formatters } from '@dxtmisha/functional-basic'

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
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`обработка`,children:`Обработка`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`to(): FormattersReturn<List, Options>`}),` — Для массива возвращает новый массив, для одного элемента — новый объект. Если входные данные не заданы, возвращает `,c.jsx(n.code,{children:`undefined`}),`. Для пустого массива возвращает `,c.jsx(n.code,{children:`[]`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`настройка`,children:`Настройка`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setList(list?: List): this`}),` — Обновляет данные для форматирования. Поддерживает чейнинг.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`информация`,children:`Информация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — Проверяет, установлены ли данные для обработки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isArray(): boolean`}),` — Являются ли текущие данные массивом.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`length(): number`}),` — Возвращает количество записей в списке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList(): FormattersList<Item>`}),` — Возвращает текущий список в виде массива.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOptions(): Options`}),` — Возвращает текущую конфигурацию форматирования.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы-и-параметры-форматирования`,children:`Типы и параметры форматирования`}),`
`,c.jsxs(n.p,{children:[`Конфигурация `,c.jsx(n.code,{children:`FormattersOptionsList`}),` — это словарь, где ключи соответствуют именам свойств в данных (поддерживается точечная нотация `,c.jsx(n.code,{children:`path.to.prop`}),`), а значения — объекту `,c.jsx(n.code,{children:`FormattersOptionsItem`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Перед добавлением суффикса `,c.jsx(n.code,{children:`Format`}),` имя поля преобразуется через `,c.jsx(n.code,{children:`toCamelCase`}),`. Например, из `,c.jsx(n.code,{children:`created_at`}),` получается `,c.jsx(n.code,{children:`createdAtFormat`}),`. Тип `,c.jsx(n.code,{children:`FormattersKey`}),` учитывает только точки как разделители, поэтому TypeScript выводит для этого поля `,c.jsx(n.code,{children:`created_atFormat`}),`.`]}),`
`,c.jsxs(n.h3,{id:`общая-структура-formattersoptionsitem`,children:[`Общая структура `,c.jsx(n.code,{children:`FormattersOptionsItem`})]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: FormattersType`}),` — Тип форматировщика.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`transformation?: (value, item, options) => string`}),` — Кастомная функция преобразования.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: Options`}),` — Объект параметров, структура которого зависит от выбранного `,c.jsx(n.code,{children:`type`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`подробное-описание-типов`,children:`Подробное описание типов`}),`
`,c.jsxs(n.h4,{id:`1-валюта-currency`,children:[`1. Валюта (`,c.jsx(n.code,{children:`currency`}),`)`]}),`
`,c.jsx(n.p,{children:`Используется для локализованного отображения денежных значений.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`currencyPropName?: string`}),` — Имя свойства в элементе, из которого берется код валюты (по умолчанию `,c.jsx(n.code,{children:`currency`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: string | Intl.NumberFormatOptions`}),` — Можно передать фиксированный код (например, `,c.jsx(n.code,{children:`'USD'`}),`) или объект настроек `,c.jsx(n.code,{children:`Intl.NumberFormat`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`numberOnly?: boolean`}),` — Если `,c.jsx(n.code,{children:`true`}),`, возвращает только отформатированное число без символа валюты.`]}),`
`]}),`
`,c.jsxs(n.h4,{id:`2-дата-date`,children:[`2. Дата (`,c.jsx(n.code,{children:`date`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Форматирование дат и времени через `,c.jsx(n.code,{children:`GeoIntl`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: GeoDate`}),` — Предустановленный формат:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`full`}),` — Полная дата и время.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`datetime`}),` — Дата и время (без секунд).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`date`}),` — Только дата.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`time`}),` — Только время.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`year-month`}),`, `,c.jsx(n.code,{children:`year`}),`, `,c.jsx(n.code,{children:`month`}),`, `,c.jsx(n.code,{children:`day`}),`, `,c.jsx(n.code,{children:`day-month`}),`, `,c.jsx(n.code,{children:`hour-minute`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: Intl.DateTimeFormatOptions`}),` — Стандартные параметры `,c.jsx(n.code,{children:`Intl`}),` (например, `,c.jsx(n.code,{children:`month: 'long'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hour24?: boolean`}),` — Если `,c.jsx(n.code,{children:`true`}),`, принудительно включает 24-часовой режим.`]}),`
`]}),`
`,c.jsxs(n.h4,{id:`3-имя-name`,children:[`3. Имя (`,c.jsx(n.code,{children:`name`}),`)`]}),`
`,c.jsx(n.p,{children:`Склеивает ФИО в правильном порядке.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lastPropName?: string`}),` — Поле для фамилии (по умолчанию `,c.jsx(n.code,{children:`lastName`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`firstPropName?: string`}),` — Поле для имени (по умолчанию `,c.jsx(n.code,{children:`firstName`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`surname?: string`}),` — Поле для отчества (по умолчанию `,c.jsx(n.code,{children:`surname`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`short?: boolean`}),` — Если `,c.jsx(n.code,{children:`true`}),`, выводит фамилию и инициалы (например, «Иванов И. И.»).`]}),`
`]}),`
`,c.jsxs(n.h4,{id:`4-число-number`,children:[`4. Число (`,c.jsx(n.code,{children:`number`}),`)`]}),`
`,c.jsx(n.p,{children:`Обычное форматирование чисел с разделением разрядов.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: Intl.NumberFormatOptions`}),` — Параметры `,c.jsx(n.code,{children:`Intl`}),` (количество знаков после запятой, стиль и т.д.).`]}),`
`]}),`
`,c.jsxs(n.h4,{id:`5-множественное-число-plural`,children:[`5. Множественное число (`,c.jsx(n.code,{children:`plural`}),`)`]}),`
`,c.jsx(n.p,{children:`Выбор правильной формы слова в зависимости от числа.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`words: string`}),` — Формы слова через разделитель `,c.jsx(n.code,{children:`|`}),`.`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Для русского: `,c.jsx(n.code,{children:`"яблоко|яблока|яблок"`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Для английского: `,c.jsx(n.code,{children:`"apple|apples"`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: Intl.PluralRulesOptions`}),` — Настройки правил плюрализации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`optionsNumber?: Intl.NumberFormatOptions`}),` — Настройки форматирования самого числа, которое выводится перед словом.`]}),`
`]}),`
`,c.jsxs(n.h4,{id:`6-единица-измерения-unit`,children:[`6. Единица измерения (`,c.jsx(n.code,{children:`unit`}),`)`]}),`
`,c.jsx(n.p,{children:`Добавление единиц измерения (км, кг, л).`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unit: string | Intl.NumberFormatOptions`}),` — Код единицы измерения (например, `,c.jsx(n.code,{children:`'kilometer'`}),`, `,c.jsx(n.code,{children:`'kilogram'`}),`, `,c.jsx(n.code,{children:`'liter'`}),`) или объект параметров `,c.jsx(n.code,{children:`Intl.NumberFormatOptions`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.h3,{id:`использование-точечной-нотации-dot-notation`,children:`Использование точечной нотации (Dot Notation)`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const options = {
  'user.profile.age': { type: 'number' }
}
const data = { user: { profile: { age: 25 } } }
const formatter = new Formatters(options, data)

const result = formatter.to()
// result.userProfileAgeFormat === "25"
`})}),`
`,c.jsx(n.h3,{id:`кастомная-трансформация`,children:`Кастомная трансформация`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const options = {
  status: {
    // Пользовательская функция имеет приоритет над type
    transformation: (value, item) => {
       return value === 'active' ? \`✅ \${item.name} в сети\` : '❌ Оффлайн'
    }
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};