import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/CookieStorage - Хранилище Cookie`}),`
`,c.jsx(t.h1,{id:`класс-cookiestorage`,children:`Класс CookieStorage`}),`
`,c.jsx(t.p,{children:`Класс для управления хранением cookie с поддержкой пользовательских слушателей. Предоставляет низкоуровневый интерфейс для работы с cookie в различных окружениях (DOM, SSR) с автоматическим парсингом типов и безопасной обработкой данных.`}),`
`,c.jsxs(t.p,{children:[`Включает тесную интеграцию с `,c.jsx(t.code,{children:`CookieBlock`}),` для контроля доступа и поддерживает декодирование URL-encoded значений.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Гибкое хранение`}),` — поддержка памяти процесса и внешних механизмов хранения через слушатели`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое преобразование`}),` — интеллектуальное преобразование строковых значений в соответствующие типы данных`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция с блокировкой`}),` — уважает глобальную блокировку записи через `,c.jsx(t.code,{children:`CookieBlock`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасность окружения`}),` — автоматическое определение DOM окружения и адаптация поведения`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`URL-декодирование`}),` — автоматическое декодирование имен и значений при чтении из DOM`]}),`
`]}),`
`,c.jsx(t.h2,{id:`статические-методы`,children:`Статические методы`}),`
`,c.jsx(t.h3,{id:`действие`,children:`Действие`}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsx(t.p,{children:`Получает значение cookie по имени с автоматическим преобразованием типов. Если значение не существует и указано значение по умолчанию, оно будет установлено и сохранено.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — имя cookie`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue?: T | (() => T)`}),` — значение по умолчанию или функция, возвращающая значение`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CookieOptions`}),` — дополнительные параметры cookie при сохранении значения по умолчанию`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`T | undefined`}),` — преобразованное значение cookie или значение по умолчанию`]}),`
`,c.jsx(t.h4,{id:`set`,children:c.jsx(t.code,{children:`set`})}),`
`,c.jsxs(t.p,{children:[`Сохраняет значение cookie с указанными параметрами и автоматическим обновлением в памяти и DOM. Если активна блокировка через `,c.jsx(t.code,{children:`CookieBlock`}),`, значение сохраняется только в памяти.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — имя cookie`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: T | (() => T)`}),` — значение или функция, возвращающая значение`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CookieOptions`}),` — дополнительные параметры cookie`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`T`}),` — сохраненное значение`]}),`
`,c.jsx(t.h4,{id:`remove`,children:c.jsx(t.code,{children:`remove`})}),`
`,c.jsxs(t.p,{children:[`Удаляет cookie, устанавливая пустое значение и отрицательный срок действия. Эквивалентно вызову `,c.jsx(t.code,{children:`set(name, '', { age: -1 })`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — имя cookie`]}),`
`]}),`
`,c.jsx(t.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(getListener?, getListenerRaw?, setListener?)`}),` — Инициализирует хранилище с пользовательскими слушателями для чтения и записи данных. Слушатель записи `,c.jsx(t.code,{children:`setListener`}),` принимает 4 аргумента: `,c.jsx(t.code,{children:`(key, value, cookie, options)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset()`}),` — Сбрасывает хранилище, очищая все элементы в памяти и удаляя слушатели`]}),`
`]}),`
`,c.jsx(t.h3,{id:`вспомогательные`,children:`Вспомогательные`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`update()`}),` — Обновляет данные в памяти, парся значения из `,c.jsx(t.code,{children:`document.cookie`})]}),`
`]}),`
`,c.jsxs(t.p,{children:[`При чтении `,c.jsx(t.code,{children:`document.cookie`}),` или заголовка `,c.jsx(t.code,{children:`Cookie`}),` в SSR парсер сохраняет первое непустое значение для каждого декодированного имени.`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`cookieoptions`,children:c.jsx(t.code,{children:`CookieOptions`})}),`
`,c.jsx(t.p,{children:`Объект конфигурации для параметров cookie:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`age?: number`}),` — время жизни в секундах (атрибут max-age)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sameSite?: 'strict' | 'lax' | 'none'`}),` — политика SameSite (при `,c.jsx(t.code,{children:`'none'`}),` атрибут `,c.jsx(t.code,{children:`Secure`}),` добавляется автоматически по стандарту RFC 6265bis)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path?: string`}),` — путь для cookie (по умолчанию `,c.jsx(t.code,{children:`/`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`domain?: string`}),` — домен для cookie`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`secure?: boolean`}),` — если true, добавляет атрибут Secure (автоматически включается при `,c.jsx(t.code,{children:`sameSite: 'none'`}),` или `,c.jsx(t.code,{children:`partitioned: true`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`httpOnly?: boolean`}),` — если true, добавляет атрибут HttpOnly (только для серверных слушателей)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`partitioned?: boolean`}),` — если true, добавляет атрибут Partitioned (CHIPS)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`arguments?: string[] | Record<string, unknown>`}),` — дополнительные директивы для строки cookie`]}),`
`]}),`
`,c.jsx(t.h2,{id:`встроенное-преобразование-типов`,children:`Встроенное преобразование типов`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`CookieStorage`}),` автоматически преобразует строковые значения при чтении:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'undefined'`}),` → `,c.jsx(t.code,{children:`undefined`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'null'`}),` → `,c.jsx(t.code,{children:`null`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'true'`}),` → `,c.jsx(t.code,{children:`true`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'false'`}),` → `,c.jsx(t.code,{children:`false`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'123'`}),` → `,c.jsx(t.code,{children:`123`}),` (число)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'{"key":"value"}'`}),` → `,c.jsx(t.code,{children:`{key: 'value'}`}),` (объект JSON)`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.h3,{id:`базовое-использование`,children:`Базовое использование`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CookieStorage } from '@dxtmisha/functional-basic'

// Получение значения с дефолтным значением
const theme = CookieStorage.get<string, string>('theme', 'dark')

// Сохранение значения
CookieStorage.set('user', 'john', {
  age: 3600,
  sameSite: 'lax'
})

// Удаление
CookieStorage.remove('user')
`})}),`
`,c.jsx(t.h3,{id:`инициализация-с-внешним-хранилищем`,children:`Инициализация с внешним хранилищем`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CookieStorage } from '@dxtmisha/functional-basic'

CookieStorage.init(
  (key) => myStorage.get(key),
  undefined,
  (key, value, cookie, options) => {
    // cookie - это уже отформатированная строка типа "key=value; max-age=..."
    myStorage.set(key, value, cookie, options)
  }
)
`})}),`
`,c.jsx(t.h3,{id:`инициализация-для-ssr-raw`,children:`Инициализация для SSR (Raw)`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CookieStorage } from '@dxtmisha/functional-basic'

// Для SSR получаем все куки в виде сырой строки
CookieStorage.init(
  undefined,
  () => request.headers.cookie
)
`})}),`
`,c.jsx(t.h3,{id:`обновление-и-сброс`,children:`Обновление и сброс`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CookieStorage } from '@dxtmisha/functional-basic'

// Обновить данные в памяти из document.cookie
// Полезно, когда куки были установлены внешне
CookieStorage.update()

// Сбросить хранилище (очистить слушатели и данные в памяти)
// Полезно для тестирования или очистки
CookieStorage.reset()
`})}),`
`,c.jsx(t.h3,{id:`полный-рабочий-процесс`,children:`Полный рабочий процесс`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CookieStorage } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};