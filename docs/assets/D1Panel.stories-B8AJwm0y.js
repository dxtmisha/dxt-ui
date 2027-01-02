import{n as e,r}from"./rolldown-runtime-Dxh6kD9_.js";import{O,V,Vn as u,Yn as a,b,bi as s,dr as c,fr as _,i,or as h,rr as g,yi as p}from"./iframe-DcaNqZNv.js";import{n}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as v,o,t}from"./wiki-_4Is9OVk.js";var x,S,C;function w(){return(w=e((()=>{b(),u(),x=class extends i{constructorItems={};get tag(){return this.props.tag?.trim()||`div`}},S=class extends O{item;constructor(e,r,O,V=x){super(e,r,O),this.item=this.createLogic(V)}initClasses(){return{main:{}}}initRender(){return h(this.item.tag,_(this.getAttrs(),this.getRootBindings()),this.initSlot(`default`))}},C={tag:`div`}})))()}var T,E;function D(){return(D=e((()=>{w(),T={padding:[`sm`,`md`,`lg`,`ySm`,`yMd`,`yLg`,`none`]},E={...C,padding:`md`}})))()}var m;function k(){return(k=e((()=>{u(),b(),w(),D(),m=g({name:`D1Panel`,inheritAttrs:!1,__name:`D1Panel`,props:c({tag:{},divider:{type:Boolean},padding:{},paddingByIndent:{type:Boolean}},E),setup(e,{expose:r,emit:O}){let u=e,b=a(()=>({main:{"d1-panel":!0,"d1-panel--divider":u.divider,[`d1-panel--padding--${u.padding}`]:V(T.padding,u.padding),"d1-panel--paddingByIndent":u.paddingByIndent}})),s=a(()=>({})),c=new S(`d1.panel`,u,{emits:O,classes:b,styles:s}),_=c.render();return r(c.expose()),_}})})))()}var A;function j(){return(j=e((()=>{k(),A=m})))()}var M,N,P,F;function I(){return(I=e((()=>{t(),D(),M=[{name:`divider`,type:`boolean`},{name:`padding`,type:`string`,option:[`sm`,`md`,`lg`,`ySm`,`yMd`,`yLg`,`none`]},{name:`paddingByIndent`,type:`boolean`},{name:`tag`,type:`string`}],N=[{name:`default`,description:`Main content slot of the panel / Основной слот содержимого панели`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]}],P=[],F={component:`Panel`,props:M,slots:N,events:P,defaults:E,wikiDesign:v}})))()}var L;function R(){return(R=e((()=>{f(),o(),I(),L=new d(F.component,F.props,F.defaults,F.wikiDesign,l,n)})))()}var z=r({Panel:()=>H,PanelDivider:()=>U,PanelTestTagAndSlot:()=>W,__namedExportsOrder:()=>G,default:()=>y}),B,y,H,U,W,G;function K(){return(K=e((()=>{p(),j(),R(),s(),{expect:B}=__STORYBOOK_MODULE_TEST__,y={title:`Ui/Panel`,component:A,parameters:{design:`d1`,docs:{description:{component:L.getDescription()}}},argTypes:L.getWiki(),args:L.getValues()},H={render:e=>({components:{D1Panel:A},setup:()=>({args:e}),template:`
      <D1Panel v-bind="args">
      <span>Panel content</span>
    </D1Panel>
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.d1-panel`);await B(r).toBeInTheDocument(),await B(r?.tagName).toBe(`DIV`),await B(r).not.toHaveClass(`d1-panel--divider`),await B(r).toHaveTextContent(`Panel content`)}},U={name:`Разделитель`,render:()=>({components:{D1Panel:A},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Panel divider>
            <span>Toolbar</span>
          </D1Panel>
          <D1Panel divider>
            <span>Filters</span>
          </D1Panel>
          <D1Panel>
            <span>Content</span>
          </D1Panel>
        </div>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelectorAll(`.d1-panel`);await B(r.length).toBe(3),await B(r[0]).toHaveClass(`d1-panel--divider`),await B(r[1]).toHaveClass(`d1-panel--divider`),await B(r[2]).not.toHaveClass(`d1-panel--divider`)}},W={name:`Тест: Корневой тег, комбинации divider, слияние атрибутов и слот`,render:()=>({components:{D1Panel:A},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">header + divider=false + attrs</div>
            <D1Panel
              tag="header"
              :divider="false"
              aria-label="Toolbar"
              class="custom-panel-class"
              style="min-height: 24px;"
              data-testid="panel-header"
            >
              <button type="button" class="wiki-storybook-button">First</button>
              <button type="button" class="wiki-storybook-button">Second</button>
            </D1Panel>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">section + divider</div>
            <D1Panel tag="section" divider data-testid="panel-section-divider">
              <span>Section content</span>
            </D1Panel>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">empty tag</div>
            <D1Panel tag="" data-testid="panel-empty-tag">
              <span>Empty tag fallback</span>
            </D1Panel>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">blank tag</div>
            <D1Panel tag="   " data-testid="panel-blank-tag">
              <span>Blank tag fallback</span>
            </D1Panel>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">trimmed footer + divider</div>
            <D1Panel tag=" footer " divider data-testid="panel-trimmed-tag">
              <span>Trimmed footer</span>
            </D1Panel>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">empty slot</div>
            <D1Panel data-testid="panel-empty-slot"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`[data-testid="panel-header"]`);await B(r?.tagName).toBe(`HEADER`),await B(r?.children.length).toBe(2),await B(r).toHaveAttribute(`aria-label`,`Toolbar`),await B(r).toHaveClass(`d1-panel`),await B(r).toHaveClass(`custom-panel-class`),await B(r?.style.minHeight).toBe(`24px`),await B(r).not.toHaveClass(`d1-panel--divider`);let O=e.querySelector(`[data-testid="panel-section-divider"]`);await B(O?.tagName).toBe(`SECTION`),await B(O).toHaveClass(`d1-panel--divider`),await B(O).toHaveTextContent(`Section content`);let V=e.querySelector(`[data-testid="panel-empty-tag"]`);await B(V?.tagName).toBe(`DIV`),await B(V).not.toHaveClass(`d1-panel--divider`);let u=e.querySelector(`[data-testid="panel-blank-tag"]`);await B(u?.tagName).toBe(`DIV`),await B(u).not.toHaveClass(`d1-panel--divider`);let a=e.querySelector(`[data-testid="panel-trimmed-tag"]`);await B(a?.tagName).toBe(`FOOTER`),await B(a).toHaveClass(`d1-panel--divider`);let b=e.querySelector(`[data-testid="panel-empty-slot"]`);await B(b?.tagName).toBe(`DIV`),await B(b?.textContent?.trim()).toBe(``)}},G=[`Panel`,`PanelDivider`,`PanelTestTagAndSlot`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Panel },
    setup: () => ({ args }),
    template: \`
      <D1Panel v-bind="args">
      <span>Panel content</span>
    </D1Panel>
    \`
  }),
  play: async ({ canvasElement }) => {
    const panel = canvasElement.querySelector<HTMLElement>('.d1-panel')
    await expect(panel).toBeInTheDocument()
    await expect(panel?.tagName).toBe('DIV')
    await expect(panel).not.toHaveClass('d1-panel--divider')
    await expect(panel).toHaveTextContent('Panel content')
  }
  // :story-main [!] System label / Системная метка
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Разделитель',
  render: () => ({
    components: { D1Panel },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Panel divider>
            <span>Toolbar</span>
          </D1Panel>
          <D1Panel divider>
            <span>Filters</span>
          </D1Panel>
          <D1Panel>
            <span>Content</span>
          </D1Panel>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const panels = canvasElement.querySelectorAll('.d1-panel')
    await expect(panels.length).toBe(3)
    await expect(panels[0]).toHaveClass('d1-panel--divider')
    await expect(panels[1]).toHaveClass('d1-panel--divider')
    await expect(panels[2]).not.toHaveClass('d1-panel--divider')
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Корневой тег, комбинации divider, слияние атрибутов и слот',
  render: () => ({
    components: { D1Panel },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">header + divider=false + attrs</div>
            <D1Panel
              tag="header"
              :divider="false"
              aria-label="Toolbar"
              class="custom-panel-class"
              style="min-height: 24px;"
              data-testid="panel-header"
            >
              <button type="button" class="wiki-storybook-button">First</button>
              <button type="button" class="wiki-storybook-button">Second</button>
            </D1Panel>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">section + divider</div>
            <D1Panel tag="section" divider data-testid="panel-section-divider">
              <span>Section content</span>
            </D1Panel>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">empty tag</div>
            <D1Panel tag="" data-testid="panel-empty-tag">
              <span>Empty tag fallback</span>
            </D1Panel>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">blank tag</div>
            <D1Panel tag="   " data-testid="panel-blank-tag">
              <span>Blank tag fallback</span>
            </D1Panel>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">trimmed footer + divider</div>
            <D1Panel tag=" footer " divider data-testid="panel-trimmed-tag">
              <span>Trimmed footer</span>
            </D1Panel>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">empty slot</div>
            <D1Panel data-testid="panel-empty-slot"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const headerPanel = canvasElement.querySelector<HTMLElement>('[data-testid="panel-header"]')
    await expect(headerPanel?.tagName).toBe('HEADER')
    await expect(headerPanel?.children.length).toBe(2)
    await expect(headerPanel).toHaveAttribute('aria-label', 'Toolbar')
    await expect(headerPanel).toHaveClass('d1-panel')
    await expect(headerPanel).toHaveClass('custom-panel-class')
    await expect(headerPanel?.style.minHeight).toBe('24px')
    await expect(headerPanel).not.toHaveClass('d1-panel--divider')

    const sectionPanel = canvasElement.querySelector<HTMLElement>('[data-testid="panel-section-divider"]')
    await expect(sectionPanel?.tagName).toBe('SECTION')
    await expect(sectionPanel).toHaveClass('d1-panel--divider')
    await expect(sectionPanel).toHaveTextContent('Section content')

    const emptyTagPanel = canvasElement.querySelector<HTMLElement>('[data-testid="panel-empty-tag"]')
    await expect(emptyTagPanel?.tagName).toBe('DIV')
    await expect(emptyTagPanel).not.toHaveClass('d1-panel--divider')

    const blankTagPanel = canvasElement.querySelector<HTMLElement>('[data-testid="panel-blank-tag"]')
    await expect(blankTagPanel?.tagName).toBe('DIV')
    await expect(blankTagPanel).not.toHaveClass('d1-panel--divider')

    const trimmedTagPanel = canvasElement.querySelector<HTMLElement>('[data-testid="panel-trimmed-tag"]')
    await expect(trimmedTagPanel?.tagName).toBe('FOOTER')
    await expect(trimmedTagPanel).toHaveClass('d1-panel--divider')

    const emptySlotPanel = canvasElement.querySelector<HTMLElement>('[data-testid="panel-empty-slot"]')
    await expect(emptySlotPanel?.tagName).toBe('DIV')
    await expect(emptySlotPanel?.textContent?.trim()).toBe('')
  }
}`,...W.parameters?.docs?.source}}}})))()}export{L as a,K as i,H as n,R as o,U as r,z as t};