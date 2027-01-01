import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/4. Настройка данных Wiki`}),`
`,c.jsx(t.h1,{id:`настройка-данных-wiki`,children:`Настройка данных Wiki`}),`
`,c.jsxs(t.p,{children:[`Для управления демонстрационными данными и аргументами Storybook в рамках конкретного проекта (например, `,c.jsx(t.code,{children:`d1`}),`) используется файл `,c.jsx(t.code,{children:`src/wiki/wiki.ts`}),`. Этот файл позволяет дополнять или переопределять глобальные настройки Wiki, заданные в основном пакете `,c.jsx(t.code,{children:`@dxtmisha/wiki`}),`.`]}),`
`,c.jsx(t.h3,{id:`зачем-это-нужно`,children:`Зачем это нужно?`}),`
`,c.jsxs(t.p,{children:[`Файл `,c.jsx(t.code,{children:`wiki.ts`}),` служит центральной точкой конфигурации для:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Переопределения значений по умолчанию для аргументов Storybook (например, текста кнопок или иконок).`}),`
`,c.jsx(t.li,{children:`Настройки списков выбора (options) для специфичных для проекта ресурсов.`}),`
`,c.jsx(t.li,{children:`Добавления уникальных демонстрационных данных, которые не входят в базовую библиотеку.`}),`
`]}),`
`,c.jsx(t.h3,{id:`как-работать-с-файлом`,children:`Как работать с файлом`}),`
`,c.jsxs(t.p,{children:[`В каждом пакете компонентов (например, в `,c.jsx(t.code,{children:`@dxtmisha/d1`}),`) файл `,c.jsx(t.code,{children:`src/wiki/wiki.ts`}),` экспортирует объект типа `,c.jsx(t.code,{children:`StorybookArgsToList`}),`. Этот объект импортирует базовые данные `,c.jsx(t.code,{children:`wiki`}),` и модифицирует их по необходимости.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { StorybookControl, StorybookCategory, type StorybookArgsToList } from '@dxtmisha/wiki'
import { wiki } from '@dxtmisha/wiki/media'

export const wikiD1: StorybookArgsToList = {
  // 1. Наследование: Переопределяем существующий аргумент 'image.value'
  'image.value': {
    ...wiki['image.value'],
    options: {
      ...wiki['image.value']?.options,
      value: 'mail-01'
    }
  },

  // 2. Новый параметр: Создаем полностью новое свойство
  'my.new.parameter': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.technical,
      description: 'Описание полностью нового параметра, которого нет в базе',
      value: 'Default Value'
    }
  }
}
`})}),`
`,c.jsx(t.h2,{id:`принципы-именования-ключей`,children:`Принципы именования ключей`}),`
`,c.jsxs(t.p,{children:[`Выбор названия ключа в объекте `,c.jsx(t.code,{children:`wiki`}),` определяет область применения настроек:`]}),`
`,c.jsx(t.h4,{id:`глобальные-свойства`,children:`Глобальные свойства`}),`
`,c.jsxs(t.p,{children:[`Если ключ состоит только из названия свойства (например, `,c.jsx(t.code,{children:`value`}),`, `,c.jsx(t.code,{children:`size`}),`, `,c.jsx(t.code,{children:`text`}),`), настройки считаются `,c.jsx(t.strong,{children:`глобальными`}),`. Они автоматически применяются ко всем компонентам, в которых присутствует данное свойство. Это удобно для задания единых описаний или типов контролов для всей библиотеки.`]}),`
`,c.jsx(t.h4,{id:`специфичные-свойства`,children:`Специфичные свойства`}),`
`,c.jsxs(t.p,{children:[`Если ключ содержит точку, он интерпретируется как `,c.jsx(t.code,{children:`[ComponentName].[PropertyName]`}),` (например, `,c.jsx(t.code,{children:`button.size`}),`, `,c.jsx(t.code,{children:`input.value`}),`).`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Настройки применяются `,c.jsx(t.strong,{children:`только к указанному компоненту`}),`.`]}),`
`,c.jsx(t.li,{children:`Эти значения имеют приоритет перед глобальными настройками.`}),`
`,c.jsx(t.li,{children:`Позволяет задать уникальное поведение или значения по умолчанию для конкретного элемента, не затрагивая остальные.`}),`
`]}),`
`,c.jsx(t.h2,{id:`структура-типов-данных`,children:`Структура типов данных`}),`
`,c.jsxs(t.p,{children:[`Для корректной настройки файла `,c.jsx(t.code,{children:`wiki.ts`}),` важно понимать структуру используемых типов. Ниже приведено детальное описание основного типа `,c.jsx(t.code,{children:`StorybookArgsToList`}),` и его составляющих.`]}),`
`,c.jsx(t.h3,{id:`storybookargstolist`,children:c.jsx(t.code,{children:`StorybookArgsToList`})}),`
`,c.jsxs(t.p,{children:[`Это объектный тип (`,c.jsx(t.code,{children:`Record`}),`), используемый для конфигурации аргументов.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ключ (Key)`}),`: Название аргумента (строка).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Значение (Value)`}),`: Объект типа `,c.jsx(t.code,{children:`StorybookArgsToItem`}),`.`]}),`
`]}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h3,{id:`storybookargstoitem`,children:c.jsx(t.code,{children:`StorybookArgsToItem`})}),`
`,c.jsx(t.p,{children:`Описывает конфигурацию конкретного элемента управления в Storybook.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: StorybookControl`}),` — определяет тип интерфейса для управления значением (текстовое поле, переключатель и т.д.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: StorybookArgsToOptionsByType`}),` — объект расширенных настроек поведения и отображения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDemo?: boolean`}),` — указывает, что параметр предназначен только для демонстрации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`demo?: any`}),` — демонстрационные данные, которые будут подставлены в примеры.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`demoOptions?: Record<string, any>`}),` — дополнительные параметры демонстрации для элемента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hide?: boolean`}),` — позволяет скрыть параметр из таблицы аргументов, если он является чисто техническим.`]}),`
`]}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h3,{id:`storybookargstooptionsbytype`,children:c.jsx(t.code,{children:`StorybookArgsToOptionsByType`})}),`
`,c.jsx(t.p,{children:`Объект для настройки метаданных и ограничений аргумента.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`category?: StorybookCategory`}),` — название категории для группировки в таблице (используйте значения из перечисления `,c.jsx(t.code,{children:`StorybookCategory`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: StorybookControl | string | string[]`}),` — тип данных или целевой тип элемента управления (например, `,c.jsx(t.code,{children:`'string'`}),`, `,c.jsx(t.code,{children:`['string', 'File']`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue?: string | number | boolean`}),` — значение, которое будет отображаться как "по умолчанию" в документации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: any`}),` — текущее значение аргумента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`description?: StorybookArgsToDescription`}),` (`,c.jsx(t.code,{children:`string | Record<string, string>`}),`) — описание свойства. Может быть строкой или объектом с переводами по языкам (`,c.jsx(t.code,{children:`en`}),`, `,c.jsx(t.code,{children:`ru`}),`, `,c.jsx(t.code,{children:`vi`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: (string | number)[] | Record<string, string>`}),` — список доступных вариантов для выбора (актуально для типа `,c.jsx(t.code,{children:`select`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`min?: number`}),` / `,c.jsx(t.code,{children:`max?: number`}),` — минимальное и максимальное значение для числовых контролов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`order?: number`}),` — числовой индекс для сортировки аргументов в списке.`]}),`
`]}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h3,{id:`перечисления-enums`,children:`Перечисления (Enums)`}),`
`,c.jsx(t.h4,{id:`storybookcontrol`,children:c.jsx(t.code,{children:`StorybookControl`})}),`
`,c.jsx(t.p,{children:`Определяет визуальный тип контрола:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text`}),` — текстовое поле.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string`}),` — строковый ввод.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`number`}),` — ввод числа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`boolean`}),` — переключатель (true/false).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`select`}),` — выпадающий список (требует заполнения `,c.jsx(t.code,{children:`options`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`array`}),` — ввод массива значений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`object`}),` — редактор JSON-объектов.`]}),`
`]}),`
`,c.jsx(t.h4,{id:`storybookcategory`,children:c.jsx(t.code,{children:`StorybookCategory`})}),`
`,c.jsx(t.p,{children:`Используется для группировки свойств в логические блоки:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`actions`}),` (`,c.jsx(t.code,{children:`'Actions'`}),`) — действия и события.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`adaptive`}),` (`,c.jsx(t.code,{children:`'Adaptive'`}),`) — параметры адаптивности и адаптивного выравнивания.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`aria`}),` (`,c.jsx(t.code,{children:`'ARIA'`}),`) — атрибуты доступности (ARIA).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`arrow`}),` (`,c.jsx(t.code,{children:`'Arrow'`}),`) — параметры стрелок и индикаторов направления.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`attributes`}),` (`,c.jsx(t.code,{children:`'Attributes'`}),`) — HTML-атрибуты и системные свойства.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`bars`}),` (`,c.jsx(t.code,{children:`'Bars'`}),`) — параметры полос, панелей и индикаторов прогресса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`counter`}),` (`,c.jsx(t.code,{children:`'Counter'`}),`) — параметры счетчиков и бейджей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`form`}),` (`,c.jsx(t.code,{children:`'Form'`}),`) — свойства формы и элементов ввода.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hook`}),` (`,c.jsx(t.code,{children:`'Hook'`}),`) — параметры хуков и composable-функций.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`icon`}),` (`,c.jsx(t.code,{children:`'Icon'`}),`) — параметры иконок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`information`}),` (`,c.jsx(t.code,{children:`'Information'`}),`) — информационные свойства и подсказки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mask`}),` (`,c.jsx(t.code,{children:`'Mask'`}),`) — параметры масок ввода.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`option`}),` (`,c.jsx(t.code,{children:`'Options'`}),`) — опции и списки выбора.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`search`}),` (`,c.jsx(t.code,{children:`'Search'`}),`) — параметры поиска и фильтрации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sort`}),` (`,c.jsx(t.code,{children:`'Sort'`}),`) — параметры сортировки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status`}),` (`,c.jsx(t.code,{children:`'Status'`}),`) — состояния компонента (загрузка, ошибка, активность и др.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`style`}),` (`,c.jsx(t.code,{children:`'Styles'`}),`) — параметры внешнего вида и стилей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`technical`}),` (`,c.jsx(t.code,{children:`'Technical'`}),`) — технические и внутренние настройки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text`}),` (`,c.jsx(t.code,{children:`'Text'`}),`) — текстовые параметры и типографика.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value`}),` (`,c.jsx(t.code,{children:`'Values'`}),`) — основные значения компонента.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};