import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/Icons - Управление Иконками`}),`
`,c.jsx(t.h1,{id:`класс-icons`,children:`Класс Icons`}),`
`,c.jsx(t.p,{children:`Статический класс для управления реестром иконок приложения. Предоставляет механизм регистрации, ленивой загрузки и получения SVG-иконок.`}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасный реестр`}),` — Использует изолированный объект `,c.jsx(t.code,{children:`Object.create(null)`}),` для хранения иконок без конфликтов со свойствами прототипа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ленивая загрузка`}),` — Метод `,c.jsx(t.code,{children:`addLoad`}),` регистрирует иконку как «загружается»; `,c.jsx(t.code,{children:`get`}),` будет ждать ее появления.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Гибкие типы`}),` — Иконка может быть строкой, `,c.jsx(t.code,{children:`Promise`}),` или функцией, возвращающей `,c.jsx(t.code,{children:`Promise`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматический URL`}),` — Иконки с префиксом `,c.jsx(t.code,{children:`@`}),` разворачиваются в полный URL на основе базового `,c.jsx(t.code,{children:`url`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Класс является статическим и не требует создания экземпляра. Базовый URL настраивается через `,c.jsx(t.code,{children:`setUrl`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Icons } from '@dxtmisha/functional-basic'

// Изменить базовый путь к иконкам
Icons.setUrl('/assets/svg/')
`})}),`
`,c.jsxs(t.p,{children:[`Асинхронный загрузчик может вернуть строку или модуль с `,c.jsx(t.code,{children:`default: string`}),`, в том числе результат `,c.jsx(t.code,{children:`import()`}),`. `,c.jsx(t.code,{children:`get()`}),` извлекает строку и кеширует её. При ошибке загрузчика или другом результате возвращается `,c.jsx(t.code,{children:`''`}),` с уведомлением `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`icons`}),` / `,c.jsx(t.code,{children:`error`}),` или `,c.jsx(t.code,{children:`icons`}),` / `,c.jsx(t.code,{children:`invalid`}),`).`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`регистрация-иконок`,children:`Регистрация иконок`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(index: string, file: IconsItem): void`}),` — Регистрирует иконку по имени. `,c.jsx(t.code,{children:`file`}),` может быть строкой-путем, `,c.jsx(t.code,{children:`Promise`}),` или фабричной функцией.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addLoad(index: string): void`}),` — Помечает иконку как «в процессе загрузки» (маркер `,c.jsx(t.code,{children:`--LOAD--`}),`). `,c.jsx(t.code,{children:`get`}),` будет ожидать её появления.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addGlobal(index: string, file: string): void`}),` — Регистрирует иконку с глобальным URL (базовый URL + `,c.jsx(t.code,{children:`file`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addByList(list: Record<string, IconsItem>): void`}),` — Массово регистрирует иконки из объекта.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`получение-иконок`,children:`Получение иконок`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(index: string): boolean`}),` — Проверяет, зарегистрирована ли иконка.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`async get(index: string, url?: string, wait?: number): Promise<string>`}),` — Возвращает содержимое или путь к иконке по имени. Если иконка помечена как «загружается», ожидает её появления (с таймаутом по умолчанию 3 мин).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getAsync(index: string, url?: string): string`}),` — Синхронно возвращает иконку, если она уже загружена и является строкой (иначе `,c.jsx(t.code,{children:`''`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getNameList(): string[]`}),` — Возвращает список имен всех зарегистрированных иконок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getUrlGlobal(): string`}),` — Возвращает текущий базовый URL иконок.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setUrl(url: string): void`}),` — Изменяет базовый путь для хранения иконок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setConfig(config: IconsConfig): void`}),` — Обновляет конфигурацию иконок (URL и/или список иконок).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): void`}),` — Сбрасывает реестр иконок и восстанавливает базовый URL по умолчанию (`,c.jsx(t.code,{children:`'/icons/'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`система-загрузки`,children:`Система загрузки`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`Icons`}),` поддерживает механизм асинхронного ожидания. Это позволяет запрашивать иконку до того, как она будет фактически загружена или зарегистрирована в системе.`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Регистрация ожидания`}),`: С помощью метода `,c.jsx(t.code,{children:`addLoad(name)`}),` иконка помечается специальным маркером `,c.jsx(t.code,{children:`--LOAD--`}),`. Это указывает системе, что иконка появится позже.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Процесс ожидания`}),`: Если вызвать `,c.jsx(t.code,{children:`get(name)`}),` для иконки, которая находится в состоянии загрузки, метод не вернет ошибку, а перейдет в режим ожидания. Он будет проверять реестр каждые 120 мс.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Завершение загрузки`}),`: Как только иконка будет добавлена через `,c.jsx(t.code,{children:`add(name, ...)`}),`, все ожидающие вызовы `,c.jsx(t.code,{children:`get`}),` автоматически разрешатся и вернут содержимое этой иконки.`]}),`
`]}),`
`,c.jsx(t.p,{children:`Этот механизм критически важен для распределенных систем, где компоненты могут запрашивать ресурсы до завершения инициализации медиа-базы.`}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`iconsitem`,children:c.jsx(t.code,{children:`IconsItem`})}),`
`,c.jsx(t.p,{children:`Определение иконки. Может быть:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string`}),` — Прямой контент SVG или путь к файлу SVG.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Promise<string | { default: string }>`}),` — Promise, который разрешается в контент SVG (полезно для динамических импортов).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`() => Promise<string | { default: string }>`}),` — Фабричная функция, возвращающая Promise (полезно для ленивой загрузки по требованию).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`iconsconfig`,children:c.jsx(t.code,{children:`IconsConfig`})}),`
`,c.jsxs(t.p,{children:[`Объект конфигурации для метода `,c.jsx(t.code,{children:`setConfig`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url?: string`}),` — Базовый URL для хранения иконок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list?: Record<string, IconsItem>`}),` — Список иконок для регистрации.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.h3,{id:`регистрация-и-использование-иконок`,children:`Регистрация и использование иконок`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Icons } from '@dxtmisha/functional-basic'

// Регистрация в виде строки
Icons.add('arrow', '<svg>...</svg>')

// Регистрация через Promise (динамический импорт)
Icons.add('user', import('./icons/user.svg'))

// Регистрация через фабричную функцию
Icons.add('star', () => import('./icons/star.svg'))

// Получение
const svgContent = await Icons.get('arrow')

// Групповая конфигурация через setConfig
Icons.setConfig({
  url: '/custom-icons/',
  list: {
    check: '<svg>...</svg>',
    error: () => import('./icons/error.svg')
  }
})
`})}),`
`,c.jsx(t.h3,{id:`массовая-регистрация`,children:`Массовая регистрация`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`Icons.addByList({
  home: '<svg>...</svg>',
  search: () => import('./icons/search.svg'),
  bell: import('./icons/bell.svg')
})
`})}),`
`,c.jsx(t.h3,{id:`отложенная-загрузка`,children:`Отложенная загрузка`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Пометка как загружаемой
Icons.addLoad('dynamic-icon')

// Загрузка и регистрация позже
fetch('/api/icons/dynamic').then(res => res.text()).then(svg => {
  Icons.add('dynamic-icon', svg)
})

// get() будет ждать, пока иконка появится в реестре
const svg = await Icons.get('dynamic-icon')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};