import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/figma-code/Classes/FigmaItem - Обертка для узлов Figma`}),`
`,c.jsxs(n.h1,{id:`класс-figmaitem`,children:[`Класс `,c.jsx(n.code,{children:`FigmaItem`})]}),`
`,c.jsx(n.p,{children:`Универсальный класс-обертка для работы с любыми типами узлов Figma. Предоставляет типизированные методы для проверки типов, навигации по дереву элементов и выполнения частых операций, таких как экспорт и управление вьюпортом.`}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Типобезопасность`}),` — Использует Type Guards (`,c.jsx(n.code,{children:`isFrame`}),`, `,c.jsx(n.code,{children:`isText`}),` и т. д.) для безопасного доступа к свойствам конкретных типов узлов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Удобная навигация`}),` — Методы для получения родительских элементов или дочерних узлов, уже обернутых в экземпляры `,c.jsx(n.code,{children:`FigmaItem`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Встроенные действия`}),` — Поддержка экспорта узлов в JPG/JSON и управления вьюпортом Figma (выделение и масштабирование).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Оберните любой узел Figma в экземпляр `,c.jsx(n.code,{children:`FigmaItem`}),`, чтобы получить доступ к его вспомогательным методам.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FigmaItem } from '@dxtmisha/figma-code'

// Обертывание узла (например, из выделения)
const item = new FigmaItem(figma.currentPage.selection[0])

if (item.isFrame()) {
  console.log('Узел является фреймом:', item.getName())
}
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`проверка-типов`,children:`Проверка типов`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDocument(): boolean`}),` — Проверяет, является ли узел документом.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isFrame(): boolean`}),` — Проверяет, является ли узел фреймом.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSection(): boolean`}),` — Проверяет, является ли узел секцией.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isText(): boolean`}),` — Проверяет, является ли узел текстовым узлом.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isTextNoValue(): boolean`}),` — Проверяет, является ли узел текстовым узлом с осмысленным содержанием.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inCurrentPage(): boolean`}),` — Проверяет, принадлежит ли узел текущей активной странице.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`иерархия-и-навигация`,children:`Иерархия и навигация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): T`}),` — Возвращает исходный узел Figma.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParent(): UiFigmaNode | undefined`}),` — Возвращает исходный родительский узел.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParentItem(): FigmaItem | undefined`}),` — Возвращает родительский узел, обернутый в `,c.jsx(n.code,{children:`FigmaItem`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParentPage(): PageNode | undefined`}),` — Возвращает родительскую страницу узла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParentPageItem(): FigmaItem | undefined`}),` — Возвращает родительскую страницу, обернутую в `,c.jsx(n.code,{children:`FigmaItem`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getChildren(): UiFigmaNode[]`}),` — Возвращает список дочерних узлов в исходном формате.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getChildrenItems(): FigmaItem[]`}),` — Возвращает все дочерние узлы, обернутые в `,c.jsx(n.code,{children:`FigmaItem`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`контент-и-информация`,children:`Контент и информация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getId(): string`}),` — Возвращает уникальный идентификатор узла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(): string`}),` — Возвращает имя узла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getType(): string`}),` — Возвращает строку с типом узла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getText(): string`}),` — Возвращает текстовое содержимое (только для текстовых узлов).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getInfo(): Promise<UiFigmaFramesItem>`}),` — Асинхронно собирает базовую информацию об узле (имя, ID, скриншот).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCss(): Promise<Record<string, string>>`}),` — Асинхронно извлекает CSS-стили текущего узла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStyles(): Promise<UiFigmaFrameStylesItem>`}),` — Асинхронно извлекает расширенную информацию о стилях (CSS, текст, JSON).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`экспорт-и-действия`,children:`Экспорт и действия`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exportJpg(): Promise<Uint8Array>`}),` — Экспортирует узел как изображение JPG.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exportSvg(svgIdAttribute: boolean = true): Promise<string | Uint8Array>`}),` — Экспортирует узел в SVG.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exportJson(): Promise<any>`}),` — Экспортирует полные данные узла в формате JSON.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exportJsonCompact(): Promise<UiFigmaFrameStylesData | undefined>`}),` — Экспортирует данные узла в компактном формате JSON.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toSelection(): void`}),` — Выделяет узел и фокусирует на нем вьюпорт.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toPageAndSelection(): Promise<void>`}),` — Переключается на страницу узла и выделяет его.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы-данных`,children:`Типы данных`}),`
`,c.jsx(n.h4,{id:`uifigmaframesitem`,children:c.jsx(n.code,{children:`UiFigmaFramesItem`})}),`
`,c.jsx(n.p,{children:`Базовая информация об элементе для отображения в интерфейсе.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Название элемента в Figma.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: string`}),` — Уникальный идентификатор узла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`image?: Uint8Array | string`}),` — Скриншот элемента (бинарные данные или base64).`]}),`
`]}),`
`,c.jsx(n.h4,{id:`uifigmaframestylesitem`,children:c.jsx(n.code,{children:`UiFigmaFrameStylesItem`})}),`
`,c.jsxs(n.p,{children:[`Расширенная информация об элементе, включая его стили. Наследует все поля `,c.jsx(n.code,{children:`UiFigmaFramesItem`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`json?: UiFigmaFrameStylesData`}),` — Структура данных узла и стилей в формате JSON.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text?: string`}),` — Текстовое содержимое (если узел является текстовым).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styles?: Record<string, string>`}),` — Объект с CSS-свойствами самого элемента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`childrenStyles?: Record<string, Record<string, string>>`}),` — Карта CSS-стилей для всех дочерних элементов, индексированная по их ID.`]}),`
`]}),`
`,c.jsx(n.h4,{id:`uifigmaframestylesdata`,children:c.jsx(n.code,{children:`UiFigmaFrameStylesData`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`document: UiFigmaFrameStylesJson`}),` — Дерево узлов в компактном формате.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styles: Record<string, any>`}),` — Словарь определений стилей документа.`]}),`
`]}),`
`,c.jsx(n.h4,{id:`uifigmaframestylesjson`,children:c.jsx(n.code,{children:`UiFigmaFrameStylesJson`})}),`
`,c.jsx(n.p,{children:`Компактное представление узла Figma для JSON-экспорта.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: string`}),` — Уникальный идентификатор узла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Имя узла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string`}),` — Тип узла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`characters?: string`}),` — Текст (для текстовых узлов).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`children?: UiFigmaFrameStylesJson[]`}),` — Рекурсивный список дочерних элементов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`style?: Record<string, any>`}),` — Параметры оформления.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styles?: Record<string, any>`}),` — Связанные стили.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};