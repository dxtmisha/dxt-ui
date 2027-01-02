import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as s,Vn as h,bi as p,yi as a}from"./iframe-DcaNqZNv.js";import{n}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as u,o,t as c}from"./wiki-_4Is9OVk.js";import{i,n as m,r,t as g}from"./D1NavigationRail-Dpg_EgiK.js";var _,v,y,b;function x(){return(x=e((()=>{c(),i(),_=[{name:`ariaMultiselectable`,type:`boolean`},{name:`control`,type:`boolean`},{name:`disabled`,type:`boolean`},{name:`divider`,type:`boolean`},{name:`focus`,type:`NumberOrStringOrBoolean`},{name:`iconArrowRight`,type:`IconValue<IconProps>`},{name:`itemAttrs`,type:`ConstrBind<NavigationItemProps | NavigationRailItemProps>`},{name:`itemManagementAttrs`,type:`ConstrBind<NavigationItemProps | NavigationRailItemProps>`},{name:`itemMenuAttrs`,type:`ConstrBind<NavigationItemProps | NavigationRailItemProps>`},{name:`keyLabel`,type:`string`},{name:`keyValue`,type:`string`},{name:`list`,type:`ListRecord<NavigationItemProps | NavigationRailItemProps>`},{name:`role`,type:`string`},{name:`roleItem`,type:`string`},{name:`selected`,type:`ListSelectedList`},{name:`tabindex`,type:`string | number`},{name:`tag`,type:`string`,option:[`div`,`button`,`a`,`span`]}],v=[],y=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`close`,description:`Event for closing the list / Событие закрытия списка`}],b={component:`NavigationRail`,props:_,slots:v,events:y,defaults:r,wikiDesign:u}})))()}var S;function C(){return(C=e((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,l,n)})))()}var w=t({NavigationRail:()=>O,NavigationRailEvents:()=>A,NavigationRailExposeApi:()=>j,NavigationRailHierarchyAndSlots:()=>k,NavigationRailTestDisabledRecordAndControl:()=>N,NavigationRailTestStatesAndKeys:()=>M,__namedExportsOrder:()=>P,default:()=>D}),T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{a(),m(),C(),h(),p(),{expect:T,userEvent:E}=__STORYBOOK_MODULE_TEST__,D={title:`Ui/NavigationRail`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},O={render:e=>({components:{D1NavigationRail:g},setup:()=>({args:e}),template:`
      <D1NavigationRail v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-navigationRail`);await T(t).toBeInTheDocument(),await T(t).toHaveAttribute(`role`,`listbox`)}},k={name:`Вложенные меню, разделители и HTML-слоты`,render:()=>({components:{D1NavigationRail:g},template:`
        
        <D1NavigationRail
          data-testid="rail-hierarchy"
          divider
          icon-arrow-right="keyboard_arrow_right"
          :list="[
            { label: 'Home', value: 'home', icon: 'home' },
            { type: 'line', value: 'line-1' },
            {
              type: 'menu',
              index: 'menu-tools',
              label: 'Tools',
              icon: 'build',
              value: [
                { label: 'Console', value: 'console', icon: 'terminal' }
              ]
            },
            { type: 'space', value: 'space-1' },
            { type: 'html', value: 'railSlot', label: 'Slot Fallback' },
            { type: 'html', value: 'railInline', label: '<strong>Rail Footer</strong>' }
          ]"
        >
          <template #railSlot>
            <span data-testid="rail-custom-slot">Custom Rail Slot</span>
          </template>
        </D1NavigationRail>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="rail-hierarchy"]`);await T(t).toHaveClass(`d1-navigationRail--divider`),await T(t?.querySelector(`.d1-navigationRail__line`)).toBeInTheDocument(),await T(t?.querySelector(`.d1-navigationRail__space`)).toBeInTheDocument(),await T(t?.querySelector(`[data-testid="rail-custom-slot"]`)).toHaveTextContent(`Custom Rail Slot`),await T(t?.querySelector(`.d1-navigationRail__html strong`)).toHaveTextContent(`Rail Footer`)}},A={name:`События клика и закрытия`,render:()=>({components:{D1NavigationRail:g},setup(){let e=s(`none`);return{lastEvent:e,onClickLite:t=>{e.value=`clickLite:`+String(t?.value??``)},onClose:()=>{e.value=`close`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card" data-testid="rail-event-output">
            Event: {{ lastEvent }}
          </div>
          <D1NavigationRail
            data-testid="rail-events"
            :list="[
              { label: 'Home', value: 'home', icon: 'home' },
              { label: 'Settings', value: 'settings', icon: 'settings' }
            ]"
            @click-lite="onClickLite"
            @close="onClose"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="rail-event-output"]`),s=e.querySelector(`[data-testid="rail-events"] [data-value="home"]`);await T(t).toHaveTextContent(`Event: none`),await E.click(s),await T(t).toHaveTextContent(`Event: clickLite:home`)}},j={name:`Программный API (expose)`,render:()=>({components:{D1NavigationRail:g},setup(){let e=s(null),t=s(`pending`);return{railRef:e,exposeResult:t,readExpose:()=>{e.value&&(t.value=String(e.value.isSelected())+`:`+e.value.getSelectedValues().join(`,`))}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="rail-read-expose-button" @click="readExpose">
              Read Expose
            </button>
            <div class="wiki-storybook-card" data-testid="rail-expose-output">
              {{ exposeResult }}
            </div>
          </div>
          <D1NavigationRail
            ref="railRef"
            selected="inbox"
            :list="[
              { label: 'Home', value: 'home', icon: 'home' },
              { label: 'Inbox', value: 'inbox', icon: 'inbox' }
            ]"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="rail-read-expose-button"]`),s=e.querySelector(`[data-testid="rail-expose-output"]`);await T(s).toHaveTextContent(`pending`),await E.click(t),await T(s).toHaveTextContent(`true:inbox`)}},M={name:`Тест: Выбор, фокус, кастомные ключи, роли и атрибуты`,render:()=>({components:{D1NavigationRail:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">multiselect + focus + divider</div>
            <D1NavigationRail
              data-testid="rail-multi"
              divider
              tag="nav"
              :aria-multiselectable="true"
              :selected="['home', 'inbox']"
              focus="inbox"
              :list="[
                { label: 'Home', value: 'home', icon: 'home' },
                { label: 'Inbox', value: 'inbox', icon: 'inbox' },
                { label: 'Explore', value: 'explore', icon: 'explore' }
              ]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">custom keys + roles + itemAttrs</div>
            <D1NavigationRail
              data-testid="rail-custom-keys"
              role="menu"
              role-item="menuitem"
              :tabindex="-1"
              key-label="title"
              key-value="code"
              :control="false"
              :item-attrs="{ 'data-rail-item': 'yes' }"
              :item-menu-attrs="{ 'data-rail-menu': '1' }"
              :item-management-attrs="{ 'data-rail-mgmt': '1' }"
              :list="[
                { title: 'Board', code: 'board' },
                { title: 'Files', code: 'files' }
              ]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="rail-multi"]`),s=e.querySelector(`[data-testid="rail-custom-keys"]`);await T(t).toHaveAttribute(`aria-multiselectable`,`true`),await T(t?.querySelector(`[data-value="home"]`)?.tagName).toBe(`NAV`),await T(t).toHaveClass(`d1-navigationRail--divider`),await T(t?.querySelectorAll(`[aria-selected="true"]`).length).toBe(2),await T(t?.querySelector(`[data-value="inbox"]`)?.className).toContain(`--focus`),await T(s).toHaveAttribute(`role`,`menu`),await T(s).toHaveAttribute(`tabindex`,`-1`),await T(s?.querySelector(`[data-value="board"]`)).toHaveAttribute(`role`,`menuitem`),await T(s?.querySelector(`[data-value="board"]`)).toHaveAttribute(`data-rail-item`,`yes`)}},N={name:`Тест: Блокировка disabled, Record-данные и клавиатурное управление`,render:()=>({components:{D1NavigationRail:g},setup(){let e=s(0),t=s(`none`);return{blockedClicks:e,controlResult:t,onBlocked:()=>{e.value+=1},onControlSelect:e=>{t.value=`click:`+String(e?.value??``)},onControlClose:()=>{t.value=`close`}}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">disabled + Record</div>
            <div class="wiki-storybook-card" data-testid="rail-disabled-clicks">{{ blockedClicks }}</div>
            <D1NavigationRail
              data-testid="rail-disabled"
              disabled
              :list="{
                feed: { label: 'Feed', value: 'feed', icon: 'dynamic_feed' },
                saved: { label: 'Saved', value: 'saved', icon: 'bookmark' }
              }"
              selected="feed"
              @click-lite="onBlocked"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">control=true keyboard</div>
            <div class="wiki-storybook-card" data-testid="rail-control-result">{{ controlResult }}</div>
            <D1NavigationRail
              data-testid="rail-control"
              control
              :list="[
                { label: 'One', value: 'one', icon: 'looks_one' },
                { label: 'Two', value: 'two', icon: 'looks_two' }
              ]"
              @click-lite="onControlSelect"
              @close="onControlClose"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="rail-disabled-clicks"]`),s=e.querySelector(`[data-testid="rail-disabled"]`),h=s?.querySelector(`[data-value="saved"]`);await T(s).toHaveAttribute(`aria-disabled`,`true`),await E.click(h),await T(t).toHaveTextContent(`0`);let p=e.querySelector(`[data-testid="rail-control-result"]`);await E.keyboard(`{ArrowDown}{Enter}`),await T(p).toHaveTextContent(`click:one`),await E.keyboard(`{Escape}`),await T(p).toHaveTextContent(`close`)}},P=[`NavigationRail`,`NavigationRailHierarchyAndSlots`,`NavigationRailEvents`,`NavigationRailExposeApi`,`NavigationRailTestStatesAndKeys`,`NavigationRailTestDisabledRecordAndControl`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1NavigationRail },
    setup: () => ({ args }),
    template: \`
      <D1NavigationRail v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const railElement = canvasElement.querySelector('.d1-navigationRail')
    await expect(railElement).toBeInTheDocument()
    await expect(railElement).toHaveAttribute('role', 'listbox')
  }
  // :story-main [!] System label / Системная метка
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Вложенные меню, разделители и HTML-слоты',
  render: () => ({
    components: { D1NavigationRail },
    template: \`
        
        <D1NavigationRail
          data-testid="rail-hierarchy"
          divider
          icon-arrow-right="keyboard_arrow_right"
          :list="[
            { label: 'Home', value: 'home', icon: 'home' },
            { type: 'line', value: 'line-1' },
            {
              type: 'menu',
              index: 'menu-tools',
              label: 'Tools',
              icon: 'build',
              value: [
                { label: 'Console', value: 'console', icon: 'terminal' }
              ]
            },
            { type: 'space', value: 'space-1' },
            { type: 'html', value: 'railSlot', label: 'Slot Fallback' },
            { type: 'html', value: 'railInline', label: '<strong>Rail Footer</strong>' }
          ]"
        >
          <template #railSlot>
            <span data-testid="rail-custom-slot">Custom Rail Slot</span>
          </template>
        </D1NavigationRail>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const hierarchyRail = canvasElement.querySelector('[data-testid="rail-hierarchy"]')
    await expect(hierarchyRail).toHaveClass('d1-navigationRail--divider')
    await expect(hierarchyRail?.querySelector('.d1-navigationRail__line')).toBeInTheDocument()
    await expect(hierarchyRail?.querySelector('.d1-navigationRail__space')).toBeInTheDocument()
    await expect(hierarchyRail?.querySelector('[data-testid="rail-custom-slot"]')).toHaveTextContent('Custom Rail Slot')
    await expect(hierarchyRail?.querySelector('.d1-navigationRail__html strong')).toHaveTextContent('Rail Footer')
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'События клика и закрытия',
  render: () => ({
    components: { D1NavigationRail },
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
          <div class="wiki-storybook-card" data-testid="rail-event-output">
            Event: {{ lastEvent }}
          </div>
          <D1NavigationRail
            data-testid="rail-events"
            :list="[
              { label: 'Home', value: 'home', icon: 'home' },
              { label: 'Settings', value: 'settings', icon: 'settings' }
            ]"
            @click-lite="onClickLite"
            @close="onClose"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const output = canvasElement.querySelector('[data-testid="rail-event-output"]')
    const homeItem = canvasElement.querySelector('[data-testid="rail-events"] [data-value="home"]')
    await expect(output).toHaveTextContent('Event: none')
    await userEvent.click(homeItem!)
    await expect(output).toHaveTextContent('Event: clickLite:home')
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Программный API (expose)',
  render: () => ({
    components: { D1NavigationRail },
    setup() {
      const railRef = ref<NavigationRailExposeType | null>(null)
      const exposeResult = ref('pending')
      const readExpose = () => {
        if (railRef.value) {
          exposeResult.value = String(railRef.value.isSelected()) + ':' + railRef.value.getSelectedValues().join(',')
        }
      }
      return { railRef, exposeResult, readExpose }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="rail-read-expose-button" @click="readExpose">
              Read Expose
            </button>
            <div class="wiki-storybook-card" data-testid="rail-expose-output">
              {{ exposeResult }}
            </div>
          </div>
          <D1NavigationRail
            ref="railRef"
            selected="inbox"
            :list="[
              { label: 'Home', value: 'home', icon: 'home' },
              { label: 'Inbox', value: 'inbox', icon: 'inbox' }
            ]"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const readButton = canvasElement.querySelector('[data-testid="rail-read-expose-button"]')
    const exposeOutput = canvasElement.querySelector('[data-testid="rail-expose-output"]')
    await expect(exposeOutput).toHaveTextContent('pending')
    await userEvent.click(readButton!)
    await expect(exposeOutput).toHaveTextContent('true:inbox')
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Выбор, фокус, кастомные ключи, роли и атрибуты',
  render: () => ({
    components: { D1NavigationRail },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">multiselect + focus + divider</div>
            <D1NavigationRail
              data-testid="rail-multi"
              divider
              tag="nav"
              :aria-multiselectable="true"
              :selected="['home', 'inbox']"
              focus="inbox"
              :list="[
                { label: 'Home', value: 'home', icon: 'home' },
                { label: 'Inbox', value: 'inbox', icon: 'inbox' },
                { label: 'Explore', value: 'explore', icon: 'explore' }
              ]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">custom keys + roles + itemAttrs</div>
            <D1NavigationRail
              data-testid="rail-custom-keys"
              role="menu"
              role-item="menuitem"
              :tabindex="-1"
              key-label="title"
              key-value="code"
              :control="false"
              :item-attrs="{ 'data-rail-item': 'yes' }"
              :item-menu-attrs="{ 'data-rail-menu': '1' }"
              :item-management-attrs="{ 'data-rail-mgmt': '1' }"
              :list="[
                { title: 'Board', code: 'board' },
                { title: 'Files', code: 'files' }
              ]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const multiRail = canvasElement.querySelector('[data-testid="rail-multi"]')
    const customRail = canvasElement.querySelector('[data-testid="rail-custom-keys"]')

    await expect(multiRail).toHaveAttribute('aria-multiselectable', 'true')
    await expect(multiRail?.querySelector('[data-value="home"]')?.tagName).toBe('NAV')
    await expect(multiRail).toHaveClass('d1-navigationRail--divider')
    await expect(multiRail?.querySelectorAll('[aria-selected="true"]').length).toBe(2)
    await expect(multiRail?.querySelector('[data-value="inbox"]')?.className).toContain('--focus')

    await expect(customRail).toHaveAttribute('role', 'menu')
    await expect(customRail).toHaveAttribute('tabindex', '-1')
    await expect(customRail?.querySelector('[data-value="board"]')).toHaveAttribute('role', 'menuitem')
    await expect(customRail?.querySelector('[data-value="board"]')).toHaveAttribute('data-rail-item', 'yes')
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Блокировка disabled, Record-данные и клавиатурное управление',
  render: () => ({
    components: { D1NavigationRail },
    setup() {
      const blockedClicks = ref(0)
      const controlResult = ref('none')
      const onBlocked = () => {
        blockedClicks.value += 1
      }
      const onControlSelect = (options: EventClickValue) => {
        controlResult.value = 'click:' + String(options?.value ?? '')
      }
      const onControlClose = () => {
        controlResult.value = 'close'
      }
      return { blockedClicks, controlResult, onBlocked, onControlSelect, onControlClose }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">disabled + Record</div>
            <div class="wiki-storybook-card" data-testid="rail-disabled-clicks">{{ blockedClicks }}</div>
            <D1NavigationRail
              data-testid="rail-disabled"
              disabled
              :list="{
                feed: { label: 'Feed', value: 'feed', icon: 'dynamic_feed' },
                saved: { label: 'Saved', value: 'saved', icon: 'bookmark' }
              }"
              selected="feed"
              @click-lite="onBlocked"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">control=true keyboard</div>
            <div class="wiki-storybook-card" data-testid="rail-control-result">{{ controlResult }}</div>
            <D1NavigationRail
              data-testid="rail-control"
              control
              :list="[
                { label: 'One', value: 'one', icon: 'looks_one' },
                { label: 'Two', value: 'two', icon: 'looks_two' }
              ]"
              @click-lite="onControlSelect"
              @close="onControlClose"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const blockedOutput = canvasElement.querySelector('[data-testid="rail-disabled-clicks"]')
    const disabledRail = canvasElement.querySelector('[data-testid="rail-disabled"]')
    const savedItem = disabledRail?.querySelector('[data-value="saved"]')

    await expect(disabledRail).toHaveAttribute('aria-disabled', 'true')
    await userEvent.click(savedItem!)
    await expect(blockedOutput).toHaveTextContent('0')

    const controlOutput = canvasElement.querySelector('[data-testid="rail-control-result"]')
    await userEvent.keyboard('{ArrowDown}{Enter}')
    await expect(controlOutput).toHaveTextContent('click:one')
    await userEvent.keyboard('{Escape}')
    await expect(controlOutput).toHaveTextContent('close')
  }
}`,...N.parameters?.docs?.source}}}})))()}export{k as a,C as c,j as i,O as n,F as o,A as r,S as s,w as t};