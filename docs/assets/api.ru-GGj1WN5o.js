import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/1. Api`}),`
`,c.jsx(t.h1,{id:`api`,children:`Api`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`Api`}),` — это основной инструмент для работы с HTTP-запросами. Он предоставляет простой интерфейс для стандартных методов и управляет глобальными настройками, такими как базовый URL, заголовки по умолчанию и хуки жизненного цикла.`]}),`
`,c.jsx(t.h3,{id:`основные-возможности`,children:`Основные возможности`}),`
`,c.jsx(t.p,{children:`Класс предоставляет полный набор инструментов для управления сетевым взаимодействием:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`CRUD методы`}),` — выполнение `,c.jsx(t.code,{children:`GET`}),`, `,c.jsx(t.code,{children:`POST`}),`, `,c.jsx(t.code,{children:`PUT`}),`, `,c.jsx(t.code,{children:`PATCH`}),`, `,c.jsx(t.code,{children:`DELETE`}),` запросов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Глобальная конфигурация`}),` — настройка базовых URL, источников (origin), заголовков и параметров.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Хуки жизненного цикла`}),` — обработка событий до и после запроса (например, для Refresh Token).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Гидратация (SSR)`}),` — передача данных от сервера к клиенту для предотвращения дублирования запросов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Кэширование`}),` — сохранение ответов в памяти или внешнем хранилище (LocalStorage).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Эмуляция ответов`}),` — создание мок-данных для разработки и тестирования.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическая локализация`}),` — замена меток `,c.jsx(t.code,{children:`{locale}`}),`, `,c.jsx(t.code,{children:`{country}`}),` и `,c.jsx(t.code,{children:`{language}`}),` в путях запросов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Управление загрузкой и ошибками`}),` — интеграция с глобальными компонентами индикации и центрами ошибок.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`базовое-использование`,children:`Базовое использование`}),`
`,c.jsxs(t.p,{children:[`Самый простой способ выполнить запрос — использовать статические методы `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`post`}),`, `,c.jsx(t.code,{children:`put`}),`, или `,c.jsx(t.code,{children:`delete`}),`. Все методы поддерживают типизацию ответа через Generic.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Api } from '@dxtmisha/functional-basic'

// Простой GET запрос с типизацией
const data = await Api.get<User[]>({ path: 'users' })

// POST запрос с отправкой данных в теле
const newUser = await Api.post<User>({
  path: 'users',
  request: { name: 'Иван Иванов', job: 'Разработчик' }
})
`})}),`
`,c.jsx(t.h2,{id:`глобальная-конфигурация`,children:`Глобальная конфигурация`}),`
`,c.jsx(t.p,{children:`Вы можете настроить поведение API глобально, например, при инициализации приложения. Это избавит от необходимости указывать полные пути и общие заголовки в каждом вызове.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Установка базового URL для всех относительных путей
Api.setUrl('/api/')

// Установка источника (протокола и домена) для базового URL
// Если urlRoot начинается с '/', к нему будет добавлен origin
Api.setOrigin('https://api.example.com')

// Добавление общих заголовков (например, токен авторизации)
Api.setHeaders({
  'Authorization': 'Bearer YOUR_TOKEN'
})

// Установка общих параметров, которые будут добавлены к каждому запросу
Api.setRequestDefault({
  app_version: '1.0.0'
})

// Установка функции-обертки для запросов
Api.setWrapper(async (callback, apiFetch) => {
  // Выполнить кастомную логику вокруг запроса
  return await callback()
})

// Проверка, работает ли сервер на localhost
if (Api.isLocalhost()) {
  console.log('Работаем локально')
}
`})}),`
`,c.jsx(t.h3,{id:`метод-setconfig`,children:`Метод setConfig`}),`
`,c.jsx(t.p,{children:`Позволяет установить все основные настройки одним объектом.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`Api.setConfig({
  urlRoot: '/api/',
  origin: 'https://api.example.com',
  headers: { 'Authorization': 'Bearer ...' },
  timeout: 5000,
  devMode: true,
  wrapper: async (callback) => await callback()
})
`})}),`
`,c.jsx(t.h2,{id:`работа-с-url`,children:`Работа с URL`}),`
`,c.jsxs(t.p,{children:[`При формировании итогового URL класс автоматически заменяет специальные метки на текущие значения из настроек локализации (`,c.jsx(t.code,{children:`Geo`}),`):`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`{locale}`}),` — текущая локаль (например, `,c.jsx(t.code,{children:`ru-RU`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`{country}`}),` — текущая страна (например, `,c.jsx(t.code,{children:`ru`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`{language}`}),` — текущий язык (например, `,c.jsx(t.code,{children:`ru`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Если текущая локаль 'ru-RU', итоговый путь будет '/api/ru-RU/users'
const data = await Api.get({ path: '{locale}/users' })
`})}),`
`,c.jsx(t.h2,{id:`статус-и-мета-информация`,children:`Статус и мета-информация`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`Api`}),` автоматически извлекает метаданные из ответа сервера (например, `,c.jsx(t.code,{children:`success`}),`, `,c.jsx(t.code,{children:`status`}),`, `,c.jsx(t.code,{children:`message`}),`, `,c.jsx(t.code,{children:`code`}),`) и объединяет их с вашим объектом данных. Это позволяет получать и полезную нагрузку, и результат выполнения в одном объекте.`]}),`
`,c.jsxs(t.p,{children:[`Вы можете получить полный статус последнего запроса через метод `,c.jsx(t.code,{children:`getStatus()`}),`, который возвращает экземпляр `,c.jsx(t.code,{children:`ApiStatus`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const data = await Api.get({ path: 'users' })
const status = Api.getStatus()

console.log(status.getStatus())     // 200 (HTTP статус)
console.log(status.getStatusType()) // 'success' | 'error' | 'warning' | 'info'
console.log(status.getMessage())    // Сообщение от сервера или текст статуса
console.log(status.getResponse())   // Исходное тело ответа после парсинга
`})}),`
`,c.jsx(t.h2,{id:`идентификация-ошибок`,children:`Идентификация ошибок`}),`
`,c.jsxs(t.p,{children:[`Библиотека предоставляет продвинутую систему управления ошибками через `,c.jsx(t.code,{children:`ApiError`}),`. Вы можете заранее зарегистрировать известные паттерны ошибок API, и система автоматически идентифицирует их на основе статуса, кодов или кастомных функций валидации.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { ApiError, ApiMethodItem } from '@dxtmisha/functional-basic'

// Регистрация конкретного паттерна ошибки
ApiError.add({
  url: 'users/login',
  method: ApiMethodItem.post,
  code: 'INVALID_CREDENTIALS',
  message: 'Пожалуйста, проверьте логин и пароль.'
})

// При выполнении запроса
const status = Api.getStatus()
const errorItem = status.get()?.errorObject // Экземпляр ApiErrorItem

if (errorItem && errorItem.getCode() === 'INVALID_CREDENTIALS') {
  // Обработка конкретного случая ошибки
}
`})}),`
`,c.jsx(t.h2,{id:`хуки-жизненного-цикла`,children:`Хуки жизненного цикла`}),`
`,c.jsx(t.p,{children:`Библиотека позволяет внедрить глобальную логику, которая будет срабатывать для каждого запроса. Это удобно для динамического добавления токенов, логирования или централизованной обработки ошибок сервера.`}),`
`,c.jsx(t.h3,{id:`хук-подготовки-setpreparation`,children:`Хук подготовки (setPreparation)`}),`
`,c.jsx(t.p,{children:`Выполняется непосредственно перед отправкой запроса на сервер.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Параметры`}),`: получает объект `,c.jsx(t.code,{children:`apiFetch`}),`, содержащий все настройки текущего запроса (путь, метод, данные и т.д.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Применение`}),`: проверка прав доступа, добавление динамических параметров в `,c.jsx(t.code,{children:`apiFetch.request`}),` или простое логирование начала операции.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`Api.setPreparation(async (apiFetch) => {
  // Можно изменить apiFetch перед отправкой
  console.log(\`Запуск запроса: \${apiFetch.path}\`)
})
`})}),`
`,c.jsx(t.h3,{id:`хук-завершения-setend`,children:`Хук завершения (setEnd)`}),`
`,c.jsx(t.p,{children:`Выполняется после того, как сервер вернул ответ, но до того, как данные попадут в ваш код.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Параметры`}),`: получает нативный объект `,c.jsx(t.code,{children:`Response`}),` и объект настроек `,c.jsx(t.code,{children:`apiFetch`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Возвращает`}),`: Promise с объектом `,c.jsx(t.code,{children:`{ reset?: boolean, data?: any }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Флаг reset`}),`: если вернуть `,c.jsx(t.code,{children:`true`}),`, библиотека прервет текущую цепочку и выполнит запрос заново. Это полезно для автоматического обновления истекшего токена (Refresh Token).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поле data`}),`: позволяет подменить или дополнить данные, которые вернет метод `,c.jsx(t.code,{children:`Api.request`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`Api.setEnd(async (response, apiFetch) => {
  // Например, обработка ошибки 401 (Unauthorized)
  if (response.status === 401) {
    const isRefreshed = await myAuthService.refreshToken()
    
    if (isRefreshed) {
      return { reset: true } // Повторить запрос с новым токеном
    }
  }
  
  return {} // Продолжить стандартную обработку
})
`})}),`
`,c.jsx(t.h2,{id:`обертка-запроса-request-wrapper`,children:`Обертка запроса (Request Wrapper)`}),`
`,c.jsxs(t.p,{children:[`Обертка запросов (`,c.jsx(t.code,{children:`wrapper`}),`) позволяет перехватить и обернуть выполнение физического сетевого запроса в кастомную функцию. Это полезно для интеграции с внешними инструментами мониторинга производительности (APM), такими как Sentry или OpenTelemetry, для трейсинга и измерения времени выполнения запросов.`]}),`
`,c.jsxs(t.p,{children:[`Обертку можно установить как глобально для всего инстанса (через `,c.jsx(t.code,{children:`Api.setWrapper`}),` или в методе `,c.jsx(t.code,{children:`Api.setConfig`}),`), так и локально для конкретного запроса в объекте `,c.jsx(t.code,{children:`ApiFetch`}),`.`]}),`
`,c.jsx(t.h3,{id:`пример-использования-с-sentry`,children:`Пример использования с Sentry:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import * as Sentry from '@sentry/vue'

// Глобальная настройка для всех запросов
Api.setWrapper(async (callback, apiFetch) => {
  const name = \`\${apiFetch.method || 'GET'} \${apiFetch.path || ''}\`
  return Sentry.startSpan({ name, op: 'http.client' }, callback)
})

// Настройка для конкретного запроса (переопределяет глобальную обертку)
const data = await Api.get({
  path: 'critical-action',
  wrapper: async (callback) => {
    return Sentry.startSpan({ name: 'CRITICAL_ACTION' }, callback)
  }
})
`})}),`
`,c.jsx(t.h2,{id:`гидратация`,children:`Гидратация`}),`
`,c.jsx(t.p,{children:`Гидратация позволяет передавать данные, полученные при серверном рендеринге (SSR), на клиентскую сторону. Это предотвращает повторное выполнение одних и тех же запросов сразу после загрузки страницы.`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`На сервере`}),`: выполните нужные запросы и получите скрипт через `,c.jsx(t.code,{children:`Api.getHydrationScript()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`В шаблоне`}),`: вставьте полученную строку в HTML.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`На клиенте`}),`: при инициализации `,c.jsx(t.code,{children:`Api`}),` данные будут автоматически загружены в менеджер ответов.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Пример на сервере (SSR)
await Api.get({ path: 'settings' });
const hydrationScript = Api.getHydrationScript(); // <script>...<\/script>
`})}),`
`,c.jsx(t.h2,{id:`кэширование`,children:`Кэширование`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`Api`}),` поддерживает автоматическое кэширование ответов. Вы можете использовать как встроенное хранилище в памяти, так и подключить внешнее (например, `,c.jsx(t.code,{children:`LocalStorage`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { ApiCache, DataStorage } from '@dxtmisha/functional-basic';

// Подключение внешнего хранилища (необязательно)
ApiCache.init(
  async (key) => new DataStorage(key).get(),
  async (key, value) => {
    new DataStorage(key).set(value);
    return true;
  },
  async (key) => {
    new DataStorage(key).remove();
    return true;
  }
);

// Использование в запросе
const data = await Api.get({
  path: 'catalog/list',
  cache: 3600 // Кэшировать на 1 час (в секундах)
});
`})}),`
`,c.jsx(t.h2,{id:`эмуляция-ответов`,children:`Эмуляция ответов`}),`
`,c.jsxs(t.p,{children:[`Встроенный менеджер `,c.jsx(t.code,{children:`ApiResponse`}),` (доступен через `,c.jsx(t.code,{children:`Api.getResponse()`}),`) позволяет перехватывать запросы и возвращать мок-данные. Это крайне полезно при разработке интерфейса, когда бэкенд еще не готов, или для написания тестов.`]}),`
`,c.jsx(t.h3,{id:`регистрация-моков`,children:`Регистрация моков`}),`
`,c.jsx(t.p,{children:`Вы можете добавлять как статические ответы, так и динамические функции.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const responseManager = Api.getResponse()

// 1. Статический ответ на GET запрос
responseManager.add({
  path: 'profile',
  method: 'GET',
  response: { id: 1, name: 'Admin' },
  lag: true // Имитация задержки сети (0-2 сек)
})

// 2. Динамический ответ на основе параметров запроса
responseManager.add({
  path: 'users/search',
  method: 'GET',
  response: (request) => {
    return {
      results: [\`Результат для: \${request.query}\`],
      count: 1
    }
  }
})

// 3. Перехват POST запроса с любым телом
responseManager.add({
  path: 'users/update',
  method: 'POST',
  request: '*any', // Игнорировать проверку тела запроса
  response: { success: true }
})
`})}),`
`,c.jsx(t.h3,{id:`режим-разработки`,children:`Режим разработки`}),`
`,c.jsx(t.p,{children:`Для удобства отладки можно включить логирование эмуляции в консоль. В этом режиме менеджер будет предупреждать в консоли о каждом перехваченном запросе.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`Api.getResponse().setDevMode(true)
`})}),`
`,c.jsxs(t.p,{children:[`Эмулятор срабатывает `,c.jsx(t.strong,{children:`до`}),` выполнения реального `,c.jsx(t.code,{children:`fetch`}),`. Если подходящий мок не найден, `,c.jsx(t.code,{children:`Api`}),` выполнит обычный сетевой запрос.`]}),`
`,c.jsx(t.h2,{id:`продвинутое-использование-apiinstance`,children:`Продвинутое использование: ApiInstance`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`Api`}),` является `,c.jsx(t.strong,{children:`статическим прокси`}),` для глобального экземпляра `,c.jsx(t.code,{children:`ApiInstance`}),`. Этот экземпляр хранится в `,c.jsx(t.code,{children:`ServerStorage`}),`, что обеспечивает изоляцию между запросами при SSR и поведение синглтона на клиенте.`]}),`
`,c.jsxs(t.p,{children:[`Для продвинутых сценариев — например, при необходимости работы с несколькими независимыми API одновременно или создания временных изолированных окружений — вы можете создавать экземпляры `,c.jsx(t.code,{children:`ApiInstance`}),` напрямую.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { ApiInstance } from '@dxtmisha/functional-basic'

const secondaryApi = new ApiInstance()
secondaryApi.setUrl('https://another-api.com/')
secondaryApi.setHeaders({ 'X-Client-Id': '...' })

const data = await secondaryApi.get({ path: 'resource' })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};