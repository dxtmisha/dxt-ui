import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/ApiInstance - Управление запросами`}),`
`,c.jsx(n.h1,{id:`класс-apiinstance`,children:`Класс ApiInstance`}),`
`,c.jsx(n.p,{children:`Класс для работы с сетевыми запросами через Fetch API. Предоставляет расширенные возможности конфигурирования, глобальной обработки статусов, эмуляции ответов, установки хуков подготовки и автоматического парсинга данных.`}),`
`,c.jsxs(n.p,{children:[`Включает тесную интеграцию с зависимыми классами: `,c.jsx(n.code,{children:`ApiStatus`}),`, `,c.jsx(n.code,{children:`ApiResponse`}),`, `,c.jsx(n.code,{children:`ApiPreparation`}),`, `,c.jsx(n.code,{children:`ApiDefault`}),` и `,c.jsx(n.code,{children:`ApiHeaders`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`CRUD методы`}),` — удобные алиасы `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`post`}),`, `,c.jsx(n.code,{children:`put`}),`, `,c.jsx(n.code,{children:`patch`}),`, `,c.jsx(n.code,{children:`delete`}),` для работы с HTTP-запросами`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Глобальная конфигурация`}),` — установка базового URL, заголовков и параметров по умолчанию для всех запросов`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Хуки жизненного цикла`}),` — возможность задать функции, выполняемые до (`,c.jsx(n.code,{children:`setPreparation`}),`) и после (`,c.jsx(n.code,{children:`setEnd`}),`) каждого запроса`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Отслеживание статуса`}),` — доступ к статусу и ошибкам последнего запроса через `,c.jsx(n.code,{children:`ApiStatus`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Гидратация`}),` — передача данных от сервера к клиенту (SSR) для мгновенной отрисовки`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Кэширование`}),` — сохранение ответов во внутреннем или внешнем хранилище через `,c.jsx(n.code,{children:`ApiCache`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Эмуляция ответов`}),` — гибкое управление мок-данными через `,c.jsx(n.code,{children:`ApiResponse`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматический парсинг`}),` — преобразование тела запроса в JSON/FormData и автоматическое извлечение данных из JSON-ответов`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Геолокация`}),` — автоматическая подстановка `,c.jsx(n.code,{children:`{locale}`}),`, `,c.jsx(n.code,{children:`{country}`}),`, `,c.jsx(n.code,{children:`{language}`}),` в пути запросов`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsxs(n.p,{children:[`Экземпляр `,c.jsx(n.code,{children:`ApiInstance`}),` может быть настроен во время инициализации с помощью пользовательских классов зависимостей или конкретных экземпляров.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url: string`}),` — базовый путь для всех запросов (по умолчанию: `,c.jsx(n.code,{children:`'/api/'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: ApiInstanceOptions`}),` — объект конфигурации для внедрения зависимостей.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`apiinstanceoptions`,children:c.jsx(n.code,{children:`ApiInstanceOptions`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headersClass?: typeof ApiHeaders`}),` — класс для управления заголовками.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`requestDefaultClass?: typeof ApiDefault`}),` — класс для параметров запроса по умолчанию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`statusClass?: typeof ApiStatus`}),` — класс для отслеживания статуса запросов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`responseClass?: typeof ApiResponse`}),` — класс для эмуляции ответов и кэширования.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`preparationClass?: typeof ApiPreparation`}),` — класс для управления хуками жизненного цикла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`loadingClass?: LoadingInstance`}),` — экземпляр менеджера индикации загрузки (по умолчанию: `,c.jsx(n.code,{children:`Loading.getItem()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorCenterClass?: ErrorCenterInstance`}),` — экземпляр центра ошибок для вызова событий (по умолчанию: `,c.jsx(n.code,{children:`ErrorCenter.getItem()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hydrationClass?: typeof ApiHydration`}),` — класс для управления гидратацией SSR.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`wrapper?: <R>(callback: () => Promise<R>, apiFetch: ApiFetch) => Promise<R>`}),` — функция-обертка для выполнения запросов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`действие`,children:`Действие`}),`
`,c.jsx(n.h4,{id:`request`,children:c.jsx(n.code,{children:`request`})}),`
`,c.jsxs(n.p,{children:[`Универсальный метод для выполнения сетевого HTTP-запроса. Если передана строка, выполняется простой `,c.jsx(n.code,{children:`GET`}),` запрос по этому адресу.
В случае сетевых сбоев (например, 500 статус) метод явно выбрасывает исключение (`,c.jsx(n.code,{children:`throw e`}),`), что позволяет перехватывать ошибки в `,c.jsx(n.code,{children:`try/catch`}),`. Если сервер возвращает JSON объект, к возвращаемым данным автоматически добавляется поле `,c.jsx(n.code,{children:`statusObject`}),` (инстанс статуса запроса).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pathRequest: string | ApiFetch`}),` — путь (строка) или конфигурационный объект запроса.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<ApiData<T>>`}),` — возвращает спарсенные данные ответа сервера (с полями `,c.jsx(n.code,{children:`data`}),`, `,c.jsx(n.code,{children:`statusObject`}),` и др., если возвращается объект).`]}),`
`,c.jsx(n.h3,{id:`сокращенные-методы`,children:`Сокращенные методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(request: ApiFetch): Promise<T>`}),` — Отправляет запрос методом `,c.jsx(n.code,{children:`GET`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`post(request: ApiFetch): Promise<T>`}),` — Отправляет запрос методом `,c.jsx(n.code,{children:`POST`}),`. Идеально для создания/сохранения сущностей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`put(request: ApiFetch): Promise<T>`}),` — Отправляет запрос методом `,c.jsx(n.code,{children:`PUT`}),`. Применяется для обновления данных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`patch(request: ApiFetch): Promise<T>`}),` — Отправляет запрос методом `,c.jsx(n.code,{children:`PATCH`}),`. Используется для частичного обновления данных ресурса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`delete(request: ApiFetch): Promise<T>`}),` — Отправляет запрос методом `,c.jsx(n.code,{children:`DELETE`}),`. Применяется для удаления данных из системы.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`проверка`,children:`Проверка`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isLocalhost(): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если код запущен на локальном сервере.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStatus(): ApiStatus`}),` — Возвращает менеджер `,c.jsx(n.code,{children:`ApiStatus`}),` для работы со статусом последнего запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getResponse(): ApiResponse`}),` — Возвращает менеджер эмуляции `,c.jsx(n.code,{children:`ApiResponse`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsxs(n.p,{children:[`Методы для настройки API (поддерживают чейнинг вызовов, возвращают объект `,c.jsx(n.code,{children:`ApiInstance`}),`):`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setEnd(callback: (query: Response, apiFetch: ApiFetch) => Promise<ApiPreparationEnd>): this`}),` — Устанавливает хук, выполняемый после получения ответа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setHeaders(headers: ApiHeadersValue): this`}),` — Устанавливает глобальные заголовки по умолчанию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setOrigin(origin: string): this`}),` — Устанавливает источник (протокол и домен) для формирования базового URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setPreparation(callback: (apiFetch: ApiFetch) => Promise<void>): this`}),` — Устанавливает хук, выполняемый перед каждым сетевым запросом.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setRequestDefault(request: ApiDefaultValue): this`}),` — Устанавливает общие параметры для всех запросов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setTimeout(timeout: number): this`}),` — Изменяет таймаут запроса в миллисекундах.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setUrl(url: string): this`}),` — Изменяет базовый URL путь для API скриптов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setWrapper(wrapper: <R>(callback: () => Promise<R>, apiFetch: ApiFetch) => Promise<R>): this`}),` — Устанавливает функцию-обертку для запросов.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`вспомогательные`,children:`Вспомогательные`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getUrl(path: string, api?: boolean): string`}),` — Формирует полный адрес к скрипту запроса с подстановкой плейсхолдеров `,c.jsx(n.code,{children:`{locale}`}),`, `,c.jsx(n.code,{children:`{country}`}),`, `,c.jsx(n.code,{children:`{language}`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOrigin(): string`}),` — Возвращает базовый URL источника, объединенный с путем API.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBody(request?: ApiFetch['request'], method?: string): string | FormData | undefined`}),` — Формирует данные для тела запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBodyForGet(request: ApiFetch['request'], path?: string, method?: string): string`}),` — Формирует строку query-параметров для GET-запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getHydration(): ApiHydration`}),` — Возвращает менеджер гидратации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getHydrationScript(): string`}),` — Возвращает строковое представление данных гидратации для клиента.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`объект-apifetch`,children:`Объект ApiFetch`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ApiFetch`}),` — главный конфигурационный объект, передаваемый в методы `,c.jsx(n.code,{children:`request`}),`, `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`post`}),`, `,c.jsx(n.code,{children:`put`}),`, `,c.jsx(n.code,{children:`patch`}),`, `,c.jsx(n.code,{children:`delete`}),`. Все поля опциональны:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path?: string`}),` — путь к endpoint-скрипту относительно базового URL (например: `,c.jsx(n.code,{children:`'users/list'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pathFull?: string`}),` — полный URL запроса. Если указан, игнорирует `,c.jsx(n.code,{children:`api`}),` и `,c.jsx(n.code,{children:`path`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`api?: boolean`}),` — добавлять ли базовый URL перед `,c.jsx(n.code,{children:`path`}),`. По умолчанию: `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method?: ApiMethod`}),` — HTTP-метод (`,c.jsx(n.code,{children:`'GET'`}),`, `,c.jsx(n.code,{children:`'POST'`}),`, `,c.jsx(n.code,{children:`'PUT'`}),`, `,c.jsx(n.code,{children:`'PATCH'`}),`, `,c.jsx(n.code,{children:`'DELETE'`}),`). По умолчанию: `,c.jsx(n.code,{children:`'GET'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`request?: FormData | Record<string, any> | string`}),` — тело запроса (для POST/PUT/PATCH) или query-параметры (for GET). Передается как JSON или `,c.jsx(n.code,{children:`FormData`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string> | null`}),` — дополнительные заголовки запроса. `,c.jsx(n.code,{children:`null`}),` — отключить все заголовки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — значение `,c.jsx(n.code,{children:`Content-Type`}),`. По умолчанию: `,c.jsx(n.code,{children:`'application/json;charset=UTF-8'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`auth?: boolean`}),` — добавить заголовки аутентификации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toData?: boolean`}),` — если `,c.jsx(n.code,{children:`true`}),`, автоматически разворачивает `,c.jsx(n.code,{children:`data`}),` из обертки `,c.jsx(n.code,{children:`{ data: ... }`}),`. По умолчанию: `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`global?: boolean`}),` — использовать глобальный кэш ответов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`devMode?: boolean`}),` — включить логирование разработки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hideError?: boolean`}),` — подавляет вывод ошибок в `,c.jsx(n.code,{children:`console.error`}),` при сбое. По умолчанию: `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`globalPreparation?: boolean`}),` — запускать ли глобальный хук `,c.jsx(n.code,{children:`setPreparation`}),` до этого запроса. По умолчанию: `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`globalEnd?: boolean`}),` — запускать ли глобальный хук `,c.jsx(n.code,{children:`setEnd`}),` после ответа. По умолчанию: `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`queryReturn?: (query: Response) => Promise<any>`}),` — обработчик ответа вместо стандартного чтения JSON.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init?: RequestInit`}),` — дополнительные опции для нативного `,c.jsx(n.code,{children:`fetch()`}),` (CORS, режим кеша и др.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timeout?: number`}),` — таймаут запроса в миллисекундах. По умолчанию: `,c.jsx(n.code,{children:`16000`}),`мс (используется только если не передан `,c.jsx(n.code,{children:`controller`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`controller?: AbortController`}),` — контроллер для отмены запроса. Если передан, таймаут игнорируется.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`retry?: number`}),` — количество повторов после HTTP-ответа со статусом `,c.jsx(n.code,{children:`400`}),` или выше.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`retryDelay?: number`}),` — базовая задержка между повторами в миллисекундах. По умолчанию: `,c.jsx(n.code,{children:`64`}),`мс. Используется алгоритм с джиттером для предотвращения лавинообразных запросов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`endResetLimit?: number`}),` — лимит рекурсивных повторов через `,c.jsx(n.code,{children:`setEnd`}),` с `,c.jsx(n.code,{children:`reset: true`}),`. По умолчанию: `,c.jsx(n.code,{children:`8`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`wrapper?: <R>(callback: () => Promise<R>, apiFetch: ApiFetch) => Promise<R>`}),` — локальная функция-обертка для выполнения данного запроса.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`структура-данных-ответа`,children:`Структура данных ответа`}),`
`,c.jsxs(n.p,{children:[`Запросы возвращают `,c.jsx(n.code,{children:`Promise<ApiData<T>>`}),`.`]}),`
`,c.jsx(n.h3,{id:`apidatat`,children:c.jsx(n.code,{children:`ApiData<T>`})}),`
`,c.jsx(n.p,{children:`Структура возвращаемых данных зависит от типа ответа:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Массив`}),`: Если ответ является массивом, `,c.jsx(n.code,{children:`ApiData<T>`}),` представляет собой `,c.jsx(n.code,{children:`T[]`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Объект`}),`: Если ответ является объектом, `,c.jsx(n.code,{children:`ApiData<T>`}),` включает в себя поля из `,c.jsx(n.code,{children:`T`}),` и стандартную обертку `,c.jsx(n.code,{children:`ApiDataItem<T>`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`apidataitemt`,children:c.jsx(n.code,{children:`ApiDataItem<T>`})}),`
`,c.jsx(n.p,{children:`Объект ответа содержит следующие поля:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: T`}),` — основная полезная нагрузка, если ответ был обернут.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`success?: boolean`}),` — флаг успешности.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status?: ApiStatusType`}),` — тип статуса (`,c.jsx(n.code,{children:`'success'`}),`, `,c.jsx(n.code,{children:`'error'`}),`, `,c.jsx(n.code,{children:`'warning'`}),`, `,c.jsx(n.code,{children:`'info'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message?: string`}),` — сообщение ответа или описание ошибки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`statusObject?: ApiStatusItem`}),` — техническая информация о запросе:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status?: number`}),` — HTTP-код статуса (например, 200, 404).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`statusText?: string`}),` — текст статуса HTTP.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error?: string`}),` — внутреннее сообщение об ошибке, если запрос не удался.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lastResponse?: any`}),` — данные последнего ответа до парсинга.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lastStatus?: ApiStatusType`}),` — статус последнего запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lastMessage?: string`}),` — сообщение последнего запроса.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h2,{id:`отмена-запросов-abortcontroller`,children:`Отмена запросов (AbortController)`}),`
`,c.jsxs(n.p,{children:[`API поддерживает отмену запросов из коробки. Для этого можно передать экземпляр `,c.jsx(n.code,{children:`AbortController`}),` в поле `,c.jsx(n.code,{children:`controller`}),` объекта `,c.jsx(n.code,{children:`ApiFetch`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const controller = new AbortController()

// Запускаем запрос, передавая контроллер
api.get({ path: 'users', controller }).catch(e => {
  if (e.name === 'AbortError') {
    console.log('Запрос был отменен пользователем')
  }
})

// Отменяем при размонтировании компонента (например)
controller.abort()
`})}),`
`,c.jsx(n.h2,{id:`хуки-жизненного-цикла-lifecycle-hooks`,children:`Хуки жизненного цикла (Lifecycle Hooks)`}),`
`,c.jsx(n.p,{children:`Хуки позволяют внедрять логику, которая будет автоматически выполняться для каждого сетевого запроса данного инстанса. Это мощный инструмент для решения таких задач, как:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Динамическое добавление токенов авторизации.`}),`
`,c.jsx(n.li,{children:`Централизованное логирование сетевой активности.`}),`
`,c.jsx(n.li,{children:`Автоматическое обновление истекших токенов (Refresh Token).`}),`
`,c.jsx(n.li,{children:`Глобальное уведомление пользователя об ошибках.`}),`
`]}),`
`,c.jsxs(n.h3,{id:`подготовка-запроса-setpreparation`,children:[`Подготовка запроса (`,c.jsx(n.code,{children:`setPreparation`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Метод `,c.jsx(n.code,{children:`setPreparation`}),` устанавливает callback-функцию, которая вызывается непосредственно перед отправкой запроса на сервер (до выполнения нативного `,c.jsx(n.code,{children:`fetch`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Особенности работы:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Очередность исполнения`}),`: Если одновременно запускается несколько запросов, класс гарантирует, что хук подготовки будет выполнен `,c.jsx(n.strong,{children:`последовательно`}),`. Все последующие запросы будут ждать завершения текущего хука в режиме ожидания (с интервалом опроса 16мс). Это предотвращает конфликты, например, при одновременном обновлении токена несколькими запросами.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Параметры`}),`: Получает объект `,c.jsx(n.code,{children:`apiFetch`}),`, содержащий все текущие настройки запроса. Вы можете изменять этот объект (например, добавляя заголовки или модифицируя тело запроса).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Возвращает`}),`: `,c.jsx(n.code,{children:`Promise<void>`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`api.setPreparation(async (apiFetch) => {
  // Пример: добавление динамического заголовка
  if (apiFetch.auth) {
    const token = await authStore.getToken()
    apiFetch.headers = {
      ...apiFetch.headers,
      'Authorization': \`Bearer \${token}\`
    }
  }
  
  console.log(\`[API] Подготовка запроса: \${apiFetch.method} \${apiFetch.path}\`)
})
`})}),`
`,c.jsxs(n.h3,{id:`завершение-запроса-setend`,children:[`Завершение запроса (`,c.jsx(n.code,{children:`setEnd`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Метод `,c.jsx(n.code,{children:`setEnd`}),` устанавливает callback-функцию, которая вызывается после получения ответа от сервера, но перед тем, как данные будут переданы в вызывающий код.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`query: Response`}),` — нативный объект ответа Fetch API.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiFetch: ApiFetch`}),` — объект параметров, с которыми был выполнен запрос.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<ApiPreparationEnd>`}),`. Объект результата может содержать следующие поля:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset?: boolean`}),` — если установлено в `,c.jsx(n.code,{children:`true`}),`, библиотека прервет текущую цепочку и `,c.jsx(n.strong,{children:`выполнит запрос заново`}),` (рекурсивно) через рандомизированную задержку (см. `,c.jsx(n.code,{children:`retryDelay`}),`). Весь процесс подготовки и выполнения будет запущен повторно. Используется для автоматической обработки обновленных прав доступа. Лимит таких повторов ограничен параметром `,c.jsx(n.code,{children:`endResetLimit`}),` (по умолчанию 8).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: any`}),` — позволяет переопределить данные, которые вернет метод API. Если это поле указано, стандартный механизм чтения ответа (JSON/текст) будет проигнорирован.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`api.setEnd(async (response, apiFetch) => {
  // Пример: автоматическое обновление Refresh Token
  if (response.status === 401) {
    const isSuccess = await authStore.refresh()
    
    if (isSuccess) {
      // Повторить запрос с новым токеном
      return { reset: true }
    }
  }

  // Пример: глобальное уведомление об ошибке
  if (response.status >= 500) {
    notification.error('Сервис временно недоступен')
  }

  return {}
})
`})}),`
`,c.jsx(n.h3,{id:`отключение-хуков-для-конкретного-запроса`,children:`Отключение хуков для конкретного запроса`}),`
`,c.jsxs(n.p,{children:[`Вы можете выборочно отключить выполнение глобальных хуков в объекте `,c.jsx(n.code,{children:`ApiFetch`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`globalPreparation: false`}),` — пропустить выполнение хука `,c.jsx(n.code,{children:`setPreparation`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`globalEnd: false`}),` — пропустить выполнение хука `,c.jsx(n.code,{children:`setEnd`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`обертка-запроса-request-wrapper`,children:`Обертка запроса (Request Wrapper)`}),`
`,c.jsxs(n.p,{children:[`Обертка запросов (`,c.jsx(n.code,{children:`wrapper`}),`) позволяет перехватить и обернуть выполнение физического сетевого запроса в кастомную функцию. Это полезно для интеграции с внешними инструментами мониторинга производительности (APM), такими как Sentry или OpenTelemetry, для трейсинга и измерения времени выполнения запросов.`]}),`
`,c.jsxs(n.p,{children:[`Обертку можно установить как глобально для всего инстанса (через `,c.jsx(n.code,{children:`options.wrapper`}),` или метод `,c.jsx(n.code,{children:`setWrapper`}),`), так и локально для конкретного запроса в объекте `,c.jsx(n.code,{children:`ApiFetch`}),`.`]}),`
`,c.jsx(n.h3,{id:`пример-использования-с-sentry`,children:`Пример использования с Sentry:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import * as Sentry from '@sentry/vue'

// Глобальная настройка для всех запросов
api.setWrapper(async (callback, apiFetch) => {
  const name = \`\${apiFetch.method || 'GET'} \${apiFetch.path || ''}\`
  return Sentry.startSpan({ name, op: 'http.client' }, callback)
})

// Настройка для конкретного запроса (переопределяет глобальную обертку)
const data = await api.get({
  path: 'critical-action',
  wrapper: async (callback) => {
    return Sentry.startSpan({ name: 'CRITICAL_ACTION' }, callback)
  }
})
`})}),`
`,c.jsx(n.h2,{id:`гидратация`,children:`Гидратация`}),`
`,c.jsx(n.p,{children:`Гидратация — это механизм передачи данных, полученных в ходе серверного рендеринга (SSR), на сторону клиента. Это позволяет избежать повторного выполнения тех же самых сетевых запросов сразу после загрузки страницы в браузере, что значительно ускоряет отрисовку и снижает нагрузку на сервер.`}),`
`,c.jsx(n.h3,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`На стороне сервера (SSR):`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Все выполненные запросы (обычно метода `,c.jsx(n.code,{children:`GET`}),` с параметром `,c.jsx(n.code,{children:`global: true`}),`) автоматически сохраняются в списке гидратации.`]}),`
`,c.jsxs(n.li,{children:[`После завершения формирования страницы необходимо вызвать метод `,c.jsx(n.code,{children:`api.getHydrationScript()`}),` и вставить полученную строку в HTML-шаблон (обычно в конец тега `,c.jsx(n.code,{children:`<body>`}),`).`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`На стороне клиента (Браузер):`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`При создании экземпляра `,c.jsx(n.code,{children:`ApiInstance`}),` он автоматически ищет на странице скрипт с данными гидратации.`]}),`
`,c.jsx(n.li,{children:`Найденные данные загружаются в систему и подставляются вместо первого вызова аналогичных запросов.`}),`
`,c.jsx(n.li,{children:`Таким образом, клиентский код получает данные мгновенно, не дожидаясь ответа от сети.`}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`пример-использования-ssr`,children:`Пример использования (SSR)`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// На сервере
const api = new ApiInstance();
await api.get({ path: 'settings' });

// В шаблоне страницы (например, в конце body)
// Метод вернет строку: <script id="__ui:api:hydration:id__" type="application/json">[...]<\/script>
const hydrationScript = api.getHydrationScript();
`})}),`
`,c.jsx(n.h2,{id:`кэширование`,children:`Кэширование`}),`
`,c.jsxs(n.p,{children:[`Библиотека предоставляет встроенный механизм кэширования ответов, который позволяет сохранять результаты запросов в памяти или во внешнем хранилище (например, `,c.jsx(n.code,{children:`LocalStorage`}),`).`]}),`
`,c.jsx(n.h3,{id:`основные-возможности`,children:`Основные возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Время жизни (TTL)`}),` — для каждого запроса можно указать время актуальности кэша в секундах.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Внешние хранилища`}),` — возможность интеграции с любым асинхронным хранилищем данных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическая очистка`}),` — старые данные удаляются из памяти при превышении лимитов.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`настройка-внешнего-хранилища`,children:`Настройка внешнего хранилища`}),`
`,c.jsxs(n.p,{children:[`По умолчанию кэш работает только в оперативной памяти и сбрасывается при перезагрузке страницы. Чтобы сохранять данные надолго, необходимо инициализировать `,c.jsx(n.code,{children:`ApiCache`}),` своими слушателями (например, используя `,c.jsx(n.code,{children:`LocalStorage`}),` или `,c.jsx(n.code,{children:`IndexedDB`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { ApiCache, DataStorage } from '@dxtmisha/functional-basic';

// Пример инициализации с использованием LocalStorage через обертку DataStorage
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
`})}),`
`,c.jsx(n.h3,{id:`использование-в-запросах`,children:`Использование в запросах`}),`
`,c.jsxs(n.p,{children:[`Для включения кэширования достаточно передать время в секундах в поле `,c.jsx(n.code,{children:`cache`}),` объекта `,c.jsx(n.code,{children:`ApiFetch`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// Кэшировать ответ на 1 час (3600 секунд)
const data = await api.get({
  path: 'catalog/list',
  cache: 3600
});
`})}),`
`,c.jsx(n.p,{children:`Если данные есть в кэше и их время жизни не истекло, библиотека вернет их мгновенно, не выполняя реальный запрос к серверу.`}),`
`,c.jsx(n.h2,{id:`эмуляция-ответов`,children:`Эмуляция ответов`}),`
`,c.jsxs(n.p,{children:[`Менеджер эмуляции `,c.jsx(n.code,{children:`ApiResponse`}),` (доступен через `,c.jsx(n.code,{children:`api.getResponse()`}),`) позволяет настраивать мок-ответы для определенных путей — это невероятно полезно при разработке UI без готового Backend API или для написания тестов.`]}),`
`,c.jsx(n.h3,{id:`регистрация-мок-ответов`,children:`Регистрация мок-ответов`}),`
`,c.jsxs(n.p,{children:[`Метод `,c.jsx(n.code,{children:`add`}),` принимает объект типа `,c.jsx(n.code,{children:`ApiResponseItem`}),` или массив таких объектов.`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Важные поля `,c.jsx(n.code,{children:`ApiResponseItem`}),`:`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path`}),` — Строка (точное совпадение) или Регулярное выражение (`,c.jsx(n.code,{children:`RegExp`}),`) для перехвата пути.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method`}),` — HTTP метод (`,c.jsx(n.code,{children:`ApiMethodItem.get`}),`, `,c.jsx(n.code,{children:`post`}),`, `,c.jsx(n.code,{children:`put`}),`, `,c.jsx(n.code,{children:`patch`}),` и т.д.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`request`}),` — (Опционально) Фильтр по телу запроса. Можно использовать специальный маркер `,c.jsx(n.code,{children:`'*any'`}),`, чтобы перехватывать любые данные.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response`}),` — Статический объект с данными ответа `,c.jsx(n.em,{children:`или`}),` функция `,c.jsx(n.code,{children:`(request) => any`}),`, генерирующая ответ динамически на основе параметров запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disable`}),` — (Опционально) Отключить этот мок (boolean или callback).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isForGlobal`}),` — (Опционально) Пометить как глобальный мок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lag`}),` — (Опционально) Имитировать задержку сети (`,c.jsx(n.code,{children:`boolean`}),`), добавляет случайный setTimeout от 0 до 2000мс.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const responseManager = api.getResponse()

// Включить режим разработчика (в консоль будут выводиться логи перехваченных запросов)
responseManager.setDevMode(true)

// Пример 1: Статический ответ на GET запрос
responseManager.add({
  path: 'users/profile', // можно использовать строку или RegExp
  method: 'GET',
  response: { id: 1, name: 'Admin', role: 'superuser' },
  lag: true // Искусственная задержка (lag) для симуляции реального сетевого пинга
})

// Пример 2: Динамический ответ с функцией (полезно для пагинации или поиска)
responseManager.add({
  path: /users\\/search/, // перехватываем по RegExp
  method: 'GET',
  // Функция получает оригинальные параметры, переданные в request
  response: (request) => {
    return [
        { id: 1, name: \`Искали: \${request.query}\` }
    ]
  }
})

// Пример 3: Перехват POST запроса с любым телом
responseManager.add({
  path: 'users/create',
  method: 'POST',
  request: '*any', // маркер *any позволяет игнорировать проверку тела запроса
  response: { success: true, message: 'Пользователь успешно создан (MOCK)' }
})

// Использование в коде (сетевой запрос не уйдет, вернется мок)
const profile = await api.get({ path: 'users/profile' })
`})}),`
`,c.jsx(n.h3,{id:`приоритет-и-фильтрация-моков`,children:`Приоритет и фильтрация моков`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Эмулятор (mock) срабатывает `,c.jsx(n.strong,{children:`до`}),` реального `,c.jsx(n.code,{children:`fetch`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Если эмулятор не находит совпадений (по `,c.jsx(n.code,{children:`path`}),`, `,c.jsx(n.code,{children:`method`}),` или `,c.jsx(n.code,{children:`request`}),`), класс выполнит реальный сетевой запрос к серверу.`]}),`
`,c.jsxs(n.li,{children:[`Вы можете отключить определенный мок, передав функцию в поле `,c.jsx(n.code,{children:`disable: () => true`}),`. Метод `,c.jsx(n.code,{children:`add`}),` не будет его перехватывать.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { ApiInstance } from '@dxtmisha/functional-basic'

const api = new ApiInstance()

// Конфигурация API
api.setUrl('https://api.example.com/v1/')
   .setHeaders({ 'Authorization': 'Bearer token123' })
   .setRequestDefault({ source: 'webapp' })

// Отслеживание подготовки перед началом (hook)
api.setPreparation(async (apiFetch) => {
    console.log('Начинается запрос к:', apiFetch.path)
})

// Простой GET запрос с обработкой ошибок
try {
  const data = await api.get({ path: 'users' })
  // Из объекта ответа также можно извлечь встроенный статус (если возвращается объект):
  // console.log(data.statusObject.getStatus())
} catch (e) {
  console.error('Сетевая ошибка при запросе пользователей:', e)
}

// POST запрос с телом и возможностью отмены
const abortCtrl = new AbortController()
try {
  const newUser = await api.post({
    path: 'users/create',
    request: { name: 'John Doe', age: 30 },
    controller: abortCtrl
  })
} catch (e) {
  if (e.name === 'AbortError') console.log('Запрос отменен!')
}

// Отмена в случае необходимости
// abortCtrl.abort()
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};