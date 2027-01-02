import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/ApiPreparation - Подготовка запросов API`}),`
`,c.jsx(t.h1,{id:`класс-apipreparation`,children:`Класс ApiPreparation`}),`
`,c.jsx(t.p,{children:`Специализированный класс, предназначенный для обработки задач и побочных эффектов непосредственно перед и после выполнения API-запроса. Он служит для глобального перехвата запросов через хуки, позволяя манипулировать состоянием или запускать глобальную логику, такую как обновление токенов или логирование.`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ApiPreparation`}),` является `,c.jsx(t.strong,{children:`вспомогательным классом`}),`, предназначенным для управления жизненным циклом запросов. В большинстве случаев рекомендуется взаимодействовать с хуками через методы `,c.jsx(t.code,{children:`setPreparation`}),` и `,c.jsx(t.code,{children:`setEnd`}),` основного инстанса `,c.jsx(t.code,{children:`Api`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ограниченное ожидание`}),` — каждый запрос ждёт активные хуки подготовки в пределах собственного лимита.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Глобальный перехват`}),` — предоставляет единую точку входа и выхода для всего сетевого трафика, инициируемого родительским менеджером.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Повтор запроса`}),` — хуки после запроса могут сигнализировать системе о необходимости автоматического повтора запроса после изменения состояния.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`действие`,children:`Действие`}),`
`,c.jsx(t.h4,{id:`make`,children:c.jsx(t.code,{children:`make`})}),`
`,c.jsx(t.p,{children:`Выполняет зарегистрированный коллбэк подготовки. Если хуки уже активны, метод ждёт их завершения или истечения лимита ожидания.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`active: boolean`}),` — Активен ли хук для текущего запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiFetch: ApiFetch`}),` — Конфигурация предстоящего запроса.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<void>`})]}),`
`,c.jsx(t.h4,{id:`makeend`,children:c.jsx(t.code,{children:`makeEnd`})}),`
`,c.jsx(t.p,{children:`Выполняет зарегистрированный коллбэк анализа после завершения запроса.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`active: boolean`}),` — Активен ли хук для текущего запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`query: Response`}),` — Нативный объект ответа Fetch API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiFetch: ApiFetch`}),` — Конфигурация, использованная для запроса.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<ApiPreparationEnd>`}),` — Объект, управляющий дальнейшими шагами (например, сброс или подмена данных).`]}),`
`,c.jsx(t.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(callback?: (apiFetch: ApiFetch) => Promise<void>): this`}),` — Регистрирует или сбрасывает функцию для запуска перед каждым включенным запросом.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setEnd(callback?: (query: Response, apiFetch: ApiFetch) => Promise<ApiPreparationEnd>): this`}),` — Регистрирует или сбрасывает функцию для запуска после каждого включенного ответа.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h4,{id:`apipreparationend`,children:c.jsx(t.code,{children:`ApiPreparationEnd`})}),`
`,c.jsx(t.p,{children:`Результат выполнения хука анализа.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset?: boolean`}),` — Если true, запрос будет прерван и перезапущен.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: any`}),` — Произвольные данные.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`руководство-механика-хуков`,children:`Руководство: Механика хуков`}),`
`,c.jsx(t.p,{children:`Следующие правила и условия определяют, как система подготовки синхронизирует и управляет хуками жизненного цикла:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синхронизация`}),` — каждый запрос проверяет активные хуки `,c.jsx(t.code,{children:`setPreparation`}),` каждые 160 мс, до 32 раз. По истечении своего лимита запрос может начать подготовку, пока другой хук ещё работает. Новые запросы отсчитывают своё ожидание, пока активен хотя бы один хук.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Инъекция контекста`}),` — объект `,c.jsx(t.code,{children:`apiFetch`}),` передается в хук по ссылке. Изменение его свойств (таких как заголовки или тело запроса) внутри `,c.jsx(t.code,{children:`setPreparation`}),` напрямую влияет на последующий сетевой вызов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Управление потоком (Reset)`}),` — хук `,c.jsx(t.code,{children:`setEnd`}),` может вернуть `,c.jsx(t.code,{children:`{ reset: true }`}),`. Когда этот флаг обнаружен, `,c.jsx(t.code,{children:`ApiInstance`}),` прервет текущую цепочку запроса и немедленно перезапустит её с фазы подготовки. Это в основном используется для прозрачного автоматического обновления токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Область выполнения`}),` — хуки запускаются только в том случае, если они явно включены в конфигурации запроса. По умолчанию `,c.jsx(t.code,{children:`globalPreparation`}),` и `,c.jsx(t.code,{children:`globalEnd`}),` в `,c.jsx(t.code,{children:`ApiFetch`}),` установлены в true.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};