import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/ApiResponse - Эмуляция ответов API`}),`
`,c.jsx(n.h1,{id:`класс-apiresponse`,children:`Класс ApiResponse`}),`
`,c.jsx(n.p,{children:`Класс-менеджер для перехвата, кэширования и эмуляции ответов API. Он позволяет перехватывать исходящие API-запросы и возвращать предопределенные мок-данные вместо выполнения реального сетевого трафика.`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ApiResponse`}),` является `,c.jsx(n.strong,{children:`вспомогательным классом`}),`, предназначенным для эмуляции и мокирования API. В большинстве случаев рекомендуется регистрировать мок-ответы через параметр `,c.jsx(n.code,{children:`response`}),` в глобальной конфигурации `,c.jsx(n.code,{children:`Api`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Перехват запросов`}),` — интеллектуально сопоставляет исходящие запросы на основе пути, HTTP-метода и объекта данных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Динамические возможности`}),` — поддерживает как статические объекты, так и выполнение динамических функций-коллбэков для обработки контекста запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Симуляция задержки сети`}),` — встроенная система для имитации сетевых задержек с помощью рандомизированных таймеров.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Режим разработчика`}),` — выводит полезную отладочную информацию в консоль браузера, показывая, какие данные сопоставились с конкретным моком.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(n.code,{children:`ApiResponse(requestDefault)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`requestDefault: ApiDefault`}),` — класс запросов по умолчанию, используемый для конфигурации и хранения.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ApiResponse } from '@dxtmisha/functional-basic'

const apiResponse = new ApiResponse(myApiDefault)
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`действие`,children:`Действие`}),`
`,c.jsx(n.h4,{id:`emulator`,children:c.jsx(n.code,{children:`emulator`})}),`
`,c.jsx(n.p,{children:`Основной цикл движка, который проверяет конфигурации запросов и выполняет соответствующие эмулированные ответы. Этот метод работает только в среде DOM.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiFetch: ApiFetch`}),` — Свойства запроса для эмуляции.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<T | undefined>`}),` — Данные эмулированного ответа.`]}),`
`,c.jsx(n.h4,{id:`emulatorasync`,children:c.jsx(n.code,{children:`emulatorAsync`})}),`
`,c.jsx(n.p,{children:`Синхронная версия эмулятора. Возвращает мок-ответ немедленно, без задержек и состояния загрузки. Этот метод работает только в среде DOM.`}),`
`,c.jsxs(n.p,{children:[`Если первый подходящий ответ задан фабрикой, метод возвращает `,c.jsx(n.code,{children:`undefined`}),` и оставляет мок доступным для `,c.jsx(n.code,{children:`emulator()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiFetch: ApiFetch`}),` — Свойства запроса для эмуляции.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`T | undefined`}),` — Данные эмулированного ответа.`]}),`
`,c.jsx(n.h3,{id:`проверка`,children:`Проверка`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(path: string = '', method: ApiMethod, request?: ApiFetch['request'], devMode?: boolean, toData?: boolean, staticOnly = false): ApiResponseItem | undefined`}),` — Ищет подходящий ответ. Если `,c.jsx(n.code,{children:`toData`}),` задан и при поиске, и в записи, значения должны совпадать. При `,c.jsx(n.code,{children:`staticOnly`}),` подходящая фабрика остаётся доступной для асинхронного выполнения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList(): (ApiResponseItem & Record<string, unknown>)[]`}),` — Возвращает список всех зарегистрированных конфигураций эмулятора.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(response: ApiResponseItem | ApiResponseItem[]): this`}),` — Добавляет объекты мок-ответов в локальный реестр.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setDevMode(devMode: boolean): this`}),` — Включает или выключает режим отладочного вывода в консоль.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`удаление`,children:`Удаление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(response: ApiResponseItem | ApiResponseItem[]): this`}),` — Удаляет mock-ответы по ссылке на объект в режиме разработчика.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h4,{id:`apiresponseitem`,children:c.jsx(n.code,{children:`ApiResponseItem`})}),`
`,c.jsx(n.p,{children:`Объект, определяющий конфигурацию мок-ответа.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: string | RegExp`}),` — Путь или шаблон URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method: ApiMethod`}),` — HTTP-метод (GET, POST и т.д.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response: any | ((request?: any) => any)`}),` — Данные мока или функция для их генерации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`request?: ApiFetch['request'] | '*any'`}),` — Опциональные данные запроса для сопоставления.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toData?: boolean`}),` — Необязательный режим разворачивания ответа для сопоставления.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lag?: boolean | number`}),` — Имитация задержки сети (`,c.jsx(n.code,{children:`true`}),` — случайная задержка 0–2000 мс, число — фиксированная задержка в мс).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disable?: any`}),` — Условие для отключения мока (boolean или функция).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isForGlobal?: boolean`}),` — Пометить как глобальный мок (скрыт из getList).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`руководство-эмуляция-api`,children:`Руководство: Эмуляция API`}),`
`,c.jsx(n.p,{children:`Следующие правила и условия определяют, как система эмуляции перехватывает и подменяет сетевые запросы:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Регистрация моков`}),` — ответы, добавленные через `,c.jsx(n.code,{children:`add()`}),`, имеют приоритет и проверяются перед выполнением любого реального сетевого вызова.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Критерии сопоставления`}),` — мок срабатывает только в том случае, если путь (строка или RegExp), HTTP-метод и тело запроса полностью соответствуют конфигурации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Wildcard для тела`}),` — использование значения `,c.jsx(n.code,{children:`*any`}),` для запроса позволяет моку соответствовать любой полезной нагрузке, пропуская глубокое сравнение объектов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Динамические данные`}),` — свойство `,c.jsx(n.code,{children:`response`}),` может быть функцией, что позволяет генерировать динамические данные мока на основе входящих параметров запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Симуляция задержки`}),` — установка `,c.jsx(n.code,{children:`lag: true`}),` добавляет случайную задержку (0–2000 мс), а число (например, `,c.jsx(n.code,{children:`lag: 500`}),`) задаёт фиксированную задержку в миллисекундах; оба варианта активируют общее состояние загрузки (класс `,c.jsx(n.code,{children:`d-response-loading`}),` на body).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Повторные срабатывания`}),` — по умолчанию конфигурация эмулятора срабатывает только один раз, если не включен `,c.jsx(n.code,{children:`devMode`}),`, что предотвращает дублирование моков для одного и того же состояния.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};