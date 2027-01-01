import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/GeoList - Глобальный список географических стран`}),`
`,c.jsx(t.h1,{id:`класс-geolist`,children:`Класс GeoList`}),`
`,c.jsxs(t.p,{children:[`Статический класс для хранения, управления и запроса глобального репозитория стран и локалей. Поддерживает абсолютную глубокую копию географической базы данных `,c.jsx(t.code,{children:`@dxtmisha/media`}),`, разделяемую между всеми запросами в SSR, предотвращая мутации исходных объектов и предоставляя высокопроизводительные методы поиска.`]}),`
`,c.jsx(t.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Абсолютная глубокая копия`}),` — при первом обращении создается полностью изолированный глубокий клон через `,c.jsx(t.code,{children:`copyObject(geo)`}),`, защищающий исходные данные медиа-библиотеки от нежелательных мутаций.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Общее статическое хранилище`}),` — единый список для всех запросов в SSR и всех экземпляров `,c.jsx(t.code,{children:`GeoInstance`}),`, исключающий дублирование памяти.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Быстрый поиск`}),` — оптимизированные методы поиска по коду страны (`,c.jsx(t.code,{children:`getByCountry`}),`), коду языка (`,c.jsx(t.code,{children:`getByLanguage`}),`) и полному коду локали (`,c.jsx(t.code,{children:`getByCodeFull`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Динамическое расширение`}),` — добавление новых стран или переопределение существующих параметров с автоматическим глубоким слиянием конфигураций единиц измерения (`,c.jsx(t.code,{children:`unit`}),`) через `,c.jsx(t.code,{children:`add()`}),` и `,c.jsx(t.code,{children:`addList()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сброс окружения`}),` — метод `,c.jsx(t.code,{children:`reset()`}),` для сброса состояния и кэша при тестировании или перезапуске окружения.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`базовое-использование`,children:`Базовое использование`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoList } from '@dxtmisha/functional-basic'

// Получение глобального списка стран
const countries = GeoList.get()

// Поиск страны по основному коду или альтернативным псевдонимам
const us = GeoList.getByCountry('US')
const uk = GeoList.getByCountry('UK') // возвращает GB

// Поиск страны по языку
const french = GeoList.getByLanguage('fr')

// Глобальное добавление или обновление параметров страны
GeoList.add('VN', {
  phoneCode: '84',
  firstDay: 'Mo'
})
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): GeoItem[]`}),` — Возвращает глобальный список стран, создавая абсолютную глубокую копию при первом обращении.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByCodeFull(code?: string): GeoItem | undefined`}),` — Находит данные страны по комбинированному коду локали (например, `,c.jsx(t.code,{children:`'en-US'`}),` или `,c.jsx(t.code,{children:`'RU-ru'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByCountry(country?: string): GeoItem | undefined`}),` — Находит данные страны по коду ISO 3166-1 или альтернативным псевдонимам.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByLanguage(language?: string): GeoItem | undefined`}),` — Находит данные страны по коду языка ISO 639-1 или альтернативным псевдонимам.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(country: string, item?: Partial<GeoItem>): GeoItem`}),` — Добавляет или обновляет данные страны в глобальном списке, возвращая результирующий объект.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addList(list?: Record<string, Partial<GeoItem>>): void`}),` — Добавляет или обновляет конфигурации нескольких стран.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): void`}),` — Сбрасывает кэшированный список, возвращая его к исходному состоянию при следующем доступе.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};