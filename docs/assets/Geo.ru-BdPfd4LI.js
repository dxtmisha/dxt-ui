import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/Geo - Глобальные Географические Данные`}),`
`,c.jsx(t.h1,{id:`класс-geo`,children:`Класс Geo`}),`
`,c.jsx(t.p,{children:`Статический служебный класс для централизованного управления географическими данными приложения. Он отвечает за работу с кодами языков (ISO 639-1), стран (ISO 3166-1 alpha-2), временными зонами и локализацией. Класс автоматически определяет настройки окружения и обеспечивает их согласованное использование во всей системе.`}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое определение`}),` — интеллектуально определяет локаль через хранилище или настройки окружения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Персистентность`}),` — использует `,c.jsx(t.code,{children:`DataStorage`}),` для сохранения и восстановления предпочтений пользователя.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция с медиа-базой`}),` — предоставляет доступ к базе данных стран и языков из библиотеки `,c.jsx(t.code,{children:`@dxtmisha/media`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Глобальное управление временем`}),` — централизованная установка и получение смещения часового пояса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Статический доступ`}),` — удобный глобальный интерфейс без необходимости ручного создания экземпляров.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`базовое-использование`,children:`Базовое использование`}),`
`,c.jsx(t.p,{children:`Поскольку класс статический, его методы можно вызывать напрямую.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Geo } from '@dxtmisha/functional-basic'

// Получаем текущий код языка
console.log(Geo.getLanguage()) // например, 'ru'

// Устанавливаем новую локаль и сохраняем её
Geo.set('en-US', true)

// Получаем форматированную временную зону
console.log(Geo.getTimezoneFormat()) // например, '+03:00'
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`общая-информация`,children:`Общая информация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): GeoItemFull`}),` — Возвращает полный объект данных о текущей стране и языке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCountry(): string`}),` — Возвращает 2-буквенный код текущей страны (в верхнем регистре).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLanguage(): string`}),` — Возвращает 2-буквенный код текущего языка (в нижнем регистре).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStandard(): string`}),` — Возвращает комбинированную строку локали (например, `,c.jsx(t.code,{children:`'ru-RU'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFirstDay(): string`}),` — Возвращает код первого дня недели для текущей локали (`,c.jsx(t.code,{children:`'Mo'`}),`, `,c.jsx(t.code,{children:`'Su'`}),` и т.д.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocation(): string`}),` — Возвращает текущую установленную локаль в виде строки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocationCountry(): string`}),` — Возвращает код страны, извлеченный из текущей строки локации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocationLanguage(): string`}),` — Возвращает код языка, извлеченный из текущей строки локации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getObject(): GeoInstance`}),` — Возвращает изолированный в рамках запроса экземпляр `,c.jsx(t.code,{children:`GeoInstance`}),` из `,c.jsx(t.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(): GeoItemFull`}),` — Возвращает копию объекта текущих настроек с учетом языка.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTimezone(): number`}),` — Возвращает смещение часового пояса в минутах.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTimezoneFormat(configuredOnly?: boolean): string`}),` — Возвращает смещение часового пояса в строковом формате (например, `,c.jsx(t.code,{children:`'+03:00'`}),`). При `,c.jsx(t.code,{children:`configuredOnly = true`}),` возвращает `,c.jsx(t.code,{children:`''`}),`, если смещение не задано явно.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`списки-и-поиск`,children:`Списки и поиск`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList(): GeoItem[]`}),` — Возвращает полный список доступных стран и языков из медиа-базы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByCode(code?: string): GeoItemFull`}),` — Ищет данные по коду языка или страны (с поддержкой фоллбэков).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByCodeFull(code: string): GeoItem | undefined`}),` — Ищет точное совпадение по полному коду локали (язык-страна).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByCountry(country: string): GeoItem | undefined`}),` — Ищет данные по коду или альтернативному названию страны.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByLanguage(language: string): GeoItem | undefined`}),` — Ищет данные по коду языка.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`find(code: string): GeoItemFull`}),` — Алиас для метода `,c.jsx(t.code,{children:`getByCode`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`изменение-данных-сеттеры`,children:`Изменение данных (Сеттеры)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(code: string, save?: boolean): void`}),` — Глобально устанавливает текущую локаль. Если `,c.jsx(t.code,{children:`save`}),` равен `,c.jsx(t.code,{children:`true`}),`, сохраняет выбор в `,c.jsx(t.code,{children:`localStorage`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTimezone(timezone: number): void`}),` — Устанавливает кастомное смещение часового пояса в минутах.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setValueDefault(code?: string | (() => string | undefined)): void`}),` — Устанавливает значение по умолчанию или функцию-провайдер для кода страны/локали.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`управление-базой-стран`,children:`Управление базой стран`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(country: string, item?: Partial<GeoItem>): GeoInstance`}),` — Добавляет или объединяет гео-данные для указанной страны.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addList(list?: Record<string, Partial<GeoItem>>): GeoInstance`}),` — Добавляет или объединяет гео-данные для списка стран.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`утилиты`,children:`Утилиты`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toStandard(item: GeoItem): string`}),` — Статический метод для формирования стандартной строки `,c.jsx(t.code,{children:`'язык-страна'`}),` из объекта `,c.jsx(t.code,{children:`GeoItem`}),`.`]}),`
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
`,c.jsx(t.h3,{id:`ручная-установка-локали-при-запуске-приложения`,children:`Ручная установка локали при запуске приложения`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Geo } from '@dxtmisha/functional-basic'

// Предположим, мы получили настройки пользователя из API
const userLocale = 'vi-VN'

Geo.set(userLocale)
console.log(Geo.getCountry()) // 'VN'
`})}),`
`,c.jsx(t.h3,{id:`работа-с-временными-зонами`,children:`Работа с временными зонами`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Установка смещения для Токио (UTC+9)
Geo.setTimezone(-540) // смещение в минутах (9 * 60)

console.log(Geo.getTimezoneFormat()) // '+09:00'
`})}),`
`,c.jsx(t.h3,{id:`получение-списка-стран-для-селектора`,children:`Получение списка стран для селектора`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const countries = Geo.getList().map(item => ({
  value: item.country,
  label: \`\${item.language.toUpperCase()} - \${item.country}\`
}))
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};