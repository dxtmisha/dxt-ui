import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as u,Vn as h,vi as p,yi as a}from"./iframe-BzIxgMt0.js";import{n}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{d,f,n as l,o,s,t as c}from"./wiki-B-HQl-Q9.js";import{i,n as m,r,t as g}from"./D1ListMenu-BiyXSbkr.js";var _,v,y,b;function x(){return(x=e((()=>{c(),i(),_=[{name:`autoClose`,type:`boolean`},{name:`axis`,type:`string`,option:[`x`,`y`]},{name:`disabled`,type:`boolean`},{name:`disableFocusReturn`,type:`boolean`},{name:`divider`,type:`boolean`},{name:`open`,type:`boolean`},{name:`windowAttrs`,type:`ConstrBind<WindowProps>`}],v=[{name:`head`,description:`Slot for the menu header / Слот для заголовка меню`,properties:[{name:`props`,type:`(WindowControlItem) | undefined`}]},{name:`list`,description:`Slot for the menu list content / Слот для содержимого списка меню`,properties:[{name:`props`,type:`(any) | undefined`}]}],y=[{name:`window`,description:`Window event triggered on state change/ Событие окна при изменении состояния`,properties:[{name:`options`,type:`WindowEmitOptions`}]}],b={component:`ListMenu`,props:_,slots:v,events:y,defaults:r,wikiDesign:l}})))()}var S;function C(){return(C=e((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,s,n)})))()}var w=t({ListMenu:()=>k,ListMenuAxis:()=>A,ListMenuEventWindow:()=>N,ListMenuExposed:()=>M,ListMenuSlots:()=>j,ListMenuTestStates:()=>P,__namedExportsOrder:()=>F,default:()=>O}),T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{p(),m(),C(),h(),a(),{expect:T,userEvent:E,waitFor:D}=__STORYBOOK_MODULE_TEST__,O={title:`Ui/ListMenu`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},k={render:e=>({components:{D1ListMenu:g},setup:()=>({args:e}),template:`
      <D1ListMenu v-bind="args">
      <template #head="{ open, binds }">
        <button v-bind="binds" class="wiki-storybook-button" type="button" data-testid="list-menu-trigger">
          Menu ({{ open.value ? 'open' : 'closed' }})
        </button>
      </template>
      <template #list>
        <div class="wiki-storybook-item--padding">
          <h4>Menu Content</h4>
          <ul>
            <li>Dashboard</li>
            <li>Content</li>
            <li>Analytics</li>
          </ul>
        </div>
      </template>
    </D1ListMenu>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="list-menu-trigger"]`);await T(t).toBeInTheDocument(),await T(t).toHaveTextContent(`Menu (closed)`),await T(t).toHaveAttribute(`aria-expanded`,`false`),await E.click(t),await D(async()=>{let e=document.querySelector(`.d1-listMenu[data-status="open"]`);await T(e).toBeInTheDocument(),await T(t).toHaveTextContent(`Menu (open)`),await T(t).toHaveAttribute(`aria-expanded`,`true`)}),await new Promise(e=>setTimeout(e,60)),await E.click(t),await D(async()=>{let e=document.querySelector(`.d1-listMenu[data-status="open"]`);await T(e).toBeNull()})}},A={name:`Ось позиционирования`,render:()=>({components:{D1ListMenu:g},template:`
        
        <div class="wiki-storybook-flex">
          <D1ListMenu axis="y" open :window-attrs="{ embedded: true, flash: true }">
            <template #head="{ binds }">
              <button v-bind="binds" class="wiki-storybook-button" type="button">Vertical (axis="y")</button>
            </template>
            <template #list>
              <div class="wiki-storybook-item--padding">Vertical submenu items</div>
            </template>
          </D1ListMenu>

          <D1ListMenu axis="x" open :window-attrs="{ embedded: true, flash: true }">
            <template #head="{ binds }">
              <button v-bind="binds" class="wiki-storybook-button" type="button">Horizontal (axis="x")</button>
            </template>
            <template #list>
              <div class="wiki-storybook-item--padding">Horizontal submenu items</div>
            </template>
          </D1ListMenu>
        </div>
      
    `}),play:async({canvasElement:e})=>{await D(async()=>{let t=e.querySelectorAll(`.d1-listMenu`);await T(t.length).toBe(2),await T(t[0]).toHaveClass(`d1-listMenu--axis--y`),await T(t[1]).toHaveClass(`d1-listMenu--axis--x`)})}},j={name:`Слоты (head и list)`,render:()=>({components:{D1ListMenu:g},template:`
        
        <D1ListMenu open :window-attrs="{ embedded: true, flash: true }">
          <template #head="{ open, binds }">
            <button v-bind="binds" class="wiki-storybook-button" type="button" data-testid="slot-head">
              Head slot ({{ open.value ? 'open' : 'closed' }})
            </button>
          </template>
          <template #list>
            <div class="wiki-storybook-item--padding" data-testid="slot-list">
              List slot body content
            </div>
          </template>
        </D1ListMenu>
      
    `}),play:async({canvasElement:e})=>{await D(async()=>{let t=e.querySelector(`[data-testid="slot-head"]`),u=e.querySelector(`[data-testid="slot-list"]`);await T(t).toHaveTextContent(`Head slot (open)`),await T(u).toHaveTextContent(`List slot body content`)})}},M={name:`Экспонируемые методы`,render:()=>({components:{D1ListMenu:g},setup(){let e=u(null),t=u(`not checked`);return{listMenuReference:e,currentOpenState:t,readOpenState:()=>{t.value=String(e.value?.getOpen()??!1)},openMenu:async()=>{await e.value?.toOpen()},closeMenu:async()=>{await e.value?.toClose()},toggleMenu:async()=>{await e.value?.toggle()}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" type="button" data-testid="btn-open" @click="openMenu">toOpen()</button>
            <button class="wiki-storybook-button" type="button" data-testid="btn-close" @click="closeMenu">toClose()</button>
            <button class="wiki-storybook-button" type="button" data-testid="btn-toggle" @click="toggleMenu">toggle()</button>
            <button class="wiki-storybook-button" type="button" data-testid="btn-check" @click="readOpenState">Check getOpen()</button>
            <div class="wiki-storybook-card" data-testid="expose-status">getOpen: {{ currentOpenState }}</div>
          </div>
          <D1ListMenu ref="listMenuReference" :window-attrs="{ embedded: true, flash: true }">
            <template #head="{ open, binds }">
              <button v-bind="binds" class="wiki-storybook-button" type="button" data-testid="expose-trigger">
                Expose Menu ({{ open.value ? 'open' : 'closed' }})
              </button>
            </template>
            <template #list>
              <div class="wiki-storybook-item--padding">Exposed content</div>
            </template>
          </D1ListMenu>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="btn-open"]`),u=e.querySelector(`[data-testid="btn-close"]`),h=e.querySelector(`[data-testid="btn-toggle"]`),p=e.querySelector(`[data-testid="btn-check"]`),a=e.querySelector(`[data-testid="expose-trigger"]`),n=e.querySelector(`[data-testid="expose-status"]`);await E.click(t),await D(async()=>{await T(a).toHaveTextContent(`Expose Menu (open)`)}),await E.click(p),await T(n).toHaveTextContent(`getOpen: true`),await new Promise(e=>setTimeout(e,60)),await E.click(u),await D(async()=>{await T(a).toHaveTextContent(`Expose Menu (closed)`)}),await E.click(p),await T(n).toHaveTextContent(`getOpen: false`),await new Promise(e=>setTimeout(e,60)),await E.click(h),await D(async()=>{await T(a).toHaveTextContent(`Expose Menu (open)`)}),await E.click(p),await T(n).toHaveTextContent(`getOpen: true`),await new Promise(e=>setTimeout(e,60)),await E.click(u)}},N={name:`Событие window`,render:()=>({components:{D1ListMenu:g},setup(){let e=u(`none`);return{lastWindowEvent:e,onWindowChange:t=>{e.value=`open=`+t.open}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card" data-testid="window-event-log">event: {{ lastWindowEvent }}</div>
          <D1ListMenu :window-attrs="{ embedded: true, flash: true }" @window="onWindowChange">
            <template #head="{ binds }">
              <button v-bind="binds" class="wiki-storybook-button" type="button" data-testid="event-trigger">
                Toggle Event Menu
              </button>
            </template>
            <template #list>
              <div class="wiki-storybook-item--padding">Event menu content</div>
            </template>
          </D1ListMenu>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="event-trigger"]`),u=e.querySelector(`[data-testid="window-event-log"]`);await T(u).toHaveTextContent(`event: none`),await E.click(t),await D(async()=>{await T(u).toHaveTextContent(`event: open=true`)}),await new Promise(e=>setTimeout(e,60)),await E.click(t),await D(async()=>{await T(u).toHaveTextContent(`event: open=false`)})}},P={name:`Тест: Отключённое состояние, autoClose, disableFocusReturn и вложенные подменю`,render:()=>({components:{D1ListMenu:g},template:`
        
        <div class="wiki-storybook-flex">
          <D1ListMenu disabled>
            <template #head="{ open, binds }">
              <button v-bind="binds" class="wiki-storybook-button" type="button" data-testid="disabled-trigger">
                Disabled ({{ open.value ? 'open' : 'closed' }})
              </button>
            </template>
            <template #list>
              <div class="wiki-storybook-item--padding">Disabled list</div>
            </template>
          </D1ListMenu>

          <D1ListMenu :auto-close="false" disable-focus-return open :window-attrs="{ embedded: true, flash: true }">
            <template #head="{ open, binds }">
              <button v-bind="binds" class="wiki-storybook-button" type="button" data-testid="autoclose-trigger">
                AutoClose=false ({{ open.value ? 'open' : 'closed' }})
              </button>
            </template>
            <template #list>
              <div class="wiki-storybook-item--padding" data-testid="autoclose-item">
                Click stays open
              </div>
            </template>
          </D1ListMenu>

          <D1ListMenu open axis="y" divider :window-attrs="{ embedded: true, flash: true }">
            <template #head="{ binds }">
              <button v-bind="binds" class="wiki-storybook-button" type="button">Parent</button>
            </template>
            <template #list>
              <div class="wiki-storybook-item--padding">
                <D1ListMenu open axis="x" :window-attrs="{ embedded: true, flash: true }">
                  <template #head="{ binds: nestedBinds }">
                    <button v-bind="nestedBinds" class="wiki-storybook-button" type="button">Nested</button>
                  </template>
                  <template #list>
                    <div class="wiki-storybook-item--padding" data-testid="nested-leaf">Nested Leaf</div>
                  </template>
                </D1ListMenu>
              </div>
            </template>
          </D1ListMenu>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="disabled-trigger"]`),u=e.querySelector(`[data-testid="autoclose-trigger"]`);await E.click(t),await T(t).toHaveTextContent(`Disabled (closed)`),await D(async()=>{let t=e.querySelector(`[data-testid="autoclose-item"]`),u=e.querySelector(`[data-testid="nested-leaf"]`),h=e.querySelectorAll(`.d1-listMenu`);await T(t).toBeInTheDocument(),await T(u).toBeInTheDocument(),await T(h.length).toBe(3),await T(h[1]).toHaveClass(`d1-listMenu--axis--y`),await T(h[1]).toHaveClass(`d1-listMenu--divider`),await T(h[2]).toHaveClass(`d1-listMenu--axis--x`)});let h=e.querySelector(`[data-testid="autoclose-item"]`);await E.click(h),await T(u).toHaveTextContent(`AutoClose=false (open)`)}},F=[`ListMenu`,`ListMenuAxis`,`ListMenuSlots`,`ListMenuExposed`,`ListMenuEventWindow`,`ListMenuTestStates`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ListMenu },
    setup: () => ({ args }),
    template: \`
      <D1ListMenu v-bind="args">
      <template #head="{ open, binds }">
        <button v-bind="binds" class="wiki-storybook-button" type="button" data-testid="list-menu-trigger">
          Menu ({{ open.value ? 'open' : 'closed' }})
        </button>
      </template>
      <template #list>
        <div class="wiki-storybook-item--padding">
          <h4>Menu Content</h4>
          <ul>
            <li>Dashboard</li>
            <li>Content</li>
            <li>Analytics</li>
          </ul>
        </div>
      </template>
    </D1ListMenu>
    \`
  }),
  play: async ({ canvasElement }) => {
    const trigger = canvasElement.querySelector<HTMLButtonElement>('[data-testid="list-menu-trigger"]')
    await expect(trigger).toBeInTheDocument()
    await expect(trigger).toHaveTextContent('Menu (closed)')
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')

    await userEvent.click(trigger!)
    await waitFor(async () => {
      const windowElement = document.querySelector<HTMLElement>('.d1-listMenu[data-status="open"]')
      await expect(windowElement).toBeInTheDocument()
      await expect(trigger).toHaveTextContent('Menu (open)')
      await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    })

    await new Promise(resolve => setTimeout(resolve, 60))
    await userEvent.click(trigger!)
    await waitFor(async () => {
      const windowElement = document.querySelector<HTMLElement>('.d1-listMenu[data-status="open"]')
      await expect(windowElement).toBeNull()
    })
  }
  // :story-main [!] System label / Системная метка
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Ось позиционирования',
  render: () => ({
    components: { D1ListMenu },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1ListMenu axis="y" open :window-attrs="{ embedded: true, flash: true }">
            <template #head="{ binds }">
              <button v-bind="binds" class="wiki-storybook-button" type="button">Vertical (axis="y")</button>
            </template>
            <template #list>
              <div class="wiki-storybook-item--padding">Vertical submenu items</div>
            </template>
          </D1ListMenu>

          <D1ListMenu axis="x" open :window-attrs="{ embedded: true, flash: true }">
            <template #head="{ binds }">
              <button v-bind="binds" class="wiki-storybook-button" type="button">Horizontal (axis="x")</button>
            </template>
            <template #list>
              <div class="wiki-storybook-item--padding">Horizontal submenu items</div>
            </template>
          </D1ListMenu>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(async () => {
      const menus = canvasElement.querySelectorAll<HTMLElement>('.d1-listMenu')
      await expect(menus.length).toBe(2)
      await expect(menus[0]).toHaveClass('d1-listMenu--axis--y')
      await expect(menus[1]).toHaveClass('d1-listMenu--axis--x')
    })
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Слоты (head и list)',
  render: () => ({
    components: { D1ListMenu },
    template: \`
        
        <D1ListMenu open :window-attrs="{ embedded: true, flash: true }">
          <template #head="{ open, binds }">
            <button v-bind="binds" class="wiki-storybook-button" type="button" data-testid="slot-head">
              Head slot ({{ open.value ? 'open' : 'closed' }})
            </button>
          </template>
          <template #list>
            <div class="wiki-storybook-item--padding" data-testid="slot-list">
              List slot body content
            </div>
          </template>
        </D1ListMenu>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(async () => {
      const headElement = canvasElement.querySelector<HTMLElement>('[data-testid="slot-head"]')
      const listElement = canvasElement.querySelector<HTMLElement>('[data-testid="slot-list"]')
      await expect(headElement).toHaveTextContent('Head slot (open)')
      await expect(listElement).toHaveTextContent('List slot body content')
    })
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Экспонируемые методы',
  render: () => ({
    components: { D1ListMenu },
    setup() {
      const listMenuReference = ref<ListMenuExpose | null>(null)
      const currentOpenState = ref<string>('not checked')
      const readOpenState = () => {
        currentOpenState.value = String(listMenuReference.value?.getOpen() ?? false)
      }
      const openMenu = async () => {
        await listMenuReference.value?.toOpen()
      }
      const closeMenu = async () => {
        await listMenuReference.value?.toClose()
      }
      const toggleMenu = async () => {
        await listMenuReference.value?.toggle()
      }
      return {
        listMenuReference,
        currentOpenState,
        readOpenState,
        openMenu,
        closeMenu,
        toggleMenu
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" type="button" data-testid="btn-open" @click="openMenu">toOpen()</button>
            <button class="wiki-storybook-button" type="button" data-testid="btn-close" @click="closeMenu">toClose()</button>
            <button class="wiki-storybook-button" type="button" data-testid="btn-toggle" @click="toggleMenu">toggle()</button>
            <button class="wiki-storybook-button" type="button" data-testid="btn-check" @click="readOpenState">Check getOpen()</button>
            <div class="wiki-storybook-card" data-testid="expose-status">getOpen: {{ currentOpenState }}</div>
          </div>
          <D1ListMenu ref="listMenuReference" :window-attrs="{ embedded: true, flash: true }">
            <template #head="{ open, binds }">
              <button v-bind="binds" class="wiki-storybook-button" type="button" data-testid="expose-trigger">
                Expose Menu ({{ open.value ? 'open' : 'closed' }})
              </button>
            </template>
            <template #list>
              <div class="wiki-storybook-item--padding">Exposed content</div>
            </template>
          </D1ListMenu>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const openButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="btn-open"]')
    const closeButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="btn-close"]')
    const toggleButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="btn-toggle"]')
    const checkButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="btn-check"]')
    const exposeTrigger = canvasElement.querySelector<HTMLButtonElement>('[data-testid="expose-trigger"]')
    const statusCard = canvasElement.querySelector<HTMLElement>('[data-testid="expose-status"]')

    await userEvent.click(openButton!)
    await waitFor(async () => {
      await expect(exposeTrigger).toHaveTextContent('Expose Menu (open)')
    })
    await userEvent.click(checkButton!)
    await expect(statusCard).toHaveTextContent('getOpen: true')

    await new Promise(resolve => setTimeout(resolve, 60))
    await userEvent.click(closeButton!)
    await waitFor(async () => {
      await expect(exposeTrigger).toHaveTextContent('Expose Menu (closed)')
    })
    await userEvent.click(checkButton!)
    await expect(statusCard).toHaveTextContent('getOpen: false')

    await new Promise(resolve => setTimeout(resolve, 60))
    await userEvent.click(toggleButton!)
    await waitFor(async () => {
      await expect(exposeTrigger).toHaveTextContent('Expose Menu (open)')
    })
    await userEvent.click(checkButton!)
    await expect(statusCard).toHaveTextContent('getOpen: true')

    await new Promise(resolve => setTimeout(resolve, 60))
    await userEvent.click(closeButton!)
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Событие window',
  render: () => ({
    components: { D1ListMenu },
    setup() {
      const lastWindowEvent = ref<string>('none')
      const onWindowChange = (options: WindowEmitOptions) => {
        lastWindowEvent.value = 'open=' + options.open
      }
      return {
        lastWindowEvent,
        onWindowChange
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card" data-testid="window-event-log">event: {{ lastWindowEvent }}</div>
          <D1ListMenu :window-attrs="{ embedded: true, flash: true }" @window="onWindowChange">
            <template #head="{ binds }">
              <button v-bind="binds" class="wiki-storybook-button" type="button" data-testid="event-trigger">
                Toggle Event Menu
              </button>
            </template>
            <template #list>
              <div class="wiki-storybook-item--padding">Event menu content</div>
            </template>
          </D1ListMenu>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const trigger = canvasElement.querySelector<HTMLButtonElement>('[data-testid="event-trigger"]')
    const logCard = canvasElement.querySelector<HTMLElement>('[data-testid="window-event-log"]')

    await expect(logCard).toHaveTextContent('event: none')
    await userEvent.click(trigger!)
    await waitFor(async () => {
      await expect(logCard).toHaveTextContent('event: open=true')
    })

    await new Promise(resolve => setTimeout(resolve, 60))
    await userEvent.click(trigger!)
    await waitFor(async () => {
      await expect(logCard).toHaveTextContent('event: open=false')
    })
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Отключённое состояние, autoClose, disableFocusReturn и вложенные подменю',
  render: () => ({
    components: { D1ListMenu },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1ListMenu disabled>
            <template #head="{ open, binds }">
              <button v-bind="binds" class="wiki-storybook-button" type="button" data-testid="disabled-trigger">
                Disabled ({{ open.value ? 'open' : 'closed' }})
              </button>
            </template>
            <template #list>
              <div class="wiki-storybook-item--padding">Disabled list</div>
            </template>
          </D1ListMenu>

          <D1ListMenu :auto-close="false" disable-focus-return open :window-attrs="{ embedded: true, flash: true }">
            <template #head="{ open, binds }">
              <button v-bind="binds" class="wiki-storybook-button" type="button" data-testid="autoclose-trigger">
                AutoClose=false ({{ open.value ? 'open' : 'closed' }})
              </button>
            </template>
            <template #list>
              <div class="wiki-storybook-item--padding" data-testid="autoclose-item">
                Click stays open
              </div>
            </template>
          </D1ListMenu>

          <D1ListMenu open axis="y" divider :window-attrs="{ embedded: true, flash: true }">
            <template #head="{ binds }">
              <button v-bind="binds" class="wiki-storybook-button" type="button">Parent</button>
            </template>
            <template #list>
              <div class="wiki-storybook-item--padding">
                <D1ListMenu open axis="x" :window-attrs="{ embedded: true, flash: true }">
                  <template #head="{ binds: nestedBinds }">
                    <button v-bind="nestedBinds" class="wiki-storybook-button" type="button">Nested</button>
                  </template>
                  <template #list>
                    <div class="wiki-storybook-item--padding" data-testid="nested-leaf">Nested Leaf</div>
                  </template>
                </D1ListMenu>
              </div>
            </template>
          </D1ListMenu>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const disabledTrigger = canvasElement.querySelector<HTMLButtonElement>('[data-testid="disabled-trigger"]')
    const autoCloseTrigger = canvasElement.querySelector<HTMLButtonElement>('[data-testid="autoclose-trigger"]')

    await userEvent.click(disabledTrigger!)
    await expect(disabledTrigger).toHaveTextContent('Disabled (closed)')

    await waitFor(async () => {
      const autoCloseItem = canvasElement.querySelector<HTMLElement>('[data-testid="autoclose-item"]')
      const nestedLeaf = canvasElement.querySelector<HTMLElement>('[data-testid="nested-leaf"]')
      const menus = canvasElement.querySelectorAll<HTMLElement>('.d1-listMenu')
      await expect(autoCloseItem).toBeInTheDocument()
      await expect(nestedLeaf).toBeInTheDocument()
      await expect(menus.length).toBe(3)
      await expect(menus[1]).toHaveClass('d1-listMenu--axis--y')
      await expect(menus[1]).toHaveClass('d1-listMenu--divider')
      await expect(menus[2]).toHaveClass('d1-listMenu--axis--x')
    })

    const autoCloseItem = canvasElement.querySelector<HTMLElement>('[data-testid="autoclose-item"]')
    await userEvent.click(autoCloseItem!)
    await expect(autoCloseTrigger).toHaveTextContent('AutoClose=false (open)')
  }
}`,...P.parameters?.docs?.source}}}})))()}export{M as a,S as c,N as i,C as l,k as n,j as o,A as r,I as s,w as t};