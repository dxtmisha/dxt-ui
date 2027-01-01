import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/figma-code/Classes/FigmaItem - Обертка для узлов Figma`}),`
`,c.jsxs(t.h1,{id:`класс-figmaitem`,children:[`Класс `,c.jsx(t.code,{children:`FigmaItem`})]}),`
`,c.jsx(t.p,{children:`Универсальный класс-обертка для работы с любыми типами узлов Figma. Предоставляет типизированные методы для проверки типов, навигации по дереву элементов и выполнения частых операций, таких как экспорт и управление вьюпортом.`}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Типобезопасность`}),` — Использует Type Guards (`,c.jsx(t.code,{children:`isFrame`}),`, `,c.jsx(t.code,{children:`isText`}),` и т. д.) для безопасного доступа к свойствам конкретных типов узлов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Удобная навигация`}),` — Методы для получения родительских элементов или дочерних узлов, уже обернутых в экземпляры `,c.jsx(t.code,{children:`FigmaItem`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Встроенные действия`}),` — Поддержка экспорта узлов в JPG/JSON и управления вьюпортом Figma (выделение и масштабирование).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Оберните любой узел Figma в экземпляр `,c.jsx(t.code,{children:`FigmaItem`}),`, чтобы получить доступ к его вспомогательным методам.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FigmaItem } from '@dxtmisha/figma-code'

// Обертывание узла (например, из выделения)
const item = new FigmaItem(figma.currentPage.selection[0])

if (item.isFrame()) {
  console.log('Узел является фреймом:', item.getName())
}
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`проверка-типов`,children:`Проверка типов`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDocument(): boolean`}),` — Проверяет, является ли узел документом.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isFrame(): boolean`}),` — Проверяет, является ли узел фреймом.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSection(): boolean`}),` — Проверяет, является ли узел секцией.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isText(): boolean`}),` — Проверяет, является ли узел текстовым узлом.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isTextNoValue(): boolean`}),` — Проверяет, является ли узел текстовым узлом с осмысленным содержанием.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inCurrentPage(): boolean`}),` — Проверяет, принадлежит ли узел текущей активной странице.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`иерархия-и-навигация`,children:`Иерархия и навигация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): T`}),` — Возвращает исходный узел Figma.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getParent(): UiFigmaNode | undefined`}),` — Возвращает исходный родительский узел.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getParentItem(): FigmaItem | undefined`}),` — Возвращает родительский узел, обернутый в `,c.jsx(t.code,{children:`FigmaItem`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getParentPage(): PageNode | undefined`}),` — Возвращает родительскую страницу узла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getParentPageItem(): FigmaItem | undefined`}),` — Возвращает родительскую страницу, обернутую в `,c.jsx(t.code,{children:`FigmaItem`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getChildren(): UiFigmaNode[]`}),` — Возвращает список дочерних узлов в исходном формате.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getChildrenItems(): FigmaItem[]`}),` — Возвращает все дочерние узлы, обернутые в `,c.jsx(t.code,{children:`FigmaItem`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`контент-и-информация`,children:`Контент и информация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getId(): string`}),` — Возвращает уникальный идентификатор узла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(): string`}),` — Возвращает имя узла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getType(): string`}),` — Возвращает строку с типом узла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getText(): string`}),` — Возвращает текстовое содержимое (только для текстовых узлов).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getInfo(): Promise<UiFigmaFramesItem>`}),` — Асинхронно собирает базовую информацию об узле (имя, ID, скриншот).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCss(): Promise<Record<string, string>>`}),` — Асинхронно извлекает CSS-стили текущего узла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStyles(): Promise<UiFigmaFrameStylesItem>`}),` — Асинхронно извлекает расширенную информацию о стилях (CSS, текст, JSON).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`экспорт-и-действия`,children:`Экспорт и действия`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exportJpg(): Promise<Uint8Array>`}),` — Экспортирует узел как изображение JPG.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exportSvg(svgIdAttribute: boolean = true): Promise<string | Uint8Array>`}),` — Экспортирует узел в SVG.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exportJson(): Promise<any>`}),` — Экспортирует полные данные узла в формате JSON.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exportJsonCompact(): Promise<UiFigmaFrameStylesData | undefined>`}),` — Экспортирует данные узла в компактном формате JSON.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toSelection(): void`}),` — Выделяет узел и фокусирует на нем вьюпорт.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toPageAndSelection(): Promise<void>`}),` — Переключается на страницу узла и выделяет его.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы-данных`,children:`Типы данных`}),`
`,c.jsx(t.h4,{id:`uifigmaframesitem`,children:c.jsx(t.code,{children:`UiFigmaFramesItem`})}),`
`,c.jsx(t.p,{children:`Базовая информация об элементе для отображения в интерфейсе.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Название элемента в Figma.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: string`}),` — Уникальный идентификатор узла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`image?: Uint8Array | string`}),` — Скриншот элемента (бинарные данные или base64).`]}),`
`]}),`
`,c.jsx(t.h4,{id:`uifigmaframestylesitem`,children:c.jsx(t.code,{children:`UiFigmaFrameStylesItem`})}),`
`,c.jsxs(t.p,{children:[`Расширенная информация об элементе, включая его стили. Наследует все поля `,c.jsx(t.code,{children:`UiFigmaFramesItem`}),`.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`json?: UiFigmaFrameStylesData`}),` — Структура данных узла и стилей в формате JSON.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text?: string`}),` — Текстовое содержимое (если узел является текстовым).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`styles?: Record<string, string>`}),` — Объект с CSS-свойствами самого элемента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`childrenStyles?: Record<string, Record<string, string>>`}),` — Карта CSS-стилей для всех дочерних элементов, индексированная по их ID.`]}),`
`]}),`
`,c.jsx(t.h4,{id:`uifigmaframestylesdata`,children:c.jsx(t.code,{children:`UiFigmaFrameStylesData`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`document: UiFigmaFrameStylesJson`}),` — Дерево узлов в компактном формате.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`styles: Record<string, any>`}),` — Словарь определений стилей документа.`]}),`
`]}),`
`,c.jsx(t.h4,{id:`uifigmaframestylesjson`,children:c.jsx(t.code,{children:`UiFigmaFrameStylesJson`})}),`
`,c.jsx(t.p,{children:`Компактное представление узла Figma для JSON-экспорта.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: string`}),` — Уникальный идентификатор узла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Имя узла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string`}),` — Тип узла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`characters?: string`}),` — Текст (для текстовых узлов).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`children?: UiFigmaFrameStylesJson[]`}),` — Рекурсивный список дочерних элементов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`style?: Record<string, any>`}),` — Параметры оформления.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`styles?: Record<string, any>`}),` — Связанные стили.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};