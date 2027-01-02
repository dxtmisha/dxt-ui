import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/SuffixInclude - Помощник рендеринга элемента суффикса`}),`
`,c.jsx(t.h1,{id:`класс-suffixinclude`,children:`Класс SuffixInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`SuffixInclude`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` управляет проверкой видимости, стабильной идентификацией (`,c.jsx(t.code,{children:`id`}),` и `,c.jsx(t.code,{children:`describedby`}),`), ленивой интеграцией с `,c.jsx(t.code,{children:`SkeletonInclude`}),` и рендерингом виртуального узла суффикса компонента (свойство `,c.jsx(t.code,{children:`suffix`}),` и слот `,c.jsx(t.code,{children:`#suffix`}),`).`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единая проверка свойства и слота`}),` — проверяет как `,c.jsx(t.code,{children:`props.suffix`}),` через `,c.jsx(t.code,{children:`isFilledOrNumber`}),` (поддерживая `,c.jsx(t.code,{children:`0`}),` и `,c.jsx(t.code,{children:`'0'`}),`), так и наличие функции слота `,c.jsx(t.code,{children:`#suffix`}),` через `,c.jsx(t.code,{children:`isFunction`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Стабильная ARIA-идентификация`}),` — генерирует детерминированный SSR-безопасный резервный идентификатор через `,c.jsx(t.code,{children:`getElementId()`}),`, учитывает пользовательский `,c.jsx(t.code,{children:`props.suffixId`}),` и предоставляет `,c.jsx(t.code,{children:`describedby`}),` (`,c.jsx(t.code,{children:`id`}),` при активности, иначе `,c.jsx(t.code,{children:`''`}),`) для связывания `,c.jsx(t.code,{children:`aria-describedby`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ленивая интеграция со скелетоном`}),` — обращается к `,c.jsx(t.code,{children:`SkeletonInclude`}),` только при активном `,c.jsx(t.code,{children:`SkeletonInclude.is(props)`}),`, избегая лишнего создания экземпляра скелетона при обычном рендеринге.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Поддержка `,c.jsx(t.code,{children:`RefOrNormalOrFunction`})]}),` — принимает обычные/реактивные объекты, Vue `,c.jsx(t.code,{children:`Ref`}),` и функции-геттеры как для `,c.jsx(t.code,{children:`props`}),`, так и для `,c.jsx(t.code,{children:`skeleton`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасное экранирование и SSR-изоморфизм`}),` — рендерит `,c.jsx(t.code,{children:`props.suffix`}),` как обычный экранированный текстовый узел Vue с атрибутом `,c.jsx(t.code,{children:`data-event-type="suffix"`}),` без обращений к браузерным API.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Инициализирует помощник суффикса реактивными свойствами, помощником именования компонента, необязательными слотами и ленивым резолвером скелетона.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: RefOrNormalOrFunction<Readonly<SuffixProps & SkeletonPropsInclude>>`}),` — Свойства компонента (обычный/реактивный объект, `,c.jsx(t.code,{children:`Ref`}),` или функция-геттер).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`naming: DesignName`}),` — Помощник именования компонента для формирования подкласса `,c.jsx(t.code,{children:`__suffix`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`slots?: SuffixSlots`}),` — Необязательный объект слотов Vue со слотом `,c.jsx(t.code,{children:`suffix`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`skeleton?: RefOrNormalOrFunction<SkeletonInclude | undefined>`}),` — Необязательный скелетон загрузки или его резолвер.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`SuffixInclude`}),` — Инициализированный экземпляр помощника суффикса.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignName } from '@dxtmisha/functional'
import { SuffixInclude } from '@dxtmisha/constructor'

const suffix = new SuffixInclude(
  props,
  new DesignName('d1.field'),
  slots,
  () => skeletonInstance
)
`})}),`
`,c.jsx(t.h3,{id:`статические-проверки-и-геттеры-состояния`,children:`Статические проверки и геттеры состояния`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static is(props?: Readonly<SuffixProps>, slots?: SuffixSlots): boolean`}),` — Проверяет наличие `,c.jsx(t.code,{children:`props.suffix`}),` (включая `,c.jsx(t.code,{children:`0`}),` и `,c.jsx(t.code,{children:`'0'`}),`) или функции слота `,c.jsx(t.code,{children:`#suffix`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get is(): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если содержимое суффикса активно.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get id(): string`}),` — Возвращает `,c.jsx(t.code,{children:`props.suffixId`}),` или сгенерированный резервный ID элемента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get describedby(): string`}),` — Возвращает `,c.jsx(t.code,{children:`id`}),`, если `,c.jsx(t.code,{children:`is`}),` равно `,c.jsx(t.code,{children:`true`}),`, иначе `,c.jsx(t.code,{children:`''`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`рендеринг`,children:`Рендеринг`}),`
`,c.jsx(t.h4,{id:`render`,children:c.jsx(t.code,{children:`render`})}),`
`,c.jsxs(t.p,{children:[`Рендерит VNode `,c.jsx(t.code,{children:`<div id="..." class="...__suffix" data-event-type="suffix">`}),` с содержимым `,c.jsx(t.code,{children:`props.suffix`}),` и/или слота `,c.jsx(t.code,{children:`#suffix`}),` (добавляя классы скелетона при его активности), либо возвращает `,c.jsx(t.code,{children:`[]`}),`, если суффикс отсутствует.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`VNode[]`}),` — Массив с отрендеренным VNode суффикса или пустой массив.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const nodes = suffix.render()
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`suffixprops`,children:`SuffixProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`suffix?: string | number`}),` — Текст или числовое значение суффикса (включая `,c.jsx(t.code,{children:`0`}),` и `,c.jsx(t.code,{children:`'0'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`suffixId?: string`}),` — Пользовательский идентификатор элемента суффикса.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`suffixslots`,children:`SuffixSlots`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`suffix?(props: any): any`}),` — Именованный слот `,c.jsx(t.code,{children:`#suffix`}),` для пользовательской разметки суффикса.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`SuffixInclude`}),` подключается лениво в конструкторах `,c.jsx(t.code,{children:`Field`}),` и `,c.jsx(t.code,{children:`ListItem`}),` через `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { SuffixInclude } from '@dxtmisha/constructor'

export class CustomField extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    suffix: {
      item: SuffixInclude,
      canCreate: () => SuffixInclude.is(this.props, this.slots),
      parameters: () => [
        this.props,
        this.naming,
        this.slots,
        () => this.callInstance('skeleton', item => item)
      ]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};