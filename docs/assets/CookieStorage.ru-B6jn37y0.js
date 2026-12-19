import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/CookieStorage - Хранилище Cookie`}),`
`,c.jsx(n.h1,{id:`класс-cookiestorage`,children:`Класс CookieStorage`}),`
`,c.jsx(n.p,{children:`Класс для управления хранением cookie с поддержкой пользовательских слушателей. Предоставляет низкоуровневый интерфейс для работы с cookie в различных окружениях (DOM, SSR) с автоматическим парсингом типов и безопасной обработкой данных.`}),`
`,c.jsxs(n.p,{children:[`Включает тесную интеграцию с `,c.jsx(n.code,{children:`CookieBlock`}),` для контроля доступа и поддерживает декодирование URL-encoded значений.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Гибкое хранение`}),` — поддержка памяти процесса и внешних механизмов хранения через слушатели`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическое преобразование`}),` — интеллектуальное преобразование строковых значений в соответствующие типы данных`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция с блокировкой`}),` — уважает глобальную блокировку записи через `,c.jsx(n.code,{children:`CookieBlock`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасность окружения`}),` — автоматическое определение DOM окружения и адаптация поведения`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`URL-декодирование`}),` — автоматическое декодирование имен и значений при чтении из DOM`]}),`
`]}),`
`,c.jsx(n.h2,{id:`статические-методы`,children:`Статические методы`}),`
`,c.jsx(n.h3,{id:`действие`,children:`Действие`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsx(n.p,{children:`Получает значение cookie по имени с автоматическим преобразованием типов. Если значение не существует и указано значение по умолчанию, оно будет установлено и сохранено.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — имя cookie`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: T | (() => T)`}),` — значение по умолчанию или функция, возвращающая значение`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CookieOptions`}),` — дополнительные параметры cookie при сохранении значения по умолчанию`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`T | undefined`}),` — преобразованное значение cookie или значение по умолчанию`]}),`
`,c.jsx(n.h4,{id:`set`,children:c.jsx(n.code,{children:`set`})}),`
`,c.jsxs(n.p,{children:[`Сохраняет значение cookie с указанными параметрами и автоматическим обновлением в памяти и DOM. Если активна блокировка через `,c.jsx(n.code,{children:`CookieBlock`}),`, значение сохраняется только в памяти.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — имя cookie`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: T | (() => T)`}),` — значение или функция, возвращающая значение`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CookieOptions`}),` — дополнительные параметры cookie`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`T`}),` — сохраненное значение`]}),`
`,c.jsx(n.h4,{id:`remove`,children:c.jsx(n.code,{children:`remove`})}),`
`,c.jsxs(n.p,{children:[`Удаляет cookie, устанавливая пустое значение и отрицательный срок действия. Эквивалентно вызову `,c.jsx(n.code,{children:`set(name, '', { age: -1 })`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — имя cookie`]}),`
`]}),`
`,c.jsx(n.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(getListener?, getListenerRaw?, setListener?)`}),` — Инициализирует хранилище с пользовательскими слушателями для чтения и записи данных. Слушатель записи `,c.jsx(n.code,{children:`setListener`}),` принимает 4 аргумента: `,c.jsx(n.code,{children:`(key, value, cookie, options)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset()`}),` — Сбрасывает хранилище, очищая все элементы в памяти и удаляя слушатели`]}),`
`]}),`
`,c.jsx(n.h3,{id:`вспомогательные`,children:`Вспомогательные`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`update()`}),` — Обновляет данные в памяти, парся значения из `,c.jsx(n.code,{children:`document.cookie`})]}),`
`]}),`
`,c.jsxs(n.p,{children:[`При чтении `,c.jsx(n.code,{children:`document.cookie`}),` или заголовка `,c.jsx(n.code,{children:`Cookie`}),` в SSR парсер сохраняет первое непустое значение для каждого декодированного имени.`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`cookieoptions`,children:c.jsx(n.code,{children:`CookieOptions`})}),`
`,c.jsx(n.p,{children:`Объект конфигурации для параметров cookie:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`age?: number`}),` — время жизни в секундах (атрибут max-age)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sameSite?: 'strict' | 'lax' | 'none'`}),` — политика SameSite (при `,c.jsx(n.code,{children:`'none'`}),` атрибут `,c.jsx(n.code,{children:`Secure`}),` добавляется автоматически по стандарту RFC 6265bis)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path?: string`}),` — путь для cookie (по умолчанию `,c.jsx(n.code,{children:`/`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`domain?: string`}),` — домен для cookie`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`secure?: boolean`}),` — если true, добавляет атрибут Secure (автоматически включается при `,c.jsx(n.code,{children:`sameSite: 'none'`}),` или `,c.jsx(n.code,{children:`partitioned: true`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`httpOnly?: boolean`}),` — если true, добавляет атрибут HttpOnly (только для серверных слушателей)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`partitioned?: boolean`}),` — если true, добавляет атрибут Partitioned (CHIPS)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`arguments?: string[] | Record<string, unknown>`}),` — дополнительные директивы для строки cookie`]}),`
`]}),`
`,c.jsx(n.h2,{id:`встроенное-преобразование-типов`,children:`Встроенное преобразование типов`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`CookieStorage`}),` автоматически преобразует строковые значения при чтении:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'undefined'`}),` → `,c.jsx(n.code,{children:`undefined`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'null'`}),` → `,c.jsx(n.code,{children:`null`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'true'`}),` → `,c.jsx(n.code,{children:`true`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'false'`}),` → `,c.jsx(n.code,{children:`false`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'123'`}),` → `,c.jsx(n.code,{children:`123`}),` (число)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'{"key":"value"}'`}),` → `,c.jsx(n.code,{children:`{key: 'value'}`}),` (объект JSON)`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.h3,{id:`базовое-использование`,children:`Базовое использование`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CookieStorage } from '@dxtmisha/functional-basic'

// Получение значения с дефолтным значением
const theme = CookieStorage.get<string>('theme', 'dark')

// Сохранение значения
CookieStorage.set('user', 'john', {
  age: 3600,
  sameSite: 'lax'
})

// Удаление
CookieStorage.remove('user')
`})}),`
`,c.jsx(n.h3,{id:`инициализация-с-внешним-хранилищем`,children:`Инициализация с внешним хранилищем`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CookieStorage } from '@dxtmisha/functional-basic'

CookieStorage.init(
  (key) => myStorage.get(key),
  undefined,
  (key, value, cookie, options) => {
    // cookie - это уже отформатированная строка типа "key=value; max-age=..."
    myStorage.set(key, value, cookie, options)
  }
)
`})}),`
`,c.jsx(n.h3,{id:`инициализация-для-ssr-raw`,children:`Инициализация для SSR (Raw)`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CookieStorage } from '@dxtmisha/functional-basic'

// Для SSR получаем все куки в виде сырой строки
CookieStorage.init(
  undefined,
  () => request.headers.cookie
)
`})}),`
`,c.jsx(n.h3,{id:`обновление-и-сброс`,children:`Обновление и сброс`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CookieStorage } from '@dxtmisha/functional-basic'

// Обновить данные в памяти из document.cookie
// Полезно, когда куки были установлены внешне
CookieStorage.update()

// Сбросить хранилище (очистить слушатели и данные в памяти)
// Полезно для тестирования или очистки
CookieStorage.reset()
`})}),`
`,c.jsx(n.h3,{id:`полный-рабочий-процесс`,children:`Полный рабочий процесс`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CookieStorage } from '@dxtmisha/functional-basic'

// Инициализация с пользовательским хранилищем
CookieStorage.init(
  (key) => redis.get(key),
  undefined,
  (key, value, cookie, options) => redis.set(key, value, cookie, options)
)

// Установка значения с параметрами
CookieStorage.set('user', 'john', {
  age: 3600,           // 1 час
  sameSite: 'lax',     // Политика SameSite
  path: '/',           // Путь
  secure: true,        // Только HTTPS
  httpOnly: true,      // Защита от XSS (для SSR)
  arguments: ['Priority=High'] // Дополнительные директивы
})

// Получение значения с преобразованием типа
const user = CookieStorage.get<string>('user')

// Обновление из внешнего источника
CookieStorage.update()

// Очистка
CookieStorage.remove('user')
CookieStorage.reset()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};