import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Jt as m,S,b,vi as a,yi as o,zt as s}from"./iframe-BzIxgMt0.js";import{A as c,M as l,N as u,P as d,j as f,k,n,t as h}from"./cmsComponentList-BHfKUkdZ.js";var g=t({Component:()=>C,TestCompactMode:()=>T,TestDynamicRegistryUpdates:()=>D,TestMobileDrawerOpenAndClose:()=>E,TestSelectAndExecute:()=>w,__namedExportsOrder:()=>O,default:()=>r});function _(e){m.removeByGroup(f.top),m.removeByGroup(f.bottom),m.addList([{id:`story-dashboard`,group:f.top,priority:100,data:{label:`Dashboard`,labelShort:`Home`,icon:`dashboard`},execute:()=>e(`story-dashboard`)},{id:`story-content`,group:f.top,priority:80,data:{label:`Content`,icon:`article`},execute:()=>e(`story-content`)},{id:`story-users`,group:f.top,priority:60,data:{label:`Users`,icon:`group`},execute:()=>e(`story-users`)},{id:`story-settings`,group:f.bottom,priority:20,data:{label:`Settings`,icon:`settings`},execute:()=>e(`story-settings`)}])}var v,y,i,x,r,C,w,T,E,D,O;function p(){return(p=e((()=>{a(),b(),s(),u(),n(),l(),c(),o(),{expect:v,userEvent:y,waitFor:i,within:x}=__STORYBOOK_MODULE_TEST__,S.addList(h),r={title:`@dxtmisha (components)/cms/CmsNavigation - CMS side navigation panel`,component:k,argTypes:{}},C={render:()=>({components:{CmsNavigation:k},setup(){let{navigationSelected:e,resetNavigation:t}=d();return t(),e.value=`story-dashboard`,_(t=>{e.value=t}),{}},template:`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsNavigation />
    </div>`})},w={name:`Test: Renders Registry items and executes on click`,render:()=>({components:{CmsNavigation:k},setup(){let{navigationSelected:e,resetNavigation:t}=d();return t(),e.value=`story-dashboard`,_(t=>{e.value=t}),{navigationSelected:e}},template:`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto wiki-storybook-flex-column">
      <output data-testid="selected-section">{{ navigationSelected }}</output>
      <CmsNavigation />
    </div>`}),play:async({canvasElement:e})=>{let t=x(e);await v(t.getByText(`Dashboard`)).toBeInTheDocument(),await v(t.getByText(`Users`)).toBeInTheDocument(),await v(t.getByText(`Settings`)).toBeInTheDocument(),await y.click(t.getByText(`Users`)),await v(t.getByTestId(`selected-section`)).toHaveTextContent(`story-users`),await y.click(t.getByText(`Settings`)),await v(t.getByTestId(`selected-section`)).toHaveTextContent(`story-settings`)}},T={name:`Test: Toggles compact rail mode via useCmsNavigation`,render:()=>({components:{CmsNavigation:k},setup(){let{navigationSelected:e,navigationCompact:t,resetNavigation:m,toggleNavigationCompact:S}=d();return m(),e.value=`story-dashboard`,_(t=>{e.value=t}),{navigationCompact:t,toggleNavigationCompact:S}},template:`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto wiki-storybook-flex-column">
      <div class="wiki-storybook-flex-align-center">
        <button
          type="button"
          class="wiki-storybook-button"
          data-testid="toggle-compact"
          @click="toggleNavigationCompact"
        >
          Toggle compact
        </button>
        <output data-testid="compact-state">{{ navigationCompact }}</output>
      </div>
      <CmsNavigation />
    </div>`}),play:async({canvasElement:e})=>{let t=x(e),m=t.getByTestId(`toggle-compact`),S=t.getByTestId(`compact-state`);await v(S).toHaveTextContent(`false`),await y.click(m),await v(S).toHaveTextContent(`true`),await y.click(m),await v(S).toHaveTextContent(`false`)}},E={name:`Test: Opens mobile drawer and closes it on item click`,render:()=>({components:{CmsNavigation:k},setup(){let{navigationSelected:e,navigationOpen:t,resetNavigation:m,toggleNavigationOpen:S}=d();return m(),e.value=`story-dashboard`,_(t=>{e.value=t}),{navigationOpen:t,toggleNavigationOpen:S}},template:`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto wiki-storybook-flex-column">
      <div class="wiki-storybook-flex-align-center">
        <button
          type="button"
          class="wiki-storybook-button"
          data-testid="toggle-open"
          @click="toggleNavigationOpen"
        >
          Toggle drawer
        </button>
        <output data-testid="open-state">{{ navigationOpen }}</output>
      </div>
      <CmsNavigation />
    </div>`}),play:async({canvasElement:e})=>{let t=x(e),m=t.getByTestId(`toggle-open`),S=t.getByTestId(`open-state`);await v(S).toHaveTextContent(`false`),await y.click(m),await v(S).toHaveTextContent(`true`),await y.click(t.getByText(`Users`)),await v(S).toHaveTextContent(`false`)}},D={name:`Test: Updates list reactively when Registry entries change`,render:()=>({components:{CmsNavigation:k},setup(){let{navigationSelected:e,resetNavigation:t}=d();return t(),e.value=`story-dashboard`,_(t=>{e.value=t}),{addAnalytics:()=>{m.add({id:`story-analytics`,group:f.top,priority:90,data:{label:`Analytics`,icon:`analytics`}})},removeAnalytics:()=>{m.remove(`story-analytics`)}}},template:`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto wiki-storybook-flex-column">
      <div class="wiki-storybook-flex">
        <button
          type="button"
          class="wiki-storybook-button"
          data-testid="add-analytics"
          @click="addAnalytics"
        >
          Add Analytics
        </button>
        <button
          type="button"
          class="wiki-storybook-button"
          data-testid="remove-analytics"
          @click="removeAnalytics"
        >
          Remove Analytics
        </button>
      </div>
      <CmsNavigation />
    </div>`}),play:async({canvasElement:e})=>{let t=x(e);await v(t.queryByText(`Analytics`)).not.toBeInTheDocument(),await y.click(t.getByTestId(`add-analytics`)),await i(async()=>{await v(t.getByText(`Analytics`)).toBeInTheDocument()}),await y.click(t.getByTestId(`remove-analytics`)),await i(async()=>{await v(t.queryByText(`Analytics`)).not.toBeInTheDocument()})}},O=[`Component`,`TestSelectAndExecute`,`TestCompactMode`,`TestMobileDrawerOpenAndClose`,`TestDynamicRegistryUpdates`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { CmsNavigation },
    setup() {
      const { navigationSelected, resetNavigation } = useCmsNavigation()
      resetNavigation()
      navigationSelected.value = 'story-dashboard'
      seedStoryNavigation((id) => {
        navigationSelected.value = id
      })

      return {}
    },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsNavigation />
    </div>\`
  })
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Test: Renders Registry items and executes on click',
  render: () => ({
    components: { CmsNavigation },
    setup() {
      const { navigationSelected, resetNavigation } = useCmsNavigation()
      resetNavigation()
      navigationSelected.value = 'story-dashboard'
      seedStoryNavigation((id) => {
        navigationSelected.value = id
      })

      return { navigationSelected }
    },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto wiki-storybook-flex-column">
      <output data-testid="selected-section">{{ navigationSelected }}</output>
      <CmsNavigation />
    </div>\`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByText('Dashboard')).toBeInTheDocument()
    await expect(canvas.getByText('Users')).toBeInTheDocument()
    await expect(canvas.getByText('Settings')).toBeInTheDocument()

    await userEvent.click(canvas.getByText('Users'))
    await expect(canvas.getByTestId('selected-section')).toHaveTextContent('story-users')

    await userEvent.click(canvas.getByText('Settings'))
    await expect(canvas.getByTestId('selected-section')).toHaveTextContent('story-settings')
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Test: Toggles compact rail mode via useCmsNavigation',
  render: () => ({
    components: { CmsNavigation },
    setup() {
      const {
        navigationSelected,
        navigationCompact,
        resetNavigation,
        toggleNavigationCompact
      } = useCmsNavigation()

      resetNavigation()
      navigationSelected.value = 'story-dashboard'
      seedStoryNavigation((id) => {
        navigationSelected.value = id
      })

      return { navigationCompact, toggleNavigationCompact }
    },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto wiki-storybook-flex-column">
      <div class="wiki-storybook-flex-align-center">
        <button
          type="button"
          class="wiki-storybook-button"
          data-testid="toggle-compact"
          @click="toggleNavigationCompact"
        >
          Toggle compact
        </button>
        <output data-testid="compact-state">{{ navigationCompact }}</output>
      </div>
      <CmsNavigation />
    </div>\`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const button = canvas.getByTestId('toggle-compact')
    const state = canvas.getByTestId('compact-state')

    await expect(state).toHaveTextContent('false')

    await userEvent.click(button)
    await expect(state).toHaveTextContent('true')

    await userEvent.click(button)
    await expect(state).toHaveTextContent('false')
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Test: Opens mobile drawer and closes it on item click',
  render: () => ({
    components: { CmsNavigation },
    setup() {
      const {
        navigationSelected,
        navigationOpen,
        resetNavigation,
        toggleNavigationOpen
      } = useCmsNavigation()

      resetNavigation()
      navigationSelected.value = 'story-dashboard'
      seedStoryNavigation((id) => {
        navigationSelected.value = id
      })

      return { navigationOpen, toggleNavigationOpen }
    },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto wiki-storybook-flex-column">
      <div class="wiki-storybook-flex-align-center">
        <button
          type="button"
          class="wiki-storybook-button"
          data-testid="toggle-open"
          @click="toggleNavigationOpen"
        >
          Toggle drawer
        </button>
        <output data-testid="open-state">{{ navigationOpen }}</output>
      </div>
      <CmsNavigation />
    </div>\`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const button = canvas.getByTestId('toggle-open')
    const state = canvas.getByTestId('open-state')

    await expect(state).toHaveTextContent('false')

    await userEvent.click(button)
    await expect(state).toHaveTextContent('true')

    await userEvent.click(canvas.getByText('Users'))
    await expect(state).toHaveTextContent('false')
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Test: Updates list reactively when Registry entries change',
  render: () => ({
    components: { CmsNavigation },
    setup() {
      const { navigationSelected, resetNavigation } = useCmsNavigation()
      resetNavigation()
      navigationSelected.value = 'story-dashboard'
      seedStoryNavigation((id) => {
        navigationSelected.value = id
      })

      const addAnalytics = (): void => {
        Registry.add({
          id: 'story-analytics',
          group: CmsNavigationGroup.top,
          priority: 90,
          data: { label: 'Analytics', icon: 'analytics' }
        })
      }

      const removeAnalytics = (): void => {
        Registry.remove('story-analytics')
      }

      return { addAnalytics, removeAnalytics }
    },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto wiki-storybook-flex-column">
      <div class="wiki-storybook-flex">
        <button
          type="button"
          class="wiki-storybook-button"
          data-testid="add-analytics"
          @click="addAnalytics"
        >
          Add Analytics
        </button>
        <button
          type="button"
          class="wiki-storybook-button"
          data-testid="remove-analytics"
          @click="removeAnalytics"
        >
          Remove Analytics
        </button>
      </div>
      <CmsNavigation />
    </div>\`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.queryByText('Analytics')).not.toBeInTheDocument()

    await userEvent.click(canvas.getByTestId('add-analytics'))
    await waitFor(async () => {
      await expect(canvas.getByText('Analytics')).toBeInTheDocument()
    })

    await userEvent.click(canvas.getByTestId('remove-analytics'))
    await waitFor(async () => {
      await expect(canvas.queryByText('Analytics')).not.toBeInTheDocument()
    })
  }
}`,...D.parameters?.docs?.source}}}})))()}export{C as n,p as r,g as t};