import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/Geo - Глобальные Географические Данные`}),`
`,c.jsx(n.h1,{id:`класс-geo`,children:`Класс Geo`}),`
`,c.jsx(n.p,{children:`Статический служебный класс для централизованного управления географическими данными приложения. Он отвечает за работу с кодами языков (ISO 639-1), стран (ISO 3166-1 alpha-2), временными зонами и локализацией. Класс автоматически определяет настройки окружения и обеспечивает их согласованное использование во всей системе.`}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическое определение`}),` — интеллектуально определяет локаль через хранилище или настройки окружения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Персистентность`}),` — использует `,c.jsx(n.code,{children:`DataStorage`}),` для сохранения и восстановления предпочтений пользователя.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция с медиа-базой`}),` — предоставляет доступ к базе данных стран и языков из библиотеки `,c.jsx(n.code,{children:`@dxtmisha/media`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Глобальное управление временем`}),` — централизованная установка и получение смещения часового пояса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Статический доступ`}),` — удобный глобальный интерфейс без необходимости ручного создания экземпляров.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`базовое-использование`,children:`Базовое использование`}),`
`,c.jsx(n.p,{children:`Поскольку класс статический, его методы можно вызывать напрямую.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Geo } from '@dxtmisha/functional-basic'

// Получаем текущий код языка
console.log(Geo.getLanguage()) // например, 'ru'

// Устанавливаем новую локаль и сохраняем её
Geo.set('en-US', true)

// Получаем форматированную временную зону
console.log(Geo.getTimezoneFormat()) // например, '+03:00'
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`общая-информация`,children:`Общая информация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): GeoItemFull`}),` — Возвращает полный объект данных о текущей стране и языке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCountry(): string`}),` — Возвращает 2-буквенный код текущей страны (в верхнем регистре).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLanguage(): string`}),` — Возвращает 2-буквенный код текущего языка (в нижнем регистре).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStandard(): string`}),` — Возвращает комбинированную строку локали (например, `,c.jsx(n.code,{children:`'ru-RU'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFirstDay(): string`}),` — Возвращает код первого дня недели для текущей локали (`,c.jsx(n.code,{children:`'Mo'`}),`, `,c.jsx(n.code,{children:`'Su'`}),` и т.д.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLocation(): string`}),` — Возвращает текущую установленную локаль в виде строки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLocationCountry(): string`}),` — Возвращает код страны, извлеченный из текущей строки локации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLocationLanguage(): string`}),` — Возвращает код языка, извлеченный из текущей строки локации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getObject(): GeoInstance`}),` — Возвращает изолированный в рамках запроса экземпляр `,c.jsx(n.code,{children:`GeoInstance`}),` из `,c.jsx(n.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(): GeoItemFull`}),` — Возвращает копию объекта текущих настроек с учетом языка.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTimezone(): number`}),` — Возвращает смещение часового пояса в минутах.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTimezoneFormat(configuredOnly?: boolean): string`}),` — Возвращает смещение часового пояса в строковом формате (например, `,c.jsx(n.code,{children:`'+03:00'`}),`). При `,c.jsx(n.code,{children:`configuredOnly = true`}),` возвращает `,c.jsx(n.code,{children:`''`}),`, если смещение не задано явно.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`списки-и-поиск`,children:`Списки и поиск`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList(): GeoItem[]`}),` — Возвращает полный список доступных стран и языков из медиа-базы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByCode(code?: string): GeoItemFull`}),` — Ищет данные по коду языка или страны (с поддержкой фоллбэков).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByCodeFull(code: string): GeoItem | undefined`}),` — Ищет точное совпадение по полному коду локали (язык-страна).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByCountry(country: string): GeoItem | undefined`}),` — Ищет данные по коду или альтернативному названию страны.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByLanguage(language: string): GeoItem | undefined`}),` — Ищет данные по коду языка.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`find(code: string): GeoItemFull`}),` — Алиас для метода `,c.jsx(n.code,{children:`getByCode`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`изменение-данных-сеттеры`,children:`Изменение данных (Сеттеры)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(code: string, save?: boolean): void`}),` — Глобально устанавливает текущую локаль. Если `,c.jsx(n.code,{children:`save`}),` равен `,c.jsx(n.code,{children:`true`}),`, сохраняет выбор в `,c.jsx(n.code,{children:`localStorage`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setTimezone(timezone: number): void`}),` — Устанавливает кастомное смещение часового пояса в минутах.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setValueDefault(code?: string | (() => string | undefined)): void`}),` — Устанавливает значение по умолчанию или функцию-провайдер для кода страны/локали.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`управление-базой-стран`,children:`Управление базой стран`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(country: string, item?: Partial<GeoItem>): GeoInstance`}),` — Добавляет или объединяет гео-данные для указанной страны.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addList(list?: Record<string, Partial<GeoItem>>): GeoInstance`}),` — Добавляет или объединяет гео-данные для списка стран.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`утилиты`,children:`Утилиты`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toStandard(item: GeoItem): string`}),` — Статический метод для формирования стандартной строки `,c.jsx(n.code,{children:`'язык-страна'`}),` из объекта `,c.jsx(n.code,{children:`GeoItem`}),`.`]}),`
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
`,c.jsx(n.h3,{id:`ручная-установка-локали-при-запуске-приложения`,children:`Ручная установка локали при запуске приложения`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Geo } from '@dxtmisha/functional-basic'

// Предположим, мы получили настройки пользователя из API
const userLocale = 'vi-VN'

Geo.set(userLocale)
console.log(Geo.getCountry()) // 'VN'
`})}),`
`,c.jsx(n.h3,{id:`работа-с-временными-зонами`,children:`Работа с временными зонами`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// Установка смещения для Токио (UTC+9)
Geo.setTimezone(-540) // смещение в минутах (9 * 60)

console.log(Geo.getTimezoneFormat()) // '+09:00'
`})}),`
`,c.jsx(n.h3,{id:`получение-списка-стран-для-селектора`,children:`Получение списка стран для селектора`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const countries = Geo.getList().map(item => ({
  value: item.country,
  label: \`\${item.language.toUpperCase()} - \${item.country}\`
}))
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};