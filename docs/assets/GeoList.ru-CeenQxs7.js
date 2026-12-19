import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/GeoList - Глобальный список географических стран`}),`
`,c.jsx(n.h1,{id:`класс-geolist`,children:`Класс GeoList`}),`
`,c.jsxs(n.p,{children:[`Статический класс для хранения, управления и запроса глобального репозитория стран и локалей. Поддерживает абсолютную глубокую копию географической базы данных `,c.jsx(n.code,{children:`@dxtmisha/media`}),`, разделяемую между всеми запросами в SSR, предотвращая мутации исходных объектов и предоставляя высокопроизводительные методы поиска.`]}),`
`,c.jsx(n.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Абсолютная глубокая копия`}),` — при первом обращении создается полностью изолированный глубокий клон через `,c.jsx(n.code,{children:`copyObject(geo)`}),`, защищающий исходные данные медиа-библиотеки от нежелательных мутаций.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Общее статическое хранилище`}),` — единый список для всех запросов в SSR и всех экземпляров `,c.jsx(n.code,{children:`GeoInstance`}),`, исключающий дублирование памяти.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Быстрый поиск`}),` — оптимизированные методы поиска по коду страны (`,c.jsx(n.code,{children:`getByCountry`}),`), коду языка (`,c.jsx(n.code,{children:`getByLanguage`}),`) и полному коду локали (`,c.jsx(n.code,{children:`getByCodeFull`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Динамическое расширение`}),` — добавление новых стран или переопределение существующих параметров с автоматическим глубоким слиянием конфигураций единиц измерения (`,c.jsx(n.code,{children:`unit`}),`) через `,c.jsx(n.code,{children:`add()`}),` и `,c.jsx(n.code,{children:`addList()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сброс окружения`}),` — метод `,c.jsx(n.code,{children:`reset()`}),` для сброса состояния и кэша при тестировании или перезапуске окружения.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`базовое-использование`,children:`Базовое использование`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { GeoList } from '@dxtmisha/functional-basic'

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
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): GeoItem[]`}),` — Возвращает глобальный список стран, создавая абсолютную глубокую копию при первом обращении.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByCodeFull(code?: string): GeoItem | undefined`}),` — Находит данные страны по комбинированному коду локали (например, `,c.jsx(n.code,{children:`'en-US'`}),` или `,c.jsx(n.code,{children:`'RU-ru'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByCountry(country?: string): GeoItem | undefined`}),` — Находит данные страны по коду ISO 3166-1 или альтернативным псевдонимам.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByLanguage(language?: string): GeoItem | undefined`}),` — Находит данные страны по коду языка ISO 639-1 или альтернативным псевдонимам.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(country: string, item?: Partial<GeoItem>): GeoItem`}),` — Добавляет или обновляет данные страны в глобальном списке, возвращая результирующий объект.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addList(list?: Record<string, Partial<GeoItem>>): void`}),` — Добавляет или обновляет конфигурации нескольких стран.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): void`}),` — Сбрасывает кэшированный список, возвращая его к исходному состоянию при следующем доступе.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};