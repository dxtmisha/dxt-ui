import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/LabelInclude - Помощник рендеринга метки`}),`
`,c.jsx(n.h1,{id:`класс-labelinclude`,children:`Класс LabelInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`LabelInclude`}),` — это `,c.jsx(n.strong,{children:`утилитарный класс подключения`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, предназначенный для проверки наличия метки, разрешения стабильного идентификатора элемента для связывания доступности (`,c.jsx(n.code,{children:`aria-labelledby`}),`), применения классов скелетона загрузки и рендеринга VNode метки из входных свойств, слотов, реактивных замен и дополнительных дочерних узлов.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Статический предикат наличия`}),` — предоставляет `,c.jsx(n.code,{children:`LabelInclude.is(props, slots)`}),` для ленивой инициализации (`,c.jsx(n.code,{children:`canCreate`}),`) в оркестраторах `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` без выделения памяти под неиспользуемые экземпляры.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Расширяемый дженерик свойств`}),` — поддерживает `,c.jsx(n.code,{children:`Props extends LabelProps & SkeletonPropsInclude`}),`, позволяя наследникам (`,c.jsx(n.code,{children:`LabelHighlightInclude`}),`, `,c.jsx(n.code,{children:`LabelNumberInclude`}),`) получать строго типизированный `,c.jsx(n.code,{children:`this.getProps()`}),` без ручных приведений типов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Гибкие реактивные входные данные`}),` — принимает обычные объекты, Vue `,c.jsx(n.code,{children:`Ref`}),` или функции-геттеры через `,c.jsx(n.code,{children:`RefOrNormalOrFunction`}),` для `,c.jsx(n.code,{children:`props`}),`, `,c.jsx(n.code,{children:`skeleton`}),` и `,c.jsx(n.code,{children:`tag`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сохранение нулевых значений`}),` — использует `,c.jsx(n.code,{children:`isFilledOrNumber`}),`, благодаря чему числовой `,c.jsx(n.code,{children:`0`}),` и строка `,c.jsx(n.code,{children:`'0'`}),` отображаются корректно, а пустые и пробельные строки игнорируются.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Режимы слотов и приоритет`}),` — поддерживает стандартный (`,c.jsx(n.code,{children:`default`}),`) и альтернативный (`,c.jsx(n.code,{children:`label`}),`) слоты через `,c.jsx(n.code,{children:`alternativeSlots`}),`, а также флаг `,c.jsx(n.code,{children:`ignoreLabelIfSlot`}),` для подавления `,c.jsx(n.code,{children:`props.label`}),` и `,c.jsx(n.code,{children:`labelReplacing`}),` при наличии слота.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция со скелетоном и SSR`}),` — лениво запрашивает `,c.jsx(n.code,{children:`skeleton`}),` только при активном `,c.jsx(n.code,{children:`SkeletonInclude.is(props)`}),` и использует изоморфный `,c.jsx(n.code,{children:`getElementId()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`статические-предикаты`,children:`Статические предикаты`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static is(props?: LabelProps, slots?: LabelSlots | LabelAlternativeSlots): boolean`}),` — Проверяет, заполнено ли свойство `,c.jsx(n.code,{children:`props?.label`}),` (включая число `,c.jsx(n.code,{children:`0`}),`) либо присутствует ли вызываемая функция слота `,c.jsx(n.code,{children:`default`}),` / `,c.jsx(n.code,{children:`label`}),` в `,c.jsx(n.code,{children:`slots`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Инициализирует помощник метки реактивными или функциональными свойствами, помощником именования компонента, дополнительными классами, словарём слотов, коллбэком дополнительных VNode, реактивной заменой текста, режимом альтернативного слота, скелетоном, тегом обёртки и флагом приоритета слота.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: RefOrNormalOrFunction<Props>`}),` — Свойства компонента (обычный объект, `,c.jsx(n.code,{children:`Ref`}),` или функция-геттер).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`naming: DesignName`}),` — Помощник именования компонента для формирования подкласса `,c.jsx(n.code,{children:`__label`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`classesExtra?: ConstrClass`}),` — Дополнительные CSS-классы для элемента метки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`slots?: LabelSlots | LabelAlternativeSlots`}),` — Необязательный объект слотов Vue со слотом `,c.jsx(n.code,{children:`default`}),` или `,c.jsx(n.code,{children:`label`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementsExtra?: () => VNode[]`}),` — Необязательный коллбэк дополнительных VNode-элементов, добавляемых после слота.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`labelReplacing?: Ref<string | number | undefined>`}),` — Реактивная ссылка, заменяющая `,c.jsx(n.code,{children:`props.label`}),` при заполненном значении (рендерится через `,c.jsx(n.code,{children:`innerHTML`}),`; недоверенный ввод должен быть предварительно санитизирован).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`alternativeSlots?: boolean`}),` — Флаг переключения поиска слота с `,c.jsx(n.code,{children:`default`}),` на `,c.jsx(n.code,{children:`label`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`skeleton?: RefOrNormalOrFunction<SkeletonInclude | undefined>`}),` — Необязательный экземпляр или резолвер скелетона загрузки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tag?: RefOrNormalOrFunction<string | undefined>`}),` — Необязательный HTML-тег, `,c.jsx(n.code,{children:`Ref`}),` или геттер оборачивающего элемента (по умолчанию `,c.jsx(n.code,{children:`'span'`}),`, если не задан или пустой).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ignoreLabelIfSlot?: boolean`}),` — Флаг подавления `,c.jsx(n.code,{children:`props.label`}),` и `,c.jsx(n.code,{children:`labelReplacing`}),` при наличии активного слота.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`LabelInclude<Props>`}),` — Инициализированный экземпляр помощника метки.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignName } from '@dxtmisha/functional'
import { LabelInclude } from '@dxtmisha/constructor'

const label = new LabelInclude(
  props,
  new DesignName('d1.button'),
  undefined,
  slots,
  undefined,
  undefined,
  false,
  () => skeletonInstance,
  () => props.tag
)
`})}),`
`,c.jsx(n.h3,{id:`публичные-свойства`,children:`Публичные свойства`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get id(): string`}),` — Возвращает `,c.jsx(n.code,{children:`this.getProps().labelId`}),` либо сгенерированный на уровне экземпляра `,c.jsx(n.code,{children:`elementIdDefault`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get is(): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если присутствует активная функция слота, заполнено `,c.jsx(n.code,{children:`props.label`}),` (включая `,c.jsx(n.code,{children:`0`}),`) или заполнено `,c.jsx(n.code,{children:`labelReplacing?.value`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`рендеринг`,children:`Рендеринг`}),`
`,c.jsx(n.h4,{id:`render`,children:c.jsx(n.code,{children:`render`})}),`
`,c.jsxs(n.p,{children:[`Проверяет `,c.jsx(n.code,{children:`this.is`}),`, собирает дочерние узлы из `,c.jsx(n.code,{children:`props.label`}),`, `,c.jsx(n.code,{children:`labelReplacing`}),`, активного слота, `,c.jsx(n.code,{children:`elementsExtra`}),` и `,c.jsx(n.code,{children:`slotsChildren`}),` и рендерит оборачивающий VNode при наличии содержимого.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`slotsChildren?: VNodeArrayChildren`}),` — Дополнительные дочерние элементы, добавляемые в конец элемента метки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: ConstrBind = {}`}),` — Дополнительные HTML-атрибуты и обработчики событий, объединяемые через `,c.jsx(n.code,{children:`mergeProps`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`VNode[]`}),` — Массив с отрендеренным VNode метки или `,c.jsx(n.code,{children:`[]`}),`, если метка неактивна либо пуста.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const nodes = label.render(undefined, { 'data-testid': 'button-label' })
`})}),`
`,c.jsx(n.h3,{id:`элемент-constructoritems`,children:`Элемент constructorItems`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getConstrItem(props, naming, slots?, skeleton?)`}),` — Возвращает запись `,c.jsx(n.code,{children:`constructorItems`}),`, создающую `,c.jsx(n.code,{children:`LabelInclude`}),` только при наличии label или его слота.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`labelprops`,children:`LabelProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`label?: NumberOrString`}),` — Текст или числовое значение метки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`labelId?: string`}),` — Пользовательский идентификатор элемента метки.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`labelslots-и-labelalternativeslots`,children:`LabelSlots и LabelAlternativeSlots`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`default?(props: any): any`}),` — Слот по умолчанию для пользовательской разметки метки (`,c.jsx(n.code,{children:`LabelSlots`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`label?(props: any): any`}),` — Альтернативный именованный слот при `,c.jsx(n.code,{children:`alternativeSlots = true`}),` (`,c.jsx(n.code,{children:`LabelAlternativeSlots`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`LabelInclude`}),` спроектирован для совместной работы с ленивым созданием зависимостей `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` (`,c.jsx(n.code,{children:`canCreate`}),` + `,c.jsx(n.code,{children:`callInstance`}),`) и `,c.jsx(n.code,{children:`AriaStaticInclude.labelledby`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { AriaStaticInclude, LabelInclude } from '@dxtmisha/constructor'

export class CustomBlock extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    label: {
      item: LabelInclude,
      canCreate: () => LabelInclude.is(this.props, this.slots),
      parameters: () => [
        this.props,
        this.naming,
        undefined,
        this.slots,
        undefined,
        undefined,
        undefined,
        () => this.callInstance('skeleton', item => item),
        () => this.props.tag
      ]
    }
  }

  get aria() {
    return {
      ...AriaStaticInclude.labelledby(
        this.callInstance('label', item => (item.is ? item.id : undefined))
      )
    }
  }
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};