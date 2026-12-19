import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Classes/ListDataRef - Управление Списками Данных`}),`
`,c.jsx(n.h1,{id:`класс-listdataref`,children:`Класс ListDataRef`}),`
`,c.jsx(n.p,{children:`Реактивная модель списка: нормализация, вложенные группы, выбор, фокус и поиск. Предоставляет вычисляемые верхнеуровневые и плоские представления, не рисуя UI и не изменяя входное выделение.`}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нормализация`}),` — принимает массивы названий, массивы объектов и словари.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Вложенные группы`}),` — `,c.jsx(n.code,{children:`group`}),` и `,c.jsx(n.code,{children:`menu`}),` раскрываются через кэшированные подсписки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Реактивное состояние`}),` — ссылки управляют выбором, фокусом, поиском и лимитами.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor( list: RefOrNormal<ListListInput | undefined>, focus?: RefType<ListSelectedItem | undefined>, highlight?: RefType<string | undefined>, highlightLengthStart?: RefType<number | undefined>, filterMode?: RefType<boolean | undefined>, selected?: RefType<ListSelectedList | undefined>, keyValue?: RefType<string | undefined>, keyLabel?: RefType<string | undefined>, lite?: RefType<number | undefined>, min: RefOrNormal<number | string | undefined> = 0, max: RefOrNormal<number | string | undefined> = 9_999_999, parent?: string )`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: RefOrNormal<ListListInput | undefined>`}),` — Входной список либо словарь, может быть реактивным.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`focus?: RefType<ListSelectedItem | undefined>`}),` — Ссылка на индекс фокуса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`highlight?: RefType<string | undefined>`}),` — Ссылка на поисковый запрос.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`highlightLengthStart?: RefType<number | undefined>`}),` — Ссылка на минимальную длину поиска; при отсутствии 2.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`filterMode?: RefType<boolean | undefined>`}),` — Ссылка на режим фильтра, копируемый в fullData.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selected?: RefType<ListSelectedList | undefined>`}),` — Ссылка на один выбранный идентификатор либо массив.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`keyValue?: RefType<string | undefined>`}),` — Ссылка на имя поля значения; по умолчанию value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`keyLabel?: RefType<string | undefined>`}),` — Ссылка на имя поля метки; по умолчанию label.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lite?: RefType<number | undefined>`}),` — Ссылка на порог упрощённого списка.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`min: RefOrNormal<number | string | undefined> = 0`}),` — Минимум выбора; по умолчанию 0.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`max: RefOrNormal<number | string | undefined> = 9_999_999`}),` — Максимум выбора; по умолчанию 9_999_999.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parent?: string`}),` — Индекс родителя либо undefined для корневого уровня.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`поведение-и-жизненный-цикл`,children:`Поведение и жизненный цикл`}),`
`,c.jsxs(n.p,{children:[`Только `,c.jsx(n.code,{children:`list`}),`, `,c.jsx(n.code,{children:`min`}),` и `,c.jsx(n.code,{children:`max`}),` принимают обычные значения либо ссылки; фокус, поиск, выбор, имена ключей, порог lite и режим фильтра передаются ссылками. Массивы названий используют строковые позиции как индексы и числовые позиции как значения. Объекты предпочитают явный `,c.jsx(n.code,{children:`index`}),`, затем примитивное `,c.jsx(n.code,{children:`value`}),`. `,c.jsx(n.code,{children:`map`}),` раскрывает `,c.jsx(n.code,{children:`item`}),`, `,c.jsx(n.code,{children:`group`}),` и `,c.jsx(n.code,{children:`menu`}),`; `,c.jsx(n.code,{children:`mapItems`}),` содержит только конечные элементы. Навигация за границу возвращает первый или последний элемент. Лимиты влияют на вычисляемое состояние; класс не изменяет выбор. Флаг минимума означает достижение минимума. `,c.jsx(n.code,{children:`getFocusItem()`}),` ищет только на текущем уровне. Замена ссылки списка очищает кэш подсписков; замена источника группы пересоздаёт её подсписок. Для очистки наблюдателя списка используйте область эффектов.`]}),`
`,c.jsx(n.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ListDataRef } from '@dxtmisha/functional'
import { ref } from 'vue'

const selected = /*#__PURE__*/ ref(['a'])
const focus = /*#__PURE__*/ ref('a')
const highlight = /*#__PURE__*/ ref('Ap')
const list = /*#__PURE__*/ new ListDataRef(
  [{ label: 'Apple', value: 'a' }, { label: 'Banana', value: 'b' }],
  focus, highlight, ref(2), ref(false), selected
)
list.selectedNames.value // ['Apple']
list.getSelectedNext() // 'b'
selected.value = ['b']
`})}),`
`,c.jsx(n.h2,{id:`свойства`,children:`Свойства`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: ComputedRef<ListList>`}),` — Нормализованные записи текущего уровня.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`liteData: ComputedRef<ListList>`}),` — Сокращённые записи при превышении порога lite; иначе нормализованные данные целиком.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fullData: ComputedRef<ListDataFull>`}),` — Записи текущего уровня с focus, highlight, filterMode, selected и disabled. Явное disabled имеет приоритет.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`map: ComputedRef<ListList>`}),` — Плоские записи item/group/menu с сохранением заголовков групп.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mapItems: ComputedRef<ListList>`}),` — Конечные item из плоской карты.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items: ComputedRef<ListList>`}),` — Записи item/group/menu из плоской карты.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`highlightFirstItem: ComputedRef<number>`}),` — Позиция первого совпадения в карте либо -1 при отсутствии совпадения или коротком запросе. Проверяет label, index и search.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSelected: ComputedRef<boolean>`}),` — Совпадает ли хотя бы один конечный элемент с входным выбором.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSelectedMin: ComputedRef<boolean>`}),` — Истина при достижении положительного минимума выбранными элементами текущей группы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSelectedMax: ComputedRef<boolean>`}),` — Истина при достижении положительного максимума выбранными элементами текущей группы. Ложное значение максимума использует лимит по умолчанию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selectedList: ComputedRef<ListList>`}),` — Выбранные конечные элементы всей плоской карты.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selectedListInGroup: ComputedRef<ListList>`}),` — Выбранные записи текущего уровня.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selectedNames: ComputedRef<ListNames>`}),` — Метки выбранных конечных элементов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selectedValues: ComputedRef<Array<ListDataItem['value']>>`}),` — Значения выбранных конечных элементов с сохранением нуля и false.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`проверки-состояния`,children:`Проверки состояния`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`isLite(): boolean`}),` — Истина, если длина текущего уровня превышает ненулевой порог lite.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`isFocus(): boolean`}),` — Проверяет индекс фокуса в плоской карте.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`isHighlight(): boolean`}),` — Сообщает, найдено ли совпадение в карте.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`isHighlightActive(): boolean`}),` — Истина, если запрос короче порога либо найдено хотя бы одно совпадение.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`количество-и-значения-состояния`,children:`Количество и значения состояния`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getLength(): number`}),` — Возвращает количество записей текущего уровня.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getLengthByMap(): number`}),` — Возвращает размер плоской карты, включая группы и меню.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getLengthByItems(): number`}),` — Возвращает количество item/group/menu в плоской карте.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getFocus(): ListSelectedItem | undefined`}),` — Возвращает переданное значение фокуса.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getFocusItem(): ListDataItem | undefined`}),` — Ищет запись в фокусе только на текущем уровне.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getHighlight(): string | undefined`}),` — Возвращает текст поиска.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getHighlightLengthStart(): number`}),` — Возвращает минимальную длину поиска, по умолчанию 2.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getSelected(): ListSelectedList | undefined`}),` — Возвращает переданное одиночное выделение либо массив выделений.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`поиск-элементов`,children:`Поиск элементов`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getItemByIndex(index?: string): { key: number, item: ListDataItem } | undefined`}),` — Ищет запись в плоской карте и возвращает ключ карты и элемент.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getItemByKey(key: number): ListDataItem | undefined`}),` — Возвращает запись по позиции плоской карты либо undefined.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getFirstItemByParent(parent: string | undefined): ListDataItem | undefined`}),` — Возвращает первую запись item/group/menu с указанным родителем.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getLastItemByParent(parent: string | undefined): ListDataItem | undefined`}),` — Возвращает последнюю запись item/group/menu с указанным родителем.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`навигация`,children:`Навигация`}),`
`,c.jsx(n.h4,{id:`getselectedbystep`,children:c.jsx(n.code,{children:`getSelectedByStep`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getSelectedByStep(step: number): ListSelectedItem | undefined`})}),`
`,c.jsxs(n.p,{children:[`Перемещается от первого выделенного конечного элемента на указанный шаг. Без выделенного элемента возвращает индекс первого. Для пустого списка возвращает `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`step: number`}),` — Шаг навигации со знаком.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ListSelectedItem | undefined`}),` — Запрошенное значение либо объект согласно сигнатуре.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const index = /*#__PURE__*/ list.getSelectedByStep(1)
`})}),`
`,c.jsx(n.h4,{id:`getselectednext`,children:c.jsx(n.code,{children:`getSelectedNext`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getSelectedNext(): ListSelectedItem | undefined`})}),`
`,c.jsx(n.p,{children:`Возвращает следующий индекс конечного элемента относительно выбора с переходом через границу.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ListSelectedItem | undefined`}),` — Запрошенное значение либо объект согласно сигнатуре.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ list.getSelectedNext()
`})}),`
`,c.jsx(n.h4,{id:`getselectedprev`,children:c.jsx(n.code,{children:`getSelectedPrev`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getSelectedPrev(): ListSelectedItem | undefined`})}),`
`,c.jsx(n.p,{children:`Возвращает предыдущий индекс конечного элемента относительно выбора с переходом через границу.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ListSelectedItem | undefined`}),` — Запрошенное значение либо объект согласно сигнатуре.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ list.getSelectedPrev()
`})}),`
`,c.jsx(n.h4,{id:`getitembystep`,children:c.jsx(n.code,{children:`getItemByStep`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getItemByStep(item: ListDataItem, step: number): ListDataItem | undefined`})}),`
`,c.jsx(n.p,{children:`Перемещается по карте конечных элементов. Положительный шаг за границу возвращает первый, отрицательный — последний элемент. Нулевой шаг сохраняет найденный элемент.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: ListDataItem`}),` — Текущая запись списка.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`step: number`}),` — Шаг навигации со знаком.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ListDataItem | undefined`}),` — Запрошенное значение либо объект согласно сигнатуре.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const current = /*#__PURE__*/ list.getItemByIndex('a')
const next = current && list.getItemByStep(current.item, 1)
`})}),`
`,c.jsx(n.h4,{id:`getitemnext`,children:c.jsx(n.code,{children:`getItemNext`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getItemNext(item: ListDataItem): ListDataItem | undefined`})}),`
`,c.jsx(n.p,{children:`Возвращает следующий конечный элемент, с переходом к первому.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: ListDataItem`}),` — Элемент либо выходной массив согласно сигнатуре.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ListDataItem | undefined`}),` — Запрошенное значение либо объект согласно сигнатуре.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ list.getItemNext(list.data.value[0]!)
`})}),`
`,c.jsx(n.h4,{id:`getitemprev`,children:c.jsx(n.code,{children:`getItemPrev`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getItemPrev(item: ListDataItem): ListDataItem | undefined`})}),`
`,c.jsx(n.p,{children:`Возвращает предыдущий конечный элемент, с переходом к последнему.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: ListDataItem`}),` — Элемент либо выходной массив согласно сигнатуре.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ListDataItem | undefined`}),` — Запрошенное значение либо объект согласно сигнатуре.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ list.getItemPrev(list.data.value[0]!)
`})}),`
`,c.jsx(n.h4,{id:`getindexbystep`,children:c.jsx(n.code,{children:`getIndexByStep`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getIndexByStep(index: string, step: number): ListDataItem | undefined`})}),`
`,c.jsxs(n.p,{children:[`Находит индекс в карте, затем выполняет навигацию по конечным элементам. Неизвестный индекс возвращает `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index: string`}),` — Индекс записи либо модификации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`step: number`}),` — Шаг навигации со знаком.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ListDataItem | undefined`}),` — Запрошенное значение либо объект согласно сигнатуре.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const next = /*#__PURE__*/ list.getIndexByStep('a', 1)
`})}),`
`,c.jsx(n.h4,{id:`getindexnext`,children:c.jsx(n.code,{children:`getIndexNext`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getIndexNext(index: string): ListDataItem | undefined`})}),`
`,c.jsx(n.p,{children:`Находит индекс и возвращает следующий конечный элемент.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index: string`}),` — Индекс записи либо модификации.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ListDataItem | undefined`}),` — Запрошенное значение либо объект согласно сигнатуре.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ list.getIndexNext('a')
`})}),`
`,c.jsx(n.h4,{id:`getindexprev`,children:c.jsx(n.code,{children:`getIndexPrev`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getIndexPrev(index: string): ListDataItem | undefined`})}),`
`,c.jsx(n.p,{children:`Находит индекс и возвращает предыдущий конечный элемент.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index: string`}),` — Индекс записи либо модификации.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ListDataItem | undefined`}),` — Запрошенное значение либо объект согласно сигнатуре.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ list.getIndexPrev('a')
`})}),`
`,c.jsx(n.h3,{id:`вложенные-списки`,children:`Вложенные списки`}),`
`,c.jsx(n.h4,{id:`getsublist`,children:c.jsx(n.code,{children:`getSubList`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getSubList(item: ListDataItem): ListDataRef`})}),`
`,c.jsx(n.p,{children:`Возвращает кэшированную дочернюю модель с общими ссылками состояния и лимитами. Пересоздаёт её при замене источника группы; родитель — индекс группы.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: ListDataItem`}),` — Элемент либо выходной массив согласно сигнатуре.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ListDataRef`}),` — Кэшированная дочерняя модель списка.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const grouped = /*#__PURE__*/ new ListDataRef([{ type: 'group', index: 'fruit', label: 'Fruit', value: ['Apple'] }])
const group = grouped.data.value[0]
const children = group && grouped.getSubList(group)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};