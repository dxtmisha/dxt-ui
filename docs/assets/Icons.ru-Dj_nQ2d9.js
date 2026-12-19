import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/Icons - Управление Иконками`}),`
`,c.jsx(n.h1,{id:`класс-icons`,children:`Класс Icons`}),`
`,c.jsx(n.p,{children:`Статический класс для управления реестром иконок приложения. Предоставляет механизм регистрации, ленивой загрузки и получения SVG-иконок.`}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасный реестр`}),` — Использует изолированный объект `,c.jsx(n.code,{children:`Object.create(null)`}),` для хранения иконок без конфликтов со свойствами прототипа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ленивая загрузка`}),` — Метод `,c.jsx(n.code,{children:`addLoad`}),` регистрирует иконку как «загружается»; `,c.jsx(n.code,{children:`get`}),` будет ждать ее появления.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Гибкие типы`}),` — Иконка может быть строкой, `,c.jsx(n.code,{children:`Promise`}),` или функцией, возвращающей `,c.jsx(n.code,{children:`Promise`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматический URL`}),` — Иконки с префиксом `,c.jsx(n.code,{children:`@`}),` разворачиваются в полный URL на основе базового `,c.jsx(n.code,{children:`url`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Класс является статическим и не требует создания экземпляра. Базовый URL настраивается через `,c.jsx(n.code,{children:`setUrl`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Icons } from '@dxtmisha/functional-basic'

// Изменить базовый путь к иконкам
Icons.setUrl('/assets/svg/')
`})}),`
`,c.jsxs(n.p,{children:[`Асинхронный загрузчик может вернуть строку или модуль с `,c.jsx(n.code,{children:`default: string`}),`, в том числе результат `,c.jsx(n.code,{children:`import()`}),`. `,c.jsx(n.code,{children:`get()`}),` извлекает строку и кеширует её. При ошибке загрузчика или другом результате возвращается `,c.jsx(n.code,{children:`''`}),` с уведомлением `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`icons`}),` / `,c.jsx(n.code,{children:`error`}),` или `,c.jsx(n.code,{children:`icons`}),` / `,c.jsx(n.code,{children:`invalid`}),`).`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`регистрация-иконок`,children:`Регистрация иконок`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(index: string, file: IconsItem): void`}),` — Регистрирует иконку по имени. `,c.jsx(n.code,{children:`file`}),` может быть строкой-путем, `,c.jsx(n.code,{children:`Promise`}),` или фабричной функцией.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addLoad(index: string): void`}),` — Помечает иконку как «в процессе загрузки» (маркер `,c.jsx(n.code,{children:`--LOAD--`}),`). `,c.jsx(n.code,{children:`get`}),` будет ожидать её появления.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addGlobal(index: string, file: string): void`}),` — Регистрирует иконку с глобальным URL (базовый URL + `,c.jsx(n.code,{children:`file`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addByList(list: Record<string, IconsItem>): void`}),` — Массово регистрирует иконки из объекта.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`получение-иконок`,children:`Получение иконок`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(index: string): boolean`}),` — Проверяет, зарегистрирована ли иконка.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`async get(index: string, url?: string, wait?: number): Promise<string>`}),` — Возвращает содержимое или путь к иконке по имени. Если иконка помечена как «загружается», ожидает её появления (с таймаутом по умолчанию 3 мин).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAsync(index: string, url?: string): string`}),` — Синхронно возвращает иконку, если она уже загружена и является строкой (иначе `,c.jsx(n.code,{children:`''`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getNameList(): string[]`}),` — Возвращает список имен всех зарегистрированных иконок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getUrlGlobal(): string`}),` — Возвращает текущий базовый URL иконок.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setUrl(url: string): void`}),` — Изменяет базовый путь для хранения иконок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setConfig(config: IconsConfig): void`}),` — Обновляет конфигурацию иконок (URL и/или список иконок).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): void`}),` — Сбрасывает реестр иконок и восстанавливает базовый URL по умолчанию (`,c.jsx(n.code,{children:`'/icons/'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`система-загрузки`,children:`Система загрузки`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`Icons`}),` поддерживает механизм асинхронного ожидания. Это позволяет запрашивать иконку до того, как она будет фактически загружена или зарегистрирована в системе.`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Регистрация ожидания`}),`: С помощью метода `,c.jsx(n.code,{children:`addLoad(name)`}),` иконка помечается специальным маркером `,c.jsx(n.code,{children:`--LOAD--`}),`. Это указывает системе, что иконка появится позже.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Процесс ожидания`}),`: Если вызвать `,c.jsx(n.code,{children:`get(name)`}),` для иконки, которая находится в состоянии загрузки, метод не вернет ошибку, а перейдет в режим ожидания. Он будет проверять реестр каждые 120 мс.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Завершение загрузки`}),`: Как только иконка будет добавлена через `,c.jsx(n.code,{children:`add(name, ...)`}),`, все ожидающие вызовы `,c.jsx(n.code,{children:`get`}),` автоматически разрешатся и вернут содержимое этой иконки.`]}),`
`]}),`
`,c.jsx(n.p,{children:`Этот механизм критически важен для распределенных систем, где компоненты могут запрашивать ресурсы до завершения инициализации медиа-базы.`}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`iconsitem`,children:c.jsx(n.code,{children:`IconsItem`})}),`
`,c.jsx(n.p,{children:`Определение иконки. Может быть:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string`}),` — Прямой контент SVG или путь к файлу SVG.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Promise<string | { default: string }>`}),` — Promise, который разрешается в контент SVG (полезно для динамических импортов).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`() => Promise<string | { default: string }>`}),` — Фабричная функция, возвращающая Promise (полезно для ленивой загрузки по требованию).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`iconsconfig`,children:c.jsx(n.code,{children:`IconsConfig`})}),`
`,c.jsxs(n.p,{children:[`Объект конфигурации для метода `,c.jsx(n.code,{children:`setConfig`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url?: string`}),` — Базовый URL для хранения иконок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list?: Record<string, IconsItem>`}),` — Список иконок для регистрации.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.h3,{id:`регистрация-и-использование-иконок`,children:`Регистрация и использование иконок`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Icons } from '@dxtmisha/functional-basic'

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
`,c.jsx(n.h3,{id:`массовая-регистрация`,children:`Массовая регистрация`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`Icons.addByList({
  home: '<svg>...</svg>',
  search: () => import('./icons/search.svg'),
  bell: import('./icons/bell.svg')
})
`})}),`
`,c.jsx(n.h3,{id:`отложенная-загрузка`,children:`Отложенная загрузка`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// Пометка как загружаемой
Icons.addLoad('dynamic-icon')

// Загрузка и регистрация позже
fetch('/api/icons/dynamic').then(res => res.text()).then(svg => {
  Icons.add('dynamic-icon', svg)
})

// get() будет ждать, пока иконка появится в реестре
const svg = await Icons.get('dynamic-icon')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};