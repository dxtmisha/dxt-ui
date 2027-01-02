import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/GeoInstance - Экземпляр Географических Данных`}),`
`,c.jsx(t.h1,{id:`класс-geoinstance`,children:`Класс GeoInstance`}),`
`,c.jsxs(t.p,{children:[`Класс для работы с географическими данными на уровне экземпляра. Он отвечает за обработку кодов языков (ISO 639-1), стран (ISO 3166-1 alpha-2), временных зон и локализации. В отличие от статического класса `,c.jsx(t.code,{children:`Geo`}),`, `,c.jsx(t.code,{children:`GeoInstance`}),` позволяет создавать независимые объекты со своим состоянием, что особенно важно для изоляции запросов в SSR или в приложениях с несколькими контекстами локализации.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Объектно-ориентированность`}),` — позволяет создавать несколько экземпляров с разными конфигурациями.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое определение`}),` — интеллектуально определяет локаль через хранилище или настройки окружения при инициализации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция с медиа-базой`}),` — предоставляет доступ к полной базе данных стран и языков из библиотеки `,c.jsx(t.code,{children:`@dxtmisha/media`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Динамическое управление временем`}),` — установка и получение смещения часового пояса на уровне конкретного экземпляра.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`базовое-использование`,children:`Базовое использование`}),`
`,c.jsx(t.p,{children:`Вы можете создать новый экземпляр класса для управления специфическим географическим контекстом.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoInstance } from '@dxtmisha/functional-basic'

const geo = new GeoInstance()

// Получаем текущий код языка
console.log(geo.getLanguage()) // например, 'ru'

// Устанавливаем новую локаль для этого экземпляра
geo.set('en-US')

// Получаем форматированную временную зону
console.log(geo.getTimezoneFormat()) // например, '+03:00'
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`информация`,children:`Информация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): GeoItemFull`}),` — Возвращает полный объект данных о текущей стране и языке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(): GeoItemFull`}),` — `,c.jsxs(t.em,{children:[`(Устарело: используйте `,c.jsx(t.code,{children:`get()`}),`)`]}),` Возвращает текущий объект данных `,c.jsx(t.code,{children:`GeoItemFull`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCountry(): string`}),` — Возвращает нормализованный 2-буквенный код текущей страны (в верхнем регистре).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLanguage(): string`}),` — Возвращает нормализованный код текущего языка (в нижнем регистре).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStandard(): string`}),` — Возвращает каноническую строку локали на основе текущих настроек (например, `,c.jsx(t.code,{children:`'en-VN'`}),`, `,c.jsx(t.code,{children:`'ru-BY'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocation(): string`}),` — Возвращает текущую установленную локацию в виде «сырой» строки (например, `,c.jsx(t.code,{children:`'ru-BY_BY'`}),`, `,c.jsx(t.code,{children:`'us-US'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocationCountry(): string`}),` — Возвращает сырой код страны, извлеченный напрямую из строки локации (например, `,c.jsx(t.code,{children:`'BY_BY'`}),`, `,c.jsx(t.code,{children:`'QQ'`}),` или `,c.jsx(t.code,{children:`''`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocationLanguage(): string`}),` — Возвращает сырой код языка, извлеченный напрямую из строки локации (например, `,c.jsx(t.code,{children:`'us'`}),`, `,c.jsx(t.code,{children:`'qq'`}),` или `,c.jsx(t.code,{children:`''`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFirstDay(): string`}),` — Возвращает код первого дня недели для текущей локали (например, `,c.jsx(t.code,{children:`'Mo'`}),`, `,c.jsx(t.code,{children:`'Su'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTimezone(): number`}),` — Возвращает смещение часового пояса в минутах.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTimezoneFormat(configuredOnly?: boolean): string`}),` — Возвращает смещение часового пояса в строковом формате (например, `,c.jsx(t.code,{children:`'+03:00'`}),`). При `,c.jsx(t.code,{children:`configuredOnly = true`}),` возвращает `,c.jsx(t.code,{children:`''`}),`, если смещение не задано явно.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`выбор`,children:`Выбор`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList(): GeoItem[]`}),` — Возвращает полный список доступных стран и языков.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByCode(code?: string): GeoItemFull`}),` — Находит полные гео-данные по коду (приоритет: полное совпадение `,c.jsx(t.code,{children:`язык-страна`}),` -> страна -> язык -> первый элемент `,c.jsx(t.code,{children:`GeoList`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByCodeFull(code?: string): GeoItem | undefined`}),` — Ищет точное совпадение по полному коду локали (например, `,c.jsx(t.code,{children:`'ru-RU'`}),`, `,c.jsx(t.code,{children:`'RU-ru'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByCountry(country?: string): GeoItem | undefined`}),` — Ищет данные страны по основному или альтернативному коду страны.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByLanguage(language?: string): GeoItem | undefined`}),` — Ищет данные страны по основному или альтернативному коду языка.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`find(code?: string): GeoItemFull`}),` — `,c.jsxs(t.em,{children:[`(Устарело: используйте `,c.jsx(t.code,{children:`getByCode()`}),`)`]}),` Алиас для метода `,c.jsx(t.code,{children:`getByCode`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(code?: string, save?: boolean): this`}),` — Устанавливает локацию для текущего экземпляра, опционально сохраняет ее в хранилище и куки и возвращает текущий экземпляр.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTimezone(timezone: number): this`}),` — Устанавливает смещение часового пояса в минутах и возвращает текущий экземпляр.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setValueDefault(code?: string | (() => string | undefined)): this`}),` — Устанавливает значение или функцию вычисления кода локации по умолчанию и возвращает текущий экземпляр.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(country: string, item?: Partial<GeoItem>): this`}),` — Добавляет новую страну или объединяет данные с существующей страной в `,c.jsx(t.code,{children:`GeoList`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addList(list?: Record<string, Partial<GeoItem>>): this`}),` — Добавляет или обновляет несколько стран в `,c.jsx(t.code,{children:`GeoList`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`вспомогательные-методы`,children:`Вспомогательные методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toStandard(item?: GeoItem, language?: string, raw?: boolean): string`}),` — Формирует стандартную строку `,c.jsx(t.code,{children:`'язык-страна'`}),` из объекта `,c.jsx(t.code,{children:`GeoItem`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`климат-и-сезоны`,children:`Климат и сезоны`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSouthernHemisphere(): boolean`}),` — Проверяет, находится ли текущая страна в Южном полушарии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getClimate(): GeoClimate`}),` — Возвращает климатический пояс текущей страны.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getHemisphere(): GeoHemisphere`}),` — Возвращает полушарие (`,c.jsx(t.code,{children:`'north'`}),` или `,c.jsx(t.code,{children:`'south'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getRegion(): GeoRegion`}),` — Возвращает географический регион мира.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSeason(date?: Date): GeoSeason`}),` — Возвращает метеорологический сезон (в Южном полушарии — инверсный).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTimeOfDay(date?: Date): GeoTimeOfDay`}),` — Возвращает время суток (`,c.jsx(t.code,{children:`'morning'`}),`, `,c.jsx(t.code,{children:`'day'`}),`, `,c.jsx(t.code,{children:`'evening'`}),`, `,c.jsx(t.code,{children:`'night'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.h3,{id:`изолированные-контексты`,children:`Изолированные контексты`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoInstance } from '@dxtmisha/functional-basic'

const geoRU = new GeoInstance()
geoRU.set('ru-RU')

const geoEN = new GeoInstance()
geoEN.set('en-US')

console.log(geoRU.getLanguage()) // 'ru'
console.log(geoEN.getLanguage()) // 'en'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};