import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/FigmaApi - Клиент Figma REST API`}),`
`,c.jsx(n.h1,{id:`класс-figmaapi`,children:`Класс FigmaApi`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`FigmaApi`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`FigmaApi`}),` представляет собой полнофункциональную обертку для прямой работы с `,c.jsx(n.strong,{children:`Figma REST API`}),`. Он упрощает выполнение HTTP-запросов для получения файлов, узлов (слоев), экспорта графических ресурсов, стилей, а также отдельных ассетов из общих библиотек команды.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Стандартизированная маршрутизация запросов`}),` — автоматическое конструирование URL конечных точек API в соответствии с паттернами Figma.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Работа со структурой слоев и узлов`}),` — детальное извлечение метаданных, ограничивающих рамок (bounding boxes) и стилей конкретных слоев макета.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Экспорт графических ресурсов`}),` — интеграция с движком рендеринга Figma для генерации и получения временных URL-адресов изображений узлов в различных форматах (SVG, PNG, JPG, PDF).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Управление стилями`}),` — получение каталогов стилей файлов или конкретных стилей по ключу.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Цепочечный Fluent-интерфейс`}),` — удобные методы-сеттеры для динамического переключения токена, файла или контекста целевого узла с поддержкой чейнинга.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для работы `,c.jsx(n.code,{children:`FigmaApi`}),` требуются персональный токен доступа и ключ файла Figma.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`token: string`}),` — Персональный токен доступа Figma Personal Access Token.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fileKey: string`}),` — Ключ целевого файла Figma (извлекается из URL файла).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nodeId?: string`}),` — (Опционально) Идентификатор целевого слоя или узла.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const api = new FigmaApi(
  'figd_xxxxxxxxxxxxxxxxxxxxx',
  'abcde12345XYZ'
)
`})}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`методы-http-запросов-к-api`,children:`Методы HTTP-запросов к API`}),`
`,c.jsx(n.h4,{id:`files`,children:c.jsx(n.code,{children:`files`})}),`
`,c.jsx(n.p,{children:`Получает метаданные документа и полное JSON-дерево макета целевого файла Figma.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parameters: FigmaFilesParams`}),` — (Опционально) Параметры запроса, такие как глубина обхода, версия макета или геометрия.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<FigmaFilesResult | undefined>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const fileData = await api.files({ depth: 2 })
`})}),`
`,c.jsx(n.h4,{id:`filenodes`,children:c.jsx(n.code,{children:`fileNodes`})}),`
`,c.jsx(n.p,{children:`Возвращает полное дерево конкретных узлов или слоев макета внутри указанного файла.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parameters: FigmaFileNodesParams`}),` — Идентификаторы целевых узлов, а также модификаторы геометрии или версий.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<FigmaFileNodesResult | undefined>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const nodes = await api.fileNodes({ ids: '0:1' })
`})}),`
`,c.jsx(n.h4,{id:`fileimages`,children:c.jsx(n.code,{children:`fileImages`})}),`
`,c.jsx(n.p,{children:`Запускает рендеринг целевых узлов макета на серверах Figma и возвращает ссылки на сгенерированные файлы изображений.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parameters: FigmaFileImagesParams`}),` — Массив ID узлов, масштаб экспорта и формат (например, `,c.jsx(n.code,{children:`'svg'`}),`, `,c.jsx(n.code,{children:`'png'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<FigmaFileImagesResult | undefined>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const images = await api.fileImages({
  ids: '12:34',
  format: 'svg'
})
`})}),`
`,c.jsx(n.h4,{id:`filestyles`,children:c.jsx(n.code,{children:`fileStyles`})}),`
`,c.jsx(n.p,{children:`Возвращает список стилей, объявленных непосредственно внутри целевого файла Figma.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<FigmaFileStylesResult | undefined>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const stylesList = await api.fileStyles()
`})}),`
`,c.jsx(n.h4,{id:`styles`,children:c.jsx(n.code,{children:`styles`})}),`
`,c.jsx(n.p,{children:`Получает детальные метаданные конкретного стиля по его уникальному ключу.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — Уникальный ключ стиля.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<FigmaStylesResult | undefined>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const styleMeta = await api.styles('1234abcd5678')
`})}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h3,{id:`сеттеры-конфигурации`,children:`Сеттеры конфигурации`}),`
`,c.jsxs(n.p,{children:[`Все методы-сеттеры поддерживают чейнинг и возвращают экземпляр `,c.jsx(n.code,{children:`this`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setToken(token: string): this`}),` — Меняет активный токен доступа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setFileKey(fileKey: string): this`}),` — Меняет ключ целевого файла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setNodeId(nodeId?: string): this`}),` — Изменяет используемый по умолчанию ID узла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getUrl(method: FigmaApiEndpoint, parameters?: Record<string, any>, key?: string): string`}),` — Конструирует абсолютный URL-адрес для запроса к API.`]}),`
`]}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`figmaapiendpoint`,children:`FigmaApiEndpoint`}),`
`,c.jsx(n.p,{children:`Перечисление поддерживаемых конечных точек Figma REST API:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`files`}),` — `,c.jsx(n.code,{children:`"/v1/files/:file_key"`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fileNodes`}),` — `,c.jsx(n.code,{children:`"/v1/files/:file_key/nodes"`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fileImages`}),` — `,c.jsx(n.code,{children:`"/v1/images/:file_key"`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fileStyles`}),` — `,c.jsx(n.code,{children:`"/v1/files/:file_key/styles"`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styles`}),` — `,c.jsx(n.code,{children:`"/v1/styles/:key"`})]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};