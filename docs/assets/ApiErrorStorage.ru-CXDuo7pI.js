import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/ApiErrorStorage - Управление ошибками`}),`
`,c.jsx(t.h1,{id:`класс-apierrorstorage`,children:`Класс ApiErrorStorage`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`ApiErrorStorage`}),` является `,c.jsx(t.strong,{children:`менеджером для обработки и идентификации состояний ошибок API`}),`. Он обеспечивает централизованное хранилище критериев ошибок API, позволяя системе идентифицировать конкретные ошибки путем сопоставления статуса ответа, кода ошибки из тела JSON, метода запроса и URL.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Централизованное хранилище`}),` — агрегация всех известных паттернов ошибок API в одном месте для единообразной обработки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сопоставление по паттернам`}),` — идентификация ошибок по статусу HTTP, пользовательским кодам ошибок, методам запроса или шаблонам URL (включая RegExp).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Структурированное преобразование`}),` — преобразование сырых сетевых ошибок в структурированные элементы ошибок прикладного уровня.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Пользовательская валидация`}),` — поддержка кастомных функций валидации для сложных сценариев идентификации ошибок.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(item: Partial<ApiErrorStorageItem> | Partial<ApiErrorStorageItem>[], url?: string | RegExp, method?: ApiMethodItem): this`}),` — Добавляет один или несколько элементов или списков ошибок во внутреннее хранилище.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`идентификация`,children:`Идентификация`}),`
`,c.jsx(t.h4,{id:`find`,children:c.jsx(t.code,{children:`find`})}),`
`,c.jsx(t.p,{children:`Ищет подходящий элемент ошибки в хранилище путем анализа ответа. Автоматически пытается извлечь код и сообщение об ошибке из тела ответа.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`method: ApiMethodItem`}),` — HTTP-метод, использованный для запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response: Response`}),` — Объект ответа Fetch API.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<ApiErrorStorageItem>`}),` — Найденный элемент ошибки или сгенерированный элемент ошибки, если совпадений не найдено.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const errorItem = await errorStorage.find(ApiMethodItem.get, response);

if (errorItem.code === 'USER_NOT_FOUND') {
  // Обработка конкретной ошибки
}
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`apierrorstorageitem`,children:`ApiErrorStorageItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url: string | RegExp`}),` — Строка URL или регулярное выражение для сопоставления с URL запроса. Для шаблонов с `,c.jsx(t.code,{children:`g`}),` или `,c.jsx(t.code,{children:`y`}),` каждая проверка начинается с позиции `,c.jsx(t.code,{children:`0`}),` и сохраняет исходный `,c.jsx(t.code,{children:`lastIndex`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`method: ApiMethodItem`}),` — HTTP-метод, необходимый для совпадения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: string | number`}),` — Необязательный код ошибки для сопоставления с телом JSON.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status?: number`}),` — Необязательный код статуса HTTP для сопоставления.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validation?: (response: Response) => boolean`}),` — Необязательная функция пользовательской валидации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message?: string | ((response?: Response) => string)`}),` — Необязательное сообщение об ошибке или фабрика сообщений.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};