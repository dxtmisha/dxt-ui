import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/figma-code/Classes/FigmaFrame - Анализ структуры Figma`}),`
`,c.jsxs(n.h1,{id:`класс-figmaframe`,children:[`Класс `,c.jsx(n.code,{children:`FigmaFrame`})]}),`
`,c.jsx(n.p,{children:`Утилитарный класс для анализа и взаимодействия со структурой страниц или выделенных областей в Figma. Он рекурсивно сканирует дерево узлов, фильтрует элементы по типу и предоставляет вспомогательные методы для извлечения текста и генерации скриншотов.`}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Рекурсивное сканирование`}),` — Автоматически индексирует все вложенные элементы внутри предоставленного контекста (страница или выделение).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка выделения`}),` — Может быть инициализирован для работы как со всей страницей документа, так и только с текущим выделением пользователя.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Агрегация текстов`}),` — Метод `,c.jsx(n.code,{children:`getTexts()`}),` группирует идентичные текстовые строки, возвращая список уникальных значений и связанных с ними ID узлов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматизированный экспорт`}),` — Упрощает процесс создания скриншотов для основных элементов внутри фрейма.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:`Создайте новый экземпляр, передав начальный узел (обычно страницу) и указав, следует ли фокусироваться на выделении.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FigmaFrame } from '@dxtmisha/figma-code'

// Анализ всей текущей страницы
const frameAnalyzer = new FigmaFrame(figma.currentPage)

// Анализ только выделенных объектов
const selectionAnalyzer = new FigmaFrame(figma.currentPage, true)
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`состояние-и-навигация`,children:`Состояние и навигация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSelection(): boolean`}),` — Проверяет, является ли текущий контекст выделением.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMainFrames(): FigmaItem[]`}),` — Извлекает основные фреймы или секции из корня текущего контекста (страницы или выделения).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`фильтрация-и-выборка`,children:`Фильтрация и выборка`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItemsFrame(): FigmaItem<FrameNode>[]`}),` — Возвращает список всех вложенных узлов, являющихся фреймами.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItemsSection(): FigmaItem<SectionNode>[]`}),` — Возвращает список всех вложенных узлов, являющихся секциями.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItemsText(): FigmaItem<TextNode>[]`}),` — Возвращает список всех вложенных текстовых узлов.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`контент-и-информация`,children:`Контент и информация`}),`
`,c.jsx(n.h4,{id:`getitemsinfo`,children:c.jsx(n.code,{children:`getItemsInfo`})}),`
`,c.jsx(n.p,{children:`Асинхронно собирает подробную информацию (имя, ID, скриншот) для всех элементов во фрейме.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<UiFigmaFramesList>`}),` — Промис со списком информации об элементах.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const infoList: UiFigmaFramesList = await frame.getItemsInfo()
/*
[
  { id: '1:10', name: 'Button', image: Uint8Array[...] },
  { id: '1:25', name: 'Card', image: 'data:image/png;base64...' }
]
*/
`})}),`
`,c.jsx(n.h4,{id:`getmainitemsinfo`,children:c.jsx(n.code,{children:`getMainItemsInfo`})}),`
`,c.jsx(n.p,{children:`Асинхронно собирает подробную информацию только для основных (верхнеуровневых) элементов.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<UiFigmaFramesList>`}),` — Промис со списком информации об основных элементах.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const mainInfoList: UiFigmaFramesList = await frame.getMainItemsInfo()
/*
[
  { id: '1:10', name: 'Login Screen', image: Uint8Array[...] }
]
*/
`})}),`
`,c.jsx(n.h4,{id:`gettexts`,children:c.jsx(n.code,{children:`getTexts`})}),`
`,c.jsx(n.p,{children:`Группирует текстовые узлы по их содержимому, возвращая уникальные строки и список ID соответствующих нод.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`UiFigmaItemText[]`}),` — Массив сгруппированных текстовых элементов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const groupedTexts: UiFigmaItemText[] = frame.getTexts()
/*
[
  { id: ['1:10', '1:15'], text: 'Submit' },
  { id: ['1:20'], text: 'Cancel' }
]
*/
`})}),`
`,c.jsx(n.h3,{id:`анализ-стилей`,children:`Анализ стилей`}),`
`,c.jsx(n.h4,{id:`getitemscss`,children:c.jsx(n.code,{children:`getItemsCss`})}),`
`,c.jsx(n.p,{children:`Генерирует карту CSS-стилей для всех элементов фрейма.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<UiFigmaFrameStylesCssList>`}),` — Промис с картой стилей, индексированной по ID узла.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const cssStyles: UiFigmaFrameStylesCssList = await frame.getItemsCss()
/*
{
  '1:10': { 'color': '#ff0000', 'font-size': '14px' },
  '1:12': { 'background': '#ffffff', 'padding': '10px' }
}
*/
`})}),`
`,c.jsx(n.h4,{id:`getitemsstyles`,children:c.jsx(n.code,{children:`getItemsStyles`})}),`
`,c.jsx(n.p,{children:`Извлекает полные данные о стилях (JSON-структуру документа, текст, CSS) для всех элементов.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<UiFigmaFrameStylesList>`}),` — Промис со списком расширенных данных о стилях.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const stylesList: UiFigmaFrameStylesList = await frame.getItemsStyles()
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
`,c.jsx(n.h4,{id:`getmainitemsstyles`,children:c.jsx(n.code,{children:`getMainItemsStyles`})}),`
`,c.jsx(n.p,{children:`Извлекает полные данные о стилях только для основных элементов, включая стили их дочерних элементов.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<UiFigmaFrameStylesList>`}),` — Промис со списком расширенных данных о стилях основных элементов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const mainStylesList: UiFigmaFrameStylesList = await frame.getMainItemsStyles()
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
`,c.jsx(n.h3,{id:`экспорт-и-действия`,children:`Экспорт и действия`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`screenshot(): Promise<Uint8Array[]>`}),` — Создает скриншоты в формате JPG для всех основных элементов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы-данных`,children:`Типы данных`}),`
`,c.jsx(n.h4,{id:`uifigmanode`,children:c.jsx(n.code,{children:`UiFigmaNode`})}),`
`,c.jsxs(n.p,{children:[`Базовый тип для узлов Figma. Представляет собой объединение (`,c.jsx(n.code,{children:`SceneNode | DocumentNode | PageNode | FrameNode`}),` и др.), поддерживающих вложенность и стандартные свойства Figma API.`]}),`
`,c.jsx(n.h4,{id:`uifigmaitemtext`,children:c.jsx(n.code,{children:`UiFigmaItemText`})}),`
`,c.jsx(n.p,{children:`Результат группировки текстовых слоев по их содержимому.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: string[]`}),` — Массив уникальных идентификаторов узлов, имеющих одинаковый текст.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text: string`}),` — Само текстовое значение.`]}),`
`]}),`
`,c.jsx(n.h4,{id:`uifigmamessagetexts`,children:c.jsx(n.code,{children:`UiFigmaMessageTexts`})}),`
`,c.jsx(n.p,{children:`Структура данных для передачи результатов анализа текстов.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`frame: FigmaFrame`}),` — Экземпляр класса анализатора.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`texts: UiFigmaItemText[]`}),` — Список найденных и сгруппированных текстов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`screenshot: Uint8Array[]`}),` — Массив скриншотов основных элементов.`]}),`
`]}),`
`,c.jsx(n.h4,{id:`uifigmaframesitem`,children:c.jsx(n.code,{children:`UiFigmaFramesItem`})}),`
`,c.jsx(n.p,{children:`Упрощенная информация об элементе для отображения в интерфейсе.`}),`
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
`,c.jsx(n.h4,{id:`uifigmaframestyleslist`,children:c.jsx(n.code,{children:`UiFigmaFrameStylesList`})}),`
`,c.jsxs(n.p,{children:[`Массив объектов типа `,c.jsx(n.code,{children:`UiFigmaFrameStylesItem`}),`.`]}),`
`,c.jsx(n.h4,{id:`uifigmaframestylescsslist`,children:c.jsx(n.code,{children:`UiFigmaFrameStylesCssList`})}),`
`,c.jsxs(n.p,{children:[`Объект (`,c.jsx(n.code,{children:`Record<string, Record<string, string>>`}),`), где ключом является ID узла, а значением — его набор CSS-стилей.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};