import{n,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as e,Vn as h,bi as p,yi as a}from"./iframe-DcaNqZNv.js";import{n as s}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as u,o,t as c}from"./wiki-_4Is9OVk.js";import{i,n as m,r,t as g}from"./D1ListGroup-Uum4hCsK.js";var _,v,y,b;function x(){return(x=n((()=>{c(),i(),_=[{name:`disabled`,type:`boolean`},{name:`divider`,type:`boolean`},{name:`open`,type:`boolean`},{name:`roleBody`,type:`string`},{name:`roleHead`,type:`string`},{name:`tagBody`,type:`string`}],v=[{name:`head`,description:`Slot for the group header/ Слот для заголовка группы`,properties:[{name:`props`,type:`(ListGroupSlotsPropsInclude) | undefined`}]},{name:`list`,description:`Slot for the group list content/ Слот для содержимого списка группы`,properties:[{name:`props`,type:`(any) | undefined`}]}],y=[],b={component:`ListGroup`,props:_,slots:v,events:y,defaults:r,wikiDesign:u}})))()}var S;function C(){return(C=n((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,l,s)})))()}var w=t({ListGroup:()=>k,ListGroupDivider:()=>A,ListGroupExposed:()=>M,ListGroupSlots:()=>j,ListGroupTestPropsAndStates:()=>N,__namedExportsOrder:()=>P,default:()=>O}),T,E,D,O,k,A,j,M,N,P;function F(){return(F=n((()=>{a(),m(),C(),h(),p(),{expect:T,userEvent:E,waitFor:D}=__STORYBOOK_MODULE_TEST__,O={title:`Ui/ListGroup`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},k={render:n=>({components:{D1ListGroup:g},setup:()=>({args:n}),template:`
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
    `}),play:async({canvasElement:n})=>{let t=n.querySelector(`.d1-listGroup`),e=n.querySelector(`.d1-listGroup__head`);await T(t).toBeInTheDocument(),await T(t).toHaveAttribute(`role`,`group`),await T(e).toBeInTheDocument()}},A={name:`Разделители`,render:()=>({components:{D1ListGroup:g},template:`
        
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
      
    `}),play:async({canvasElement:n})=>{let t=n.querySelectorAll(`.d1-listGroup`);await T(t.length).toBe(3),await T(t[0]).not.toHaveAttribute(`data-divider`,`divider`),await T(t[1]).toHaveAttribute(`data-divider`,`divider`),await T(t[2]).not.toHaveAttribute(`data-divider`,`divider`)}},j={name:`Слоты (head и list)`,render:()=>({components:{D1ListGroup:g},template:`
        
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
      
    `}),play:async({canvasElement:n})=>{let t=n.querySelector(`.d1-listGroup`),e=n.querySelector(`.d1-listGroup__head`),h=e?.querySelector(`.wiki-storybook-item--padding`);await T(e).toHaveTextContent(`Header slot state: collapsed`),await T(h).toHaveAttribute(`aria-expanded`,`false`),await E.click(e),await D(async()=>{await T(t).toHaveAttribute(`data-open`,`open`),await T(e).toHaveTextContent(`Header slot state: expanded`),await T(h).toHaveAttribute(`aria-expanded`,`true`)})}},M={name:`Экспонируемые методы (getOpen)`,render:()=>({components:{D1ListGroup:g},setup(){let n=e(null),t=e(`not checked`);return{groupReference:n,currentOpenState:t,readOpenState:()=>{t.value=String(n.value?.getOpen()??!1)}}},template:`
        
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
      
    `}),play:async({canvasElement:n})=>{let t=n.querySelector(`button`),e=n.querySelector(`[data-testid="expose-status"]`),h=n.querySelector(`.d1-listGroup__head`);await E.click(t),await T(e).toHaveTextContent(`getOpen: false`),await E.click(h),await D(async()=>{await E.click(t),await T(e).toHaveTextContent(`getOpen: true`)})}},N={name:`Тест: Свойства, комбинации и вложенные группы`,render:()=>({components:{D1ListGroup:g},template:`
        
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
      
    `}),play:async({canvasElement:n})=>{await D(async()=>{let t=n.querySelectorAll(`.d1-listGroup`);await T(t.length).toBe(3),await T(t[0]).toHaveAttribute(`role`,`group`),await T(t[0]).toHaveAttribute(`data-open`,`close`),await T(t[0]).not.toHaveAttribute(`data-divider`,`divider`),await T(t[1]).toHaveAttribute(`data-open`,`open`),await T(t[1]).toHaveAttribute(`data-divider`,`divider`),await T(t[2]).toHaveAttribute(`data-open`,`close`),await T(t[2]).toHaveAttribute(`data-divider`,`divider`)});let t=n.querySelectorAll(`.d1-listGroup`),e=t[2].querySelector(`.d1-listGroup__head`);await E.click(e),await D(async()=>{await T(t[2]).toHaveAttribute(`data-open`,`open`),await T(t[1]).toHaveAttribute(`data-open`,`open`)})}},P=[`ListGroup`,`ListGroupDivider`,`ListGroupSlots`,`ListGroupExposed`,`ListGroupTestPropsAndStates`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
}`,...N.parameters?.docs?.source}}}})))()}export{j as a,C as c,M as i,k as n,F as o,A as r,S as s,w as t};