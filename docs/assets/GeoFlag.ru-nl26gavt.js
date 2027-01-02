import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/GeoFlag - Флаги Стран`}),`
`,c.jsx(t.h1,{id:`класс-geoflag`,children:`Класс GeoFlag`}),`
`,c.jsxs(t.p,{children:[`Класс для работы с флагами стран и географической информацией. Он предоставляет удобный интерфейс для получения иконок флагов, локализованных названий стран и языков. Использует синглтоны `,c.jsx(t.code,{children:`Geo`}),` и `,c.jsx(t.code,{children:`GeoIntl`}),` для корректного разрешения данных в зависимости от текущей локали.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Словарь флагов`}),` — встроенный статический список `,c.jsx(t.code,{children:`flags`}),`, связывающий коды ISO 3166-1 alpha-2 с именами иконок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Локализованные данные`}),` — автоматический перевод названий стран и языков на язык текущего интерфейса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Национальная поддержка`}),` — возможность получения названий стран на их «родном» языке (например, «Япония» и «日本» одновременно).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Масштабируемость`}),` — поддержка фильтрации и получения полных списков для селекторов стран.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для создания экземпляра используйте конструктор `,c.jsx(t.code,{children:`GeoFlag(code)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: string`}),` — код страны или локали (например, `,c.jsx(t.code,{children:`'RU'`}),`, `,c.jsx(t.code,{children:`'en-US'`}),`). Если не указан, используется текущая локаль из системы `,c.jsx(t.code,{children:`Geo`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoFlag } from '@dxtmisha/functional-basic'

// С текущей локалью
const flag = new GeoFlag()

// Для конкретной страны
const ruFlag = new GeoFlag('ru-RU')
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`получение-данных`,children:`Получение данных`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(code?: string): GeoFlagItem | undefined`}),` — Возвращает полный объект данных о стране.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCode(): string`}),` — Возвращает текущий код страны или локали экземпляра.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFlag(code?: string): string | undefined`}),` — Возвращает только идентификатор иконки флага (например, `,c.jsx(t.code,{children:`'f-ru'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLanguage(code?: string): GeoFlagItem | undefined`}),` — Возвращает информацию о языке и его флаге (где `,c.jsx(t.code,{children:`label`}),` и `,c.jsx(t.code,{children:`value`}),` соответствуют языку).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`списки`,children:`Списки`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList(codes?: readonly string[], sort: boolean = true): GeoFlagItem[]`}),` — Возвращает массив данных о странах. По умолчанию сортирует по алфавиту.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getListLanguage(codes?: readonly string[], sort: boolean = true): GeoFlagItem[]`}),` — Возвращает список уникальных языков без дубликатов. По умолчанию сортирует по алфавиту.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getNational(codes?: readonly string[], sort: boolean = true): GeoFlagNational[]`}),` — Возвращает список стран с национальными названиями. По умолчанию сортирует по алфавиту.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getNationalLanguage(codes?: readonly string[], sort: boolean = true): GeoFlagNational[]`}),` — Возвращает список языков с их национальными названиями. По умолчанию сортирует по алфавиту.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`настройка`,children:`Настройка`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCode(code: string): this`}),` — Изменяет базовую локаль для текущего экземпляра.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы-работы-со-списками`,children:`Методы работы со списками`}),`
`,c.jsxs(t.p,{children:[`Если в переданном списке `,c.jsx(t.code,{children:`codes`}),` есть неизвестный код, методы списков подставляют первую страну из справочника `,c.jsx(t.code,{children:`Geo`}),`. В текущем справочнике `,c.jsx(t.code,{children:`getNational(['FR', 'ZZ'])`}),` возвращает Францию и США. В списках языков используется язык подставленной страны с обычным удалением дубликатов.`]}),`
`,c.jsx(t.p,{children:`Основное различие между методами заключается в языке, на котором возвращаются названия стран и языков:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`getList`})}),` — возвращает названия только на том языке, который установлен в экземпляре класса (например, всё на русском).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`getNational`})}),` — возвращает названия на языке вашего интерфейса + добавляет оригинальные названия на языке самой страны (например, «Япония» и «日本»).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`пример-разницы-в-результате`,children:`Пример разницы в результате:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const geo = new GeoFlag('ru-RU') // Установлен русский язык

// 1. getList возвращает только перевод
const list = geo.getList(['JP']) 
/* 
[{ country: 'Япония', ... }] 
*/

// 2. getNational возвращает перевод + оригинальное название
const national = geo.getNational(['JP']) 
/* 
[{ 
  country: 'Япония', 
  nationalCountry: '日本', 
  ... 
}] 
*/
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`geoflagitem`,children:c.jsx(t.code,{children:`GeoFlagItem`})}),`
`,c.jsx(t.p,{children:`Базовый объект информации о флаге.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`country`}),`: string — Локализованное название страны.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`countryCode`}),`: string — Код страны (ISO alpha-2).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`language`}),`: string — Локализованное название языка.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`languageCode`}),`: string — Код языка (ISO 639-1).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`standard`}),`: string — Полный стандарт локали (например, `,c.jsx(t.code,{children:`ru-RU`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`icon`}),`: string | undefined — Имя иконки флага (префикс `,c.jsx(t.code,{children:`f-`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`label`}),`: string — Метка для отображения (по умолчанию совпадает с `,c.jsx(t.code,{children:`country`}),` или `,c.jsx(t.code,{children:`language`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value`}),`: string — Значение для выбора (код страны или код языка).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`phoneCode`}),`: string | undefined — Телефонный код страны (например, `,c.jsx(t.code,{children:`+1`}),`, `,c.jsx(t.code,{children:`+7`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`geoflagnational`,children:c.jsx(t.code,{children:`GeoFlagNational`})}),`
`,c.jsxs(t.p,{children:[`Расширяет `,c.jsx(t.code,{children:`GeoFlagItem`}),` дополнительными полями:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nationalCountry`}),`: string — Название страны на её родном языке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nationalLanguage`}),`: string — Название языка на родном языке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`description`}),`: string — Краткое описание (дублирует `,c.jsx(t.code,{children:`nationalCountry`}),` в `,c.jsx(t.code,{children:`getNational`}),` или `,c.jsx(t.code,{children:`nationalLanguage`}),` в `,c.jsx(t.code,{children:`getNationalLanguage`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.h3,{id:`список-популярных-стран-с-национальными-именами`,children:`Список популярных стран с национальными именами`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const geo = new GeoFlag('ru-RU')
const list = geo.getNational(['RU', 'CN', 'JP'])

/* 
Результат:
[
  { 
    country: 'Россия', 
    nationalCountry: 'Россия', 
    icon: 'f-ru', 
    ... 
  },
  { 
    country: 'Китай', 
    nationalCountry: '中国', 
    icon: 'f-cn', 
    ... 
  },
  { 
    country: 'Япония', 
    nationalCountry: '日本', 
    icon: 'f-jp', 
    ... 
  }
]
*/
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};