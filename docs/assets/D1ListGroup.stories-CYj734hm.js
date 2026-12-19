import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,mn as r,vr as i,yr as a}from"./iframe-DVSrIVEG.js";import{t as o}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as s,f as c,n as l,o as u,s as d,t as f}from"./wiki-DjMatuzr.js";import{i as p,n as m,r as h,t as g}from"./D1ListGroup-CzwVuEss.js";var _,v,y,b;function x(){return(x=e((()=>{f(),p(),_=[{name:`disabled`,type:`boolean`},{name:`divider`,type:`boolean`},{name:`open`,type:`boolean`}],v=[{name:`head`,description:`Slot for the group header/ Слот для заголовка группы`,properties:[{name:`props`,type:`(ListGroupSlotsPropsInclude) | undefined`}]},{name:`list`,description:`Slot for the group list content/ Слот для содержимого списка группы`,properties:[{name:`props`,type:`(any) | undefined`}]}],y=[],b={component:`ListGroup`,props:_,slots:v,events:y,defaults:h,wikiDesign:l}})))()}var S;function C(){return(C=e((()=>{c(),u(),x(),S=new s(b.component,b.props,b.defaults,b.wikiDesign,d,o)})))()}var w=t({ListGroup:()=>k,ListGroupBasic:()=>A,ListGroupDivider:()=>j,ListGroupExposed:()=>N,ListGroupSlots:()=>M,ListGroupTestPropsAndStates:()=>P,__namedExportsOrder:()=>F,default:()=>O}),T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{i(),m(),C(),r(),a(),{expect:T,userEvent:E,waitFor:D}=__STORYBOOK_MODULE_TEST__,O={title:`Ui/ListGroup`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},k={render:e=>({components:{D1ListGroup:g},setup:()=>({args:e}),template:`
      <D1ListGroup v-bind="args">
      <template #head="{ open }">
        <div class="wiki-storybook-item--padding">
          Group header ({{ open ? 'open' : 'close' }})
        </div>
      </template>
      <template #list>
        <div class="wiki-storybook-item--padding">
          Main content area for grouped list items
        </div>
      </template>
    </D1ListGroup>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-listGroup`),n=e.querySelector(`.d1-listGroup__head`);await T(t).toBeInTheDocument(),await T(t).toHaveAttribute(`role`,`group`),await T(n).toBeInTheDocument()}},A={name:`Базовое использование`,render:()=>({components:{D1ListGroup:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ListGroup>
            <template #head="{ open }">
              <div class="wiki-storybook-item--padding">
                Collapsible Group ({{ open ? 'Open' : 'Closed' }})
              </div>
            </template>
            <template #list>
              <div class="wiki-storybook-item--padding">
                Grouped content item 1, Grouped content item 2
              </div>
            </template>
          </D1ListGroup>

          <D1ListGroup open>
            <template #head="{ open }">
              <div class="wiki-storybook-item--padding">
                Initially Open Group ({{ open ? 'Open' : 'Closed' }})
              </div>
            </template>
            <template #list>
              <div class="wiki-storybook-item--padding">
                Pre-expanded list items
              </div>
            </template>
          </D1ListGroup>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-listGroup`);await T(t.length).toBe(2),await T(t[0]).toHaveAttribute(`data-open`,`close`),await T(t[1]).toHaveAttribute(`data-open`,`open`);let n=t[0].querySelector(`.d1-listGroup__head`),r=t[0].querySelector(`[aria-expanded]`);await E.click(n),await D(async()=>{await T(t[0]).toHaveAttribute(`data-open`,`open`),await T(r).toHaveAttribute(`aria-expanded`,`true`)}),await E.click(n),await D(async()=>{await T(t[0]).toHaveAttribute(`data-open`,`close`),await T(r).toHaveAttribute(`aria-expanded`,`false`)})}},j={name:`Разделители`,render:()=>({components:{D1ListGroup:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ListGroup>
            <template #head>
              <div class="wiki-storybook-item--padding">First group</div>
            </template>
            <template #list>
              <div class="wiki-storybook-item--padding">First group items</div>
            </template>
          </D1ListGroup>

          <D1ListGroup divider>
            <template #head>
              <div class="wiki-storybook-item--padding">Second group (divider=true)</div>
            </template>
            <template #list>
              <div class="wiki-storybook-item--padding">Second group items</div>
            </template>
          </D1ListGroup>

          <D1ListGroup :divider="false">
            <template #head>
              <div class="wiki-storybook-item--padding">Third group (divider=false)</div>
            </template>
            <template #list>
              <div class="wiki-storybook-item--padding">Third group items</div>
            </template>
          </D1ListGroup>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-listGroup`);await T(t.length).toBe(3),await T(t[0]).not.toHaveAttribute(`data-divider`,`divider`),await T(t[1]).toHaveAttribute(`data-divider`,`divider`),await T(t[2]).not.toHaveAttribute(`data-divider`,`divider`)}},M={name:`Слоты (head и list)`,render:()=>({components:{D1ListGroup:g},template:`
        
        <D1ListGroup>
          <template #head="{ open, ...binds }">
            <div class="wiki-storybook-item--padding" v-bind="binds">
              Header slot state: {{ open ? 'expanded' : 'collapsed' }}
            </div>
          </template>
          <template #list>
            <div class="wiki-storybook-item--padding">
              List slot body content
            </div>
          </template>
        </D1ListGroup>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-listGroup`),n=e.querySelector(`.d1-listGroup__head`),r=n?.querySelector(`.wiki-storybook-item--padding`);await T(n).toHaveTextContent(`Header slot state: collapsed`),await T(r).toHaveAttribute(`aria-expanded`,`false`),await E.click(n),await D(async()=>{await T(t).toHaveAttribute(`data-open`,`open`),await T(n).toHaveTextContent(`Header slot state: expanded`),await T(r).toHaveAttribute(`aria-expanded`,`true`)})}},N={name:`Экспонируемые методы (getOpen)`,render:()=>({components:{D1ListGroup:g},setup(){let e=n(null),t=n(`not checked`);return{groupReference:e,currentOpenState:t,readOpenState:()=>{t.value=String(e.value?.getOpen()??!1)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" type="button" @click="readOpenState">Check getOpen()</button>
            <div class="wiki-storybook-card" data-testid="expose-status">getOpen: {{ currentOpenState }}</div>
          </div>
          <D1ListGroup ref="groupReference">
            <template #head="{ open }">
              <div class="wiki-storybook-item--padding">
                Inspectable Group ({{ open ? 'open' : 'close' }})
              </div>
            </template>
            <template #list>
              <div class="wiki-storybook-item--padding">Expose body items</div>
            </template>
          </D1ListGroup>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`button`),n=e.querySelector(`[data-testid="expose-status"]`),r=e.querySelector(`.d1-listGroup__head`);await E.click(t),await T(n).toHaveTextContent(`getOpen: false`),await E.click(r),await D(async()=>{await E.click(t),await T(n).toHaveTextContent(`getOpen: true`)})}},P={name:`Тест: Свойства, комбинации и вложенные группы`,render:()=>({components:{D1ListGroup:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ListGroup :open="false" :divider="false">
            <template #head><div class="wiki-storybook-item--padding">Closed without divider</div></template>
            <template #list><div class="wiki-storybook-item--padding">Hidden content</div></template>
          </D1ListGroup>

          <D1ListGroup :open="true" :divider="true">
            <template #head><div class="wiki-storybook-item--padding">Open with divider</div></template>
            <template #list>
              <div class="wiki-storybook-item--padding">Parent content</div>
              <D1ListGroup divider>
                <template #head="{ open }">
                  <div class="wiki-storybook-item--padding">Nested child ({{ open ? 'open' : 'close' }})</div>
                </template>
                <template #list>
                  <div class="wiki-storybook-item--padding">Nested leaf item</div>
                </template>
              </D1ListGroup>
            </template>
          </D1ListGroup>
        </div>
      
    `}),play:async({canvasElement:e})=>{await D(async()=>{let t=e.querySelectorAll(`.d1-listGroup`);await T(t.length).toBe(3),await T(t[0]).toHaveAttribute(`role`,`group`),await T(t[0]).toHaveAttribute(`data-open`,`close`),await T(t[0]).not.toHaveAttribute(`data-divider`,`divider`),await T(t[1]).toHaveAttribute(`data-open`,`open`),await T(t[1]).toHaveAttribute(`data-divider`,`divider`),await T(t[2]).toHaveAttribute(`data-open`,`close`),await T(t[2]).toHaveAttribute(`data-divider`,`divider`)});let t=e.querySelectorAll(`.d1-listGroup`),n=t[2].querySelector(`.d1-listGroup__head`);await E.click(n),await D(async()=>{await T(t[2]).toHaveAttribute(`data-open`,`open`),await T(t[1]).toHaveAttribute(`data-open`,`open`)})}},F=[`ListGroup`,`ListGroupBasic`,`ListGroupDivider`,`ListGroupSlots`,`ListGroupExposed`,`ListGroupTestPropsAndStates`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ListGroup },
    setup: () => ({ args }),
    template: \`
      <D1ListGroup v-bind="args">
      <template #head="{ open }">
        <div class="wiki-storybook-item--padding">
          Group header ({{ open ? 'open' : 'close' }})
        </div>
      </template>
      <template #list>
        <div class="wiki-storybook-item--padding">
          Main content area for grouped list items
        </div>
      </template>
    </D1ListGroup>
    \`
  }),
  play: async ({ canvasElement }) => {
    const groupElement = canvasElement.querySelector<HTMLElement>('.d1-listGroup')
    const headElement = canvasElement.querySelector<HTMLElement>('.d1-listGroup__head')

    await expect(groupElement).toBeInTheDocument()
    await expect(groupElement).toHaveAttribute('role', 'group')
    await expect(headElement).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Базовое использование',
  render: () => ({
    components: { D1ListGroup },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ListGroup>
            <template #head="{ open }">
              <div class="wiki-storybook-item--padding">
                Collapsible Group ({{ open ? 'Open' : 'Closed' }})
              </div>
            </template>
            <template #list>
              <div class="wiki-storybook-item--padding">
                Grouped content item 1, Grouped content item 2
              </div>
            </template>
          </D1ListGroup>

          <D1ListGroup open>
            <template #head="{ open }">
              <div class="wiki-storybook-item--padding">
                Initially Open Group ({{ open ? 'Open' : 'Closed' }})
              </div>
            </template>
            <template #list>
              <div class="wiki-storybook-item--padding">
                Pre-expanded list items
              </div>
            </template>
          </D1ListGroup>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const groups = canvasElement.querySelectorAll<HTMLElement>('.d1-listGroup')
    await expect(groups.length).toBe(2)
    await expect(groups[0]).toHaveAttribute('data-open', 'close')
    await expect(groups[1]).toHaveAttribute('data-open', 'open')

    const firstHead = groups[0].querySelector<HTMLElement>('.d1-listGroup__head')
    const firstTrigger = groups[0].querySelector<HTMLElement>('[aria-expanded]')
    await userEvent.click(firstHead!)
    await waitFor(async () => {
      await expect(groups[0]).toHaveAttribute('data-open', 'open')
      await expect(firstTrigger).toHaveAttribute('aria-expanded', 'true')
    })

    await userEvent.click(firstHead!)
    await waitFor(async () => {
      await expect(groups[0]).toHaveAttribute('data-open', 'close')
      await expect(firstTrigger).toHaveAttribute('aria-expanded', 'false')
    })
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Разделители',
  render: () => ({
    components: { D1ListGroup },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ListGroup>
            <template #head>
              <div class="wiki-storybook-item--padding">First group</div>
            </template>
            <template #list>
              <div class="wiki-storybook-item--padding">First group items</div>
            </template>
          </D1ListGroup>

          <D1ListGroup divider>
            <template #head>
              <div class="wiki-storybook-item--padding">Second group (divider=true)</div>
            </template>
            <template #list>
              <div class="wiki-storybook-item--padding">Second group items</div>
            </template>
          </D1ListGroup>

          <D1ListGroup :divider="false">
            <template #head>
              <div class="wiki-storybook-item--padding">Third group (divider=false)</div>
            </template>
            <template #list>
              <div class="wiki-storybook-item--padding">Third group items</div>
            </template>
          </D1ListGroup>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const groups = canvasElement.querySelectorAll<HTMLElement>('.d1-listGroup')
    await expect(groups.length).toBe(3)
    await expect(groups[0]).not.toHaveAttribute('data-divider', 'divider')
    await expect(groups[1]).toHaveAttribute('data-divider', 'divider')
    await expect(groups[2]).not.toHaveAttribute('data-divider', 'divider')
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Слоты (head и list)',
  render: () => ({
    components: { D1ListGroup },
    template: \`
        
        <D1ListGroup>
          <template #head="{ open, ...binds }">
            <div class="wiki-storybook-item--padding" v-bind="binds">
              Header slot state: {{ open ? 'expanded' : 'collapsed' }}
            </div>
          </template>
          <template #list>
            <div class="wiki-storybook-item--padding">
              List slot body content
            </div>
          </template>
        </D1ListGroup>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const groupElement = canvasElement.querySelector<HTMLElement>('.d1-listGroup')
    const headElement = canvasElement.querySelector<HTMLElement>('.d1-listGroup__head')
    const headContent = headElement?.querySelector<HTMLElement>('.wiki-storybook-item--padding')
    await expect(headElement).toHaveTextContent('Header slot state: collapsed')
    await expect(headContent).toHaveAttribute('aria-expanded', 'false')

    await userEvent.click(headElement!)
    await waitFor(async () => {
      await expect(groupElement).toHaveAttribute('data-open', 'open')
      await expect(headElement).toHaveTextContent('Header slot state: expanded')
      await expect(headContent).toHaveAttribute('aria-expanded', 'true')
    })
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Экспонируемые методы (getOpen)',
  render: () => ({
    components: { D1ListGroup },
    setup() {
      const groupReference = ref<ListGroupExpose | null>(null)
      const currentOpenState = ref<string>('not checked')
      const readOpenState = () => {
        currentOpenState.value = String(groupReference.value?.getOpen() ?? false)
      }
      return {
        groupReference,
        currentOpenState,
        readOpenState
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" type="button" @click="readOpenState">Check getOpen()</button>
            <div class="wiki-storybook-card" data-testid="expose-status">getOpen: {{ currentOpenState }}</div>
          </div>
          <D1ListGroup ref="groupReference">
            <template #head="{ open }">
              <div class="wiki-storybook-item--padding">
                Inspectable Group ({{ open ? 'open' : 'close' }})
              </div>
            </template>
            <template #list>
              <div class="wiki-storybook-item--padding">Expose body items</div>
            </template>
          </D1ListGroup>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const checkButton = canvasElement.querySelector<HTMLButtonElement>('button')
    const statusCard = canvasElement.querySelector<HTMLElement>('[data-testid="expose-status"]')
    const headElement = canvasElement.querySelector<HTMLElement>('.d1-listGroup__head')

    await userEvent.click(checkButton!)
    await expect(statusCard).toHaveTextContent('getOpen: false')

    await userEvent.click(headElement!)
    await waitFor(async () => {
      await userEvent.click(checkButton!)
      await expect(statusCard).toHaveTextContent('getOpen: true')
    })
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Свойства, комбинации и вложенные группы',
  render: () => ({
    components: { D1ListGroup },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ListGroup :open="false" :divider="false">
            <template #head><div class="wiki-storybook-item--padding">Closed without divider</div></template>
            <template #list><div class="wiki-storybook-item--padding">Hidden content</div></template>
          </D1ListGroup>

          <D1ListGroup :open="true" :divider="true">
            <template #head><div class="wiki-storybook-item--padding">Open with divider</div></template>
            <template #list>
              <div class="wiki-storybook-item--padding">Parent content</div>
              <D1ListGroup divider>
                <template #head="{ open }">
                  <div class="wiki-storybook-item--padding">Nested child ({{ open ? 'open' : 'close' }})</div>
                </template>
                <template #list>
                  <div class="wiki-storybook-item--padding">Nested leaf item</div>
                </template>
              </D1ListGroup>
            </template>
          </D1ListGroup>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(async () => {
      const groups = canvasElement.querySelectorAll<HTMLElement>('.d1-listGroup')
      await expect(groups.length).toBe(3)

      await expect(groups[0]).toHaveAttribute('role', 'group')
      await expect(groups[0]).toHaveAttribute('data-open', 'close')
      await expect(groups[0]).not.toHaveAttribute('data-divider', 'divider')

      await expect(groups[1]).toHaveAttribute('data-open', 'open')
      await expect(groups[1]).toHaveAttribute('data-divider', 'divider')

      await expect(groups[2]).toHaveAttribute('data-open', 'close')
      await expect(groups[2]).toHaveAttribute('data-divider', 'divider')
    })

    const groups = canvasElement.querySelectorAll<HTMLElement>('.d1-listGroup')
    const nestedHead = groups[2].querySelector<HTMLElement>('.d1-listGroup__head')
    await userEvent.click(nestedHead!)
    await waitFor(async () => {
      await expect(groups[2]).toHaveAttribute('data-open', 'open')
      await expect(groups[1]).toHaveAttribute('data-open', 'open')
    })
  }
}`,...P.parameters?.docs?.source}}}})))()}export{N as a,S as c,j as i,C as l,k as n,M as o,A as r,I as s,w as t};