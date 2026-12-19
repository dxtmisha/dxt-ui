import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{A as n,En as r,Tn as i,bn as a,f as o,gn as s,mn as c,s as l,vn as u,vr as d,y as f,yr as p}from"./iframe-DVSrIVEG.js";import{t as m}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{a as h,o as g}from"./D1Cell-C-ln5oKc.js";import{n as _,t as v}from"./Cell-WeBCFQIw.js";import{d as y,f as b,n as x,o as S,s as C,t as w}from"./wiki-DjMatuzr.js";var T,E,D;function O(){return(O=e((()=>{o(),h(),c(),T=class extends f{constructorItems={cell:{item:g,canCreate:()=>g.is(this.props,g.getCellSlots(this.slots)),parameters:()=>[this.props,this.naming,this.components,()=>({class:this.naming.getSubClass(`head`)}),this.slots]}};get tag(){return this.props.tag||`div`}},E=class extends l{item;constructor(e,t,n,r=T){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}renderHead=()=>this.item.callInstance(`cell`,e=>e.render(),[]);renderBody=()=>this.slots?.default?[a(`div`,this.getKeyClass(`body`),this.initSlot(`default`))]:[];initExpose(){return{}}initClasses(){return{main:{},body:this.naming.getSubClass(`body`)}}initStyles(){return{}}initRender(){let e=[...this.renderHead(),...this.renderBody()];return a(this.item.tag,r(this.getAttrs(),{ref:this.element,class:this.classes?.value.main,style:this.styles?.value}),e)}},D={tag:`div`}})))()}var k,A;function j(){return(j=e((()=>{O(),k={elevation:[`sm`,`md`,`lg`],palette:[`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`,`white`]},A={...D,elevation:`sm`}})))()}var M;function N(){return(N=e((()=>{c(),o(),O(),_(),j(),M=u({name:`D1Surface`,inheritAttrs:!1,__name:`D1Surface`,props:i({label:{},labelId:{},description:{},descriptionId:{},caption:{},captionDecorative:{type:Boolean},icon:{},selected:{type:Boolean},iconTurn:{type:Boolean},iconHide:{type:Boolean},iconDir:{type:Boolean},iconPalette:{type:Boolean},iconAttrs:{},iconTrailing:{},iconTrailingTurnOnly:{type:Boolean},iconTrailingDirOnly:{type:Boolean},iconTrailingPalette:{type:Boolean},cellAttrs:{},tag:{},primary:{type:Boolean},secondary:{type:Boolean},blur:{type:Boolean},elevation:{},palette:{}},A),setup(e,{expose:t,emit:r}){let i=r,a=e,o=s(()=>({main:{"d1-surface":!0,"d1-surface--primary":a.primary,"d1-surface--secondary":a.secondary,"d1-surface--blur":a.blur,[`d1-surface--elevation--${a.elevation}`]:n(k.elevation,a.elevation),[`d1-palette d1-palette--${a.palette}`]:n(k.palette,a.palette)}})),c=s(()=>({})),l=new E(`d1.surface`,a,{emits:i,classes:o,styles:c,components:{cell:v}}),u=l.render();return t(l.expose()),u}})})))()}var P;function F(){return(F=e((()=>{N(),P=M})))()}var I,L,R,z;function B(){return(B=e((()=>{w(),j(),I=[{name:`blur`,type:`boolean`},{name:`caption`,type:`string | number`},{name:`captionDecorative`,type:`boolean`},{name:`cellAttrs`,type:`ConstrBind<CellPropsBasic>`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`elevation`,type:`string`,option:[`sm`,`md`,`lg`]},{name:`icon`,type:`IconValue<IconPropsBasic>`},{name:`iconAttrs`,type:`ConstrBind<IconPropsBasic>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTrailing`,type:`IconValue<IconPropsBasic>`},{name:`iconTrailingDirOnly`,type:`boolean`},{name:`iconTrailingPalette`,type:`boolean`},{name:`iconTrailingTurnOnly`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`palette`,type:`string`,option:[`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`,`white`]},{name:`primary`,type:`boolean`},{name:`secondary`,type:`boolean`},{name:`selected`,type:`boolean`},{name:`tag`,type:`string`}],L=[{name:`body`,description:`Slot for the main body content / Слот для основного контента тела`,properties:[{name:`props`,type:`(CellClassesSub) | undefined`}]},{name:`caption`,description:`Caption slot/ Слот заголовка`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`default`,description:`Main content slot of the surface panel / Основной слот содержимого панели`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`label`,description:`Label slot content/ Содержимое слота метки`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`trailing`,description:`Slot for elements on the right / Слот для элементов справа`,properties:[{name:`props`,type:`(CellClassesSub) | undefined`}]}],R=[],z={component:`Surface`,props:I,slots:L,events:R,defaults:A,wikiDesign:x}})))()}var V;function H(){return(H=e((()=>{b(),S(),B(),V=new y(z.component,z.props,z.defaults,z.wikiDesign,C,m)})))()}var U=t({Surface:()=>q,SurfaceBasic:()=>J,SurfaceSlots:()=>Y,SurfaceTestPropsAndCellAttrs:()=>X,__namedExportsOrder:()=>Z,default:()=>K}),W,G,K,q,J,Y,X,Z;function Q(){return(Q=e((()=>{d(),F(),H(),p(),{expect:W,waitFor:G}=__STORYBOOK_MODULE_TEST__,K={title:`Ui/Surface`,component:P,parameters:{design:`d1`,docs:{description:{component:V.getDescription()}}},argTypes:V.getWiki(),args:V.getValues()},q={render:e=>({components:{D1Surface:P},setup:()=>({args:e}),template:`
      <D1Surface v-bind="args">
        <p>
          The Surface component provides a clean panel container with an optional Cell header and main content area.
        </p>
      </D1Surface>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-surface`);await W(t).toBeInTheDocument()}},J={name:`Базовая структура`,render:()=>({components:{D1Surface:P},template:`
        
        <D1Surface
          label="Account Settings"
          caption="Updated"
          description="Manage your personal details and security preferences."
          icon="settings"
          icon-trailing="chevron_right"
        >
          <p>Welcome to your profile overview. Here you can update your name, bio, and contact information.</p>
        </D1Surface>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-surface`);await W(t).toBeInTheDocument(),await W(t?.querySelector(`.d1-surface__head`)).toBeInTheDocument(),await W(t).toHaveTextContent(`Account Settings`),await W(t).toHaveTextContent(`Updated`),await W(t).toHaveTextContent(`Manage your personal details and security preferences.`),await W(t).toHaveTextContent(`Welcome to your profile overview.`)}},Y={name:`Использование слотов`,render:()=>({components:{D1Surface:P},template:`
        
        <D1Surface>
          <template #label>
            <span data-testid="surface-label-slot">Label slot</span>
          </template>
          <template #caption>
            <span data-testid="surface-caption-slot">Caption slot</span>
          </template>
          <template #description>
            <span data-testid="surface-description-slot">Description slot</span>
          </template>
          <template #trailing>
            <span data-testid="surface-trailing-slot">Trailing slot</span>
          </template>
          <template #body>
            <span data-testid="surface-cell-body-slot">Cell body slot</span>
          </template>
          <template #default>
            <div data-testid="surface-default-slot">Default content slot</div>
          </template>
        </D1Surface>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-surface`);await W(t?.querySelector(`[data-testid="surface-label-slot"]`)).toHaveTextContent(`Label slot`),await W(t?.querySelector(`[data-testid="surface-caption-slot"]`)).toHaveTextContent(`Caption slot`),await W(t?.querySelector(`[data-testid="surface-description-slot"]`)).toHaveTextContent(`Description slot`),await W(t?.querySelector(`[data-testid="surface-trailing-slot"]`)).toHaveTextContent(`Trailing slot`),await W(t?.querySelector(`[data-testid="surface-cell-body-slot"]`)).toHaveTextContent(`Cell body slot`),await W(t?.querySelector(`[data-testid="surface-default-slot"]`)).toHaveTextContent(`Default content slot`)}},X={name:`Тест: Семантический тег, свойства иконок, cellAttrs, числовой ноль и минимальный режим`,render:()=>({components:{D1Surface:P},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">section + icon props + cellAttrs + IDs</div>
            <D1Surface
              data-testid="surface-semantic"
              tag="section"
              label="Explicit IDs"
              label-id="wiki-surface-lbl-id"
              caption="(decorative)"
              caption-decorative
              description="Explicit description ID"
              description-id="wiki-surface-desc-id"
              :icon="{ icon: 'folder', iconActive: 'star' }"
              selected
              icon-turn
              icon-hide
              icon-dir
              icon-palette
              :icon-attrs="{ 'data-surface-icon': 'ok' }"
              icon-trailing="chevron_right"
              icon-trailing-turn-only
              icon-trailing-dir-only
              icon-trailing-palette
              :cell-attrs="{ class: 'wiki-custom-surface-cell', dynamic: true }"
            >
              <span>Body text</span>
            </D1Surface>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">minimal + numeric 0</div>
            <D1Surface data-testid="surface-minimal" class="wiki-custom-surface">
              <span>Only default content</span>
            </D1Surface>
            <D1Surface
              data-testid="surface-zero"
              :label="0"
              :caption="0"
              :description="0"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await G(()=>{let t=e.querySelector(`[data-testid="surface-semantic"]`);W(t?.tagName).toBe(`SECTION`),W(t?.querySelector(`#wiki-surface-lbl-id`)).toHaveTextContent(`Explicit IDs`),W(t?.querySelector(`#wiki-surface-desc-id`)).toHaveTextContent(`Explicit description ID`),W(t?.querySelector(`.d1-surface__head`)).toHaveClass(`wiki-custom-surface-cell`),W(t?.querySelector(`[data-surface-icon="ok"]`)).toBeInTheDocument();let n=e.querySelector(`[data-testid="surface-minimal"]`);W(n).toHaveClass(`wiki-custom-surface`),W(n?.querySelector(`.d1-surface__head`)).toBeNull(),W(n).toHaveTextContent(`Only default content`);let r=e.querySelector(`[data-testid="surface-zero"]`);W(r?.querySelector(`.d1-surface__head`)).toBeInTheDocument(),W(r).toHaveTextContent(`0`)})}},Z=[`Surface`,`SurfaceBasic`,`SurfaceSlots`,`SurfaceTestPropsAndCellAttrs`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Surface },
    setup: () => ({ args }),
    template: \`
      <D1Surface v-bind="args">
        <p>
          The Surface component provides a clean panel container with an optional Cell header and main content area.
        </p>
      </D1Surface>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-surface')
    await expect(component).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Базовая структура',
  render: () => ({
    components: { D1Surface },
    template: \`
        
        <D1Surface
          label="Account Settings"
          caption="Updated"
          description="Manage your personal details and security preferences."
          icon="settings"
          icon-trailing="chevron_right"
        >
          <p>Welcome to your profile overview. Here you can update your name, bio, and contact information.</p>
        </D1Surface>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-surface')
    await expect(component).toBeInTheDocument()
    await expect(component?.querySelector('.d1-surface__head')).toBeInTheDocument()
    await expect(component).toHaveTextContent('Account Settings')
    await expect(component).toHaveTextContent('Updated')
    await expect(component).toHaveTextContent('Manage your personal details and security preferences.')
    await expect(component).toHaveTextContent('Welcome to your profile overview.')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Использование слотов',
  render: () => ({
    components: { D1Surface },
    template: \`
        
        <D1Surface>
          <template #label>
            <span data-testid="surface-label-slot">Label slot</span>
          </template>
          <template #caption>
            <span data-testid="surface-caption-slot">Caption slot</span>
          </template>
          <template #description>
            <span data-testid="surface-description-slot">Description slot</span>
          </template>
          <template #trailing>
            <span data-testid="surface-trailing-slot">Trailing slot</span>
          </template>
          <template #body>
            <span data-testid="surface-cell-body-slot">Cell body slot</span>
          </template>
          <template #default>
            <div data-testid="surface-default-slot">Default content slot</div>
          </template>
        </D1Surface>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-surface')
    await expect(component?.querySelector('[data-testid="surface-label-slot"]')).toHaveTextContent('Label slot')
    await expect(component?.querySelector('[data-testid="surface-caption-slot"]')).toHaveTextContent('Caption slot')
    await expect(component?.querySelector('[data-testid="surface-description-slot"]')).toHaveTextContent('Description slot')
    await expect(component?.querySelector('[data-testid="surface-trailing-slot"]')).toHaveTextContent('Trailing slot')
    await expect(component?.querySelector('[data-testid="surface-cell-body-slot"]')).toHaveTextContent('Cell body slot')
    await expect(component?.querySelector('[data-testid="surface-default-slot"]')).toHaveTextContent('Default content slot')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Семантический тег, свойства иконок, cellAttrs, числовой ноль и минимальный режим',
  render: () => ({
    components: { D1Surface },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">section + icon props + cellAttrs + IDs</div>
            <D1Surface
              data-testid="surface-semantic"
              tag="section"
              label="Explicit IDs"
              label-id="wiki-surface-lbl-id"
              caption="(decorative)"
              caption-decorative
              description="Explicit description ID"
              description-id="wiki-surface-desc-id"
              :icon="{ icon: 'folder', iconActive: 'star' }"
              selected
              icon-turn
              icon-hide
              icon-dir
              icon-palette
              :icon-attrs="{ 'data-surface-icon': 'ok' }"
              icon-trailing="chevron_right"
              icon-trailing-turn-only
              icon-trailing-dir-only
              icon-trailing-palette
              :cell-attrs="{ class: 'wiki-custom-surface-cell', dynamic: true }"
            >
              <span>Body text</span>
            </D1Surface>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">minimal + numeric 0</div>
            <D1Surface data-testid="surface-minimal" class="wiki-custom-surface">
              <span>Only default content</span>
            </D1Surface>
            <D1Surface
              data-testid="surface-zero"
              :label="0"
              :caption="0"
              :description="0"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() => {
      const semantic = canvasElement.querySelector('[data-testid="surface-semantic"]')
      expect(semantic?.tagName).toBe('SECTION')
      expect(semantic?.querySelector('#wiki-surface-lbl-id')).toHaveTextContent('Explicit IDs')
      expect(semantic?.querySelector('#wiki-surface-desc-id')).toHaveTextContent('Explicit description ID')
      expect(semantic?.querySelector('.d1-surface__head')).toHaveClass('wiki-custom-surface-cell')
      expect(semantic?.querySelector('[data-surface-icon="ok"]')).toBeInTheDocument()

      const minimal = canvasElement.querySelector('[data-testid="surface-minimal"]')
      expect(minimal).toHaveClass('wiki-custom-surface')
      expect(minimal?.querySelector('.d1-surface__head')).toBeNull()
      expect(minimal).toHaveTextContent('Only default content')

      const zeroSurface = canvasElement.querySelector('[data-testid="surface-zero"]')
      expect(zeroSurface?.querySelector('.d1-surface__head')).toBeInTheDocument()
      expect(zeroSurface).toHaveTextContent('0')
    })
  }
}`,...X.parameters?.docs?.source}}}})))()}export{Q as a,Y as i,q as n,V as o,J as r,H as s,U as t};