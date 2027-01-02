import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/figma-code/Classes/FigmaFrame - Анализ структуры Figma`}),`
`,c.jsxs(t.h1,{id:`класс-figmaframe`,children:[`Класс `,c.jsx(t.code,{children:`FigmaFrame`})]}),`
`,c.jsx(t.p,{children:`Утилитарный класс для анализа и взаимодействия со структурой страниц или выделенных областей в Figma. Он рекурсивно сканирует дерево узлов, фильтрует элементы по типу и предоставляет вспомогательные методы для извлечения текста и генерации скриншотов.`}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Рекурсивное сканирование`}),` — Автоматически индексирует все вложенные элементы внутри предоставленного контекста (страница или выделение).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка выделения`}),` — Может быть инициализирован для работы как со всей страницей документа, так и только с текущим выделением пользователя.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Агрегация текстов`}),` — Метод `,c.jsx(t.code,{children:`getTexts()`}),` группирует идентичные текстовые строки, возвращая список уникальных значений и связанных с ними ID узлов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматизированный экспорт`}),` — Упрощает процесс создания скриншотов для основных элементов внутри фрейма.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:`Создайте новый экземпляр, передав начальный узел (обычно страницу) и указав, следует ли фокусироваться на выделении.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FigmaFrame } from '@dxtmisha/figma-code'

// Анализ всей текущей страницы
const frameAnalyzer = new FigmaFrame(figma.currentPage)

// Анализ только выделенных объектов
const selectionAnalyzer = new FigmaFrame(figma.currentPage, true)
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`состояние-и-навигация`,children:`Состояние и навигация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSelection(): boolean`}),` — Проверяет, является ли текущий контекст выделением.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMainFrames(): FigmaItem[]`}),` — Извлекает основные фреймы или секции из корня текущего контекста (страницы или выделения).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`фильтрация-и-выборка`,children:`Фильтрация и выборка`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItemsFrame(): FigmaItem<FrameNode>[]`}),` — Возвращает список всех вложенных узлов, являющихся фреймами.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItemsSection(): FigmaItem<SectionNode>[]`}),` — Возвращает список всех вложенных узлов, являющихся секциями.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItemsText(): FigmaItem<TextNode>[]`}),` — Возвращает список всех вложенных текстовых узлов.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`контент-и-информация`,children:`Контент и информация`}),`
`,c.jsx(t.h4,{id:`getitemsinfo`,children:c.jsx(t.code,{children:`getItemsInfo`})}),`
`,c.jsx(t.p,{children:`Асинхронно собирает подробную информацию (имя, ID, скриншот) для всех элементов во фрейме.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<UiFigmaFramesList>`}),` — Промис со списком информации об элементах.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const infoList: UiFigmaFramesList = await frame.getItemsInfo()
/*
[
  { id: '1:10', name: 'Button', image: Uint8Array[...] },
  { id: '1:25', name: 'Card', image: 'data:image/png;base64...' }
]
*/
`})}),`
`,c.jsx(t.h4,{id:`getmainitemsinfo`,children:c.jsx(t.code,{children:`getMainItemsInfo`})}),`
`,c.jsx(t.p,{children:`Асинхронно собирает подробную информацию только для основных (верхнеуровневых) элементов.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<UiFigmaFramesList>`}),` — Промис со списком информации об основных элементах.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const mainInfoList: UiFigmaFramesList = await frame.getMainItemsInfo()
/*
[
  { id: '1:10', name: 'Login Screen', image: Uint8Array[...] }
]
*/
`})}),`
`,c.jsx(t.h4,{id:`gettexts`,children:c.jsx(t.code,{children:`getTexts`})}),`
`,c.jsx(t.p,{children:`Группирует текстовые узлы по их содержимому, возвращая уникальные строки и список ID соответствующих нод.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`UiFigmaItemText[]`}),` — Массив сгруппированных текстовых элементов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const groupedTexts: UiFigmaItemText[] = frame.getTexts()
/*
[
  { id: ['1:10', '1:15'], text: 'Submit' },
  { id: ['1:20'], text: 'Cancel' }
]
*/
`})}),`
`,c.jsx(t.h3,{id:`анализ-стилей`,children:`Анализ стилей`}),`
`,c.jsx(t.h4,{id:`getitemscss`,children:c.jsx(t.code,{children:`getItemsCss`})}),`
`,c.jsx(t.p,{children:`Генерирует карту CSS-стилей для всех элементов фрейма.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<UiFigmaFrameStylesCssList>`}),` — Промис с картой стилей, индексированной по ID узла.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const cssStyles: UiFigmaFrameStylesCssList = await frame.getItemsCss()
/*
{
  '1:10': { 'color': '#ff0000', 'font-size': '14px' },
  '1:12': { 'background': '#ffffff', 'padding': '10px' }
}
*/
`})}),`
`,c.jsx(t.h4,{id:`getitemsstyles`,children:c.jsx(t.code,{children:`getItemsStyles`})}),`
`,c.jsx(t.p,{children:`Извлекает полные данные о стилях (JSON-структуру документа, текст, CSS) для всех элементов.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<UiFigmaFrameStylesList>`}),` — Промис со списком расширенных данных о стилях.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const stylesList: UiFigmaFrameStylesList = await frame.getItemsStyles()
/*
[
  { 
    id: '1:10', 
    name: 'Label', 
    text: 'Username', 
    styles: { 'color': '#333' },
    json: { document: {...}, styles: {...} }
  }
]
*/
`})}),`
`,c.jsx(t.h4,{id:`getmainitemsstyles`,children:c.jsx(t.code,{children:`getMainItemsStyles`})}),`
`,c.jsx(t.p,{children:`Извлекает полные данные о стилях только для основных элементов, включая стили их дочерних элементов.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<UiFigmaFrameStylesList>`}),` — Промис со списком расширенных данных о стилях основных элементов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const mainStylesList: UiFigmaFrameStylesList = await frame.getMainItemsStyles()
/*
[
  { 
    id: '1:10', 
    name: 'Login Form', 
    childrenStyles: {
       '1:11': { 'color': '#000' },
       '1:12': { 'margin-top': '20px' }
    }
  }
]
*/
`})}),`
`,c.jsx(t.h3,{id:`экспорт-и-действия`,children:`Экспорт и действия`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`screenshot(): Promise<Uint8Array[]>`}),` — Создает скриншоты в формате JPG для всех основных элементов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы-данных`,children:`Типы данных`}),`
`,c.jsx(t.h4,{id:`uifigmanode`,children:c.jsx(t.code,{children:`UiFigmaNode`})}),`
`,c.jsxs(t.p,{children:[`Базовый тип для узлов Figma. Представляет собой объединение (`,c.jsx(t.code,{children:`SceneNode | DocumentNode | PageNode | FrameNode`}),` и др.), поддерживающих вложенность и стандартные свойства Figma API.`]}),`
`,c.jsx(t.h4,{id:`uifigmaitemtext`,children:c.jsx(t.code,{children:`UiFigmaItemText`})}),`
`,c.jsx(t.p,{children:`Результат группировки текстовых слоев по их содержимому.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: string[]`}),` — Массив уникальных идентификаторов узлов, имеющих одинаковый текст.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text: string`}),` — Само текстовое значение.`]}),`
`]}),`
`,c.jsx(t.h4,{id:`uifigmamessagetexts`,children:c.jsx(t.code,{children:`UiFigmaMessageTexts`})}),`
`,c.jsx(t.p,{children:`Структура данных для передачи результатов анализа текстов.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`frame: FigmaFrame`}),` — Экземпляр класса анализатора.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`texts: UiFigmaItemText[]`}),` — Список найденных и сгруппированных текстов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`screenshot: Uint8Array[]`}),` — Массив скриншотов основных элементов.`]}),`
`]}),`
`,c.jsx(t.h4,{id:`uifigmaframesitem`,children:c.jsx(t.code,{children:`UiFigmaFramesItem`})}),`
`,c.jsx(t.p,{children:`Упрощенная информация об элементе для отображения в интерфейсе.`}),`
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
`,c.jsx(t.h4,{id:`uifigmaframestyleslist`,children:c.jsx(t.code,{children:`UiFigmaFrameStylesList`})}),`
`,c.jsxs(t.p,{children:[`Массив объектов типа `,c.jsx(t.code,{children:`UiFigmaFrameStylesItem`}),`.`]}),`
`,c.jsx(t.h4,{id:`uifigmaframestylescsslist`,children:c.jsx(t.code,{children:`UiFigmaFrameStylesCssList`})}),`
`,c.jsxs(t.p,{children:[`Объект (`,c.jsx(t.code,{children:`Record<string, Record<string, string>>`}),`), где ключом является ID узла, а значением — его набор CSS-стилей.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};