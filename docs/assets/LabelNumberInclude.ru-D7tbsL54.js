import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/Classes/LabelNumberInclude - Помощник форматирования и ограничения числовых меток`}),`
`,c.jsx(n.h1,{id:`класс-labelnumberinclude`,children:`Класс LabelNumberInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`LabelNumberInclude`}),` расширяет `,c.jsx(n.code,{children:`LabelInclude`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, обеспечивая преобразование, ограничение по максимуму (`,c.jsx(n.code,{children:`labelMax`}),`) и опциональное локализованное форматирование числовых меток с полным сохранением обычного текстового отображения для нечисловых значений.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Полное наследование возможностей `,c.jsx(n.code,{children:`LabelInclude`})]}),` — сохраняет статический предикат `,c.jsx(n.code,{children:`is`}),`, стабильный `,c.jsx(n.code,{children:`id`}),`, рендеринг слотов, дополнительные VNode-элементы, ленивую интеграцию со скелетоном и SSR-изоморфизм.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ограничение максимального значения`}),` — обрабатывает конечные числа и числовые строки (включая `,c.jsx(n.code,{children:`0`}),` и `,c.jsx(n.code,{children:`'0'`}),`) через `,c.jsx(n.code,{children:`toNumberByMax`}),`, заменяя значения выше `,c.jsx(n.code,{children:`labelMax`}),` на запись с суффиксом `,c.jsx(n.code,{children:`+`}),` (например, `,c.jsx(n.code,{children:`99+`}),`, `,c.jsx(n.code,{children:`0+`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Локализованное форматирование с ленивым `,c.jsx(n.code,{children:`GeoRef`})]}),` — применяет форматирование чисел через `,c.jsx(n.code,{children:`GeoIntl`}),` при включённом `,c.jsx(n.code,{children:`formatting`}),`, используя `,c.jsx(n.code,{children:`props.language`}),` или реактивный `,c.jsx(n.code,{children:`GeoRef.getLanguage()`}),`, и не обращается к `,c.jsx(n.code,{children:`GeoRef`}),`, когда форматирование выключено.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасный резервный вывод текста`}),` — пропускает `,c.jsx(n.code,{children:`toNumberByMax`}),` для нечисловых меток (включая не-конечные значения и произвольные строки), передавая их базовому `,c.jsx(n.code,{children:`LabelInclude`}),` для рендеринга в виде экранированных текстовых узлов Vue.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Поддержка `,c.jsx(n.code,{children:`RefOrNormalOrFunction`})]}),` — прозрачно работает с обычными объектами, Vue `,c.jsx(n.code,{children:`Ref`}),` и функциями-геттерами благодаря наследованию от `,c.jsx(n.code,{children:`LabelInclude<LabelNumberProps & SkeletonPropsInclude>`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует помощник числовой метки и передаёт реактивную ссылку `,c.jsx(n.code,{children:`computed(() => this.getNumber())`}),` в конструктор родительского `,c.jsx(n.code,{children:`LabelInclude`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: RefOrNormalOrFunction<LabelNumberProps & SkeletonPropsInclude>`}),` — Свойства компонента (обычный объект, `,c.jsx(n.code,{children:`Ref`}),` или функция-геттер).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`naming: DesignName`}),` — Помощник именования компонента для формирования подкласса `,c.jsx(n.code,{children:`__label`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`classesExtra?: ConstrClass`}),` — Дополнительные CSS-классы для обёртки метки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`slots?: LabelNumberSlots`}),` — Необязательный объект слотов Vue со слотом `,c.jsx(n.code,{children:`default`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementsExtra?: () => VNode[]`}),` — Необязательный коллбэк для дополнительных VNode-элементов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`skeleton?: RefOrNormalOrFunction<SkeletonInclude | undefined>`}),` — Необязательный скелетон загрузки или его резолвер.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`LabelNumberInclude`}),` — Инициализированный экземпляр помощника числовой метки.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignName } from '@dxtmisha/functional'
import { LabelNumberInclude } from '@dxtmisha/constructor'

const label = new LabelNumberInclude(
  props,
  new DesignName('d1.badge'),
  undefined,
  slots,
  undefined,
  () => skeletonInstance
)
`})}),`
`,c.jsxs(n.h3,{id:`унаследованный-api-labelinclude`,children:[`Унаследованный API (`,c.jsx(n.code,{children:`LabelInclude`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static is(props?: LabelProps, slots?: LabelSlots | LabelAlternativeSlots): boolean`}),` — Проверяет наличие текста метки или слота.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get is(): boolean`}),` — Проверяет активность отображения метки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get id(): string`}),` — Возвращает `,c.jsx(n.code,{children:`props.labelId`}),` или сгенерированный резервный ID.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`render(slotsChildren?: VNodeArrayChildren, props?: ConstrBind): VNode[]`}),` — Рендерит обёртку метки с ограниченным/отформатированным числом или обычным текстом.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`labelnumberprops`,children:`LabelNumberProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`label?: NumberOrString`}),` — Текст или числовое значение метки (унаследовано из `,c.jsx(n.code,{children:`LabelProps`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`labelId?: string`}),` — Пользовательский идентификатор элемента метки (унаследовано из `,c.jsx(n.code,{children:`LabelProps`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`labelMax?: NumberOrString`}),` — Максимальный числовой порог, при превышении которого метка выводится в формате `,c.jsx(n.code,{children:`<labelMax>+`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`formatting?: boolean`}),` — Включает локализованное форматирование чисел через `,c.jsx(n.code,{children:`GeoIntl`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`language?: string`}),` — Явный код локали/языка для форматирования (при активном `,c.jsx(n.code,{children:`formatting`}),` по умолчанию используется `,c.jsx(n.code,{children:`GeoRef.getLanguage().value`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`labelnumberslots`,children:`LabelNumberSlots`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`default?(props: any): any`}),` — Слот по умолчанию для пользовательской разметки метки (расширяет `,c.jsx(n.code,{children:`LabelSlots`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`LabelNumberInclude`}),` используется в `,c.jsx(n.code,{children:`Badge`}),` для отображения числовых счётчиков с ограничением переполнения (`,c.jsx(n.code,{children:`99+`}),`) совместно с иконкой и логикой авто-скрытия:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { LabelNumberInclude } from '@dxtmisha/constructor'

export class CustomBadge extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    label: {
      item: LabelNumberInclude,
      canCreate: () => LabelNumberInclude.is(this.props, this.slots),
      parameters: () => [
        this.props,
        this.naming,
        undefined,
        this.slots
      ]
    }
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};