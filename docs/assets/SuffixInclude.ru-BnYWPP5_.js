import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/Classes/SuffixInclude - Помощник рендеринга элемента суффикса`}),`
`,c.jsx(n.h1,{id:`класс-suffixinclude`,children:`Класс SuffixInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`SuffixInclude`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` управляет проверкой видимости, стабильной идентификацией (`,c.jsx(n.code,{children:`id`}),` и `,c.jsx(n.code,{children:`describedby`}),`), ленивой интеграцией с `,c.jsx(n.code,{children:`SkeletonInclude`}),` и рендерингом виртуального узла суффикса компонента (свойство `,c.jsx(n.code,{children:`suffix`}),` и слот `,c.jsx(n.code,{children:`#suffix`}),`).`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единая проверка свойства и слота`}),` — проверяет как `,c.jsx(n.code,{children:`props.suffix`}),` через `,c.jsx(n.code,{children:`isFilledOrNumber`}),` (поддерживая `,c.jsx(n.code,{children:`0`}),` и `,c.jsx(n.code,{children:`'0'`}),`), так и наличие функции слота `,c.jsx(n.code,{children:`#suffix`}),` через `,c.jsx(n.code,{children:`isFunction`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Стабильная ARIA-идентификация`}),` — генерирует детерминированный SSR-безопасный резервный идентификатор через `,c.jsx(n.code,{children:`getElementId()`}),`, учитывает пользовательский `,c.jsx(n.code,{children:`props.suffixId`}),` и предоставляет `,c.jsx(n.code,{children:`describedby`}),` (`,c.jsx(n.code,{children:`id`}),` при активности, иначе `,c.jsx(n.code,{children:`''`}),`) для связывания `,c.jsx(n.code,{children:`aria-describedby`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ленивая интеграция со скелетоном`}),` — обращается к `,c.jsx(n.code,{children:`SkeletonInclude`}),` только при активном `,c.jsx(n.code,{children:`SkeletonInclude.is(props)`}),`, избегая лишнего создания экземпляра скелетона при обычном рендеринге.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Поддержка `,c.jsx(n.code,{children:`RefOrNormalOrFunction`})]}),` — принимает обычные/реактивные объекты, Vue `,c.jsx(n.code,{children:`Ref`}),` и функции-геттеры как для `,c.jsx(n.code,{children:`props`}),`, так и для `,c.jsx(n.code,{children:`skeleton`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасное экранирование и SSR-изоморфизм`}),` — рендерит `,c.jsx(n.code,{children:`props.suffix`}),` как обычный экранированный текстовый узел Vue с атрибутом `,c.jsx(n.code,{children:`data-event-type="suffix"`}),` без обращений к браузерным API.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Инициализирует помощник суффикса реактивными свойствами, помощником именования компонента, необязательными слотами и ленивым резолвером скелетона.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: RefOrNormalOrFunction<Readonly<SuffixProps & SkeletonPropsInclude>>`}),` — Свойства компонента (обычный/реактивный объект, `,c.jsx(n.code,{children:`Ref`}),` или функция-геттер).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`naming: DesignName`}),` — Помощник именования компонента для формирования подкласса `,c.jsx(n.code,{children:`__suffix`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`slots?: SuffixSlots`}),` — Необязательный объект слотов Vue со слотом `,c.jsx(n.code,{children:`suffix`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`skeleton?: RefOrNormalOrFunction<SkeletonInclude | undefined>`}),` — Необязательный скелетон загрузки или его резолвер.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`SuffixInclude`}),` — Инициализированный экземпляр помощника суффикса.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignName } from '@dxtmisha/functional'
import { SuffixInclude } from '@dxtmisha/constructor'

const suffix = new SuffixInclude(
  props,
  new DesignName('d1.field'),
  slots,
  () => skeletonInstance
)
`})}),`
`,c.jsx(n.h3,{id:`статические-проверки-и-геттеры-состояния`,children:`Статические проверки и геттеры состояния`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static is(props?: Readonly<SuffixProps>, slots?: SuffixSlots): boolean`}),` — Проверяет наличие `,c.jsx(n.code,{children:`props.suffix`}),` (включая `,c.jsx(n.code,{children:`0`}),` и `,c.jsx(n.code,{children:`'0'`}),`) или функции слота `,c.jsx(n.code,{children:`#suffix`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get is(): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если содержимое суффикса активно.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get id(): string`}),` — Возвращает `,c.jsx(n.code,{children:`props.suffixId`}),` или сгенерированный резервный ID элемента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get describedby(): string`}),` — Возвращает `,c.jsx(n.code,{children:`id`}),`, если `,c.jsx(n.code,{children:`is`}),` равно `,c.jsx(n.code,{children:`true`}),`, иначе `,c.jsx(n.code,{children:`''`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`рендеринг`,children:`Рендеринг`}),`
`,c.jsx(n.h4,{id:`render`,children:c.jsx(n.code,{children:`render`})}),`
`,c.jsxs(n.p,{children:[`Рендерит VNode `,c.jsx(n.code,{children:`<div id="..." class="...__suffix" data-event-type="suffix">`}),` с содержимым `,c.jsx(n.code,{children:`props.suffix`}),` и/или слота `,c.jsx(n.code,{children:`#suffix`}),` (добавляя классы скелетона при его активности), либо возвращает `,c.jsx(n.code,{children:`[]`}),`, если суффикс отсутствует.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`VNode[]`}),` — Массив с отрендеренным VNode суффикса или пустой массив.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const nodes = suffix.render()
`})}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`suffixprops`,children:`SuffixProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`suffix?: string | number`}),` — Текст или числовое значение суффикса (включая `,c.jsx(n.code,{children:`0`}),` и `,c.jsx(n.code,{children:`'0'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`suffixId?: string`}),` — Пользовательский идентификатор элемента суффикса.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`suffixslots`,children:`SuffixSlots`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`suffix?(props: any): any`}),` — Именованный слот `,c.jsx(n.code,{children:`#suffix`}),` для пользовательской разметки суффикса.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`SuffixInclude`}),` подключается лениво в конструкторах `,c.jsx(n.code,{children:`Field`}),` и `,c.jsx(n.code,{children:`ListItem`}),` через `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};