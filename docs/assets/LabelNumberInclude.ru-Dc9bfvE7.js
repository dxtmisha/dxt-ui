import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/LabelNumberInclude - Помощник форматирования и ограничения числовых меток`}),`
`,c.jsx(t.h1,{id:`класс-labelnumberinclude`,children:`Класс LabelNumberInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`LabelNumberInclude`}),` расширяет `,c.jsx(t.code,{children:`LabelInclude`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, обеспечивая преобразование, ограничение по максимуму (`,c.jsx(t.code,{children:`labelMax`}),`) и опциональное локализованное форматирование числовых меток с полным сохранением обычного текстового отображения для нечисловых значений.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Полное наследование возможностей `,c.jsx(t.code,{children:`LabelInclude`})]}),` — сохраняет статический предикат `,c.jsx(t.code,{children:`is`}),`, стабильный `,c.jsx(t.code,{children:`id`}),`, рендеринг слотов, дополнительные VNode-элементы, ленивую интеграцию со скелетоном и SSR-изоморфизм.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ограничение максимального значения`}),` — обрабатывает конечные числа и числовые строки (включая `,c.jsx(t.code,{children:`0`}),` и `,c.jsx(t.code,{children:`'0'`}),`) через `,c.jsx(t.code,{children:`toNumberByMax`}),`, заменяя значения выше `,c.jsx(t.code,{children:`labelMax`}),` на запись с суффиксом `,c.jsx(t.code,{children:`+`}),` (например, `,c.jsx(t.code,{children:`99+`}),`, `,c.jsx(t.code,{children:`0+`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Локализованное форматирование с ленивым `,c.jsx(t.code,{children:`GeoRef`})]}),` — применяет форматирование чисел через `,c.jsx(t.code,{children:`GeoIntl`}),` при включённом `,c.jsx(t.code,{children:`formatting`}),`, используя `,c.jsx(t.code,{children:`props.language`}),` или реактивный `,c.jsx(t.code,{children:`GeoRef.getLanguage()`}),`, и не обращается к `,c.jsx(t.code,{children:`GeoRef`}),`, когда форматирование выключено.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасный резервный вывод текста`}),` — пропускает `,c.jsx(t.code,{children:`toNumberByMax`}),` для нечисловых меток (включая не-конечные значения и произвольные строки), передавая их базовому `,c.jsx(t.code,{children:`LabelInclude`}),` для рендеринга в виде экранированных текстовых узлов Vue.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Поддержка `,c.jsx(t.code,{children:`RefOrNormalOrFunction`})]}),` — прозрачно работает с обычными объектами, Vue `,c.jsx(t.code,{children:`Ref`}),` и функциями-геттерами благодаря наследованию от `,c.jsx(t.code,{children:`LabelInclude<LabelNumberProps & SkeletonPropsInclude>`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует помощник числовой метки и передаёт реактивную ссылку `,c.jsx(t.code,{children:`computed(() => this.getNumber())`}),` в конструктор родительского `,c.jsx(t.code,{children:`LabelInclude`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: RefOrNormalOrFunction<LabelNumberProps & SkeletonPropsInclude>`}),` — Свойства компонента (обычный объект, `,c.jsx(t.code,{children:`Ref`}),` или функция-геттер).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`naming: DesignName`}),` — Помощник именования компонента для формирования подкласса `,c.jsx(t.code,{children:`__label`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`classesExtra?: ConstrClass`}),` — Дополнительные CSS-классы для обёртки метки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`slots?: LabelNumberSlots`}),` — Необязательный объект слотов Vue со слотом `,c.jsx(t.code,{children:`default`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementsExtra?: () => VNode[]`}),` — Необязательный коллбэк для дополнительных VNode-элементов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`skeleton?: RefOrNormalOrFunction<SkeletonInclude | undefined>`}),` — Необязательный скелетон загрузки или его резолвер.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`LabelNumberInclude`}),` — Инициализированный экземпляр помощника числовой метки.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignName } from '@dxtmisha/functional'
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
`,c.jsxs(t.h3,{id:`унаследованный-api-labelinclude`,children:[`Унаследованный API (`,c.jsx(t.code,{children:`LabelInclude`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static is(props?: LabelProps, slots?: LabelSlots | LabelAlternativeSlots): boolean`}),` — Проверяет наличие текста метки или слота.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get is(): boolean`}),` — Проверяет активность отображения метки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get id(): string`}),` — Возвращает `,c.jsx(t.code,{children:`props.labelId`}),` или сгенерированный резервный ID.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`render(slotsChildren?: VNodeArrayChildren, props?: ConstrBind): VNode[]`}),` — Рендерит обёртку метки с ограниченным/отформатированным числом или обычным текстом.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`labelnumberprops`,children:`LabelNumberProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`label?: NumberOrString`}),` — Текст или числовое значение метки (унаследовано из `,c.jsx(t.code,{children:`LabelProps`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`labelId?: string`}),` — Пользовательский идентификатор элемента метки (унаследовано из `,c.jsx(t.code,{children:`LabelProps`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`labelMax?: NumberOrString`}),` — Максимальный числовой порог, при превышении которого метка выводится в формате `,c.jsx(t.code,{children:`<labelMax>+`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`formatting?: boolean`}),` — Включает локализованное форматирование чисел через `,c.jsx(t.code,{children:`GeoIntl`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`language?: string`}),` — Явный код локали/языка для форматирования (при активном `,c.jsx(t.code,{children:`formatting`}),` по умолчанию используется `,c.jsx(t.code,{children:`GeoRef.getLanguage().value`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`labelnumberslots`,children:`LabelNumberSlots`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`default?(props: any): any`}),` — Слот по умолчанию для пользовательской разметки метки (расширяет `,c.jsx(t.code,{children:`LabelSlots`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`LabelNumberInclude`}),` используется в `,c.jsx(t.code,{children:`Badge`}),` для отображения числовых счётчиков с ограничением переполнения (`,c.jsx(t.code,{children:`99+`}),`) совместно с иконкой и логикой авто-скрытия:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};