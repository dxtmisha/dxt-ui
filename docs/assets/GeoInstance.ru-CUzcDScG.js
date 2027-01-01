import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/GeoInstance - Экземпляр Географических Данных`}),`
`,c.jsx(n.h1,{id:`класс-geoinstance`,children:`Класс GeoInstance`}),`
`,c.jsxs(n.p,{children:[`Класс для работы с географическими данными на уровне экземпляра. Он отвечает за обработку кодов языков (ISO 639-1), стран (ISO 3166-1 alpha-2), временных зон и локализации. В отличие от статического класса `,c.jsx(n.code,{children:`Geo`}),`, `,c.jsx(n.code,{children:`GeoInstance`}),` позволяет создавать независимые объекты со своим состоянием, что особенно важно для изоляции запросов в SSR или в приложениях с несколькими контекстами локализации.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Объектно-ориентированность`}),` — позволяет создавать несколько экземпляров с разными конфигурациями.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическое определение`}),` — интеллектуально определяет локаль через хранилище или настройки окружения при инициализации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция с медиа-базой`}),` — предоставляет доступ к полной базе данных стран и языков из библиотеки `,c.jsx(n.code,{children:`@dxtmisha/media`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Динамическое управление временем`}),` — установка и получение смещения часового пояса на уровне конкретного экземпляра.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`базовое-использование`,children:`Базовое использование`}),`
`,c.jsx(n.p,{children:`Вы можете создать новый экземпляр класса для управления специфическим географическим контекстом.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { GeoInstance } from '@dxtmisha/functional-basic'

const geo = new GeoInstance()

// Получаем текущий код языка
console.log(geo.getLanguage()) // например, 'ru'

// Устанавливаем новую локаль для этого экземпляра
geo.set('en-US')

// Получаем форматированную временную зону
console.log(geo.getTimezoneFormat()) // например, '+03:00'
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`информация`,children:`Информация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): GeoItemFull`}),` — Возвращает полный объект данных о текущей стране и языке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(): GeoItemFull`}),` — `,c.jsxs(n.em,{children:[`(Устарело: используйте `,c.jsx(n.code,{children:`get()`}),`)`]}),` Возвращает текущий объект данных `,c.jsx(n.code,{children:`GeoItemFull`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCountry(): string`}),` — Возвращает нормализованный 2-буквенный код текущей страны (в верхнем регистре).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLanguage(): string`}),` — Возвращает нормализованный код текущего языка (в нижнем регистре).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStandard(): string`}),` — Возвращает каноническую строку локали на основе текущих настроек (например, `,c.jsx(n.code,{children:`'en-VN'`}),`, `,c.jsx(n.code,{children:`'ru-BY'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLocation(): string`}),` — Возвращает текущую установленную локацию в виде «сырой» строки (например, `,c.jsx(n.code,{children:`'ru-BY_BY'`}),`, `,c.jsx(n.code,{children:`'us-US'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLocationCountry(): string`}),` — Возвращает сырой код страны, извлеченный напрямую из строки локации (например, `,c.jsx(n.code,{children:`'BY_BY'`}),`, `,c.jsx(n.code,{children:`'QQ'`}),` или `,c.jsx(n.code,{children:`''`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLocationLanguage(): string`}),` — Возвращает сырой код языка, извлеченный напрямую из строки локации (например, `,c.jsx(n.code,{children:`'us'`}),`, `,c.jsx(n.code,{children:`'qq'`}),` или `,c.jsx(n.code,{children:`''`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFirstDay(): string`}),` — Возвращает код первого дня недели для текущей локали (например, `,c.jsx(n.code,{children:`'Mo'`}),`, `,c.jsx(n.code,{children:`'Su'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTimezone(): number`}),` — Возвращает смещение часового пояса в минутах.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTimezoneFormat(configuredOnly?: boolean): string`}),` — Возвращает смещение часового пояса в строковом формате (например, `,c.jsx(n.code,{children:`'+03:00'`}),`). При `,c.jsx(n.code,{children:`configuredOnly = true`}),` возвращает `,c.jsx(n.code,{children:`''`}),`, если смещение не задано явно.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`выбор`,children:`Выбор`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList(): GeoItem[]`}),` — Возвращает полный список доступных стран и языков.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByCode(code?: string): GeoItemFull`}),` — Находит полные гео-данные по коду (приоритет: полное совпадение `,c.jsx(n.code,{children:`язык-страна`}),` -> страна -> язык -> первый элемент `,c.jsx(n.code,{children:`GeoList`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByCodeFull(code?: string): GeoItem | undefined`}),` — Ищет точное совпадение по полному коду локали (например, `,c.jsx(n.code,{children:`'ru-RU'`}),`, `,c.jsx(n.code,{children:`'RU-ru'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByCountry(country?: string): GeoItem | undefined`}),` — Ищет данные страны по основному или альтернативному коду страны.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByLanguage(language?: string): GeoItem | undefined`}),` — Ищет данные страны по основному или альтернативному коду языка.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`find(code?: string): GeoItemFull`}),` — `,c.jsxs(n.em,{children:[`(Устарело: используйте `,c.jsx(n.code,{children:`getByCode()`}),`)`]}),` Алиас для метода `,c.jsx(n.code,{children:`getByCode`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(code?: string, save?: boolean): this`}),` — Устанавливает локацию для текущего экземпляра, опционально сохраняет ее в хранилище и куки и возвращает текущий экземпляр.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setTimezone(timezone: number): this`}),` — Устанавливает смещение часового пояса в минутах и возвращает текущий экземпляр.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setValueDefault(code?: string | (() => string | undefined)): this`}),` — Устанавливает значение или функцию вычисления кода локации по умолчанию и возвращает текущий экземпляр.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(country: string, item?: Partial<GeoItem>): this`}),` — Добавляет новую страну или объединяет данные с существующей страной в `,c.jsx(n.code,{children:`GeoList`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addList(list?: Record<string, Partial<GeoItem>>): this`}),` — Добавляет или обновляет несколько стран в `,c.jsx(n.code,{children:`GeoList`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`вспомогательные-методы`,children:`Вспомогательные методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toStandard(item?: GeoItem, language?: string, raw?: boolean): string`}),` — Формирует стандартную строку `,c.jsx(n.code,{children:`'язык-страна'`}),` из объекта `,c.jsx(n.code,{children:`GeoItem`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`климат-и-сезоны`,children:`Климат и сезоны`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSouthernHemisphere(): boolean`}),` — Проверяет, находится ли текущая страна в Южном полушарии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getClimate(): GeoClimate`}),` — Возвращает климатический пояс текущей страны.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getHemisphere(): GeoHemisphere`}),` — Возвращает полушарие (`,c.jsx(n.code,{children:`'north'`}),` или `,c.jsx(n.code,{children:`'south'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getRegion(): GeoRegion`}),` — Возвращает географический регион мира.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSeason(date?: Date): GeoSeason`}),` — Возвращает метеорологический сезон (в Южном полушарии — инверсный).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTimeOfDay(date?: Date): GeoTimeOfDay`}),` — Возвращает время суток (`,c.jsx(n.code,{children:`'morning'`}),`, `,c.jsx(n.code,{children:`'day'`}),`, `,c.jsx(n.code,{children:`'evening'`}),`, `,c.jsx(n.code,{children:`'night'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.h3,{id:`изолированные-контексты`,children:`Изолированные контексты`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { GeoInstance } from '@dxtmisha/functional-basic'

const geoRU = new GeoInstance()
geoRU.set('ru-RU')

const geoEN = new GeoInstance()
geoEN.set('en-US')

console.log(geoRU.getLanguage()) // 'ru'
console.log(geoEN.getLanguage()) // 'en'
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};