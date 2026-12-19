import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,mn as r,vr as i,yr as a}from"./iframe-DVSrIVEG.js";import{t as o}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as s,f as c,n as l,o as u,s as d,t as f}from"./wiki-DjMatuzr.js";import{i as p,n as m,r as h,t as g}from"./D1List-DbuZzMqQ.js";var _,v,y,b;function x(){return(x=e((()=>{f(),p(),_=[{name:`ariaMultiselectable`,type:`boolean`},{name:`axis`,type:`string`,option:[`x`,`y`]},{name:`control`,type:`boolean`},{name:`disabled`,type:`boolean`},{name:`divider`,type:`boolean`},{name:`filterMode`,type:`boolean`},{name:`focus`,type:`NumberOrStringOrBoolean`},{name:`highlight`,type:`string`},{name:`highlightLengthStart`,type:`number`},{name:`iconArrowDown`,type:`IconValue<IconProps>`},{name:`iconArrowRight`,type:`IconValue<IconProps>`},{name:`iconSearch`,type:`IconValue<IconProps>`},{name:`inputSearchAttrs`,type:`ConstrBind<InputProps>`},{name:`itemAttrs`,type:`ConstrBind<ListItemProps>`},{name:`itemGroupAttrs`,type:`ConstrBind<ListItemProps>`},{name:`itemManagementAttrs`,type:`ConstrBind<ListItemProps>`},{name:`itemMenuAttrs`,type:`ConstrBind<ListItemProps>`},{name:`keyLabel`,type:`string`},{name:`keyValue`,type:`string`},{name:`lazy`,type:`boolean`},{name:`lazyCacheHeight`,type:`boolean`},{name:`lazyMargin`,type:`string`},{name:`list`,type:`ListRecord<ListItemProps>`},{name:`lite`,type:`boolean`},{name:`liteThreshold`,type:`number`},{name:`max`,type:`string | number`},{name:`role`,type:`string`},{name:`roleItem`,type:`string`},{name:`selected`,type:`ListSelectedList`},{name:`selectionStyle`,type:`string`,option:[`checkbox`,`none`,`radio`,`checkmark`]},{name:`showSearch`,type:`boolean`},{name:`tabindex`,type:`string | number`},{name:`tag`,type:`string`,option:[`div`,`button`,`a`,`span`]},{name:`textNotFound`,type:`TextValue`}],v=[],y=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`close`,description:`Event for closing the list / Событие закрытия списка`}],b={component:`List`,props:_,slots:v,events:y,defaults:h,wikiDesign:l}})))()}var S;function C(){return(C=e((()=>{c(),u(),x(),S=new s(b.component,b.props,b.defaults,b.wikiDesign,d,o)})))()}var w=t({List:()=>k,ListEvents:()=>N,ListExposeApi:()=>P,ListHierarchyAndSlots:()=>M,ListHighlight:()=>j,ListLiteMode:()=>A,ListTestLazy:()=>L,ListTestSearchAndKeys:()=>I,ListTestStatesAndSelection:()=>F,__namedExportsOrder:()=>R,default:()=>O}),T,E,D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{i(),m(),C(),r(),a(),{expect:T,userEvent:E,waitFor:D}=__STORYBOOK_MODULE_TEST__,O={title:`Ui/List`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},k={args:{filterMode:!0,showSearch:!0,control:!1}},A={name:`Облегчённый режим`,render:()=>({components:{D1List:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Without lite</div>
            <D1List
              data-testid="list-full"
              :liteThreshold="3"
              :list="[
                {label: 'Alpha', value: 'a', icon: 'bookmark'},
                {label: 'Beta', value: 'b', icon: 'label'},
                {label: 'Gamma', value: 'g', icon: 'flag'},
                {label: 'Delta', value: 'd', icon: 'star'},
                {label: 'Epsilon', value: 'e', icon: 'bolt'}
              ]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">With lite</div>
            <D1List
              data-testid="list-lite"
              :lite="true"
              :liteThreshold="3"
              :list="[
                {label: 'Alpha', value: 'a', icon: 'bookmark'},
                {label: 'Beta', value: 'b', icon: 'label'},
                {label: 'Gamma', value: 'g', icon: 'flag'},
                {label: 'Delta', value: 'd', icon: 'star'},
                {label: 'Epsilon', value: 'e', icon: 'bolt'}
              ]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="list-full"]`),n=e.querySelector(`[data-testid="list-lite"]`);await T(t).toBeInTheDocument(),await T(n).toBeInTheDocument(),await T(t?.querySelectorAll(`[data-item="true"]`).length).toBe(5),await T(n?.querySelectorAll(`[data-item="true"]`).length).toBe(5)}},j={name:`Выделение`,render:()=>({components:{D1List:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--md">
            <D1List
              data-testid="list-highlight"
              :list="[
                {label: 'Project index example', value: 'projects', icon: 'folder'},
                {label: 'Advanced context options', value: 'experiments', icon: 'tune'},
                {label: 'Next examination notes', value: 'example', icon: 'description'},
                {label: 'User experience metrics', value: 'express', icon: 'insights'}
              ]"
              highlight="exam"
              :highlightLengthStart="4"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="list-highlight"]`);await T(t).toBeInTheDocument(),await T(t?.textContent).toContain(`Project index example`),await T(t?.textContent).toContain(`Next examination notes`)}},M={name:`Иерархия и пользовательский HTML-слот`,render:()=>({components:{D1List:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--widescreen">
            <D1List
              data-testid="list-hierarchy"
              :list="[
                {type: 'subtitle', value: 'sub1', label: 'Section'},
                {label: 'Overview', value: 'overview', icon: 'dashboard'},
                {type: 'line', value: 'ln1'},
                {
                  type: 'group',
                  index: 'grp1',
                  label: 'Workspace Group',
                  value: [
                    {label: 'Projects', value: 'projects'},
                    {label: 'Archive', value: 'archive'}
                  ]
                },
                {
                  type: 'menu',
                  index: 'mnu1',
                  label: 'More Menu',
                  value: [
                    {label: 'Export', value: 'export'}
                  ]
                },
                {type: 'space', value: 'sp1'},
                {type: 'html', value: 'customHtmlSlot', label: 'Fallback'},
                {type: 'html', value: 'rawHtml', label: '<strong>Raw HTML</strong>'}
              ]"
            >
              <template #customHtmlSlot>
                <span data-testid="custom-html-slot">Custom Slot Content</span>
              </template>
            </D1List>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="list-hierarchy"]`);await T(t).toBeInTheDocument(),await T(t?.querySelector(`.d1-list__subtitle`)?.textContent).toContain(`Section`),await T(t?.querySelector(`.d1-list__line`)).toBeInTheDocument(),await T(t?.querySelector(`.d1-list__space`)).toBeInTheDocument(),await T(t?.querySelector(`[data-testid="custom-html-slot"]`)).toHaveTextContent(`Custom Slot Content`),await T(t?.querySelector(`.d1-list__html strong`)).toHaveTextContent(`Raw HTML`)}},N={name:`События клика и закрытия`,render:()=>({components:{D1List:g},setup(){let e=n(`none`);return{lastEvent:e,onClickLite:t=>{e.value=`clickLite:`+String(t?.value??``)},onClose:()=>{e.value=`close`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card" data-testid="list-event-output">
            Event: {{ lastEvent }}
          </div>
          <D1List
            data-testid="list-events"
            :list="[
              {label: 'Alpha', value: 'alpha'},
              {label: 'Beta', value: 'beta'}
            ]"
            @click-lite="onClickLite"
            @close="onClose"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="list-event-output"]`),n=e.querySelector(`[data-testid="list-events"] [data-value="alpha"]`);await T(t).toHaveTextContent(`Event: none`),await E.click(n),await T(t).toHaveTextContent(`Event: clickLite:alpha`)}},P={name:`Программный API (expose)`,render:()=>({components:{D1List:g},setup(){let e=n(null),t=n(`pending`);return{listRef:e,exposeResult:t,readExpose:()=>{e.value&&(t.value=String(e.value.isSelected())+`:`+e.value.getSelectedValues().join(`,`))}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="read-expose-button" @click="readExpose">
              Read Expose
            </button>
            <div class="wiki-storybook-card" data-testid="expose-output">
              {{ exposeResult }}
            </div>
          </div>
          <D1List
            ref="listRef"
            selected="alpha"
            :list="[
              {label: 'Alpha', value: 'alpha'},
              {label: 'Beta', value: 'beta'}
            ]"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="read-expose-button"]`),n=e.querySelector(`[data-testid="expose-output"]`);await T(n).toHaveTextContent(`pending`),await E.click(t),await T(n).toHaveTextContent(`true:alpha`)}},F={name:`Тест: Состояния, оси, разделители и параметры выбора`,render:()=>({components:{D1List:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">axis=x + divider + tag=button</div>
            <D1List
              data-testid="list-axis-x"
              axis="x"
              divider
              tag="button"
              selection-style="checkbox"
              :aria-multiselectable="true"
              :selected="['a', 'b']"
              :max="2"
              focus="b"
              :list="[
                {label: 'A', value: 'a'},
                {label: 'B', value: 'b'},
                {label: 'C', value: 'c'}
              ]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">disabled + selectionStyle=radio</div>
            <D1List
              data-testid="list-disabled"
              disabled
              selection-style="radio"
              selected="x"
              :list="[
                {label: 'X', value: 'x'},
                {label: 'Y', value: 'y'}
              ]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="list-axis-x"]`),n=e.querySelector(`[data-testid="list-disabled"]`);await T(t).toHaveClass(`d1-list--axis--x`),await T(t).toHaveClass(`d1-list--divider`),await T(t).toHaveAttribute(`aria-multiselectable`,`true`),await T(t?.querySelectorAll(`[aria-selected="true"]`).length).toBe(2),await T(n).toHaveAttribute(`aria-disabled`,`true`),await T(n).not.toHaveAttribute(`tabindex`),await T(n?.querySelector(`[data-value="y"]`)).toHaveAttribute(`aria-disabled`,`true`)}},I={name:`Тест: Поиск, filterMode, кастомные ключи и Record-список`,render:()=>({components:{D1List:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">showSearch + filterMode</div>
            <D1List
              data-testid="list-search-filter"
              show-search
              filter-mode
              icon-search="search"
              icon-arrow-down="keyboard_arrow_down"
              icon-arrow-right="keyboard_arrow_right"
              text-not-found="Empty search"
              :input-search-attrs="{ inputAttrs: { 'data-testid': 'list-search-input' } }"
              :list="[
                {label: 'Alpha', value: 'alpha'},
                {label: 'Beta', value: 'beta'}
              ]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">Record + custom keys + roles</div>
            <D1List
              data-testid="list-record-keys"
              role="menu"
              role-item="menuitem"
              :tabindex="-1"
              key-label="title"
              key-value="code"
              :item-attrs="{ 'data-custom': 'yes' }"
              :item-group-attrs="{ 'data-group-custom': '1' }"
              :item-menu-attrs="{ 'data-menu-custom': '1' }"
              :item-management-attrs="{ 'data-mgmt-custom': '1' }"
              :list="{
                first: { title: 'First Title', code: 'c1' },
                grp: { type: 'group', index: 'g1', title: 'Menu Group', value: [{ title: 'Nested Title', code: 'c2' }] }
              }"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">control + empty list Escape</div>
            <D1List
              data-testid="list-control-empty"
              control
              filter-mode
              text-not-found="Empty list"
              :list="[]"
              @close="() => args.onClose?.()"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="list-search-filter"]`),n=e.querySelector(`[data-testid="list-search-input"]`),r=e.querySelector(`[data-testid="list-record-keys"]`),i=e.querySelector(`[data-testid="list-control-empty"]`);await T(r).toHaveAttribute(`role`,`menu`),await T(r).toHaveAttribute(`tabindex`,`-1`),await T(r?.querySelector(`[data-value="c1"]`)).toHaveAttribute(`role`,`menuitem`),await T(r?.querySelector(`[data-mgmt-custom="1"]`)).toHaveAttribute(`role`,`menuitem`),await T(i?.querySelector(`.d1-list__none`)).toHaveTextContent(`Empty list`),await E.type(n,`zzz`),await D(async()=>{await T(t).toHaveClass(`d1-list--searchActive`),await T(t?.querySelector(`.d1-list__none`)).toHaveTextContent(`Empty search`)})}},L={name:`Тест: Ленивый рендеринг с отступом и кэшированием высоты`,render:()=>({components:{D1List:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">lazy + lazyMargin + lazyCacheHeight</div>
            <D1List
              data-testid="list-lazy"
              lazy
              lazy-margin="128px 0px"
              :lazy-cache-height="false"
              :list="[
                {label: 'Lazy Alpha', value: 'alpha'},
                {label: 'Lazy Beta', value: 'beta'}
              ]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await D(async()=>{let t=e.querySelector(`[data-testid="list-lazy"]`)?.querySelectorAll(`[data-item="true"]`)??[];await T(t.length).toBe(2),await T(t[0]?.className).toContain(`--lazy`),await T(t[0]).toHaveTextContent(`Lazy Alpha`),await T(t[1]).toHaveTextContent(`Lazy Beta`)})}},R=[`List`,`ListLiteMode`,`ListHighlight`,`ListHierarchyAndSlots`,`ListEvents`,`ListExposeApi`,`ListTestStatesAndSelection`,`ListTestSearchAndKeys`,`ListTestLazy`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    filterMode: true,
    showSearch: true,
    control: false
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Облегчённый режим',
  render: () => ({
    components: { D1List },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Without lite</div>
            <D1List
              data-testid="list-full"
              :liteThreshold="3"
              :list="[
                {label: 'Alpha', value: 'a', icon: 'bookmark'},
                {label: 'Beta', value: 'b', icon: 'label'},
                {label: 'Gamma', value: 'g', icon: 'flag'},
                {label: 'Delta', value: 'd', icon: 'star'},
                {label: 'Epsilon', value: 'e', icon: 'bolt'}
              ]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">With lite</div>
            <D1List
              data-testid="list-lite"
              :lite="true"
              :liteThreshold="3"
              :list="[
                {label: 'Alpha', value: 'a', icon: 'bookmark'},
                {label: 'Beta', value: 'b', icon: 'label'},
                {label: 'Gamma', value: 'g', icon: 'flag'},
                {label: 'Delta', value: 'd', icon: 'star'},
                {label: 'Epsilon', value: 'e', icon: 'bolt'}
              ]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const fullList = canvasElement.querySelector('[data-testid="list-full"]')
    const liteList = canvasElement.querySelector('[data-testid="list-lite"]')
    await expect(fullList).toBeInTheDocument()
    await expect(liteList).toBeInTheDocument()
    await expect(fullList?.querySelectorAll('[data-item="true"]').length).toBe(5)
    await expect(liteList?.querySelectorAll('[data-item="true"]').length).toBe(5)
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Выделение',
  render: () => ({
    components: { D1List },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--md">
            <D1List
              data-testid="list-highlight"
              :list="[
                {label: 'Project index example', value: 'projects', icon: 'folder'},
                {label: 'Advanced context options', value: 'experiments', icon: 'tune'},
                {label: 'Next examination notes', value: 'example', icon: 'description'},
                {label: 'User experience metrics', value: 'express', icon: 'insights'}
              ]"
              highlight="exam"
              :highlightLengthStart="4"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const highlightList = canvasElement.querySelector('[data-testid="list-highlight"]')
    await expect(highlightList).toBeInTheDocument()
    await expect(highlightList?.textContent).toContain('Project index example')
    await expect(highlightList?.textContent).toContain('Next examination notes')
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Иерархия и пользовательский HTML-слот',
  render: () => ({
    components: { D1List },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--widescreen">
            <D1List
              data-testid="list-hierarchy"
              :list="[
                {type: 'subtitle', value: 'sub1', label: 'Section'},
                {label: 'Overview', value: 'overview', icon: 'dashboard'},
                {type: 'line', value: 'ln1'},
                {
                  type: 'group',
                  index: 'grp1',
                  label: 'Workspace Group',
                  value: [
                    {label: 'Projects', value: 'projects'},
                    {label: 'Archive', value: 'archive'}
                  ]
                },
                {
                  type: 'menu',
                  index: 'mnu1',
                  label: 'More Menu',
                  value: [
                    {label: 'Export', value: 'export'}
                  ]
                },
                {type: 'space', value: 'sp1'},
                {type: 'html', value: 'customHtmlSlot', label: 'Fallback'},
                {type: 'html', value: 'rawHtml', label: '<strong>Raw HTML</strong>'}
              ]"
            >
              <template #customHtmlSlot>
                <span data-testid="custom-html-slot">Custom Slot Content</span>
              </template>
            </D1List>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const hierarchyList = canvasElement.querySelector('[data-testid="list-hierarchy"]')
    await expect(hierarchyList).toBeInTheDocument()
    await expect(hierarchyList?.querySelector('.d1-list__subtitle')?.textContent).toContain('Section')
    await expect(hierarchyList?.querySelector('.d1-list__line')).toBeInTheDocument()
    await expect(hierarchyList?.querySelector('.d1-list__space')).toBeInTheDocument()
    await expect(hierarchyList?.querySelector('[data-testid="custom-html-slot"]')).toHaveTextContent('Custom Slot Content')
    await expect(hierarchyList?.querySelector('.d1-list__html strong')).toHaveTextContent('Raw HTML')
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'События клика и закрытия',
  render: () => ({
    components: { D1List },
    setup() {
      const lastEvent = ref('none')
      const onClickLite = (options: EventClickValue) => {
        lastEvent.value = 'clickLite:' + String(options?.value ?? '')
      }
      const onClose = () => {
        lastEvent.value = 'close'
      }
      return { lastEvent, onClickLite, onClose }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card" data-testid="list-event-output">
            Event: {{ lastEvent }}
          </div>
          <D1List
            data-testid="list-events"
            :list="[
              {label: 'Alpha', value: 'alpha'},
              {label: 'Beta', value: 'beta'}
            ]"
            @click-lite="onClickLite"
            @close="onClose"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const output = canvasElement.querySelector('[data-testid="list-event-output"]')
    const alphaButton = canvasElement.querySelector('[data-testid="list-events"] [data-value="alpha"]')
    await expect(output).toHaveTextContent('Event: none')
    await userEvent.click(alphaButton!)
    await expect(output).toHaveTextContent('Event: clickLite:alpha')
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Программный API (expose)',
  render: () => ({
    components: { D1List },
    setup() {
      const listRef = ref<ListExpose | null>(null)
      const exposeResult = ref('pending')
      const readExpose = () => {
        if (listRef.value) {
          exposeResult.value = String(listRef.value.isSelected()) + ':' + listRef.value.getSelectedValues().join(',')
        }
      }
      return { listRef, exposeResult, readExpose }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="read-expose-button" @click="readExpose">
              Read Expose
            </button>
            <div class="wiki-storybook-card" data-testid="expose-output">
              {{ exposeResult }}
            </div>
          </div>
          <D1List
            ref="listRef"
            selected="alpha"
            :list="[
              {label: 'Alpha', value: 'alpha'},
              {label: 'Beta', value: 'beta'}
            ]"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const readButton = canvasElement.querySelector('[data-testid="read-expose-button"]')
    const exposeOutput = canvasElement.querySelector('[data-testid="expose-output"]')
    await expect(exposeOutput).toHaveTextContent('pending')
    await userEvent.click(readButton!)
    await expect(exposeOutput).toHaveTextContent('true:alpha')
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Состояния, оси, разделители и параметры выбора',
  render: () => ({
    components: { D1List },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">axis=x + divider + tag=button</div>
            <D1List
              data-testid="list-axis-x"
              axis="x"
              divider
              tag="button"
              selection-style="checkbox"
              :aria-multiselectable="true"
              :selected="['a', 'b']"
              :max="2"
              focus="b"
              :list="[
                {label: 'A', value: 'a'},
                {label: 'B', value: 'b'},
                {label: 'C', value: 'c'}
              ]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">disabled + selectionStyle=radio</div>
            <D1List
              data-testid="list-disabled"
              disabled
              selection-style="radio"
              selected="x"
              :list="[
                {label: 'X', value: 'x'},
                {label: 'Y', value: 'y'}
              ]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const axisList = canvasElement.querySelector('[data-testid="list-axis-x"]')
    const disabledList = canvasElement.querySelector('[data-testid="list-disabled"]')
    await expect(axisList).toHaveClass('d1-list--axis--x')
    await expect(axisList).toHaveClass('d1-list--divider')
    await expect(axisList).toHaveAttribute('aria-multiselectable', 'true')
    await expect(axisList?.querySelectorAll('[aria-selected="true"]').length).toBe(2)
    await expect(disabledList).toHaveAttribute('aria-disabled', 'true')
    await expect(disabledList).not.toHaveAttribute('tabindex')
    await expect(disabledList?.querySelector('[data-value="y"]')).toHaveAttribute('aria-disabled', 'true')
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Поиск, filterMode, кастомные ключи и Record-список',
  render: () => ({
    components: { D1List },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">showSearch + filterMode</div>
            <D1List
              data-testid="list-search-filter"
              show-search
              filter-mode
              icon-search="search"
              icon-arrow-down="keyboard_arrow_down"
              icon-arrow-right="keyboard_arrow_right"
              text-not-found="Empty search"
              :input-search-attrs="{ inputAttrs: { 'data-testid': 'list-search-input' } }"
              :list="[
                {label: 'Alpha', value: 'alpha'},
                {label: 'Beta', value: 'beta'}
              ]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">Record + custom keys + roles</div>
            <D1List
              data-testid="list-record-keys"
              role="menu"
              role-item="menuitem"
              :tabindex="-1"
              key-label="title"
              key-value="code"
              :item-attrs="{ 'data-custom': 'yes' }"
              :item-group-attrs="{ 'data-group-custom': '1' }"
              :item-menu-attrs="{ 'data-menu-custom': '1' }"
              :item-management-attrs="{ 'data-mgmt-custom': '1' }"
              :list="{
                first: { title: 'First Title', code: 'c1' },
                grp: { type: 'group', index: 'g1', title: 'Menu Group', value: [{ title: 'Nested Title', code: 'c2' }] }
              }"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">control + empty list Escape</div>
            <D1List
              data-testid="list-control-empty"
              control
              filter-mode
              text-not-found="Empty list"
              :list="[]"
              @close="() => args.onClose?.()"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const searchList = canvasElement.querySelector('[data-testid="list-search-filter"]')
    const searchInput = canvasElement.querySelector('[data-testid="list-search-input"]')
    const recordList = canvasElement.querySelector('[data-testid="list-record-keys"]')
    const controlEmptyList = canvasElement.querySelector('[data-testid="list-control-empty"]')

    await expect(recordList).toHaveAttribute('role', 'menu')
    await expect(recordList).toHaveAttribute('tabindex', '-1')
    await expect(recordList?.querySelector('[data-value="c1"]')).toHaveAttribute('role', 'menuitem')
    await expect(recordList?.querySelector('[data-mgmt-custom="1"]')).toHaveAttribute('role', 'menuitem')
    await expect(controlEmptyList?.querySelector('.d1-list__none')).toHaveTextContent('Empty list')

    await userEvent.type(searchInput!, 'zzz')
    await waitFor(async () => {
      await expect(searchList).toHaveClass('d1-list--searchActive')
      await expect(searchList?.querySelector('.d1-list__none')).toHaveTextContent('Empty search')
    })
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Ленивый рендеринг с отступом и кэшированием высоты',
  render: () => ({
    components: { D1List },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">lazy + lazyMargin + lazyCacheHeight</div>
            <D1List
              data-testid="list-lazy"
              lazy
              lazy-margin="128px 0px"
              :lazy-cache-height="false"
              :list="[
                {label: 'Lazy Alpha', value: 'alpha'},
                {label: 'Lazy Beta', value: 'beta'}
              ]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(async () => {
      const lazyList = canvasElement.querySelector('[data-testid="list-lazy"]')
      const lazyItems = lazyList?.querySelectorAll('[data-item="true"]') ?? []

      await expect(lazyItems.length).toBe(2)
      await expect(lazyItems[0]?.className).toContain('--lazy')
      await expect(lazyItems[0]).toHaveTextContent('Lazy Alpha')
      await expect(lazyItems[1]).toHaveTextContent('Lazy Beta')
    })
  }
}`,...L.parameters?.docs?.source}}}})))()}export{M as a,z as c,P as i,S as l,k as n,j as o,N as r,A as s,w as t,C as u};