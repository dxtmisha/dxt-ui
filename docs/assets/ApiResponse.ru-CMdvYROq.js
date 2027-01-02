import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/ApiResponse - Эмуляция ответов API`}),`
`,c.jsx(t.h1,{id:`класс-apiresponse`,children:`Класс ApiResponse`}),`
`,c.jsx(t.p,{children:`Класс-менеджер для перехвата, кэширования и эмуляции ответов API. Он позволяет перехватывать исходящие API-запросы и возвращать предопределенные мок-данные вместо выполнения реального сетевого трафика.`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ApiResponse`}),` является `,c.jsx(t.strong,{children:`вспомогательным классом`}),`, предназначенным для эмуляции и мокирования API. В большинстве случаев рекомендуется регистрировать мок-ответы через параметр `,c.jsx(t.code,{children:`response`}),` в глобальной конфигурации `,c.jsx(t.code,{children:`Api`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Перехват запросов`}),` — интеллектуально сопоставляет исходящие запросы на основе пути, HTTP-метода и объекта данных.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Динамические возможности`}),` — поддерживает как статические объекты, так и выполнение динамических функций-коллбэков для обработки контекста запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Симуляция задержки сети`}),` — встроенная система для имитации сетевых задержек с помощью рандомизированных таймеров.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Режим разработчика`}),` — выводит полезную отладочную информацию в консоль браузера, показывая, какие данные сопоставились с конкретным моком.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(t.code,{children:`ApiResponse(requestDefault)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`requestDefault: ApiDefault`}),` — класс запросов по умолчанию, используемый для конфигурации и хранения.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ApiResponse } from '@dxtmisha/functional-basic'

const apiResponse = new ApiResponse(myApiDefault)
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`действие`,children:`Действие`}),`
`,c.jsx(t.h4,{id:`emulator`,children:c.jsx(t.code,{children:`emulator`})}),`
`,c.jsx(t.p,{children:`Основной цикл движка, который проверяет конфигурации запросов и выполняет соответствующие эмулированные ответы. Этот метод работает только в среде DOM.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiFetch: ApiFetch`}),` — Свойства запроса для эмуляции.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<T | undefined>`}),` — Данные эмулированного ответа.`]}),`
`,c.jsx(t.h4,{id:`emulatorasync`,children:c.jsx(t.code,{children:`emulatorAsync`})}),`
`,c.jsx(t.p,{children:`Синхронная версия эмулятора. Возвращает мок-ответ немедленно, без задержек и состояния загрузки. Этот метод работает только в среде DOM.`}),`
`,c.jsxs(t.p,{children:[`Если первый подходящий ответ задан фабрикой, метод возвращает `,c.jsx(t.code,{children:`undefined`}),` и оставляет мок доступным для `,c.jsx(t.code,{children:`emulator()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiFetch: ApiFetch`}),` — Свойства запроса для эмуляции.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`T | undefined`}),` — Данные эмулированного ответа.`]}),`
`,c.jsx(t.h3,{id:`проверка`,children:`Проверка`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(path: string = '', method: ApiMethod, request?: ApiFetch['request'], devMode?: boolean, toData?: boolean, staticOnly = false): ApiResponseItem | undefined`}),` — Ищет подходящий ответ. Если `,c.jsx(t.code,{children:`toData`}),` задан и при поиске, и в записи, значения должны совпадать. При `,c.jsx(t.code,{children:`staticOnly`}),` подходящая фабрика остаётся доступной для асинхронного выполнения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList(): (ApiResponseItem & Record<string, unknown>)[]`}),` — Возвращает список всех зарегистрированных конфигураций эмулятора.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(response: ApiResponseItem | ApiResponseItem[]): this`}),` — Добавляет объекты мок-ответов в локальный реестр.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setDevMode(devMode: boolean): this`}),` — Включает или выключает режим отладочного вывода в консоль.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`удаление`,children:`Удаление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(response: ApiResponseItem | ApiResponseItem[]): this`}),` — Удаляет mock-ответы по ссылке на объект в режиме разработчика.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h4,{id:`apiresponseitem`,children:c.jsx(t.code,{children:`ApiResponseItem`})}),`
`,c.jsx(t.p,{children:`Объект, определяющий конфигурацию мок-ответа.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: string | RegExp`}),` — Путь или шаблон URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`method: ApiMethod`}),` — HTTP-метод (GET, POST и т.д.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response: any | ((request?: any) => any)`}),` — Данные мока или функция для их генерации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`request?: ApiFetch['request'] | '*any'`}),` — Опциональные данные запроса для сопоставления.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toData?: boolean`}),` — Необязательный режим разворачивания ответа для сопоставления.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lag?: boolean | number`}),` — Имитация задержки сети (`,c.jsx(t.code,{children:`true`}),` — случайная задержка 0–2000 мс, число — фиксированная задержка в мс).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`disable?: any`}),` — Условие для отключения мока (boolean или функция).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isForGlobal?: boolean`}),` — Пометить как глобальный мок (скрыт из getList).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`руководство-эмуляция-api`,children:`Руководство: Эмуляция API`}),`
`,c.jsx(t.p,{children:`Следующие правила и условия определяют, как система эмуляции перехватывает и подменяет сетевые запросы:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Регистрация моков`}),` — ответы, добавленные через `,c.jsx(t.code,{children:`add()`}),`, имеют приоритет и проверяются перед выполнением любого реального сетевого вызова.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Критерии сопоставления`}),` — мок срабатывает только в том случае, если путь (строка или RegExp), HTTP-метод и тело запроса полностью соответствуют конфигурации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Wildcard для тела`}),` — использование значения `,c.jsx(t.code,{children:`*any`}),` для запроса позволяет моку соответствовать любой полезной нагрузке, пропуская глубокое сравнение объектов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Динамические данные`}),` — свойство `,c.jsx(t.code,{children:`response`}),` может быть функцией, что позволяет генерировать динамические данные мока на основе входящих параметров запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Симуляция задержки`}),` — установка `,c.jsx(t.code,{children:`lag: true`}),` добавляет случайную задержку (0–2000 мс), а число (например, `,c.jsx(t.code,{children:`lag: 500`}),`) задаёт фиксированную задержку в миллисекундах; оба варианта активируют общее состояние загрузки (класс `,c.jsx(t.code,{children:`d-response-loading`}),` на body).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Повторные срабатывания`}),` — по умолчанию конфигурация эмулятора срабатывает только один раз, если не включен `,c.jsx(t.code,{children:`devMode`}),`, что предотвращает дублирование моков для одного и того же состояния.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};