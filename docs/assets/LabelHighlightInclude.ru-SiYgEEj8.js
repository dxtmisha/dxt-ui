import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/LabelHighlightInclude - Помощник рендеринга метки с подсветкой`}),`
`,c.jsx(t.h1,{id:`класс-labelhighlightinclude`,children:`Класс LabelHighlightInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`LabelHighlightInclude`}),` расширяет `,c.jsx(t.code,{children:`LabelInclude`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, добавляя регистронезависимый поиск подстроки, сопоставление с поисковыми метаданными (`,c.jsx(t.code,{children:`value`}),` и `,c.jsx(t.code,{children:`search`}),`), проверку видимости при фильтрации (`,c.jsx(t.code,{children:`isHighlight`}),`) и реактивный рендеринг подсвеченной метки.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внимание (сырой HTML и XSS):`}),` При активной подсветке значение `,c.jsx(t.code,{children:`props.label`}),` вставляется напрямую в сырой HTML и рендерится через `,c.jsx(t.code,{children:`innerHTML`}),` (внутри `,c.jsx(t.code,{children:`LabelInclude`}),`) без автоматического экранирования и санитизации. Разработчик обязан самостоятельно проверять и санитизировать недоверенные данные перед передачей для предотвращения XSS-уязвимостей.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Полное наследование возможностей `,c.jsx(t.code,{children:`LabelInclude`})]}),` — сохраняет статический предикат `,c.jsx(t.code,{children:`is`}),`, стабильный `,c.jsx(t.code,{children:`id`}),`, рендеринг слотов, дополнительные элементы, ленивую интеграцию со скелетоном и SSR-изоморфизм.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита от пробельных запросов и порог длины`}),` — нормализует `,c.jsx(t.code,{children:`props.highlight`}),` через `,c.jsx(t.code,{children:`.trim()`}),` и активирует фильтрацию/подсветку только при достижении длины `,c.jsx(t.code,{children:`highlightLengthStart`}),` (по умолчанию `,c.jsx(t.code,{children:`2`}),`), предотвращая скрытие элементов при вводе одних пробелов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасное экранирование RegExp`}),` — создаёт выражения через `,c.jsx(t.code,{children:`getExp(highlight, 'i')`}),`, корректно обрабатывая метасимволы регулярных выражений (`,c.jsx(t.code,{children:`C++`}),`, `,c.jsx(t.code,{children:`$10`}),`, `,c.jsx(t.code,{children:`a.b`}),`, `,c.jsx(t.code,{children:`+84`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Резервная подсветка по метаданным`}),` — ищет совпадение в `,c.jsx(t.code,{children:`props.label`}),`, а при совпадении по `,c.jsx(t.code,{children:`props.value`}),` (включая число `,c.jsx(t.code,{children:`0`}),`) или `,c.jsx(t.code,{children:`props.search`}),` подсвечивает всю метку целиком.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Поддержка `,c.jsx(t.code,{children:`RefOrNormalOrFunction`})]}),` — прозрачно работает с обычными объектами, Vue `,c.jsx(t.code,{children:`Ref`}),` и функциями-геттерами за счёт наследования от дженерика `,c.jsx(t.code,{children:`LabelInclude<LabelHighlightProps & SkeletonPropsInclude>`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует помощник метки с подсветкой и передаёт реактивную ссылку `,c.jsx(t.code,{children:`computed(() => this.getLabel())`}),` в конструктор родительского `,c.jsx(t.code,{children:`LabelInclude`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: RefOrNormalOrFunction<LabelHighlightProps & SkeletonPropsInclude>`}),` — Свойства компонента (обычный объект, `,c.jsx(t.code,{children:`Ref`}),` или функция-геттер).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`naming: DesignName`}),` — Помощник именования компонента для формирования подклассов `,c.jsx(t.code,{children:`__label`}),` и `,c.jsx(t.code,{children:`__highlight`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`classesExtra?: ConstrClass`}),` — Дополнительные CSS-классы для обёртки метки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`slots?: LabelHighlightSlots`}),` — Необязательный объект слотов Vue со слотом `,c.jsx(t.code,{children:`default`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementsExtra?: () => VNode[]`}),` — Необязательный коллбэк для дополнительных VNode-элементов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`skeleton?: RefOrNormalOrFunction<SkeletonInclude | undefined>`}),` — Необязательный скелетон загрузки или его резолвер.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`LabelHighlightInclude`}),` — Инициализированный экземпляр помощника метки с подсветкой.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignName } from '@dxtmisha/functional'
import { LabelHighlightInclude } from '@dxtmisha/constructor'

const label = new LabelHighlightInclude(
  props,
  new DesignName('d1.listItem'),
  undefined,
  slots,
  undefined,
  () => skeletonInstance
)
`})}),`
`,c.jsx(t.h3,{id:`сопоставление-и-фильтрация`,children:`Сопоставление и фильтрация`}),`
`,c.jsx(t.h4,{id:`ishighlight`,children:c.jsx(t.code,{children:`isHighlight`})}),`
`,c.jsxs(t.p,{children:[`Определяет, соответствует ли элемент активному запросу подсветки (или должна ли подсветка считаться неактивной, если очищенный от пробелов запрос пуст либо короче `,c.jsx(t.code,{children:`highlightLengthStart`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если подсветка неактивна либо найдено совпадение в `,c.jsx(t.code,{children:`props.label`}),`, `,c.jsx(t.code,{children:`props.value`}),` или `,c.jsx(t.code,{children:`props.search`}),`; иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const visibleInFilter = label.isHighlight()
`})}),`
`,c.jsxs(t.h3,{id:`унаследованный-api-labelinclude`,children:[`Унаследованный API (`,c.jsx(t.code,{children:`LabelInclude`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static is(props?: LabelProps, slots?: LabelSlots | LabelAlternativeSlots): boolean`}),` — Проверяет наличие текста метки или слота.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get is(): boolean`}),` — Проверяет активность отображения метки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get id(): string`}),` — Возвращает `,c.jsx(t.code,{children:`props.labelId`}),` или сгенерированный резервный ID.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`render(slotsChildren?: VNodeArrayChildren, props?: ConstrBind): VNode[]`}),` — Рендерит обёртку метки с подсвеченным содержимым или обычным текстом.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`labelhighlightprops`,children:`LabelHighlightProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`label?: NumberOrString`}),` — Текст или числовое значение метки (унаследовано из `,c.jsx(t.code,{children:`LabelProps`}),`). При активной подсветке рендерится напрямую как сырой HTML через `,c.jsx(t.code,{children:`innerHTML`}),` — вызывающая сторона обязана санитизировать недоверенные данные.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`labelId?: string`}),` — Пользовательский идентификатор элемента метки (унаследовано из `,c.jsx(t.code,{children:`LabelProps`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`highlight?: string`}),` — Строка поискового запроса для сопоставления и подсветки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`highlightLengthStart?: number`}),` — Минимальная длина очищенного запроса для активации подсветки (по умолчанию `,c.jsx(t.code,{children:`2`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: any`}),` — Связанное значение элемента, проверяемое при отсутствии совпадения в `,c.jsx(t.code,{children:`label`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`search?: string`}),` — Дополнительная строка поисковых метаданных (алиасы, коды стран, локализованные названия).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`labelhighlightslots`,children:`LabelHighlightSlots`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`default?(props: any): any`}),` — Слот по умолчанию для пользовательской разметки метки (расширяет `,c.jsx(t.code,{children:`LabelSlots`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`LabelHighlightInclude`}),` используется в `,c.jsx(t.code,{children:`ListItem`}),` (и производном `,c.jsx(t.code,{children:`NavigationItem`}),`) для совмещения визуальной подсветки совпадений с фильтрацией элементов в режиме `,c.jsx(t.code,{children:`filterMode`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { LabelHighlightInclude } from '@dxtmisha/constructor'

export class CustomListItem extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    label: {
      item: LabelHighlightInclude,
      canCreate: () => LabelHighlightInclude.is(this.props, this.slots),
      parameters: () => [
        this.props,
        this.naming,
        undefined,
        this.slots,
        undefined,
        () => this.callInstance('skeleton', item => item)
      ]
    }
  }

  isRender(): boolean {
    if (!this.props.filterMode) {
      return true
    }

    return this.callInstance('label', item => item.isHighlight(), true)
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};