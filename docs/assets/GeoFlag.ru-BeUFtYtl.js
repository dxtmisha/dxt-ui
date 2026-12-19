import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/GeoFlag - Флаги Стран`}),`
`,c.jsx(n.h1,{id:`класс-geoflag`,children:`Класс GeoFlag`}),`
`,c.jsxs(n.p,{children:[`Класс для работы с флагами стран и географической информацией. Он предоставляет удобный интерфейс для получения иконок флагов, локализованных названий стран и языков. Использует синглтоны `,c.jsx(n.code,{children:`Geo`}),` и `,c.jsx(n.code,{children:`GeoIntl`}),` для корректного разрешения данных в зависимости от текущей локали.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Словарь флагов`}),` — встроенный статический список `,c.jsx(n.code,{children:`flags`}),`, связывающий коды ISO 3166-1 alpha-2 с именами иконок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Локализованные данные`}),` — автоматический перевод названий стран и языков на язык текущего интерфейса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Национальная поддержка`}),` — возможность получения названий стран на их «родном» языке (например, «Япония» и «日本» одновременно).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Масштабируемость`}),` — поддержка фильтрации и получения полных списков для селекторов стран.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для создания экземпляра используйте конструктор `,c.jsx(n.code,{children:`GeoFlag(code)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: string`}),` — код страны или локали (например, `,c.jsx(n.code,{children:`'RU'`}),`, `,c.jsx(n.code,{children:`'en-US'`}),`). Если не указан, используется текущая локаль из системы `,c.jsx(n.code,{children:`Geo`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { GeoFlag } from '@dxtmisha/functional-basic'

// С текущей локалью
const flag = new GeoFlag()

// Для конкретной страны
const ruFlag = new GeoFlag('ru-RU')
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`получение-данных`,children:`Получение данных`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(code?: string): GeoFlagItem | undefined`}),` — Возвращает полный объект данных о стране.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCode(): string`}),` — Возвращает текущий код страны или локали экземпляра.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFlag(code?: string): string | undefined`}),` — Возвращает только идентификатор иконки флага (например, `,c.jsx(n.code,{children:`'f-ru'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLanguage(code?: string): GeoFlagItem | undefined`}),` — Возвращает информацию о языке и его флаге (где `,c.jsx(n.code,{children:`label`}),` и `,c.jsx(n.code,{children:`value`}),` соответствуют языку).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`списки`,children:`Списки`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList(codes?: readonly string[], sort: boolean = true): GeoFlagItem[]`}),` — Возвращает массив данных о странах. По умолчанию сортирует по алфавиту.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getListLanguage(codes?: readonly string[], sort: boolean = true): GeoFlagItem[]`}),` — Возвращает список уникальных языков без дубликатов. По умолчанию сортирует по алфавиту.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getNational(codes?: readonly string[], sort: boolean = true): GeoFlagNational[]`}),` — Возвращает список стран с национальными названиями. По умолчанию сортирует по алфавиту.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getNationalLanguage(codes?: readonly string[], sort: boolean = true): GeoFlagNational[]`}),` — Возвращает список языков с их национальными названиями. По умолчанию сортирует по алфавиту.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`настройка`,children:`Настройка`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCode(code: string): this`}),` — Изменяет базовую локаль для текущего экземпляра.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы-работы-со-списками`,children:`Методы работы со списками`}),`
`,c.jsxs(n.p,{children:[`Если в переданном списке `,c.jsx(n.code,{children:`codes`}),` есть неизвестный код, методы списков подставляют первую страну из справочника `,c.jsx(n.code,{children:`Geo`}),`. В текущем справочнике `,c.jsx(n.code,{children:`getNational(['FR', 'ZZ'])`}),` возвращает Францию и США. В списках языков используется язык подставленной страны с обычным удалением дубликатов.`]}),`
`,c.jsx(n.p,{children:`Основное различие между методами заключается в языке, на котором возвращаются названия стран и языков:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`getList`})}),` — возвращает названия только на том языке, который установлен в экземпляре класса (например, всё на русском).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`getNational`})}),` — возвращает названия на языке вашего интерфейса + добавляет оригинальные названия на языке самой страны (например, «Япония» и «日本»).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`пример-разницы-в-результате`,children:`Пример разницы в результате:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const geo = new GeoFlag('ru-RU') // Установлен русский язык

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
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`geoflagitem`,children:c.jsx(n.code,{children:`GeoFlagItem`})}),`
`,c.jsx(n.p,{children:`Базовый объект информации о флаге.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`country`}),`: string — Локализованное название страны.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`countryCode`}),`: string — Код страны (ISO alpha-2).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`language`}),`: string — Локализованное название языка.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`languageCode`}),`: string — Код языка (ISO 639-1).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`standard`}),`: string — Полный стандарт локали (например, `,c.jsx(n.code,{children:`ru-RU`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icon`}),`: string | undefined — Имя иконки флага (префикс `,c.jsx(n.code,{children:`f-`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`label`}),`: string — Метка для отображения (по умолчанию совпадает с `,c.jsx(n.code,{children:`country`}),` или `,c.jsx(n.code,{children:`language`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value`}),`: string — Значение для выбора (код страны или код языка).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`phoneCode`}),`: string | undefined — Телефонный код страны (например, `,c.jsx(n.code,{children:`+1`}),`, `,c.jsx(n.code,{children:`+7`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`geoflagnational`,children:c.jsx(n.code,{children:`GeoFlagNational`})}),`
`,c.jsxs(n.p,{children:[`Расширяет `,c.jsx(n.code,{children:`GeoFlagItem`}),` дополнительными полями:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nationalCountry`}),`: string — Название страны на её родном языке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nationalLanguage`}),`: string — Название языка на родном языке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`description`}),`: string — Краткое описание (дублирует `,c.jsx(n.code,{children:`nationalCountry`}),` в `,c.jsx(n.code,{children:`getNational`}),` или `,c.jsx(n.code,{children:`nationalLanguage`}),` в `,c.jsx(n.code,{children:`getNationalLanguage`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.h3,{id:`список-популярных-стран-с-национальными-именами`,children:`Список популярных стран с национальными именами`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const geo = new GeoFlag('ru-RU')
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};