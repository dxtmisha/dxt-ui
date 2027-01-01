import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/ApiInstance - Управление запросами`}),`
`,c.jsx(t.h1,{id:`класс-apiinstance`,children:`Класс ApiInstance`}),`
`,c.jsx(t.p,{children:`Класс для работы с сетевыми запросами через Fetch API. Предоставляет расширенные возможности конфигурирования, глобальной обработки статусов, эмуляции ответов, установки хуков подготовки и автоматического парсинга данных.`}),`
`,c.jsxs(t.p,{children:[`Включает тесную интеграцию с зависимыми классами: `,c.jsx(t.code,{children:`ApiStatus`}),`, `,c.jsx(t.code,{children:`ApiResponse`}),`, `,c.jsx(t.code,{children:`ApiPreparation`}),`, `,c.jsx(t.code,{children:`ApiDefault`}),` и `,c.jsx(t.code,{children:`ApiHeaders`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`CRUD методы`}),` — удобные алиасы `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`post`}),`, `,c.jsx(t.code,{children:`put`}),`, `,c.jsx(t.code,{children:`patch`}),`, `,c.jsx(t.code,{children:`delete`}),` для работы с HTTP-запросами`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Глобальная конфигурация`}),` — установка базового URL, заголовков и параметров по умолчанию для всех запросов`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Хуки жизненного цикла`}),` — возможность задать функции, выполняемые до (`,c.jsx(t.code,{children:`setPreparation`}),`) и после (`,c.jsx(t.code,{children:`setEnd`}),`) каждого запроса`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Отслеживание статуса`}),` — доступ к статусу и ошибкам последнего запроса через `,c.jsx(t.code,{children:`ApiStatus`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Гидратация`}),` — передача данных от сервера к клиенту (SSR) для мгновенной отрисовки`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Кэширование`}),` — сохранение ответов во внутреннем или внешнем хранилище через `,c.jsx(t.code,{children:`ApiCache`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Эмуляция ответов`}),` — гибкое управление мок-данными через `,c.jsx(t.code,{children:`ApiResponse`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматический парсинг`}),` — преобразование тела запроса в JSON/FormData и автоматическое извлечение данных из JSON-ответов`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Геолокация`}),` — автоматическая подстановка `,c.jsx(t.code,{children:`{locale}`}),`, `,c.jsx(t.code,{children:`{country}`}),`, `,c.jsx(t.code,{children:`{language}`}),` в пути запросов`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsxs(t.p,{children:[`Экземпляр `,c.jsx(t.code,{children:`ApiInstance`}),` может быть настроен во время инициализации с помощью пользовательских классов зависимостей или конкретных экземпляров.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url: string`}),` — базовый путь для всех запросов (по умолчанию: `,c.jsx(t.code,{children:`'/api/'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: ApiInstanceOptions`}),` — объект конфигурации для внедрения зависимостей.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`apiinstanceoptions`,children:c.jsx(t.code,{children:`ApiInstanceOptions`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headersClass?: typeof ApiHeaders`}),` — класс для управления заголовками.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`requestDefaultClass?: typeof ApiDefault`}),` — класс для параметров запроса по умолчанию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`statusClass?: typeof ApiStatus`}),` — класс для отслеживания статуса запросов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`responseClass?: typeof ApiResponse`}),` — класс для эмуляции ответов и кэширования.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`preparationClass?: typeof ApiPreparation`}),` — класс для управления хуками жизненного цикла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`loadingClass?: LoadingInstance`}),` — экземпляр менеджера индикации загрузки (по умолчанию: `,c.jsx(t.code,{children:`Loading.getItem()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorCenterClass?: ErrorCenterInstance`}),` — экземпляр центра ошибок для вызова событий (по умолчанию: `,c.jsx(t.code,{children:`ErrorCenter.getItem()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hydrationClass?: typeof ApiHydration`}),` — класс для управления гидратацией SSR.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`wrapper?: <R>(callback: () => Promise<R>, apiFetch: ApiFetch) => Promise<R>`}),` — функция-обертка для выполнения запросов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`действие`,children:`Действие`}),`
`,c.jsx(t.h4,{id:`request`,children:c.jsx(t.code,{children:`request`})}),`
`,c.jsxs(t.p,{children:[`Универсальный метод для выполнения сетевого HTTP-запроса. Если передана строка, выполняется простой `,c.jsx(t.code,{children:`GET`}),` запрос по этому адресу.
В случае сетевых сбоев (например, 500 статус) метод явно выбрасывает исключение (`,c.jsx(t.code,{children:`throw e`}),`), что позволяет перехватывать ошибки в `,c.jsx(t.code,{children:`try/catch`}),`. Если сервер возвращает JSON объект, к возвращаемым данным автоматически добавляется поле `,c.jsx(t.code,{children:`statusObject`}),` (инстанс статуса запроса).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pathRequest: string | ApiFetch`}),` — путь (строка) или конфигурационный объект запроса.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<ApiData<T>>`}),` — возвращает спарсенные данные ответа сервера (с полями `,c.jsx(t.code,{children:`data`}),`, `,c.jsx(t.code,{children:`statusObject`}),` и др., если возвращается объект).`]}),`
`,c.jsx(t.h3,{id:`сокращенные-методы`,children:`Сокращенные методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(request: ApiFetch): Promise<T>`}),` — Отправляет запрос методом `,c.jsx(t.code,{children:`GET`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`post(request: ApiFetch): Promise<T>`}),` — Отправляет запрос методом `,c.jsx(t.code,{children:`POST`}),`. Идеально для создания/сохранения сущностей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`put(request: ApiFetch): Promise<T>`}),` — Отправляет запрос методом `,c.jsx(t.code,{children:`PUT`}),`. Применяется для обновления данных.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`patch(request: ApiFetch): Promise<T>`}),` — Отправляет запрос методом `,c.jsx(t.code,{children:`PATCH`}),`. Используется для частичного обновления данных ресурса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`delete(request: ApiFetch): Promise<T>`}),` — Отправляет запрос методом `,c.jsx(t.code,{children:`DELETE`}),`. Применяется для удаления данных из системы.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`проверка`,children:`Проверка`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isLocalhost(): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если код запущен на локальном сервере.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStatus(): ApiStatus`}),` — Возвращает менеджер `,c.jsx(t.code,{children:`ApiStatus`}),` для работы со статусом последнего запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getResponse(): ApiResponse`}),` — Возвращает менеджер эмуляции `,c.jsx(t.code,{children:`ApiResponse`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsxs(t.p,{children:[`Методы для настройки API (поддерживают чейнинг вызовов, возвращают объект `,c.jsx(t.code,{children:`ApiInstance`}),`):`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setEnd(callback: (query: Response, apiFetch: ApiFetch) => Promise<ApiPreparationEnd>): this`}),` — Устанавливает хук, выполняемый после получения ответа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setHeaders(headers: ApiHeadersValue): this`}),` — Устанавливает глобальные заголовки по умолчанию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setOrigin(origin: string): this`}),` — Устанавливает источник (протокол и домен) для формирования базового URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setPreparation(callback: (apiFetch: ApiFetch) => Promise<void>): this`}),` — Устанавливает хук, выполняемый перед каждым сетевым запросом.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setRequestDefault(request: ApiDefaultValue): this`}),` — Устанавливает общие параметры для всех запросов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTimeout(timeout: number): this`}),` — Изменяет таймаут запроса в миллисекундах.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setUrl(url: string): this`}),` — Изменяет базовый URL путь для API скриптов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setWrapper(wrapper: <R>(callback: () => Promise<R>, apiFetch: ApiFetch) => Promise<R>): this`}),` — Устанавливает функцию-обертку для запросов.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`вспомогательные`,children:`Вспомогательные`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getUrl(path: string, api?: boolean): string`}),` — Формирует полный адрес к скрипту запроса с подстановкой плейсхолдеров `,c.jsx(t.code,{children:`{locale}`}),`, `,c.jsx(t.code,{children:`{country}`}),`, `,c.jsx(t.code,{children:`{language}`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getOrigin(): string`}),` — Возвращает базовый URL источника, объединенный с путем API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBody(request?: ApiFetch['request'], method?: string): string | FormData | undefined`}),` — Формирует данные для тела запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBodyForGet(request: ApiFetch['request'], path?: string, method?: string): string`}),` — Формирует строку query-параметров для GET-запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getHydration(): ApiHydration`}),` — Возвращает менеджер гидратации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getHydrationScript(): string`}),` — Возвращает строковое представление данных гидратации для клиента.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`объект-apifetch`,children:`Объект ApiFetch`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ApiFetch`}),` — главный конфигурационный объект, передаваемый в методы `,c.jsx(t.code,{children:`request`}),`, `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`post`}),`, `,c.jsx(t.code,{children:`put`}),`, `,c.jsx(t.code,{children:`patch`}),`, `,c.jsx(t.code,{children:`delete`}),`. Все поля опциональны:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path?: string`}),` — путь к endpoint-скрипту относительно базового URL (например: `,c.jsx(t.code,{children:`'users/list'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pathFull?: string`}),` — полный URL запроса. Если указан, игнорирует `,c.jsx(t.code,{children:`api`}),` и `,c.jsx(t.code,{children:`path`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`api?: boolean`}),` — добавлять ли базовый URL перед `,c.jsx(t.code,{children:`path`}),`. По умолчанию: `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`method?: ApiMethod`}),` — HTTP-метод (`,c.jsx(t.code,{children:`'GET'`}),`, `,c.jsx(t.code,{children:`'POST'`}),`, `,c.jsx(t.code,{children:`'PUT'`}),`, `,c.jsx(t.code,{children:`'PATCH'`}),`, `,c.jsx(t.code,{children:`'DELETE'`}),`). По умолчанию: `,c.jsx(t.code,{children:`'GET'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`request?: FormData | Record<string, any> | string`}),` — тело запроса (для POST/PUT/PATCH) или query-параметры (for GET). Передается как JSON или `,c.jsx(t.code,{children:`FormData`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string> | null`}),` — дополнительные заголовки запроса. `,c.jsx(t.code,{children:`null`}),` — отключить все заголовки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — значение `,c.jsx(t.code,{children:`Content-Type`}),`. По умолчанию: `,c.jsx(t.code,{children:`'application/json;charset=UTF-8'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`auth?: boolean`}),` — добавить заголовки аутентификации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toData?: boolean`}),` — если `,c.jsx(t.code,{children:`true`}),`, автоматически разворачивает `,c.jsx(t.code,{children:`data`}),` из обертки `,c.jsx(t.code,{children:`{ data: ... }`}),`. По умолчанию: `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`global?: boolean`}),` — использовать глобальный кэш ответов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`devMode?: boolean`}),` — включить логирование разработки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hideError?: boolean`}),` — подавляет вывод ошибок в `,c.jsx(t.code,{children:`console.error`}),` при сбое. По умолчанию: `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`globalPreparation?: boolean`}),` — запускать ли глобальный хук `,c.jsx(t.code,{children:`setPreparation`}),` до этого запроса. По умолчанию: `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`globalEnd?: boolean`}),` — запускать ли глобальный хук `,c.jsx(t.code,{children:`setEnd`}),` после ответа. По умолчанию: `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`queryReturn?: (query: Response) => Promise<any>`}),` — обработчик ответа вместо стандартного чтения JSON.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init?: RequestInit`}),` — дополнительные опции для нативного `,c.jsx(t.code,{children:`fetch()`}),` (CORS, режим кеша и др.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timeout?: number`}),` — таймаут запроса в миллисекундах. По умолчанию: `,c.jsx(t.code,{children:`16000`}),`мс (используется только если не передан `,c.jsx(t.code,{children:`controller`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`controller?: AbortController`}),` — контроллер для отмены запроса. Если передан, таймаут игнорируется.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`retry?: number`}),` — количество повторов после HTTP-ответа со статусом `,c.jsx(t.code,{children:`400`}),` или выше.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`retryDelay?: number`}),` — базовая задержка между повторами в миллисекундах. По умолчанию: `,c.jsx(t.code,{children:`64`}),`мс. Используется алгоритм с джиттером для предотвращения лавинообразных запросов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`endResetLimit?: number`}),` — лимит рекурсивных повторов через `,c.jsx(t.code,{children:`setEnd`}),` с `,c.jsx(t.code,{children:`reset: true`}),`. По умолчанию: `,c.jsx(t.code,{children:`8`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`wrapper?: <R>(callback: () => Promise<R>, apiFetch: ApiFetch) => Promise<R>`}),` — локальная функция-обертка для выполнения данного запроса.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`структура-данных-ответа`,children:`Структура данных ответа`}),`
`,c.jsxs(t.p,{children:[`Запросы возвращают `,c.jsx(t.code,{children:`Promise<ApiData<T>>`}),`.`]}),`
`,c.jsx(t.h3,{id:`apidatat`,children:c.jsx(t.code,{children:`ApiData<T>`})}),`
`,c.jsx(t.p,{children:`Структура возвращаемых данных зависит от типа ответа:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Массив`}),`: Если ответ является массивом, `,c.jsx(t.code,{children:`ApiData<T>`}),` представляет собой `,c.jsx(t.code,{children:`T[]`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Объект`}),`: Если ответ является объектом, `,c.jsx(t.code,{children:`ApiData<T>`}),` включает в себя поля из `,c.jsx(t.code,{children:`T`}),` и стандартную обертку `,c.jsx(t.code,{children:`ApiDataItem<T>`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`apidataitemt`,children:c.jsx(t.code,{children:`ApiDataItem<T>`})}),`
`,c.jsx(t.p,{children:`Объект ответа содержит следующие поля:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: T`}),` — основная полезная нагрузка, если ответ был обернут.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`success?: boolean`}),` — флаг успешности.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status?: ApiStatusType`}),` — тип статуса (`,c.jsx(t.code,{children:`'success'`}),`, `,c.jsx(t.code,{children:`'error'`}),`, `,c.jsx(t.code,{children:`'warning'`}),`, `,c.jsx(t.code,{children:`'info'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message?: string`}),` — сообщение ответа или описание ошибки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`statusObject?: ApiStatusItem`}),` — техническая информация о запросе:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status?: number`}),` — HTTP-код статуса (например, 200, 404).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`statusText?: string`}),` — текст статуса HTTP.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error?: string`}),` — внутреннее сообщение об ошибке, если запрос не удался.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lastResponse?: any`}),` — данные последнего ответа до парсинга.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lastStatus?: ApiStatusType`}),` — статус последнего запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lastMessage?: string`}),` — сообщение последнего запроса.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h2,{id:`отмена-запросов-abortcontroller`,children:`Отмена запросов (AbortController)`}),`
`,c.jsxs(t.p,{children:[`API поддерживает отмену запросов из коробки. Для этого можно передать экземпляр `,c.jsx(t.code,{children:`AbortController`}),` в поле `,c.jsx(t.code,{children:`controller`}),` объекта `,c.jsx(t.code,{children:`ApiFetch`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const controller = new AbortController()

// Запускаем запрос, передавая контроллер
api.get({ path: 'users', controller }).catch(e => {
  if (e.name === 'AbortError') {
    console.log('Запрос был отменен пользователем')
  }
})

// Отменяем при размонтировании компонента (например)
controller.abort()
`})}),`
`,c.jsx(t.h2,{id:`хуки-жизненного-цикла-lifecycle-hooks`,children:`Хуки жизненного цикла (Lifecycle Hooks)`}),`
`,c.jsx(t.p,{children:`Хуки позволяют внедрять логику, которая будет автоматически выполняться для каждого сетевого запроса данного инстанса. Это мощный инструмент для решения таких задач, как:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Динамическое добавление токенов авторизации.`}),`
`,c.jsx(t.li,{children:`Централизованное логирование сетевой активности.`}),`
`,c.jsx(t.li,{children:`Автоматическое обновление истекших токенов (Refresh Token).`}),`
`,c.jsx(t.li,{children:`Глобальное уведомление пользователя об ошибках.`}),`
`]}),`
`,c.jsxs(t.h3,{id:`подготовка-запроса-setpreparation`,children:[`Подготовка запроса (`,c.jsx(t.code,{children:`setPreparation`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Метод `,c.jsx(t.code,{children:`setPreparation`}),` устанавливает callback-функцию, которая вызывается непосредственно перед отправкой запроса на сервер (до выполнения нативного `,c.jsx(t.code,{children:`fetch`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Особенности работы:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Очередность исполнения`}),`: Если одновременно запускается несколько запросов, класс гарантирует, что хук подготовки будет выполнен `,c.jsx(t.strong,{children:`последовательно`}),`. Все последующие запросы будут ждать завершения текущего хука в режиме ожидания (с интервалом опроса 16мс). Это предотвращает конфликты, например, при одновременном обновлении токена несколькими запросами.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Параметры`}),`: Получает объект `,c.jsx(t.code,{children:`apiFetch`}),`, содержащий все текущие настройки запроса. Вы можете изменять этот объект (например, добавляя заголовки или модифицируя тело запроса).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Возвращает`}),`: `,c.jsx(t.code,{children:`Promise<void>`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`api.setPreparation(async (apiFetch) => {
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
`,c.jsxs(t.h3,{id:`завершение-запроса-setend`,children:[`Завершение запроса (`,c.jsx(t.code,{children:`setEnd`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Метод `,c.jsx(t.code,{children:`setEnd`}),` устанавливает callback-функцию, которая вызывается после получения ответа от сервера, но перед тем, как данные будут переданы в вызывающий код.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`query: Response`}),` — нативный объект ответа Fetch API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiFetch: ApiFetch`}),` — объект параметров, с которыми был выполнен запрос.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<ApiPreparationEnd>`}),`. Объект результата может содержать следующие поля:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset?: boolean`}),` — если установлено в `,c.jsx(t.code,{children:`true`}),`, библиотека прервет текущую цепочку и `,c.jsx(t.strong,{children:`выполнит запрос заново`}),` (рекурсивно) через рандомизированную задержку (см. `,c.jsx(t.code,{children:`retryDelay`}),`). Весь процесс подготовки и выполнения будет запущен повторно. Используется для автоматической обработки обновленных прав доступа. Лимит таких повторов ограничен параметром `,c.jsx(t.code,{children:`endResetLimit`}),` (по умолчанию 8).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: any`}),` — позволяет переопределить данные, которые вернет метод API. Если это поле указано, стандартный механизм чтения ответа (JSON/текст) будет проигнорирован.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`api.setEnd(async (response, apiFetch) => {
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
`,c.jsx(t.h3,{id:`отключение-хуков-для-конкретного-запроса`,children:`Отключение хуков для конкретного запроса`}),`
`,c.jsxs(t.p,{children:[`Вы можете выборочно отключить выполнение глобальных хуков в объекте `,c.jsx(t.code,{children:`ApiFetch`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`globalPreparation: false`}),` — пропустить выполнение хука `,c.jsx(t.code,{children:`setPreparation`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`globalEnd: false`}),` — пропустить выполнение хука `,c.jsx(t.code,{children:`setEnd`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`обертка-запроса-request-wrapper`,children:`Обертка запроса (Request Wrapper)`}),`
`,c.jsxs(t.p,{children:[`Обертка запросов (`,c.jsx(t.code,{children:`wrapper`}),`) позволяет перехватить и обернуть выполнение физического сетевого запроса в кастомную функцию. Это полезно для интеграции с внешними инструментами мониторинга производительности (APM), такими как Sentry или OpenTelemetry, для трейсинга и измерения времени выполнения запросов.`]}),`
`,c.jsxs(t.p,{children:[`Обертку можно установить как глобально для всего инстанса (через `,c.jsx(t.code,{children:`options.wrapper`}),` или метод `,c.jsx(t.code,{children:`setWrapper`}),`), так и локально для конкретного запроса в объекте `,c.jsx(t.code,{children:`ApiFetch`}),`.`]}),`
`,c.jsx(t.h3,{id:`пример-использования-с-sentry`,children:`Пример использования с Sentry:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import * as Sentry from '@sentry/vue'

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
`,c.jsx(t.h2,{id:`гидратация`,children:`Гидратация`}),`
`,c.jsx(t.p,{children:`Гидратация — это механизм передачи данных, полученных в ходе серверного рендеринга (SSR), на сторону клиента. Это позволяет избежать повторного выполнения тех же самых сетевых запросов сразу после загрузки страницы в браузере, что значительно ускоряет отрисовку и снижает нагрузку на сервер.`}),`
`,c.jsx(t.h3,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`На стороне сервера (SSR):`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Все выполненные запросы (обычно метода `,c.jsx(t.code,{children:`GET`}),` с параметром `,c.jsx(t.code,{children:`global: true`}),`) автоматически сохраняются в списке гидратации.`]}),`
`,c.jsxs(t.li,{children:[`После завершения формирования страницы необходимо вызвать метод `,c.jsx(t.code,{children:`api.getHydrationScript()`}),` и вставить полученную строку в HTML-шаблон (обычно в конец тега `,c.jsx(t.code,{children:`<body>`}),`).`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`На стороне клиента (Браузер):`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`При создании экземпляра `,c.jsx(t.code,{children:`ApiInstance`}),` он автоматически ищет на странице скрипт с данными гидратации.`]}),`
`,c.jsx(t.li,{children:`Найденные данные загружаются в систему и подставляются вместо первого вызова аналогичных запросов.`}),`
`,c.jsx(t.li,{children:`Таким образом, клиентский код получает данные мгновенно, не дожидаясь ответа от сети.`}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`пример-использования-ssr`,children:`Пример использования (SSR)`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// На сервере
const api = new ApiInstance();
await api.get({ path: 'settings' });

// В шаблоне страницы (например, в конце body)
// Метод вернет строку: <script id="__ui:api:hydration:id__" type="application/json">[...]<\/script>
const hydrationScript = api.getHydrationScript();
`})}),`
`,c.jsx(t.h2,{id:`кэширование`,children:`Кэширование`}),`
`,c.jsxs(t.p,{children:[`Библиотека предоставляет встроенный механизм кэширования ответов, который позволяет сохранять результаты запросов в памяти или во внешнем хранилище (например, `,c.jsx(t.code,{children:`LocalStorage`}),`).`]}),`
`,c.jsx(t.h3,{id:`основные-возможности`,children:`Основные возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Время жизни (TTL)`}),` — для каждого запроса можно указать время актуальности кэша в секундах.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Внешние хранилища`}),` — возможность интеграции с любым асинхронным хранилищем данных.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическая очистка`}),` — старые данные удаляются из памяти при превышении лимитов.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`настройка-внешнего-хранилища`,children:`Настройка внешнего хранилища`}),`
`,c.jsxs(t.p,{children:[`По умолчанию кэш работает только в оперативной памяти и сбрасывается при перезагрузке страницы. Чтобы сохранять данные надолго, необходимо инициализировать `,c.jsx(t.code,{children:`ApiCache`}),` своими слушателями (например, используя `,c.jsx(t.code,{children:`LocalStorage`}),` или `,c.jsx(t.code,{children:`IndexedDB`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { ApiCache, DataStorage } from '@dxtmisha/functional-basic';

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
`,c.jsx(t.h3,{id:`использование-в-запросах`,children:`Использование в запросах`}),`
`,c.jsxs(t.p,{children:[`Для включения кэширования достаточно передать время в секундах в поле `,c.jsx(t.code,{children:`cache`}),` объекта `,c.jsx(t.code,{children:`ApiFetch`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Кэшировать ответ на 1 час (3600 секунд)
const data = await api.get({
  path: 'catalog/list',
  cache: 3600
});
`})}),`
`,c.jsx(t.p,{children:`Если данные есть в кэше и их время жизни не истекло, библиотека вернет их мгновенно, не выполняя реальный запрос к серверу.`}),`
`,c.jsx(t.h2,{id:`эмуляция-ответов`,children:`Эмуляция ответов`}),`
`,c.jsxs(t.p,{children:[`Менеджер эмуляции `,c.jsx(t.code,{children:`ApiResponse`}),` (доступен через `,c.jsx(t.code,{children:`api.getResponse()`}),`) позволяет настраивать мок-ответы для определенных путей — это невероятно полезно при разработке UI без готового Backend API или для написания тестов.`]}),`
`,c.jsx(t.h3,{id:`регистрация-мок-ответов`,children:`Регистрация мок-ответов`}),`
`,c.jsxs(t.p,{children:[`Метод `,c.jsx(t.code,{children:`add`}),` принимает объект типа `,c.jsx(t.code,{children:`ApiResponseItem`}),` или массив таких объектов.`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Важные поля `,c.jsx(t.code,{children:`ApiResponseItem`}),`:`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path`}),` — Строка (точное совпадение) или Регулярное выражение (`,c.jsx(t.code,{children:`RegExp`}),`) для перехвата пути.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`method`}),` — HTTP метод (`,c.jsx(t.code,{children:`ApiMethodItem.get`}),`, `,c.jsx(t.code,{children:`post`}),`, `,c.jsx(t.code,{children:`put`}),`, `,c.jsx(t.code,{children:`patch`}),` и т.д.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`request`}),` — (Опционально) Фильтр по телу запроса. Можно использовать специальный маркер `,c.jsx(t.code,{children:`'*any'`}),`, чтобы перехватывать любые данные.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response`}),` — Статический объект с данными ответа `,c.jsx(t.em,{children:`или`}),` функция `,c.jsx(t.code,{children:`(request) => any`}),`, генерирующая ответ динамически на основе параметров запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`disable`}),` — (Опционально) Отключить этот мок (boolean или callback).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isForGlobal`}),` — (Опционально) Пометить как глобальный мок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lag`}),` — (Опционально) Имитировать задержку сети (`,c.jsx(t.code,{children:`boolean`}),`), добавляет случайный setTimeout от 0 до 2000мс.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const responseManager = api.getResponse()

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
`,c.jsx(t.h3,{id:`приоритет-и-фильтрация-моков`,children:`Приоритет и фильтрация моков`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Эмулятор (mock) срабатывает `,c.jsx(t.strong,{children:`до`}),` реального `,c.jsx(t.code,{children:`fetch`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Если эмулятор не находит совпадений (по `,c.jsx(t.code,{children:`path`}),`, `,c.jsx(t.code,{children:`method`}),` или `,c.jsx(t.code,{children:`request`}),`), класс выполнит реальный сетевой запрос к серверу.`]}),`
`,c.jsxs(t.li,{children:[`Вы можете отключить определенный мок, передав функцию в поле `,c.jsx(t.code,{children:`disable: () => true`}),`. Метод `,c.jsx(t.code,{children:`add`}),` не будет его перехватывать.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { ApiInstance } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};