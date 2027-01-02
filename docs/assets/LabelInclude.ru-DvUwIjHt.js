import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/LabelInclude - Помощник рендеринга метки`}),`
`,c.jsx(t.h1,{id:`класс-labelinclude`,children:`Класс LabelInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`LabelInclude`}),` — это `,c.jsx(t.strong,{children:`утилитарный класс подключения`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, предназначенный для проверки наличия метки, разрешения стабильного идентификатора элемента для связывания доступности (`,c.jsx(t.code,{children:`aria-labelledby`}),`), применения классов скелетона загрузки и рендеринга VNode метки из входных свойств, слотов, реактивных замен и дополнительных дочерних узлов.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Статический предикат наличия`}),` — предоставляет `,c.jsx(t.code,{children:`LabelInclude.is(props, slots)`}),` для ленивой инициализации (`,c.jsx(t.code,{children:`canCreate`}),`) в оркестраторах `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` без выделения памяти под неиспользуемые экземпляры.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Расширяемый дженерик свойств`}),` — поддерживает `,c.jsx(t.code,{children:`Props extends LabelProps & SkeletonPropsInclude`}),`, позволяя наследникам (`,c.jsx(t.code,{children:`LabelHighlightInclude`}),`, `,c.jsx(t.code,{children:`LabelNumberInclude`}),`) получать строго типизированный `,c.jsx(t.code,{children:`this.getProps()`}),` без ручных приведений типов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Гибкие реактивные входные данные`}),` — принимает обычные объекты, Vue `,c.jsx(t.code,{children:`Ref`}),` или функции-геттеры через `,c.jsx(t.code,{children:`RefOrNormalOrFunction`}),` для `,c.jsx(t.code,{children:`props`}),`, `,c.jsx(t.code,{children:`skeleton`}),` и `,c.jsx(t.code,{children:`tag`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сохранение нулевых значений`}),` — использует `,c.jsx(t.code,{children:`isFilledOrNumber`}),`, благодаря чему числовой `,c.jsx(t.code,{children:`0`}),` и строка `,c.jsx(t.code,{children:`'0'`}),` отображаются корректно, а пустые и пробельные строки игнорируются.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Режимы слотов и приоритет`}),` — поддерживает стандартный (`,c.jsx(t.code,{children:`default`}),`) и альтернативный (`,c.jsx(t.code,{children:`label`}),`) слоты через `,c.jsx(t.code,{children:`alternativeSlots`}),`, а также флаг `,c.jsx(t.code,{children:`ignoreLabelIfSlot`}),` для подавления `,c.jsx(t.code,{children:`props.label`}),` и `,c.jsx(t.code,{children:`labelReplacing`}),` при наличии слота.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция со скелетоном и SSR`}),` — лениво запрашивает `,c.jsx(t.code,{children:`skeleton`}),` только при активном `,c.jsx(t.code,{children:`SkeletonInclude.is(props)`}),` и использует изоморфный `,c.jsx(t.code,{children:`getElementId()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`статические-предикаты`,children:`Статические предикаты`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static is(props?: LabelProps, slots?: LabelSlots | LabelAlternativeSlots): boolean`}),` — Проверяет, заполнено ли свойство `,c.jsx(t.code,{children:`props?.label`}),` (включая число `,c.jsx(t.code,{children:`0`}),`) либо присутствует ли вызываемая функция слота `,c.jsx(t.code,{children:`default`}),` / `,c.jsx(t.code,{children:`label`}),` в `,c.jsx(t.code,{children:`slots`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Инициализирует помощник метки реактивными или функциональными свойствами, помощником именования компонента, дополнительными классами, словарём слотов, коллбэком дополнительных VNode, реактивной заменой текста, режимом альтернативного слота, скелетоном, тегом обёртки и флагом приоритета слота.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: RefOrNormalOrFunction<Props>`}),` — Свойства компонента (обычный объект, `,c.jsx(t.code,{children:`Ref`}),` или функция-геттер).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`naming: DesignName`}),` — Помощник именования компонента для формирования подкласса `,c.jsx(t.code,{children:`__label`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`classesExtra?: ConstrClass`}),` — Дополнительные CSS-классы для элемента метки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`slots?: LabelSlots | LabelAlternativeSlots`}),` — Необязательный объект слотов Vue со слотом `,c.jsx(t.code,{children:`default`}),` или `,c.jsx(t.code,{children:`label`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementsExtra?: () => VNode[]`}),` — Необязательный коллбэк дополнительных VNode-элементов, добавляемых после слота.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`labelReplacing?: Ref<string | number | undefined>`}),` — Реактивная ссылка, заменяющая `,c.jsx(t.code,{children:`props.label`}),` при заполненном значении (рендерится через `,c.jsx(t.code,{children:`innerHTML`}),`; недоверенный ввод должен быть предварительно санитизирован).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`alternativeSlots?: boolean`}),` — Флаг переключения поиска слота с `,c.jsx(t.code,{children:`default`}),` на `,c.jsx(t.code,{children:`label`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`skeleton?: RefOrNormalOrFunction<SkeletonInclude | undefined>`}),` — Необязательный экземпляр или резолвер скелетона загрузки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tag?: RefOrNormalOrFunction<string | undefined>`}),` — Необязательный HTML-тег, `,c.jsx(t.code,{children:`Ref`}),` или геттер оборачивающего элемента (по умолчанию `,c.jsx(t.code,{children:`'span'`}),`, если не задан или пустой).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ignoreLabelIfSlot?: boolean`}),` — Флаг подавления `,c.jsx(t.code,{children:`props.label`}),` и `,c.jsx(t.code,{children:`labelReplacing`}),` при наличии активного слота.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`LabelInclude<Props>`}),` — Инициализированный экземпляр помощника метки.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignName } from '@dxtmisha/functional'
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
`,c.jsx(t.h3,{id:`публичные-свойства`,children:`Публичные свойства`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get id(): string`}),` — Возвращает `,c.jsx(t.code,{children:`this.getProps().labelId`}),` либо сгенерированный на уровне экземпляра `,c.jsx(t.code,{children:`elementIdDefault`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get is(): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если присутствует активная функция слота, заполнено `,c.jsx(t.code,{children:`props.label`}),` (включая `,c.jsx(t.code,{children:`0`}),`) или заполнено `,c.jsx(t.code,{children:`labelReplacing?.value`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`рендеринг`,children:`Рендеринг`}),`
`,c.jsx(t.h4,{id:`render`,children:c.jsx(t.code,{children:`render`})}),`
`,c.jsxs(t.p,{children:[`Проверяет `,c.jsx(t.code,{children:`this.is`}),`, собирает дочерние узлы из `,c.jsx(t.code,{children:`props.label`}),`, `,c.jsx(t.code,{children:`labelReplacing`}),`, активного слота, `,c.jsx(t.code,{children:`elementsExtra`}),` и `,c.jsx(t.code,{children:`slotsChildren`}),` и рендерит оборачивающий VNode при наличии содержимого.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`slotsChildren?: VNodeArrayChildren`}),` — Дополнительные дочерние элементы, добавляемые в конец элемента метки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: ConstrBind = {}`}),` — Дополнительные HTML-атрибуты и обработчики событий, объединяемые через `,c.jsx(t.code,{children:`mergeProps`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`VNode[]`}),` — Массив с отрендеренным VNode метки или `,c.jsx(t.code,{children:`[]`}),`, если метка неактивна либо пуста.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const nodes = label.render(undefined, { 'data-testid': 'button-label' })
`})}),`
`,c.jsx(t.h3,{id:`элемент-constructoritems`,children:`Элемент constructorItems`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getConstrItem(props, naming, slots?, skeleton?)`}),` — Возвращает запись `,c.jsx(t.code,{children:`constructorItems`}),`, создающую `,c.jsx(t.code,{children:`LabelInclude`}),` только при наличии label или его слота.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`labelprops`,children:`LabelProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`label?: NumberOrString`}),` — Текст или числовое значение метки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`labelId?: string`}),` — Пользовательский идентификатор элемента метки.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`labelslots-и-labelalternativeslots`,children:`LabelSlots и LabelAlternativeSlots`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`default?(props: any): any`}),` — Слот по умолчанию для пользовательской разметки метки (`,c.jsx(t.code,{children:`LabelSlots`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`label?(props: any): any`}),` — Альтернативный именованный слот при `,c.jsx(t.code,{children:`alternativeSlots = true`}),` (`,c.jsx(t.code,{children:`LabelAlternativeSlots`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`LabelInclude`}),` спроектирован для совместной работы с ленивым созданием зависимостей `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` (`,c.jsx(t.code,{children:`canCreate`}),` + `,c.jsx(t.code,{children:`callInstance`}),`) и `,c.jsx(t.code,{children:`AriaStaticInclude.labelledby`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};