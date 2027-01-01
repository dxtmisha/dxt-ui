import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/Cookie - Управление Cookie`}),`
`,c.jsx(t.h1,{id:`класс-cookie`,children:`Класс Cookie`}),`
`,c.jsxs(t.p,{children:[`Удобная обертка для управления браузерными куки. Автоматически синхронизируется между памятью и API DOM `,c.jsx(t.code,{children:`document.cookie`}),`, позволяя реактивно устанавливать, извлекать и удалять куки с гарантией согласованных значений по умолчанию.`]}),`
`,c.jsxs(t.p,{children:[`Включает тесную интеграцию с `,c.jsx(t.code,{children:`CookieStorage`}),` для низкоуровневого управления и уважает глобальную блокировку через `,c.jsx(t.code,{children:`CookieBlock`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синхронизация с памятью`}),` — поддерживает запись куки в памяти для предотвращения ненужных обращений к DOM`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Понимание окружения`}),` — определяет, выполняется ли код в среде DOM. В SSR или при тестировании элегантно переходит на хранение только в памяти`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Глобальный контроль блокировки`}),` — безопасно интегрируется с `,c.jsx(t.code,{children:`CookieBlock`}),`. Если запись куки глобально отключена, класс уважает это и приостанавливает все изменения в DOM`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Логика по умолчанию`}),` — получение значения может лениво инициализировать его стандартом по умолчанию, если оно еще не существует`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsxs(t.p,{children:[`Экземпляр `,c.jsx(t.code,{children:`Cookie`}),` может быть создан для управления конкретным cookie. Если экземпляр с таким именем уже существует, будет возвращен существующий.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — имя cookie для управления`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`действие`,children:`Действие`}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsx(t.p,{children:`Читает значение cookie. Если значение не существует и передано значение по умолчанию, оно будет сохранено и возвращено. Поддерживает функции для ленивого вычисления значения по умолчанию.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue?: D`}),` — значение по умолчанию или функция, возвращающая значение`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CookieOptions`}),` — параметры cookie (используются при установке значения по умолчанию)`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`CookieGet<T, D>`}),` — значение из куки или заданное по умолчанию`]}),`
`,c.jsx(t.h4,{id:`set`,children:c.jsx(t.code,{children:`set`})}),`
`,c.jsxs(t.p,{children:[`Сохраняет или обновляет значение cookie с указанными параметрами. Поддерживает функции для динамического вычисления значения. Если активна блокировка через `,c.jsx(t.code,{children:`CookieBlock`}),`, значение сохраняется только в памяти.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: T | string | (() => T | string)`}),` — значение для хранения или функция, возвращающая значение`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CookieOptions`}),` — параметры cookie (время жизни, SameSite, дополнительные аргументы)`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.h4,{id:`remove`,children:c.jsx(t.code,{children:`remove`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`remove(options?: CookieOptions)`}),` удаляет cookie. По умолчанию использует параметры текущего экземпляра. Переданные параметры переопределяют сохранённые поля. После перезагрузки передайте исходные `,c.jsx(t.code,{children:`path`}),` и `,c.jsx(t.code,{children:`domain`}),`, если они были заданы.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.h3,{id:`статические-методы`,children:`Статические методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getInstance<T = unknown>(name: string): Cookie<T>`}),` — Возвращает существующий экземпляр или создает новый по имени`]}),`
`]}),`
`,c.jsx(t.h3,{id:`вспомогательные`,children:`Вспомогательные`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CookieStorage.update()`}),` — Обновляет данные из `,c.jsx(t.code,{children:`document.cookie`})]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`cookieoptions`,children:c.jsx(t.code,{children:`CookieOptions`})}),`
`,c.jsx(t.p,{children:`Объект конфигурации для параметров cookie:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`age?: number`}),` — время жизни в секундах (атрибут Max-Age). По умолчанию: 7 дней (604800 сек)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sameSite?: 'strict' | 'lax' | 'none'`}),` — политика SameSite. По умолчанию: `,c.jsx(t.code,{children:`'strict'`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path?: string`}),` — путь для cookie (по умолчанию `,c.jsx(t.code,{children:`'/'`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`domain?: string`}),` — домен для cookie`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`secure?: boolean`}),` — атрибут `,c.jsx(t.code,{children:`Secure`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`httpOnly?: boolean`}),` — атрибут `,c.jsx(t.code,{children:`HttpOnly`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`partitioned?: boolean`}),` — атрибут `,c.jsx(t.code,{children:`Partitioned`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`arguments?: string[] | Record<string, unknown>`}),` — дополнительные директивы для строки cookie`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.h3,{id:`базовое-использование`,children:`Базовое использование`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Cookie } from '@dxtmisha/functional-basic'

// Создание экземпляра для управления cookie 'theme'
const themeCookie = new Cookie('theme')

// Чтение с дефолтным значением
const currentTheme = themeCookie.get('dark')

// Установка значения
themeCookie.set('light')

// Установка с параметрами
themeCookie.set('dark', {
  age: 60 * 60 * 24 * 30, // 30 дней
  sameSite: 'lax'
})

// Удаление
themeCookie.remove()
`})}),`
`,c.jsx(t.h3,{id:`использование-getinstance`,children:`Использование getInstance`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Cookie } from '@dxtmisha/functional-basic'

// Получение или создание экземпляра
const cookie = Cookie.getInstance<string>('user')

// Все вызовы getInstance с одним именем возвращают один и тот же экземпляр
const sameCookie = Cookie.getInstance<string>('user')

console.log(cookie === sameCookie) // true
`})}),`
`,c.jsx(t.h3,{id:`интеграция-с-cookieblock`,children:`Интеграция с CookieBlock`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Cookie, CookieBlock } from '@dxtmisha/functional-basic'

// Блокировка всех операций записи
CookieBlock.set(true)

const cookie = new Cookie('blocked')

// Значение сохраняется в памяти, но не в DOM
cookie.set('value')

// Разблокировка
CookieBlock.set(false)

// Теперь запись работает нормально
cookie.set('newValue')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};