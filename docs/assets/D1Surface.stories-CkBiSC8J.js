import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{V,Vn as p,Yn as i,b,bi as a,dr as s,rr as c,yi as v}from"./iframe-DcaNqZNv.js";import{n as u}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{n as g,r as _,t}from"./surface-CkygMxHs.js";import{n as m,t as h}from"./Cell-B9jVcjMh.js";import{d,f,l,n as y,o,t as x}from"./wiki-_4Is9OVk.js";var S,C;function w(){return(w=n((()=>{t(),S={elevation:[`sm`,`md`,`lg`],palette:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},C={..._,elevation:`sm`}})))()}var T;function E(){return(E=n((()=>{p(),b(),t(),m(),w(),T=c({name:`D1Surface`,inheritAttrs:!1,__name:`D1Surface`,props:s({label:{},labelId:{},description:{},descriptionId:{},caption:{},captionDecorative:{type:Boolean},icon:{},selected:{type:Boolean},iconTurn:{type:Boolean},iconHide:{type:Boolean},iconDir:{type:Boolean},iconPalette:{type:Boolean},iconAttrs:{},iconTrailing:{},iconTrailingTurnOnly:{type:Boolean},iconTrailingDirOnly:{type:Boolean},iconTrailingPalette:{type:Boolean},cellAttrs:{},tag:{},primary:{type:Boolean},secondary:{type:Boolean},inverse:{type:Boolean},blur:{type:Boolean},elevation:{},palette:{}},C),setup(n,{expose:r,emit:p}){let b=n,a=i(()=>({main:{"d1-surface":!0,"d1-surface--primary":b.primary,"d1-surface--secondary":b.secondary,"d1-surface--inverse":b.inverse,"d1-surface--blur":b.blur,[`d1-surface--elevation--${b.elevation}`]:V(S.elevation,b.elevation),[`d1-palette d1-palette--${b.palette}`]:V(S.palette,b.palette)}})),s=i(()=>({})),c=new g(`d1.surface`,b,{emits:p,classes:a,styles:s,components:{cell:h}}),v=c.render();return r(c.expose()),v}})})))()}var D;function O(){return(O=n((()=>{E(),D=T})))()}var k,A,j,M;function N(){return(N=n((()=>{x(),w(),k=[{name:`blur`,type:`boolean`},{name:`caption`,type:`string | number`},{name:`captionDecorative`,type:`boolean`},{name:`cellAttrs`,type:`ConstrBind<CellPropsBasic>`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`elevation`,type:`string`,option:[`sm`,`md`,`lg`]},{name:`icon`,type:`IconValue<IconPropsBasic>`},{name:`iconAttrs`,type:`ConstrBind<IconPropsBasic>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTrailing`,type:`IconValue<IconPropsBasic>`},{name:`iconTrailingDirOnly`,type:`boolean`},{name:`iconTrailingPalette`,type:`boolean`},{name:`iconTrailingTurnOnly`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`inverse`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`primary`,type:`boolean`},{name:`secondary`,type:`boolean`},{name:`selected`,type:`boolean`},{name:`tag`,type:`string`}],A=[{name:`body`,description:`Slot for the main body content / Слот для основного контента тела`,properties:[{name:`props`,type:`(CellClassesSub) | undefined`}]},{name:`caption`,description:`Caption slot/ Слот заголовка`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`default`,description:`Main content slot of the surface panel / Основной слот содержимого панели`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`label`,description:`Label slot content/ Содержимое слота метки`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`leading`,description:`Slot for elements on the left / Слот для элементов слева`,properties:[{name:`props`,type:`(CellClassesSub) | undefined`}]},{name:`trailing`,description:`Slot for elements on the right / Слот для элементов справа`,properties:[{name:`props`,type:`(CellClassesSub) | undefined`}]}],j=[],M={component:`Surface`,props:k,slots:A,events:j,defaults:C,wikiDesign:y}})))()}var P;function F(){return(F=n((()=>{f(),o(),N(),P=new d(M.component,M.props,M.defaults,M.wikiDesign,l,u)})))()}var I=r({Surface:()=>B,SurfaceInverse:()=>H,SurfaceSlots:()=>e,SurfaceTestPropsAndCellAttrs:()=>U,__namedExportsOrder:()=>W,default:()=>z}),L,R,z,B,e,H,U,W;function G(){return(G=n((()=>{v(),O(),F(),a(),{expect:L,waitFor:R}=__STORYBOOK_MODULE_TEST__,z={title:`Ui/Surface`,component:D,parameters:{design:`d1`,docs:{description:{component:P.getDescription()}}},argTypes:P.getWiki(),args:P.getValues()},B={render:n=>({components:{D1Surface:D},setup:()=>({args:n}),template:`
      <D1Surface v-bind="args">
        <p>
          The Surface component provides a clean panel container with an optional Cell header and main content area.
        </p>
      </D1Surface>
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-surface`);await L(r).toBeInTheDocument()}},e={name:`Использование слотов`,render:()=>({components:{D1Surface:D},template:`
        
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
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-surface`);await L(r?.querySelector(`[data-testid="surface-label-slot"]`)).toHaveTextContent(`Label slot`),await L(r?.querySelector(`[data-testid="surface-caption-slot"]`)).toHaveTextContent(`Caption slot`),await L(r?.querySelector(`[data-testid="surface-description-slot"]`)).toHaveTextContent(`Description slot`),await L(r?.querySelector(`[data-testid="surface-trailing-slot"]`)).toHaveTextContent(`Trailing slot`),await L(r?.querySelector(`[data-testid="surface-cell-body-slot"]`)).toHaveTextContent(`Cell body slot`),await L(r?.querySelector(`[data-testid="surface-default-slot"]`)).toHaveTextContent(`Default content slot`)}},H={name:`Инверсия`,render:()=>({components:{D1Surface:D},template:`
        
        <D1Surface inverse blur>
          <p>Inverse surface</p>
        </D1Surface>
      
    `})},U={name:`Тест: Семантический тег, свойства иконок, cellAttrs, числовой ноль и минимальный режим`,render:()=>({components:{D1Surface:D},template:`
        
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
      
    `}),play:async({canvasElement:n})=>{await R(()=>{let r=n.querySelector(`[data-testid="surface-semantic"]`);L(r?.tagName).toBe(`SECTION`),L(r?.querySelector(`#wiki-surface-lbl-id`)).toHaveTextContent(`Explicit IDs`),L(r?.querySelector(`#wiki-surface-desc-id`)).toHaveTextContent(`Explicit description ID`),L(r?.querySelector(`.d1-surface__head`)).toHaveClass(`wiki-custom-surface-cell`),L(r?.querySelector(`[data-surface-icon="ok"]`)).toBeInTheDocument();let V=n.querySelector(`[data-testid="surface-minimal"]`);L(V).toHaveClass(`wiki-custom-surface`),L(V?.querySelector(`.d1-surface__head`)).toBeNull(),L(V).toHaveTextContent(`Only default content`);let p=n.querySelector(`[data-testid="surface-zero"]`);L(p?.querySelector(`.d1-surface__head`)).toBeInTheDocument(),L(p).toHaveTextContent(`0`)})}},W=[`Surface`,`SurfaceSlots`,`SurfaceInverse`,`SurfaceTestPropsAndCellAttrs`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source}}},e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
}`,...e.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Инверсия',
  render: () => ({
    components: { D1Surface },
    template: \`
        
        <D1Surface inverse blur>
          <p>Inverse surface</p>
        </D1Surface>
      
    \`
  })
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source}}}})))()}export{G as a,e as i,B as n,P as o,H as r,F as s,I as t};