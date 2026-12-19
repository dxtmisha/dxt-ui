import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/Classes/LabelHighlightInclude - Помощник рендеринга метки с подсветкой`}),`
`,c.jsx(n.h1,{id:`класс-labelhighlightinclude`,children:`Класс LabelHighlightInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`LabelHighlightInclude`}),` расширяет `,c.jsx(n.code,{children:`LabelInclude`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, добавляя регистронезависимый поиск подстроки, сопоставление с поисковыми метаданными (`,c.jsx(n.code,{children:`value`}),` и `,c.jsx(n.code,{children:`search`}),`), проверку видимости при фильтрации (`,c.jsx(n.code,{children:`isHighlight`}),`) и реактивный рендеринг подсвеченной метки.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внимание (сырой HTML и XSS):`}),` При активной подсветке значение `,c.jsx(n.code,{children:`props.label`}),` вставляется напрямую в сырой HTML и рендерится через `,c.jsx(n.code,{children:`innerHTML`}),` (внутри `,c.jsx(n.code,{children:`LabelInclude`}),`) без автоматического экранирования и санитизации. Разработчик обязан самостоятельно проверять и санитизировать недоверенные данные перед передачей для предотвращения XSS-уязвимостей.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Полное наследование возможностей `,c.jsx(n.code,{children:`LabelInclude`})]}),` — сохраняет статический предикат `,c.jsx(n.code,{children:`is`}),`, стабильный `,c.jsx(n.code,{children:`id`}),`, рендеринг слотов, дополнительные элементы, ленивую интеграцию со скелетоном и SSR-изоморфизм.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита от пробельных запросов и порог длины`}),` — нормализует `,c.jsx(n.code,{children:`props.highlight`}),` через `,c.jsx(n.code,{children:`.trim()`}),` и активирует фильтрацию/подсветку только при достижении длины `,c.jsx(n.code,{children:`highlightLengthStart`}),` (по умолчанию `,c.jsx(n.code,{children:`2`}),`), предотвращая скрытие элементов при вводе одних пробелов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасное экранирование RegExp`}),` — создаёт выражения через `,c.jsx(n.code,{children:`getExp(highlight, 'i')`}),`, корректно обрабатывая метасимволы регулярных выражений (`,c.jsx(n.code,{children:`C++`}),`, `,c.jsx(n.code,{children:`$10`}),`, `,c.jsx(n.code,{children:`a.b`}),`, `,c.jsx(n.code,{children:`+84`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Резервная подсветка по метаданным`}),` — ищет совпадение в `,c.jsx(n.code,{children:`props.label`}),`, а при совпадении по `,c.jsx(n.code,{children:`props.value`}),` (включая число `,c.jsx(n.code,{children:`0`}),`) или `,c.jsx(n.code,{children:`props.search`}),` подсвечивает всю метку целиком.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Поддержка `,c.jsx(n.code,{children:`RefOrNormalOrFunction`})]}),` — прозрачно работает с обычными объектами, Vue `,c.jsx(n.code,{children:`Ref`}),` и функциями-геттерами за счёт наследования от дженерика `,c.jsx(n.code,{children:`LabelInclude<LabelHighlightProps & SkeletonPropsInclude>`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует помощник метки с подсветкой и передаёт реактивную ссылку `,c.jsx(n.code,{children:`computed(() => this.getLabel())`}),` в конструктор родительского `,c.jsx(n.code,{children:`LabelInclude`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: RefOrNormalOrFunction<LabelHighlightProps & SkeletonPropsInclude>`}),` — Свойства компонента (обычный объект, `,c.jsx(n.code,{children:`Ref`}),` или функция-геттер).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`naming: DesignName`}),` — Помощник именования компонента для формирования подклассов `,c.jsx(n.code,{children:`__label`}),` и `,c.jsx(n.code,{children:`__highlight`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`classesExtra?: ConstrClass`}),` — Дополнительные CSS-классы для обёртки метки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`slots?: LabelHighlightSlots`}),` — Необязательный объект слотов Vue со слотом `,c.jsx(n.code,{children:`default`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementsExtra?: () => VNode[]`}),` — Необязательный коллбэк для дополнительных VNode-элементов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`skeleton?: RefOrNormalOrFunction<SkeletonInclude | undefined>`}),` — Необязательный скелетон загрузки или его резолвер.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`LabelHighlightInclude`}),` — Инициализированный экземпляр помощника метки с подсветкой.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignName } from '@dxtmisha/functional'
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
`,c.jsx(n.h3,{id:`сопоставление-и-фильтрация`,children:`Сопоставление и фильтрация`}),`
`,c.jsx(n.h4,{id:`ishighlight`,children:c.jsx(n.code,{children:`isHighlight`})}),`
`,c.jsxs(n.p,{children:[`Определяет, соответствует ли элемент активному запросу подсветки (или должна ли подсветка считаться неактивной, если очищенный от пробелов запрос пуст либо короче `,c.jsx(n.code,{children:`highlightLengthStart`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если подсветка неактивна либо найдено совпадение в `,c.jsx(n.code,{children:`props.label`}),`, `,c.jsx(n.code,{children:`props.value`}),` или `,c.jsx(n.code,{children:`props.search`}),`; иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const visibleInFilter = label.isHighlight()
`})}),`
`,c.jsxs(n.h3,{id:`унаследованный-api-labelinclude`,children:[`Унаследованный API (`,c.jsx(n.code,{children:`LabelInclude`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static is(props?: LabelProps, slots?: LabelSlots | LabelAlternativeSlots): boolean`}),` — Проверяет наличие текста метки или слота.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get is(): boolean`}),` — Проверяет активность отображения метки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get id(): string`}),` — Возвращает `,c.jsx(n.code,{children:`props.labelId`}),` или сгенерированный резервный ID.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`render(slotsChildren?: VNodeArrayChildren, props?: ConstrBind): VNode[]`}),` — Рендерит обёртку метки с подсвеченным содержимым или обычным текстом.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`labelhighlightprops`,children:`LabelHighlightProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`label?: NumberOrString`}),` — Текст или числовое значение метки (унаследовано из `,c.jsx(n.code,{children:`LabelProps`}),`). При активной подсветке рендерится напрямую как сырой HTML через `,c.jsx(n.code,{children:`innerHTML`}),` — вызывающая сторона обязана санитизировать недоверенные данные.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`labelId?: string`}),` — Пользовательский идентификатор элемента метки (унаследовано из `,c.jsx(n.code,{children:`LabelProps`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`highlight?: string`}),` — Строка поискового запроса для сопоставления и подсветки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`highlightLengthStart?: number`}),` — Минимальная длина очищенного запроса для активации подсветки (по умолчанию `,c.jsx(n.code,{children:`2`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: any`}),` — Связанное значение элемента, проверяемое при отсутствии совпадения в `,c.jsx(n.code,{children:`label`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`search?: string`}),` — Дополнительная строка поисковых метаданных (алиасы, коды стран, локализованные названия).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`labelhighlightslots`,children:`LabelHighlightSlots`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`default?(props: any): any`}),` — Слот по умолчанию для пользовательской разметки метки (расширяет `,c.jsx(n.code,{children:`LabelSlots`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`LabelHighlightInclude`}),` используется в `,c.jsx(n.code,{children:`ListItem`}),` (и производном `,c.jsx(n.code,{children:`NavigationItem`}),`) для совмещения визуальной подсветки совпадений с фильтрацией элементов в режиме `,c.jsx(n.code,{children:`filterMode`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};