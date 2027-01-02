import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Classes/ListDataRef - Управление Списками Данных`}),`
`,c.jsx(t.h1,{id:`класс-listdataref`,children:`Класс ListDataRef`}),`
`,c.jsx(t.p,{children:`Реактивная модель списка: нормализация, вложенные группы, выбор, фокус и поиск. Предоставляет вычисляемые верхнеуровневые и плоские представления, не рисуя UI и не изменяя входное выделение.`}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нормализация`}),` — принимает массивы названий, массивы объектов и словари.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Вложенные группы`}),` — `,c.jsx(t.code,{children:`group`}),` и `,c.jsx(t.code,{children:`menu`}),` раскрываются через кэшированные подсписки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Реактивное состояние`}),` — ссылки управляют выбором, фокусом, поиском и лимитами.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`constructor( list: RefOrNormal<ListListInput | undefined>, focus?: RefType<ListSelectedItem | undefined>, highlight?: RefType<string | undefined>, highlightLengthStart?: RefType<number | undefined>, filterMode?: RefType<boolean | undefined>, selected?: RefType<ListSelectedList | undefined>, keyValue?: RefType<string | undefined>, keyLabel?: RefType<string | undefined>, lite?: RefType<number | undefined>, min: RefOrNormal<number | string | undefined> = 0, max: RefOrNormal<number | string | undefined> = 9_999_999, parent?: string )`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list: RefOrNormal<ListListInput | undefined>`}),` — Входной список либо словарь, может быть реактивным.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`focus?: RefType<ListSelectedItem | undefined>`}),` — Ссылка на индекс фокуса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`highlight?: RefType<string | undefined>`}),` — Ссылка на поисковый запрос.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`highlightLengthStart?: RefType<number | undefined>`}),` — Ссылка на минимальную длину поиска; при отсутствии 2.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`filterMode?: RefType<boolean | undefined>`}),` — Ссылка на режим фильтра, копируемый в fullData.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selected?: RefType<ListSelectedList | undefined>`}),` — Ссылка на один выбранный идентификатор либо массив.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`keyValue?: RefType<string | undefined>`}),` — Ссылка на имя поля значения; по умолчанию value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`keyLabel?: RefType<string | undefined>`}),` — Ссылка на имя поля метки; по умолчанию label.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lite?: RefType<number | undefined>`}),` — Ссылка на порог упрощённого списка.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`min: RefOrNormal<number | string | undefined> = 0`}),` — Минимум выбора; по умолчанию 0.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`max: RefOrNormal<number | string | undefined> = 9_999_999`}),` — Максимум выбора; по умолчанию 9_999_999.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parent?: string`}),` — Индекс родителя либо undefined для корневого уровня.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`поведение-и-жизненный-цикл`,children:`Поведение и жизненный цикл`}),`
`,c.jsxs(t.p,{children:[`Только `,c.jsx(t.code,{children:`list`}),`, `,c.jsx(t.code,{children:`min`}),` и `,c.jsx(t.code,{children:`max`}),` принимают обычные значения либо ссылки; фокус, поиск, выбор, имена ключей, порог lite и режим фильтра передаются ссылками. Массивы названий используют строковые позиции как индексы и числовые позиции как значения. Объекты предпочитают явный `,c.jsx(t.code,{children:`index`}),`, затем примитивное `,c.jsx(t.code,{children:`value`}),`. `,c.jsx(t.code,{children:`map`}),` раскрывает `,c.jsx(t.code,{children:`item`}),`, `,c.jsx(t.code,{children:`group`}),` и `,c.jsx(t.code,{children:`menu`}),`; `,c.jsx(t.code,{children:`mapItems`}),` содержит только конечные элементы. Навигация за границу возвращает первый или последний элемент. Лимиты влияют на вычисляемое состояние; класс не изменяет выбор. Флаг минимума означает достижение минимума. `,c.jsx(t.code,{children:`getFocusItem()`}),` ищет только на текущем уровне. Замена ссылки списка очищает кэш подсписков; замена источника группы пересоздаёт её подсписок. Для очистки наблюдателя списка используйте область эффектов.`]}),`
`,c.jsx(t.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ListDataRef } from '@dxtmisha/functional'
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
`,c.jsx(t.h2,{id:`свойства`,children:`Свойства`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: ComputedRef<ListList>`}),` — Нормализованные записи текущего уровня.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`liteData: ComputedRef<ListList>`}),` — Сокращённые записи при превышении порога lite; иначе нормализованные данные целиком.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fullData: ComputedRef<ListDataFull>`}),` — Записи текущего уровня с focus, highlight, filterMode, selected и disabled. Явное disabled имеет приоритет.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`map: ComputedRef<ListList>`}),` — Плоские записи item/group/menu с сохранением заголовков групп.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mapItems: ComputedRef<ListList>`}),` — Конечные item из плоской карты.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items: ComputedRef<ListList>`}),` — Записи item/group/menu из плоской карты.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`highlightFirstItem: ComputedRef<number>`}),` — Позиция первого совпадения в карте либо -1 при отсутствии совпадения или коротком запросе. Проверяет label, index и search.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSelected: ComputedRef<boolean>`}),` — Совпадает ли хотя бы один конечный элемент с входным выбором.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSelectedMin: ComputedRef<boolean>`}),` — Истина при достижении положительного минимума выбранными элементами текущей группы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSelectedMax: ComputedRef<boolean>`}),` — Истина при достижении положительного максимума выбранными элементами текущей группы. Ложное значение максимума использует лимит по умолчанию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selectedList: ComputedRef<ListList>`}),` — Выбранные конечные элементы всей плоской карты.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selectedListInGroup: ComputedRef<ListList>`}),` — Выбранные записи текущего уровня.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selectedNames: ComputedRef<ListNames>`}),` — Метки выбранных конечных элементов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selectedValues: ComputedRef<Array<ListDataItem['value']>>`}),` — Значения выбранных конечных элементов с сохранением нуля и false.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`проверки-состояния`,children:`Проверки состояния`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`isLite(): boolean`}),` — Истина, если длина текущего уровня превышает ненулевой порог lite.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`isFocus(): boolean`}),` — Проверяет индекс фокуса в плоской карте.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`isHighlight(): boolean`}),` — Сообщает, найдено ли совпадение в карте.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`isHighlightActive(): boolean`}),` — Истина, если запрос короче порога либо найдено хотя бы одно совпадение.`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`количество-и-значения-состояния`,children:`Количество и значения состояния`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getLength(): number`}),` — Возвращает количество записей текущего уровня.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getLengthByMap(): number`}),` — Возвращает размер плоской карты, включая группы и меню.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getLengthByItems(): number`}),` — Возвращает количество item/group/menu в плоской карте.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getFocus(): ListSelectedItem | undefined`}),` — Возвращает переданное значение фокуса.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getFocusItem(): ListDataItem | undefined`}),` — Ищет запись в фокусе только на текущем уровне.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getHighlight(): string | undefined`}),` — Возвращает текст поиска.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getHighlightLengthStart(): number`}),` — Возвращает минимальную длину поиска, по умолчанию 2.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getSelected(): ListSelectedList | undefined`}),` — Возвращает переданное одиночное выделение либо массив выделений.`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`поиск-элементов`,children:`Поиск элементов`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getItemByIndex(index?: string): { key: number, item: ListDataItem } | undefined`}),` — Ищет запись в плоской карте и возвращает ключ карты и элемент.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getItemByKey(key: number): ListDataItem | undefined`}),` — Возвращает запись по позиции плоской карты либо undefined.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getFirstItemByParent(parent: string | undefined): ListDataItem | undefined`}),` — Возвращает первую запись item/group/menu с указанным родителем.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getLastItemByParent(parent: string | undefined): ListDataItem | undefined`}),` — Возвращает последнюю запись item/group/menu с указанным родителем.`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`навигация`,children:`Навигация`}),`
`,c.jsx(t.h4,{id:`getselectedbystep`,children:c.jsx(t.code,{children:`getSelectedByStep`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getSelectedByStep(step: number): ListSelectedItem | undefined`})}),`
`,c.jsxs(t.p,{children:[`Перемещается от первого выделенного конечного элемента на указанный шаг. Без выделенного элемента возвращает индекс первого. Для пустого списка возвращает `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`step: number`}),` — Шаг навигации со знаком.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`ListSelectedItem | undefined`}),` — Запрошенное значение либо объект согласно сигнатуре.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const index = /*#__PURE__*/ list.getSelectedByStep(1)
`})}),`
`,c.jsx(t.h4,{id:`getselectednext`,children:c.jsx(t.code,{children:`getSelectedNext`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getSelectedNext(): ListSelectedItem | undefined`})}),`
`,c.jsx(t.p,{children:`Возвращает следующий индекс конечного элемента относительно выбора с переходом через границу.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`ListSelectedItem | undefined`}),` — Запрошенное значение либо объект согласно сигнатуре.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ list.getSelectedNext()
`})}),`
`,c.jsx(t.h4,{id:`getselectedprev`,children:c.jsx(t.code,{children:`getSelectedPrev`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getSelectedPrev(): ListSelectedItem | undefined`})}),`
`,c.jsx(t.p,{children:`Возвращает предыдущий индекс конечного элемента относительно выбора с переходом через границу.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`ListSelectedItem | undefined`}),` — Запрошенное значение либо объект согласно сигнатуре.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ list.getSelectedPrev()
`})}),`
`,c.jsx(t.h4,{id:`getitembystep`,children:c.jsx(t.code,{children:`getItemByStep`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getItemByStep(item: ListDataItem, step: number): ListDataItem | undefined`})}),`
`,c.jsx(t.p,{children:`Перемещается по карте конечных элементов. Положительный шаг за границу возвращает первый, отрицательный — последний элемент. Нулевой шаг сохраняет найденный элемент.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: ListDataItem`}),` — Текущая запись списка.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`step: number`}),` — Шаг навигации со знаком.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`ListDataItem | undefined`}),` — Запрошенное значение либо объект согласно сигнатуре.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const current = /*#__PURE__*/ list.getItemByIndex('a')
const next = current && list.getItemByStep(current.item, 1)
`})}),`
`,c.jsx(t.h4,{id:`getitemnext`,children:c.jsx(t.code,{children:`getItemNext`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getItemNext(item: ListDataItem): ListDataItem | undefined`})}),`
`,c.jsx(t.p,{children:`Возвращает следующий конечный элемент, с переходом к первому.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: ListDataItem`}),` — Элемент либо выходной массив согласно сигнатуре.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`ListDataItem | undefined`}),` — Запрошенное значение либо объект согласно сигнатуре.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ list.getItemNext(list.data.value[0]!)
`})}),`
`,c.jsx(t.h4,{id:`getitemprev`,children:c.jsx(t.code,{children:`getItemPrev`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getItemPrev(item: ListDataItem): ListDataItem | undefined`})}),`
`,c.jsx(t.p,{children:`Возвращает предыдущий конечный элемент, с переходом к последнему.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: ListDataItem`}),` — Элемент либо выходной массив согласно сигнатуре.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`ListDataItem | undefined`}),` — Запрошенное значение либо объект согласно сигнатуре.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ list.getItemPrev(list.data.value[0]!)
`})}),`
`,c.jsx(t.h4,{id:`getindexbystep`,children:c.jsx(t.code,{children:`getIndexByStep`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getIndexByStep(index: string, step: number): ListDataItem | undefined`})}),`
`,c.jsxs(t.p,{children:[`Находит индекс в карте, затем выполняет навигацию по конечным элементам. Неизвестный индекс возвращает `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index: string`}),` — Индекс записи либо модификации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`step: number`}),` — Шаг навигации со знаком.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`ListDataItem | undefined`}),` — Запрошенное значение либо объект согласно сигнатуре.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const next = /*#__PURE__*/ list.getIndexByStep('a', 1)
`})}),`
`,c.jsx(t.h4,{id:`getindexnext`,children:c.jsx(t.code,{children:`getIndexNext`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getIndexNext(index: string): ListDataItem | undefined`})}),`
`,c.jsx(t.p,{children:`Находит индекс и возвращает следующий конечный элемент.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index: string`}),` — Индекс записи либо модификации.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`ListDataItem | undefined`}),` — Запрошенное значение либо объект согласно сигнатуре.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ list.getIndexNext('a')
`})}),`
`,c.jsx(t.h4,{id:`getindexprev`,children:c.jsx(t.code,{children:`getIndexPrev`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getIndexPrev(index: string): ListDataItem | undefined`})}),`
`,c.jsx(t.p,{children:`Находит индекс и возвращает предыдущий конечный элемент.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index: string`}),` — Индекс записи либо модификации.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`ListDataItem | undefined`}),` — Запрошенное значение либо объект согласно сигнатуре.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ list.getIndexPrev('a')
`})}),`
`,c.jsx(t.h3,{id:`вложенные-списки`,children:`Вложенные списки`}),`
`,c.jsx(t.h4,{id:`getsublist`,children:c.jsx(t.code,{children:`getSubList`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getSubList(item: ListDataItem): ListDataRef`})}),`
`,c.jsx(t.p,{children:`Возвращает кэшированную дочернюю модель с общими ссылками состояния и лимитами. Пересоздаёт её при замене источника группы; родитель — индекс группы.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: ListDataItem`}),` — Элемент либо выходной массив согласно сигнатуре.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`ListDataRef`}),` — Кэшированная дочерняя модель списка.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const grouped = /*#__PURE__*/ new ListDataRef([{ type: 'group', index: 'fruit', label: 'Fruit', value: ['Apple'] }])
const group = grouped.data.value[0]
const children = group && grouped.getSubList(group)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};