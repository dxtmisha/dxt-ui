import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/2. Хуки для работы с API`}),`
`,c.jsx(t.h1,{id:`хуки-для-работы-с-api`,children:`Хуки для работы с API`}),`
`,c.jsxs(t.p,{children:[`Набор инструментов для эффективного взаимодействия с бекендом, полностью интегрированный с `,c.jsx(t.strong,{children:`Vue 3 (Composition API)`}),`.`]}),`
`,c.jsx(t.h2,{id:`особенности`,children:`Особенности`}),`
`,c.jsxs(t.p,{children:[`Главная задача этих инструментов — автоматизировать рутинные задачи: отслеживание состояния загрузки (`,c.jsx(t.code,{children:`loading`}),`), обработку ошибок и синхронизацию данных между различными частями интерфейса. Все хуки поддерживают реактивные параметры, что позволяет создавать динамические запросы, которые сами обновляются при изменении входных фильтров или путей.`]}),`
`,c.jsx(t.h2,{id:`доступные-инструменты`,children:`Доступные инструменты`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useApiRef`}),` — Реактивное получение данных (GET) с автоматическим запуском и хранением в `,c.jsx(t.code,{children:`ref`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useApiAsyncRef`}),` — Асинхронная версия `,c.jsx(t.code,{children:`useApiRef`}),` для немедленной инициализации (SSR).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useApiRequest`}),` — Базовый хук для ручного выполнения любых HTTP-запросов (возвращает метод `,c.jsx(t.code,{children:`send`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useApiPost / Put / Delete`}),` — Специализированные обертки для мутаций (создание, обновление, удаление).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useApiManagementRef`}),` — Комплексный оркестратор, объединяющий GET-запросы, поиск, форматирование и мутации в единый цикл.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useApiManagementAsyncRef`}),` — Асинхронный оркестратор для немедленной инициализации (SSR).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`как-с-ними-работать`,children:`Как с ними работать`}),`
`,c.jsxs(t.p,{children:[`Для простого отображения данных достаточно использовать `,c.jsx(t.code,{children:`useApiRef`}),`. Вам не нужно вручную вызывать функцию загрузки — запрос выполнится автоматически, как только вы обратитесь к свойству `,c.jsx(t.code,{children:`data`}),`. Если путь к API является реактивной ссылкой, хук сам отследит ее изменение и загрузит новые данные.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useApiRef } from '@dxtmisha/functional'

// Данные загрузятся автоматически при обращении к data
const { data, loading } = useApiRef('api/profile')
`})}),`
`,c.jsxs(t.p,{children:[`Если же вам нужно выполнить действие по событию (например, сохранить форму), используются хуки для мутаций. Они возвращают метод `,c.jsx(t.code,{children:`send`}),`, который можно вызвать в обработчике события, и флаг `,c.jsx(t.code,{children:`loading`}),` для блокировки кнопок.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useApiPost } from '@dxtmisha/functional'

const { send, loading } = useApiPost({ path: 'api/save' })

const onSave = async () => {
  await send({ data: { name: 'Dxt' } })
}
`})}),`
`,c.jsx(t.h2,{id:`useapimanagementref`,children:`useApiManagementRef`}),`
`,c.jsxs(t.p,{children:[`Самый мощный подход — это использование `,c.jsx(t.code,{children:`useApiManagementRef`}),`. Это полноценный хаб для управления данными в сложных интерфейсах (например, в таблицах). Он связывает GET-запрос с мутациями: как только вы успешно выполните `,c.jsx(t.code,{children:`sendDelete`}),` или `,c.jsx(t.code,{children:`sendPost`}),`, оркестратор сам вызовет `,c.jsx(t.code,{children:`reset()`}),` для основного списка, и данные на экране обновятся автоматически.`]}),`
`,c.jsx(t.h3,{id:`основные-возможности`,children:`Основные возможности:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматизация`}),`: Полная синхронизация между чтением и изменением данных.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция`}),`: Включает в себя функционал поиска (`,c.jsx(t.code,{children:`useSearchRef`}),`) и форматирования (`,c.jsx(t.code,{children:`useFormattersRef`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Skeleton`}),`: Поддержка заглушек на время загрузки для предотвращения «прыжков» интерфейса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Гибкость`}),`: Настройка индивидуальных путей и трансформаций для каждого типа запроса (GET, POST, PUT, DELETE).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { useApiManagementRef } from '@dxtmisha/functional'

const search = ref('')
const { 
  list, 
  sendPost, 
  sendDelete 
} = useApiManagementRef(
  { path: 'api/items' },      // Слушаем GET
  undefined,                  // Форматтеры
  { columns: ['name'], value: search }, // Живой поиск
  { path: 'api/items/add' },  // Настройка POST
  undefined,
  { path: 'api/items/delete' } // Настройка DELETE
)

// После вызова sendDelete() основной список list обновится САМ!
`})}),`
`,c.jsx(t.h2,{id:`работа-с-ошибками`,children:`Работа с ошибками`}),`
`,c.jsx(t.p,{children:`Хуки API используют систему управления ошибками на основе контрактов. Вместо того чтобы вручную обрабатывать каждый статус ответа в компонентах, вы определяете «базу» ожидаемых ошибок, и система разрешает их автоматически.`}),`
`,c.jsx(t.h3,{id:`процесс-работы`,children:`Процесс работы:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Определение контракта (`,c.jsx(t.code,{children:`errorContract`}),`)`]}),`: Вы передаете хуку список возможных шаблонов ошибок (контракт). Это служит вашей базой данных для ошибок, которые требуют специфической обработки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое сопоставление`}),`: Если запрос завершается неудачей (статус ≥ 400), система сравнивает ответ с вашим контрактом. Сопоставление происходит по следующим критериям:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`HTTP-статус`}),`: например, `,c.jsx(t.code,{children:`404`}),` или `,c.jsx(t.code,{children:`500`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Код ошибки`}),`: специфический строковый код, извлеченный из JSON-тела ответа (например, `,c.jsx(t.code,{children:`'USER_NOT_FOUND'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Шаблон URL`}),`: конкретные эндпоинты или паттерны (RegExp).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Пользовательская валидация`}),`: функция, которая возвращает `,c.jsx(t.code,{children:`true`}),`, если ответ соответствует ошибке.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Разрешение данных`}),`: Если совпадение найдено, система заполняет реактивное свойство `,c.jsx(t.code,{children:`errorItem`}),` структурированными данными, включая локализованное сообщение и разрешенный код ошибки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Реализация в UI`}),`: В своем компоненте вы просто используете `,c.jsx(t.code,{children:`errorItem`}),` для отображения сообщений или переключения состояний интерфейса, будучи уверенными, что логика идентификации ошибок вынесена в контракт.`]}),`
`]}),`
`,c.jsx(t.p,{children:`Эта система гарантирует, что ваши компоненты останутся чистыми и сфокусированными на логике отображения, в то время как идентификация ошибок остается декларативной и переиспользуемой.`}),`
`,c.jsx(t.h2,{id:`работа-в-ssr`,children:`Работа в SSR`}),`
`,c.jsxs(t.p,{children:[`Все хуки для работы с API спроектированы с учетом поддержки `,c.jsx(t.strong,{children:`Server-Side Rendering (SSR)`}),`. Чтобы данные были предзагружены на сервере до отправки страницы клиенту, у вас есть два варианта:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Асинхронные версии`}),`: Используйте `,c.jsx(t.code,{children:`useApiAsyncRef`}),` или `,c.jsx(t.code,{children:`useApiManagementAsyncRef`}),`. Эти хуки автоматически вызывают `,c.jsx(t.code,{children:`initSsr()`}),` при создании, что гарантирует выполнение запроса во время серверного рендеринга.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Ручной вызов `,c.jsx(t.code,{children:`initSsr()`})]}),`: Для стандартных хуков (например, `,c.jsx(t.code,{children:`useApiRef`}),`) необходимо явно вызвать метод `,c.jsx(t.code,{children:`.initSsr()`}),` внутри блока `,c.jsx(t.code,{children:`setup()`}),` компонента.`]}),`
`]}),`
`,c.jsx(t.p,{children:`Это позволяет избежать «мерцания» контента (когда пользователь видит пустую страницу или скелетон, а затем данные подгружаются на клиенте) и улучшает SEO, предоставляя полностью заполненный HTML с сервера.`}),`
`,c.jsx(t.p,{children:`Такая архитектура позволяет описывать логику работы с данными декларативно, фокусируясь на конфигурации запросов, а не на ручном управлении состояниями загрузки и обновлении списков.`})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};