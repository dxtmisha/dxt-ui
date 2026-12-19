import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{A as n,En as r,Rn as i,Tn as a,bn as o,f as s,gn as c,mn as l,s as u,vn as d,vr as f,y as p,yr as m}from"./iframe-DVSrIVEG.js";import{t as h}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{n as g,t as _}from"./AriaStaticInclude-D7s6W4Gc-Cjrwkz9r.js";import{d as v,f as y,n as b,o as x,s as S,t as C}from"./wiki-DjMatuzr.js";var w,T,E;function D(){return(D=e((()=>{s(),_(),l(),w=class extends p{constructorItems={};get aria(){return g.role(`separator`)}},T=class extends u{item;constructor(e,t,n,r=w){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}initExpose(){return{}}initClasses(){return{main:{}}}initStyles(){return{}}initRender(){return o(`div`,r(this.item.aria,this.getAttrs(),{ref:this.element,class:this.classes?.value.main,style:this.styles?.value}))}},E={}})))()}var O,k;function A(){return(A=e((()=>{D(),O={size:[`sm`,`md`,`lg`],margin:[`sm`,`md`,`lg`,`none`]},k={...E,size:`sm`,margin:`none`}})))()}var j;function M(){return(M=e((()=>{l(),s(),D(),A(),j=d({name:`D1Divider`,inheritAttrs:!1,__name:`D1Divider`,props:a({size:{},margin:{}},k),setup(e,{expose:t,emit:r}){let i=r,a=e,o=c(()=>({main:{"d1-divider":!0,[`d1-divider--size--${a.size}`]:n(O.size,a.size),[`d1-divider--margin--${a.margin}`]:n(O.margin,a.margin)}})),s=c(()=>({})),l=new T(`d1.divider`,a,{emits:i,classes:o,styles:s}),u=l.render();return t(l.expose()),u}})})))()}var N;function P(){return(P=e((()=>{M(),N=j})))()}var F,I,L,R;function z(){return(z=e((()=>{C(),A(),F=[{name:`margin`,type:`string`,option:[`sm`,`md`,`lg`,`none`]},{name:`size`,type:`string`,option:[`sm`,`md`,`lg`]}],I=[],L=[],R={component:`Divider`,props:F,slots:I,events:L,defaults:k,wikiDesign:b}})))()}var B;function V(){return(V=e((()=>{y(),x(),z(),B=new v(R.component,R.props,R.defaults,R.wikiDesign,S,h)})))()}var H=t({Divider:()=>q,DividerBasic:()=>J,DividerTestSemanticsAndAttrs:()=>Y,__namedExportsOrder:()=>X,default:()=>K}),U,W,G,K,q,J,Y,X;function Z(){return(Z=e((()=>{f(),P(),V(),l(),m(),{expect:U,within:W,userEvent:G}=__STORYBOOK_MODULE_TEST__,K={title:`Ui/Divider`,component:N,parameters:{design:`d1`,docs:{description:{component:B.getDescription()}}},argTypes:B.getWiki(),args:B.getValues()},q={render:e=>({components:{D1Divider:N},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
      <div>Top content block</div>
      <D1Divider v-bind="args"/>
      <div>Bottom content block</div>
    </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-divider`);await U(t).toBeInTheDocument(),await U(t).toHaveAttribute(`role`,`separator`)}},J={name:`Базовое разделение`,render:()=>({components:{D1Divider:N},template:`
        
        <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
          <div>Section A</div>
          <D1Divider data-testid="divider-basic"/>
          <div>Section B</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="divider-basic"]`);await U(t).toBeInTheDocument(),await U(t).toHaveClass(`d1-divider`),await U(t).toHaveAttribute(`role`,`separator`)}},Y={name:`Тест: Переопределение ARIA role, сквозные атрибуты и expose elementHtml`,render:()=>({components:{D1Divider:N},setup(){let e=i(null),t=i(`none`);return{dividerReference:e,inspectedTag:t,inspectDivider:()=>{let n=e.value?.elementHtml;t.value=n?n.tagName.toLowerCase():`undefined`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <D1Divider
              ref="dividerReference"
              aria-label="Content boundary"
              class="custom-divider-class"
              style="--divider-test: 1;"
              data-testid="divider-default-role"
            />
            <D1Divider
              role="presentation"
              data-testid="divider-presentation-role"
            />
          </div>
          <div class="wiki-storybook-flex-align-center">
            <button type="button" class="wiki-storybook-button" @click="inspectDivider">Inspect Divider</button>
            <span data-testid="divider-tag-output">{{ inspectedTag }}</span>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=W(e),r=e.querySelector(`[data-testid="divider-default-role"]`),i=e.querySelector(`[data-testid="divider-presentation-role"]`);await U(r).toHaveClass(`d1-divider`),await U(r).toHaveClass(`custom-divider-class`),await U(r).toHaveAttribute(`role`,`separator`),await U(r).toHaveAttribute(`aria-label`,`Content boundary`),U(r?.style.getPropertyValue(`--divider-test`).trim()).toBe(`1`),await U(i).toHaveClass(`d1-divider`),await U(i).toHaveAttribute(`role`,`presentation`),await t(`Inspect expose().elementHtml`,async()=>{await G.click(n.getByRole(`button`,{name:`Inspect Divider`})),await U(e.querySelector(`[data-testid="divider-tag-output"]`)).toHaveTextContent(`div`)})}},X=[`Divider`,`DividerBasic`,`DividerTestSemanticsAndAttrs`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Divider },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
      <div>Top content block</div>
      <D1Divider v-bind="args"/>
      <div>Bottom content block</div>
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const dividerElement = canvasElement.querySelector<HTMLElement>('.d1-divider')
    await expect(dividerElement).toBeInTheDocument()
    await expect(dividerElement).toHaveAttribute('role', 'separator')
  }
  // :story-main [!] System label / Системная метка
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Базовое разделение',
  render: () => ({
    components: { D1Divider },
    template: \`
        
        <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
          <div>Section A</div>
          <D1Divider data-testid="divider-basic"/>
          <div>Section B</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const dividerElement = canvasElement.querySelector<HTMLElement>('[data-testid="divider-basic"]')
    await expect(dividerElement).toBeInTheDocument()
    await expect(dividerElement).toHaveClass('d1-divider')
    await expect(dividerElement).toHaveAttribute('role', 'separator')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Переопределение ARIA role, сквозные атрибуты и expose elementHtml',
  render: () => ({
    components: { D1Divider },
    setup() {
      const dividerReference = ref<{ elementHtml?: HTMLElement } | null>(null)
      const inspectedTag = ref<string>('none')

      const inspectDivider = () => {
        const element = dividerReference.value?.elementHtml
        inspectedTag.value = element ? element.tagName.toLowerCase() : 'undefined'
      }

      return {
        dividerReference,
        inspectedTag,
        inspectDivider
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <D1Divider
              ref="dividerReference"
              aria-label="Content boundary"
              class="custom-divider-class"
              style="--divider-test: 1;"
              data-testid="divider-default-role"
            />
            <D1Divider
              role="presentation"
              data-testid="divider-presentation-role"
            />
          </div>
          <div class="wiki-storybook-flex-align-center">
            <button type="button" class="wiki-storybook-button" @click="inspectDivider">Inspect Divider</button>
            <span data-testid="divider-tag-output">{{ inspectedTag }}</span>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const defaultDivider = canvasElement.querySelector<HTMLElement>('[data-testid="divider-default-role"]')
    const decorativeDivider = canvasElement.querySelector<HTMLElement>('[data-testid="divider-presentation-role"]')

    await expect(defaultDivider).toHaveClass('d1-divider')
    await expect(defaultDivider).toHaveClass('custom-divider-class')
    await expect(defaultDivider).toHaveAttribute('role', 'separator')
    await expect(defaultDivider).toHaveAttribute('aria-label', 'Content boundary')
    expect(defaultDivider?.style.getPropertyValue('--divider-test').trim()).toBe('1')

    await expect(decorativeDivider).toHaveClass('d1-divider')
    await expect(decorativeDivider).toHaveAttribute('role', 'presentation')

    await step('Inspect expose().elementHtml', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Inspect Divider' }))
      await expect(canvasElement.querySelector('[data-testid="divider-tag-output"]')).toHaveTextContent('div')
    })
  }
}`,...Y.parameters?.docs?.source}}}})))()}export{B as a,Z as i,q as n,V as o,J as r,H as t};