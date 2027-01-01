import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/DescriptionInclude - Помощник рендеринга описания`}),`
`,c.jsx(n.h1,{id:`класс-descriptioninclude`,children:`Класс DescriptionInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`DescriptionInclude`}),` — это `,c.jsx(n.strong,{children:`утилитарный класс подключения`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, предназначенный для проверки наличия описания, разрешения стабильного идентификатора элемента для связывания доступности (`,c.jsx(n.code,{children:`aria-describedby`}),`), применения классов скелетона загрузки и рендеринга VNode описания из входных свойств, слотов и дополнительных дочерних узлов.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Статический предикат наличия`}),` — предоставляет метод `,c.jsx(n.code,{children:`DescriptionInclude.is(props, slots)`}),` для ленивой инициализации (`,c.jsx(n.code,{children:`canCreate`}),`) в оркестраторах `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` без выделения памяти под неиспользуемые экземпляры.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Гибкие реактивные входные данные`}),` — принимает обычные объекты, Vue `,c.jsx(n.code,{children:`Ref`}),` или функции-геттеры через `,c.jsx(n.code,{children:`RefOrNormalOrFunction`}),`, а также реактивный тег `,c.jsx(n.code,{children:`RefOrNormal<string | undefined>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сохранение нулевых значений`}),` — использует `,c.jsx(n.code,{children:`isFilledOrNumber`}),`, благодаря чему числовой `,c.jsx(n.code,{children:`0`}),` и строка `,c.jsx(n.code,{children:`'0'`}),` отображаются корректно, а пустые и пробельные строки игнорируются.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Детерминированный резервный ID`}),` — возвращает `,c.jsx(n.code,{children:`props.descriptionId`}),` или сгенерированный на уровне экземпляра идентификатор `,c.jsx(n.code,{children:`getElementId()`}),` для SSR-безопасной привязки `,c.jsx(n.code,{children:`aria-describedby`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция со скелетоном`}),` — лениво запрашивает необязательный коллбэк `,c.jsx(n.code,{children:`skeleton`}),` только при активном состоянии `,c.jsx(n.code,{children:`SkeletonInclude.is(props)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-изоморфизм`}),` — опирается исключительно на разрешение свойств, `,c.jsx(n.code,{children:`mergeProps`}),`/`,c.jsx(n.code,{children:`unref`}),` из Vue и `,c.jsx(n.code,{children:`getElementId()`}),` без прямого обращения к глобальным объектам браузера.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`статические-предикаты`,children:`Статические предикаты`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static is(props?: DescriptionProps, slots?: DescriptionSlots): boolean`}),` — Проверяет, заполнено ли свойство `,c.jsx(n.code,{children:`props?.description`}),` (включая число `,c.jsx(n.code,{children:`0`}),`) или присутствует ли ключ `,c.jsx(n.code,{children:`'description'`}),` в `,c.jsx(n.code,{children:`slots`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Инициализирует помощник описания реактивными или функциональными свойствами, помощником именования компонента, необязательным словарём слотов, функцией получения скелетона и тегом обёртки.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: RefOrNormalOrFunction<DescriptionProps & SkeletonPropsInclude>`}),` — Свойства компонента (обычный объект, `,c.jsx(n.code,{children:`Ref`}),` или функция-геттер).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`naming: DesignName`}),` — Помощник именования компонента для формирования подкласса `,c.jsx(n.code,{children:`__description`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`slots?: DescriptionSlots`}),` — Необязательный объект слотов Vue со слотом `,c.jsx(n.code,{children:`description`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`skeleton?: () => SkeletonInclude | undefined`}),` — Необязательная функция обратного вызова, возвращающая экземпляр `,c.jsx(n.code,{children:`SkeletonInclude`}),` для классов состояния загрузки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tag?: RefOrNormal<string | undefined>`}),` — Необязательный HTML-тег или `,c.jsx(n.code,{children:`Ref`}),` для оборачивающего элемента (по умолчанию `,c.jsx(n.code,{children:`'div'`}),`, если не задан или пустой).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`DescriptionInclude`}),` — Инициализированный экземпляр помощника описания.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toRef } from 'vue'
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
`,c.jsx(n.h3,{id:`публичные-свойства`,children:`Публичные свойства`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get id(): string`}),` — Возвращает `,c.jsx(n.code,{children:`this.getProps().descriptionId`}),` либо сгенерированный `,c.jsx(n.code,{children:`elementIdDefault`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get is(): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`DescriptionInclude.is(this.getProps(), this.slots)`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`рендеринг`,children:`Рендеринг`}),`
`,c.jsx(n.h4,{id:`render`,children:c.jsx(n.code,{children:`render`})}),`
`,c.jsxs(n.p,{children:[`Проверяет `,c.jsx(n.code,{children:`this.is`}),`, собирает содержимое из `,c.jsx(n.code,{children:`props.description`}),`, `,c.jsx(n.code,{children:`slots.description`}),` и `,c.jsx(n.code,{children:`slotsChildren`}),` и рендерит оборачивающий VNode при наличии дочерних элементов.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`slotsChildren?: VNodeArrayChildren`}),` — Дополнительные дочерние элементы, добавляемые после текста из `,c.jsx(n.code,{children:`props`}),` и слота.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: ConstrBind = {}`}),` — Дополнительные HTML-атрибуты и обработчики событий, объединяемые через `,c.jsx(n.code,{children:`mergeProps`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`VNode[]`}),` — Массив с отрендеренным VNode описания или `,c.jsx(n.code,{children:`[]`}),`, если описание отсутствует либо пусто.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const nodes = description.render(undefined, { 'aria-live': 'polite' })
`})}),`
`,c.jsx(n.h3,{id:`элемент-constructoritems`,children:`Элемент constructorItems`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getConstrItem(props, ...)`}),` — Возвращает запись `,c.jsx(n.code,{children:`constructorItems`}),`, создающую `,c.jsx(n.code,{children:`DescriptionInclude`}),` только когда он нужен компоненту.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`descriptionprops`,children:`DescriptionProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`description?: string | number`}),` — Текст или числовое значение описания.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`descriptionId?: string`}),` — Пользовательский идентификатор элемента описания.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`descriptionslots`,children:`DescriptionSlots`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`description?(props: any): any`}),` — Именованный слот для пользовательской разметки описания.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`DescriptionInclude`}),` спроектирован для совместной работы с ленивым созданием зависимостей `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` (`,c.jsx(n.code,{children:`canCreate`}),` + `,c.jsx(n.code,{children:`callInstance`}),`) и `,c.jsx(n.code,{children:`AriaStaticInclude.describedby`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toRef } from 'vue'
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};