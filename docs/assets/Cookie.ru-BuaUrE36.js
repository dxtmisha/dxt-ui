import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/Cookie - Управление Cookie`}),`
`,c.jsx(n.h1,{id:`класс-cookie`,children:`Класс Cookie`}),`
`,c.jsxs(n.p,{children:[`Удобная обертка для управления браузерными куки. Автоматически синхронизируется между памятью и API DOM `,c.jsx(n.code,{children:`document.cookie`}),`, позволяя реактивно устанавливать, извлекать и удалять куки с гарантией согласованных значений по умолчанию.`]}),`
`,c.jsxs(n.p,{children:[`Включает тесную интеграцию с `,c.jsx(n.code,{children:`CookieStorage`}),` для низкоуровневого управления и уважает глобальную блокировку через `,c.jsx(n.code,{children:`CookieBlock`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синхронизация с памятью`}),` — поддерживает запись куки в памяти для предотвращения ненужных обращений к DOM`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Понимание окружения`}),` — определяет, выполняется ли код в среде DOM. В SSR или при тестировании элегантно переходит на хранение только в памяти`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Глобальный контроль блокировки`}),` — безопасно интегрируется с `,c.jsx(n.code,{children:`CookieBlock`}),`. Если запись куки глобально отключена, класс уважает это и приостанавливает все изменения в DOM`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Логика по умолчанию`}),` — получение значения может лениво инициализировать его стандартом по умолчанию, если оно еще не существует`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsxs(n.p,{children:[`Экземпляр `,c.jsx(n.code,{children:`Cookie`}),` может быть создан для управления конкретным cookie. Если экземпляр с таким именем уже существует, будет возвращен существующий.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — имя cookie для управления`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`действие`,children:`Действие`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsx(n.p,{children:`Читает значение cookie. Если значение не существует и передано значение по умолчанию, оно будет сохранено и возвращено. Поддерживает функции для ленивого вычисления значения по умолчанию.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: D`}),` — значение по умолчанию или функция, возвращающая значение`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CookieOptions`}),` — параметры cookie (используются при установке значения по умолчанию)`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`CookieGet<T, D>`}),` — значение из куки или заданное по умолчанию`]}),`
`,c.jsx(n.h4,{id:`set`,children:c.jsx(n.code,{children:`set`})}),`
`,c.jsxs(n.p,{children:[`Сохраняет или обновляет значение cookie с указанными параметрами. Поддерживает функции для динамического вычисления значения. Если активна блокировка через `,c.jsx(n.code,{children:`CookieBlock`}),`, значение сохраняется только в памяти.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: T | string | (() => T | string)`}),` — значение для хранения или функция, возвращающая значение`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CookieOptions`}),` — параметры cookie (время жизни, SameSite, дополнительные аргументы)`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h4,{id:`remove`,children:c.jsx(n.code,{children:`remove`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`remove(options?: CookieOptions)`}),` удаляет cookie. По умолчанию использует параметры текущего экземпляра. Переданные параметры переопределяют сохранённые поля. После перезагрузки передайте исходные `,c.jsx(n.code,{children:`path`}),` и `,c.jsx(n.code,{children:`domain`}),`, если они были заданы.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h3,{id:`статические-методы`,children:`Статические методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getInstance<T = unknown>(name: string): Cookie<T>`}),` — Возвращает существующий экземпляр или создает новый по имени`]}),`
`]}),`
`,c.jsx(n.h3,{id:`вспомогательные`,children:`Вспомогательные`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CookieStorage.update()`}),` — Обновляет данные из `,c.jsx(n.code,{children:`document.cookie`})]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`cookieoptions`,children:c.jsx(n.code,{children:`CookieOptions`})}),`
`,c.jsx(n.p,{children:`Объект конфигурации для параметров cookie:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`age?: number`}),` — время жизни в секундах (атрибут Max-Age). По умолчанию: 7 дней (604800 сек)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sameSite?: 'strict' | 'lax' | 'none'`}),` — политика SameSite. По умолчанию: `,c.jsx(n.code,{children:`'strict'`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path?: string`}),` — путь для cookie (по умолчанию `,c.jsx(n.code,{children:`'/'`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`domain?: string`}),` — домен для cookie`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`secure?: boolean`}),` — атрибут `,c.jsx(n.code,{children:`Secure`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`httpOnly?: boolean`}),` — атрибут `,c.jsx(n.code,{children:`HttpOnly`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`partitioned?: boolean`}),` — атрибут `,c.jsx(n.code,{children:`Partitioned`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`arguments?: string[] | Record<string, unknown>`}),` — дополнительные директивы для строки cookie`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.h3,{id:`базовое-использование`,children:`Базовое использование`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Cookie } from '@dxtmisha/functional-basic'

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
`,c.jsx(n.h3,{id:`использование-getinstance`,children:`Использование getInstance`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Cookie } from '@dxtmisha/functional-basic'

// Получение или создание экземпляра
const cookie = Cookie.getInstance<string>('user')

// Все вызовы getInstance с одним именем возвращают один и тот же экземпляр
const sameCookie = Cookie.getInstance<string>('user')

console.log(cookie === sameCookie) // true
`})}),`
`,c.jsx(n.h3,{id:`интеграция-с-cookieblock`,children:`Интеграция с CookieBlock`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Cookie, CookieBlock } from '@dxtmisha/functional-basic'

// Блокировка всех операций записи
CookieBlock.set(true)

const cookie = new Cookie('blocked')

// Значение сохраняется в памяти, но не в DOM
cookie.set('value')

// Разблокировка
CookieBlock.set(false)

// Теперь запись работает нормально
cookie.set('newValue')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};