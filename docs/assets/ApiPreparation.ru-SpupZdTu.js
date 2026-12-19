import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/ApiPreparation - Подготовка запросов API`}),`
`,c.jsx(n.h1,{id:`класс-apipreparation`,children:`Класс ApiPreparation`}),`
`,c.jsx(n.p,{children:`Специализированный класс, предназначенный для обработки задач и побочных эффектов непосредственно перед и после выполнения API-запроса. Он служит для глобального перехвата запросов через хуки, позволяя манипулировать состоянием или запускать глобальную логику, такую как обновление токенов или логирование.`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ApiPreparation`}),` является `,c.jsx(n.strong,{children:`вспомогательным классом`}),`, предназначенным для управления жизненным циклом запросов. В большинстве случаев рекомендуется взаимодействовать с хуками через методы `,c.jsx(n.code,{children:`setPreparation`}),` и `,c.jsx(n.code,{children:`setEnd`}),` основного инстанса `,c.jsx(n.code,{children:`Api`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ограниченное ожидание`}),` — каждый запрос ждёт активные хуки подготовки в пределах собственного лимита.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Глобальный перехват`}),` — предоставляет единую точку входа и выхода для всего сетевого трафика, инициируемого родительским менеджером.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Повтор запроса`}),` — хуки после запроса могут сигнализировать системе о необходимости автоматического повтора запроса после изменения состояния.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`действие`,children:`Действие`}),`
`,c.jsx(n.h4,{id:`make`,children:c.jsx(n.code,{children:`make`})}),`
`,c.jsx(n.p,{children:`Выполняет зарегистрированный коллбэк подготовки. Если хуки уже активны, метод ждёт их завершения или истечения лимита ожидания.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`active: boolean`}),` — Активен ли хук для текущего запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiFetch: ApiFetch`}),` — Конфигурация предстоящего запроса.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<void>`})]}),`
`,c.jsx(n.h4,{id:`makeend`,children:c.jsx(n.code,{children:`makeEnd`})}),`
`,c.jsx(n.p,{children:`Выполняет зарегистрированный коллбэк анализа после завершения запроса.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`active: boolean`}),` — Активен ли хук для текущего запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`query: Response`}),` — Нативный объект ответа Fetch API.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiFetch: ApiFetch`}),` — Конфигурация, использованная для запроса.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<ApiPreparationEnd>`}),` — Объект, управляющий дальнейшими шагами (например, сброс или подмена данных).`]}),`
`,c.jsx(n.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(callback?: (apiFetch: ApiFetch) => Promise<void>): this`}),` — Регистрирует или сбрасывает функцию для запуска перед каждым включенным запросом.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setEnd(callback?: (query: Response, apiFetch: ApiFetch) => Promise<ApiPreparationEnd>): this`}),` — Регистрирует или сбрасывает функцию для запуска после каждого включенного ответа.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h4,{id:`apipreparationend`,children:c.jsx(n.code,{children:`ApiPreparationEnd`})}),`
`,c.jsx(n.p,{children:`Результат выполнения хука анализа.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset?: boolean`}),` — Если true, запрос будет прерван и перезапущен.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: any`}),` — Произвольные данные.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`руководство-механика-хуков`,children:`Руководство: Механика хуков`}),`
`,c.jsx(n.p,{children:`Следующие правила и условия определяют, как система подготовки синхронизирует и управляет хуками жизненного цикла:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синхронизация`}),` — каждый запрос проверяет активные хуки `,c.jsx(n.code,{children:`setPreparation`}),` каждые 160 мс, до 32 раз. По истечении своего лимита запрос может начать подготовку, пока другой хук ещё работает. Новые запросы отсчитывают своё ожидание, пока активен хотя бы один хук.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Инъекция контекста`}),` — объект `,c.jsx(n.code,{children:`apiFetch`}),` передается в хук по ссылке. Изменение его свойств (таких как заголовки или тело запроса) внутри `,c.jsx(n.code,{children:`setPreparation`}),` напрямую влияет на последующий сетевой вызов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Управление потоком (Reset)`}),` — хук `,c.jsx(n.code,{children:`setEnd`}),` может вернуть `,c.jsx(n.code,{children:`{ reset: true }`}),`. Когда этот флаг обнаружен, `,c.jsx(n.code,{children:`ApiInstance`}),` прервет текущую цепочку запроса и немедленно перезапустит её с фазы подготовки. Это в основном используется для прозрачного автоматического обновления токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Область выполнения`}),` — хуки запускаются только в том случае, если они явно включены в конфигурации запроса. По умолчанию `,c.jsx(n.code,{children:`globalPreparation`}),` и `,c.jsx(n.code,{children:`globalEnd`}),` в `,c.jsx(n.code,{children:`ApiFetch`}),` установлены в true.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};