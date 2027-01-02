import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/DescriptionInclude - Помощник рендеринга описания`}),`
`,c.jsx(t.h1,{id:`класс-descriptioninclude`,children:`Класс DescriptionInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`DescriptionInclude`}),` — это `,c.jsx(t.strong,{children:`утилитарный класс подключения`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, предназначенный для проверки наличия описания, разрешения стабильного идентификатора элемента для связывания доступности (`,c.jsx(t.code,{children:`aria-describedby`}),`), применения классов скелетона загрузки и рендеринга VNode описания из входных свойств, слотов и дополнительных дочерних узлов.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Статический предикат наличия`}),` — предоставляет метод `,c.jsx(t.code,{children:`DescriptionInclude.is(props, slots)`}),` для ленивой инициализации (`,c.jsx(t.code,{children:`canCreate`}),`) в оркестраторах `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` без выделения памяти под неиспользуемые экземпляры.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Гибкие реактивные входные данные`}),` — принимает обычные объекты, Vue `,c.jsx(t.code,{children:`Ref`}),` или функции-геттеры через `,c.jsx(t.code,{children:`RefOrNormalOrFunction`}),`, а также реактивный тег `,c.jsx(t.code,{children:`RefOrNormal<string | undefined>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сохранение нулевых значений`}),` — использует `,c.jsx(t.code,{children:`isFilledOrNumber`}),`, благодаря чему числовой `,c.jsx(t.code,{children:`0`}),` и строка `,c.jsx(t.code,{children:`'0'`}),` отображаются корректно, а пустые и пробельные строки игнорируются.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Детерминированный резервный ID`}),` — возвращает `,c.jsx(t.code,{children:`props.descriptionId`}),` или сгенерированный на уровне экземпляра идентификатор `,c.jsx(t.code,{children:`getElementId()`}),` для SSR-безопасной привязки `,c.jsx(t.code,{children:`aria-describedby`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция со скелетоном`}),` — лениво запрашивает необязательный коллбэк `,c.jsx(t.code,{children:`skeleton`}),` только при активном состоянии `,c.jsx(t.code,{children:`SkeletonInclude.is(props)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-изоморфизм`}),` — опирается исключительно на разрешение свойств, `,c.jsx(t.code,{children:`mergeProps`}),`/`,c.jsx(t.code,{children:`unref`}),` из Vue и `,c.jsx(t.code,{children:`getElementId()`}),` без прямого обращения к глобальным объектам браузера.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`статические-предикаты`,children:`Статические предикаты`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static is(props?: DescriptionProps, slots?: DescriptionSlots): boolean`}),` — Проверяет, заполнено ли свойство `,c.jsx(t.code,{children:`props?.description`}),` (включая число `,c.jsx(t.code,{children:`0`}),`) или присутствует ли ключ `,c.jsx(t.code,{children:`'description'`}),` в `,c.jsx(t.code,{children:`slots`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Инициализирует помощник описания реактивными или функциональными свойствами, помощником именования компонента, необязательным словарём слотов, функцией получения скелетона и тегом обёртки.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: RefOrNormalOrFunction<DescriptionProps & SkeletonPropsInclude>`}),` — Свойства компонента (обычный объект, `,c.jsx(t.code,{children:`Ref`}),` или функция-геттер).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`naming: DesignName`}),` — Помощник именования компонента для формирования подкласса `,c.jsx(t.code,{children:`__description`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`slots?: DescriptionSlots`}),` — Необязательный объект слотов Vue со слотом `,c.jsx(t.code,{children:`description`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`skeleton?: () => SkeletonInclude | undefined`}),` — Необязательная функция обратного вызова, возвращающая экземпляр `,c.jsx(t.code,{children:`SkeletonInclude`}),` для классов состояния загрузки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tag?: RefOrNormal<string | undefined>`}),` — Необязательный HTML-тег или `,c.jsx(t.code,{children:`Ref`}),` для оборачивающего элемента (по умолчанию `,c.jsx(t.code,{children:`'div'`}),`, если не задан или пустой).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`DescriptionInclude`}),` — Инициализированный экземпляр помощника описания.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toRef } from 'vue'
import { DesignName } from '@dxtmisha/functional'
import { DescriptionInclude } from '@dxtmisha/constructor'

const description = new DescriptionInclude(
  props,
  new DesignName('d1.alert'),
  slots,
  () => skeletonInstance,
  toRef(props, 'tag')
)
`})}),`
`,c.jsx(t.h3,{id:`публичные-свойства`,children:`Публичные свойства`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get id(): string`}),` — Возвращает `,c.jsx(t.code,{children:`this.getProps().descriptionId`}),` либо сгенерированный `,c.jsx(t.code,{children:`elementIdDefault`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get is(): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`DescriptionInclude.is(this.getProps(), this.slots)`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`рендеринг`,children:`Рендеринг`}),`
`,c.jsx(t.h4,{id:`render`,children:c.jsx(t.code,{children:`render`})}),`
`,c.jsxs(t.p,{children:[`Проверяет `,c.jsx(t.code,{children:`this.is`}),`, собирает содержимое из `,c.jsx(t.code,{children:`props.description`}),`, `,c.jsx(t.code,{children:`slots.description`}),` и `,c.jsx(t.code,{children:`slotsChildren`}),` и рендерит оборачивающий VNode при наличии дочерних элементов.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`slotsChildren?: VNodeArrayChildren`}),` — Дополнительные дочерние элементы, добавляемые после текста из `,c.jsx(t.code,{children:`props`}),` и слота.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: ConstrBind = {}`}),` — Дополнительные HTML-атрибуты и обработчики событий, объединяемые через `,c.jsx(t.code,{children:`mergeProps`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`VNode[]`}),` — Массив с отрендеренным VNode описания или `,c.jsx(t.code,{children:`[]`}),`, если описание отсутствует либо пусто.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const nodes = description.render(undefined, { 'aria-live': 'polite' })
`})}),`
`,c.jsx(t.h3,{id:`элемент-constructoritems`,children:`Элемент constructorItems`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getConstrItem(props, ...)`}),` — Возвращает запись `,c.jsx(t.code,{children:`constructorItems`}),`, создающую `,c.jsx(t.code,{children:`DescriptionInclude`}),` только когда он нужен компоненту.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`descriptionprops`,children:`DescriptionProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`description?: string | number`}),` — Текст или числовое значение описания.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`descriptionId?: string`}),` — Пользовательский идентификатор элемента описания.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`descriptionslots`,children:`DescriptionSlots`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`description?(props: any): any`}),` — Именованный слот для пользовательской разметки описания.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`DescriptionInclude`}),` спроектирован для совместной работы с ленивым созданием зависимостей `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` (`,c.jsx(t.code,{children:`canCreate`}),` + `,c.jsx(t.code,{children:`callInstance`}),`) и `,c.jsx(t.code,{children:`AriaStaticInclude.describedby`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toRef } from 'vue'
import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { AriaStaticInclude, DescriptionInclude } from '@dxtmisha/constructor'

export class CustomBlock extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    description: {
      item: DescriptionInclude,
      canCreate: () => DescriptionInclude.is(this.props, this.slots),
      parameters: () => [
        this.props,
        this.naming,
        this.slots,
        () => this.callInstance('skeleton', item => item),
        toRef(this.props, 'tag')
      ]
    }
  }

  get aria() {
    return {
      ...AriaStaticInclude.describedby(
        this.callInstance('description', item => (item.is ? item.id : undefined))
      )
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};