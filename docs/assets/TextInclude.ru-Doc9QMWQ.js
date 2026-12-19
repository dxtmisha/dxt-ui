import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/Classes/TextInclude - Помощник текстов и локализации компонентов`}),`
`,c.jsx(n.h1,{id:`класс-textinclude`,children:`Класс TextInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`TextInclude`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` разрешает локализованные UI-тексты компонентов с приоритетом локальных свойств компонента (обычные/реактивные объекты, `,c.jsx(n.code,{children:`Ref`}),` или геттеры) и откатом к изолированному в рамках SSR-запроса реестру `,c.jsx(n.code,{children:`TextIncludeInstance`}),` в `,c.jsx(n.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единая система текстов компонентов`}),` — предоставляет 44 типизированных геттера (`,c.jsx(n.code,{children:`actions`}),`, `,c.jsx(n.code,{children:`cancel`}),`, `,c.jsx(n.code,{children:`close`}),`, `,c.jsx(n.code,{children:`loading`}),`, `,c.jsx(n.code,{children:`search`}),`, `,c.jsx(n.code,{children:`max`}),`, `,c.jsx(n.code,{children:`min`}),` и др.), связанных со свойствами `,c.jsx(n.code,{children:`text*`}),` и глобальными значениями по умолчанию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изоляция SSR-запросов`}),` — хранит глобальное состояние в `,c.jsx(n.code,{children:`TextIncludeInstance`}),` через `,c.jsx(n.code,{children:`ServerStorage`}),` (`,c.jsx(n.code,{children:`__ui:text-include-instance__`}),`), исключая утечку переводов между запросами.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Поддержка `,c.jsx(n.code,{children:`RefOrNormalOrFunction`})]}),` — принимает обычные/реактивные объекты свойств, Vue `,c.jsx(n.code,{children:`Ref`}),` и функции-геттеры, а также динамические значения `,c.jsx(n.code,{children:`() => string`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасное кэширование резолверов`}),` — лениво кэширует функции-геттеры в `,c.jsx(n.code,{children:`this.texts`}),` с проверкой собственных свойств через `,c.jsx(n.code,{children:`hasKey`}),`, предотвращая коллизии с цепочкой прототипов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Инициализирует помощник текстов с необязательным объектом свойств компонента.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: RefOrNormalOrFunction<Readonly<TextAllPropsInclude> | undefined>`}),` — Объект свойств компонента, `,c.jsx(n.code,{children:`Ref`}),` или функция-геттер.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`TextInclude`}),` — Инициализированный экземпляр помощника текстов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { TextInclude } from '@dxtmisha/constructor'

const text = new TextInclude(props)
const cancelLabel = text.cancel
`})}),`
`,c.jsx(n.h3,{id:`статическое-управление-реестром`,children:`Статическое управление реестром`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static get list(): ShallowRef<TextList>`}),` — Возвращает реактивный `,c.jsx(n.code,{children:`ShallowRef<TextList>`}),` текущего экземпляра `,c.jsx(n.code,{children:`TextIncludeInstance`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getObject(): TextIncludeInstance`}),` — Возвращает изолированный в рамках запроса экземпляр `,c.jsx(n.code,{children:`TextIncludeInstance`}),` из `,c.jsx(n.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static initText(texts?: Readonly<Partial<TextList>>): void`}),` — Недеструктивно объединяет частичные глобальные переопределения текстов с реестром текущего запроса.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`динамическое-разрешение`,children:`Динамическое разрешение`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsxs(n.p,{children:[`Возвращает текстовое значение по имени свойства `,c.jsx(n.code,{children:`text*`}),` (например, `,c.jsx(n.code,{children:`'textCancel'`}),`, `,c.jsx(n.code,{children:`'textLoading'`}),`), отдавая приоритет локальному значению и используя глобальный реестр как fallback.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: keyof TextAllPropsInclude`}),` — Имя текстового свойства компонента (`,c.jsx(n.code,{children:`textActions`}),`, `,c.jsx(n.code,{children:`textCancel`}),` и т.д.).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — Разрешённая строка текста или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const label = text.get('textCancel')
`})}),`
`,c.jsx(n.h3,{id:`стандартные-геттеры-текстов`,children:`Стандартные геттеры текстов`}),`
`,c.jsxs(n.p,{children:[`Все 44 стандартных текстовых свойства доступны как геттеры в алфавитном порядке (сопоставление `,c.jsx(n.code,{children:`text<Name>`}),` -> `,c.jsx(n.code,{children:`<name>`}),`):`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`actions`}),`, `,c.jsx(n.code,{children:`am`}),`, `,c.jsx(n.code,{children:`breadcrumb`}),`, `,c.jsx(n.code,{children:`cancel`}),`, `,c.jsx(n.code,{children:`change`}),`, `,c.jsx(n.code,{children:`characterLimit`}),`, `,c.jsx(n.code,{children:`characterRemaining`}),`, `,c.jsx(n.code,{children:`close`}),`, `,c.jsx(n.code,{children:`copiedClipboard`}),`, `,c.jsx(n.code,{children:`crop`}),`, `,c.jsx(n.code,{children:`decrement`}),`, `,c.jsx(n.code,{children:`delete`}),`, `,c.jsx(n.code,{children:`deleteConfirm`}),`, `,c.jsx(n.code,{children:`dropzone`}),`, `,c.jsx(n.code,{children:`edit`}),`, `,c.jsx(n.code,{children:`entriesMatch`}),`, `,c.jsx(n.code,{children:`error`}),`, `,c.jsx(n.code,{children:`first`}),`, `,c.jsx(n.code,{children:`hide`}),`, `,c.jsx(n.code,{children:`increment`}),`, `,c.jsx(n.code,{children:`info`}),`, `,c.jsx(n.code,{children:`invalidPhone`}),`, `,c.jsx(n.code,{children:`last`}),`, `,c.jsx(n.code,{children:`loading`}),`, `,c.jsx(n.code,{children:`loadingFile`}),`, `,c.jsx(n.code,{children:`max`}),`, `,c.jsx(n.code,{children:`min`}),`, `,c.jsx(n.code,{children:`more`}),`, `,c.jsx(n.code,{children:`morePrev`}),`, `,c.jsx(n.code,{children:`next`}),`, `,c.jsx(n.code,{children:`notFound`}),`, `,c.jsx(n.code,{children:`notifications`}),`, `,c.jsx(n.code,{children:`ok`}),`, `,c.jsx(n.code,{children:`page`}),`, `,c.jsx(n.code,{children:`pagination`}),`, `,c.jsx(n.code,{children:`pm`}),`, `,c.jsx(n.code,{children:`previous`}),`, `,c.jsx(n.code,{children:`retry`}),`, `,c.jsx(n.code,{children:`rowsPerPage`}),`, `,c.jsx(n.code,{children:`search`}),`, `,c.jsx(n.code,{children:`show`}),`, `,c.jsx(n.code,{children:`slide`}),`, `,c.jsx(n.code,{children:`symbol`}),`, `,c.jsx(n.code,{children:`uploadSuccess`})]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(n.p,{children:[`Конструкторы подключают `,c.jsx(n.code,{children:`TextInclude`}),` через `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` вместо прямого использования `,c.jsx(n.code,{children:`useTranslate`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { TextInclude } from '@dxtmisha/constructor'

export class CustomComponent extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    }
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};