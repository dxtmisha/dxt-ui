import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/2. Хранение данных`}),`
`,c.jsx(n.h1,{id:`хранение-данных`,children:`Хранение данных`}),`
`,c.jsx(n.p,{children:`Библиотека предоставляет набор инструментов для долговременного хранения данных, включая работу с LocalStorage, SessionStorage, Cookie и управление Хэшем URL.`}),`
`,c.jsx(n.h2,{id:`локальное-и-сессионное-хранилище-datastorage`,children:`Локальное и сессионное хранилище (DataStorage)`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`DataStorage`}),` упрощает работу с хранилищами браузера, обеспечивая автоматическую сериализацию объектов в JSON, управление глобальными префиксами через `,c.jsx(n.code,{children:`setPrefix`}),` (по умолчанию `,c.jsx(n.code,{children:`ui-storage`}),`) и механизм контроля TTL. Он гарантирует синхронизацию данных в рамках приложения за счет возврата единого инстанса для каждого ключа и корректно обрабатывает отсутствие DOM в SSR-окружениях.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { DataStorage } from '@dxtmisha/functional-basic'

// Установка глобального префикса (необязательно)
DataStorage.setPrefix('my-project')

// 1. Инициализация (по умолчанию localStorage)
const storage = new DataStorage('user_settings')

// 2. Сохранение данных (автоматически переводится в JSON)
storage.set({ theme: 'dark', language: 'ru' })

// 3. Получение данных со значением по умолчанию
const settings = storage.get({ theme: 'light' })
`})}),`
`,c.jsx(n.h3,{id:`сессионное-хранилище`,children:`Сессионное хранилище`}),`
`,c.jsxs(n.p,{children:[`Для использования `,c.jsx(n.code,{children:`sessionStorage`}),` (данные очищаются при закрытии вкладки) передайте `,c.jsx(n.code,{children:`true`}),` вторым аргументом в конструктор:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const session = new DataStorage('temp_data', true)
`})}),`
`,c.jsx(n.h3,{id:`кэширование-ttl`,children:`Кэширование (TTL)`}),`
`,c.jsxs(n.p,{children:[`Вы можете ограничить актуальность данных, указав время жизни кэша (в секундах) при вызове `,c.jsx(n.code,{children:`get`}),`. Это позволяет автоматически считать данные устаревшими без их явного удаления.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// Получить данные, только если они были сохранены не более часа назад (3600 сек)
const recentData = storage.get(undefined, 3600)
`})}),`
`,c.jsx(n.h2,{id:`cookie-cookie`,children:`Cookie (Cookie)`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`Cookie`}),` предоставляет удобный интерфейс для управления куками, скрывая сложности работы со строкой `,c.jsx(n.code,{children:`document.cookie`}),`. Он автоматически считывает текущие данные браузера при инициализации, поддерживает настройки безопасности `,c.jsx(n.code,{children:`SameSite`}),` и позволяет корректно удалять записи через метод `,c.jsx(n.code,{children:`remove()`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Cookie } from '@dxtmisha/functional-basic'

const myCookie = new Cookie('auth_token')

// Установка куки с дополнительными параметрами
myCookie.set('secure_value', { 
  age: 3600 * 24, // 1 день
  sameSite: 'lax'
})

// Получение значения
const token = myCookie.get()
`})}),`
`,c.jsx(n.h2,{id:`url-хэш-hash`,children:`URL Хэш (Hash)`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`Hash`}),` превращает URL-адрес в реактивное хранилище состояния (`,c.jsx(n.code,{children:`#key:value;`}),`), что идеально подходит для сохранения фильтров или открытых вкладок. Данные автоматически синхронизируются с внутренним объектом `,c.jsx(n.code,{children:`Hash`}),`, позволяя мгновенно обновлять интерфейс при изменениях в строке браузера без перезагрузки страницы.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Hash } from '@dxtmisha/functional-basic'

// 1. Установка значений: URL изменится на ...#tab:profile;filter:active
Hash.set('tab', 'profile')
Hash.set('filter', 'active')

// 2. Получение значения (с необязательным значением по умолчанию)
const currentTab = Hash.get('tab', 'home')
`})}),`
`,c.jsx(n.h3,{id:`отслеживание-изменений`,children:`Отслеживание изменений`}),`
`,c.jsxs(n.p,{children:[`Метод `,c.jsx(n.code,{children:`addWatch`}),` позволяет подписаться на изменение конкретных параметров в URL. Это удобно для выполнения действий при смене вкладок или применении фильтров пользователем.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// 1. Реактивное отслеживание
const onTabChange = (newTab) => {
  console.log('Пользователь переключился на:', newTab)
}

Hash.addWatch('tab', onTabChange)

// 2. Удаление слушателя при необходимости
// Hash.removeWatch('tab', onTabChange)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};