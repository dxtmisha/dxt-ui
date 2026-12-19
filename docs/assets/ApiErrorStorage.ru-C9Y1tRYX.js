import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/ApiErrorStorage - Управление ошибками`}),`
`,c.jsx(n.h1,{id:`класс-apierrorstorage`,children:`Класс ApiErrorStorage`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`ApiErrorStorage`}),` является `,c.jsx(n.strong,{children:`менеджером для обработки и идентификации состояний ошибок API`}),`. Он обеспечивает централизованное хранилище критериев ошибок API, позволяя системе идентифицировать конкретные ошибки путем сопоставления статуса ответа, кода ошибки из тела JSON, метода запроса и URL.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Централизованное хранилище`}),` — агрегация всех известных паттернов ошибок API в одном месте для единообразной обработки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сопоставление по паттернам`}),` — идентификация ошибок по статусу HTTP, пользовательским кодам ошибок, методам запроса или шаблонам URL (включая RegExp).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Структурированное преобразование`}),` — преобразование сырых сетевых ошибок в структурированные элементы ошибок прикладного уровня.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Пользовательская валидация`}),` — поддержка кастомных функций валидации для сложных сценариев идентификации ошибок.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(item: Partial<ApiErrorStorageItem> | Partial<ApiErrorStorageItem>[], url?: string | RegExp, method?: ApiMethodItem): this`}),` — Добавляет один или несколько элементов или списков ошибок во внутреннее хранилище.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`идентификация`,children:`Идентификация`}),`
`,c.jsx(n.h4,{id:`find`,children:c.jsx(n.code,{children:`find`})}),`
`,c.jsx(n.p,{children:`Ищет подходящий элемент ошибки в хранилище путем анализа ответа. Автоматически пытается извлечь код и сообщение об ошибке из тела ответа.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method: ApiMethodItem`}),` — HTTP-метод, использованный для запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response: Response`}),` — Объект ответа Fetch API.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<ApiErrorStorageItem>`}),` — Найденный элемент ошибки или сгенерированный элемент ошибки, если совпадений не найдено.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const errorItem = await errorStorage.find(ApiMethodItem.get, response);

if (errorItem.code === 'USER_NOT_FOUND') {
  // Обработка конкретной ошибки
}
`})}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`apierrorstorageitem`,children:`ApiErrorStorageItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url: string | RegExp`}),` — Строка URL или регулярное выражение для сопоставления с URL запроса. Для шаблонов с `,c.jsx(n.code,{children:`g`}),` или `,c.jsx(n.code,{children:`y`}),` каждая проверка начинается с позиции `,c.jsx(n.code,{children:`0`}),` и сохраняет исходный `,c.jsx(n.code,{children:`lastIndex`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method: ApiMethodItem`}),` — HTTP-метод, необходимый для совпадения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: string | number`}),` — Необязательный код ошибки для сопоставления с телом JSON.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status?: number`}),` — Необязательный код статуса HTTP для сопоставления.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validation?: (response: Response) => boolean`}),` — Необязательная функция пользовательской валидации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message?: string | ((response?: Response) => string)`}),` — Необязательное сообщение об ошибке или фабрика сообщений.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};