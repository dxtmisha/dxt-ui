import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/FigmaApi - Клиент Figma REST API`}),`
`,c.jsx(t.h1,{id:`класс-figmaapi`,children:`Класс FigmaApi`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`FigmaApi`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`FigmaApi`}),` представляет собой полнофункциональную обертку для прямой работы с `,c.jsx(t.strong,{children:`Figma REST API`}),`. Он упрощает выполнение HTTP-запросов для получения файлов, узлов (слоев), экспорта графических ресурсов, стилей, а также отдельных ассетов из общих библиотек команды.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Стандартизированная маршрутизация запросов`}),` — автоматическое конструирование URL конечных точек API в соответствии с паттернами Figma.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Работа со структурой слоев и узлов`}),` — детальное извлечение метаданных, ограничивающих рамок (bounding boxes) и стилей конкретных слоев макета.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Экспорт графических ресурсов`}),` — интеграция с движком рендеринга Figma для генерации и получения временных URL-адресов изображений узлов в различных форматах (SVG, PNG, JPG, PDF).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Управление стилями`}),` — получение каталогов стилей файлов или конкретных стилей по ключу.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Цепочечный Fluent-интерфейс`}),` — удобные методы-сеттеры для динамического переключения токена, файла или контекста целевого узла с поддержкой чейнинга.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для работы `,c.jsx(t.code,{children:`FigmaApi`}),` требуются персональный токен доступа и ключ файла Figma.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`token: string`}),` — Персональный токен доступа Figma Personal Access Token.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fileKey: string`}),` — Ключ целевого файла Figma (извлекается из URL файла).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nodeId?: string`}),` — (Опционально) Идентификатор целевого слоя или узла.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const api = new FigmaApi(
  'figd_xxxxxxxxxxxxxxxxxxxxx',
  'abcde12345XYZ'
)
`})}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`методы-http-запросов-к-api`,children:`Методы HTTP-запросов к API`}),`
`,c.jsx(t.h4,{id:`files`,children:c.jsx(t.code,{children:`files`})}),`
`,c.jsx(t.p,{children:`Получает метаданные документа и полное JSON-дерево макета целевого файла Figma.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parameters: FigmaFilesParams`}),` — (Опционально) Параметры запроса, такие как глубина обхода, версия макета или геометрия.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<FigmaFilesResult | undefined>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const fileData = await api.files({ depth: 2 })
`})}),`
`,c.jsx(t.h4,{id:`filenodes`,children:c.jsx(t.code,{children:`fileNodes`})}),`
`,c.jsx(t.p,{children:`Возвращает полное дерево конкретных узлов или слоев макета внутри указанного файла.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parameters: FigmaFileNodesParams`}),` — Идентификаторы целевых узлов, а также модификаторы геометрии или версий.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<FigmaFileNodesResult | undefined>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const nodes = await api.fileNodes({ ids: '0:1' })
`})}),`
`,c.jsx(t.h4,{id:`fileimages`,children:c.jsx(t.code,{children:`fileImages`})}),`
`,c.jsx(t.p,{children:`Запускает рендеринг целевых узлов макета на серверах Figma и возвращает ссылки на сгенерированные файлы изображений.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parameters: FigmaFileImagesParams`}),` — Массив ID узлов, масштаб экспорта и формат (например, `,c.jsx(t.code,{children:`'svg'`}),`, `,c.jsx(t.code,{children:`'png'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<FigmaFileImagesResult | undefined>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const images = await api.fileImages({
  ids: '12:34',
  format: 'svg'
})
`})}),`
`,c.jsx(t.h4,{id:`filestyles`,children:c.jsx(t.code,{children:`fileStyles`})}),`
`,c.jsx(t.p,{children:`Возвращает список стилей, объявленных непосредственно внутри целевого файла Figma.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<FigmaFileStylesResult | undefined>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const stylesList = await api.fileStyles()
`})}),`
`,c.jsx(t.h4,{id:`styles`,children:c.jsx(t.code,{children:`styles`})}),`
`,c.jsx(t.p,{children:`Получает детальные метаданные конкретного стиля по его уникальному ключу.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — Уникальный ключ стиля.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<FigmaStylesResult | undefined>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const styleMeta = await api.styles('1234abcd5678')
`})}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h3,{id:`сеттеры-конфигурации`,children:`Сеттеры конфигурации`}),`
`,c.jsxs(t.p,{children:[`Все методы-сеттеры поддерживают чейнинг и возвращают экземпляр `,c.jsx(t.code,{children:`this`}),`.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setToken(token: string): this`}),` — Меняет активный токен доступа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setFileKey(fileKey: string): this`}),` — Меняет ключ целевого файла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setNodeId(nodeId?: string): this`}),` — Изменяет используемый по умолчанию ID узла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getUrl(method: FigmaApiEndpoint, parameters?: Record<string, any>, key?: string): string`}),` — Конструирует абсолютный URL-адрес для запроса к API.`]}),`
`]}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`figmaapiendpoint`,children:`FigmaApiEndpoint`}),`
`,c.jsx(t.p,{children:`Перечисление поддерживаемых конечных точек Figma REST API:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`files`}),` — `,c.jsx(t.code,{children:`"/v1/files/:file_key"`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fileNodes`}),` — `,c.jsx(t.code,{children:`"/v1/files/:file_key/nodes"`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fileImages`}),` — `,c.jsx(t.code,{children:`"/v1/images/:file_key"`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fileStyles`}),` — `,c.jsx(t.code,{children:`"/v1/files/:file_key/styles"`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`styles`}),` — `,c.jsx(t.code,{children:`"/v1/styles/:key"`})]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};