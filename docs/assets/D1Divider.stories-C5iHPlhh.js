import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{O,Pr as _,V,Vn as a,Yn as x,b,dr as c,fr as l,i,or as v,rr as y,vi as p,yi as m}from"./iframe-BzIxgMt0.js";import{n as h}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{n as g,t}from"./AriaStaticInclude-BETaxNx0-CjxR1IYm.js";import{d,f,n as S,o,s,t as C}from"./wiki-B-HQl-Q9.js";var w,T,E;function D(){return(D=n((()=>{b(),t(),a(),w=class extends i{constructorItems={};get aria(){return g.role(`separator`)}},T=class extends O{item;constructor(n,r,O,_=w){super(n,r,O),this.item=this.createLogic(_)}initClasses(){return{main:{}}}initRender(){return v(`div`,l(this.item.aria,this.getAttrs(),this.getRootBindings()))}},E={}})))()}var e,k;function A(){return(A=n((()=>{D(),e={size:[`sm`,`md`,`lg`],margin:[`sm`,`md`,`lg`,`none`]},k={...E,size:`sm`,margin:`none`}})))()}var j;function M(){return(M=n((()=>{a(),b(),D(),A(),j=y({name:`D1Divider`,inheritAttrs:!1,__name:`D1Divider`,props:c({size:{},margin:{}},k),setup(n,{expose:r,emit:O}){let _=n,a=x(()=>({main:{"d1-divider":!0,[`d1-divider--size--${_.size}`]:V(e.size,_.size),[`d1-divider--margin--${_.margin}`]:V(e.margin,_.margin)}})),b=x(()=>({})),c=new T(`d1.divider`,_,{emits:O,classes:a,styles:b}),l=c.render();return r(c.expose()),l}})})))()}var N;function P(){return(P=n((()=>{M(),N=j})))()}var F,I,L,R;function z(){return(z=n((()=>{C(),A(),F=[{name:`margin`,type:`string`,option:[`sm`,`md`,`lg`,`none`]},{name:`size`,type:`string`,option:[`sm`,`md`,`lg`]}],I=[],L=[],R={component:`Divider`,props:F,slots:I,events:L,defaults:k,wikiDesign:S}})))()}var B;function u(){return(u=n((()=>{f(),o(),z(),B=new d(R.component,R.props,R.defaults,R.wikiDesign,s,h)})))()}var H=r({Divider:()=>q,DividerTestSemanticsAndAttrs:()=>J,__namedExportsOrder:()=>Y,default:()=>K}),U,W,G,K,q,J,Y;function X(){return(X=n((()=>{p(),P(),u(),a(),m(),{expect:U,within:W,userEvent:G}=__STORYBOOK_MODULE_TEST__,K={title:`Ui/Divider`,component:N,parameters:{design:`d1`,docs:{description:{component:B.getDescription()}}},argTypes:B.getWiki(),args:B.getValues()},q={render:n=>({components:{D1Divider:N},setup:()=>({args:n}),template:`
      <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
      <div>Top content block</div>
      <D1Divider v-bind="args"/>
      <div>Bottom content block</div>
    </div>
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-divider`);await U(r).toBeInTheDocument(),await U(r).toHaveAttribute(`role`,`separator`)}},J={name:`Тест: Переопределение ARIA role, сквозные атрибуты и expose elementHtml`,render:()=>({components:{D1Divider:N},setup(){let n=_(null),r=_(`none`);return{dividerReference:n,inspectedTag:r,inspectDivider:()=>{let O=n.value?.elementHtml;r.value=O?O.tagName.toLowerCase():`undefined`}}},template:`
        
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
      
    `}),play:async({canvasElement:n,step:r})=>{let O=W(n),_=n.querySelector(`[data-testid="divider-default-role"]`),V=n.querySelector(`[data-testid="divider-presentation-role"]`);await U(_).toHaveClass(`d1-divider`),await U(_).toHaveClass(`custom-divider-class`),await U(_).toHaveAttribute(`role`,`separator`),await U(_).toHaveAttribute(`aria-label`,`Content boundary`),U(_?.style.getPropertyValue(`--divider-test`).trim()).toBe(`1`),await U(V).toHaveClass(`d1-divider`),await U(V).toHaveAttribute(`role`,`presentation`),await r(`Inspect expose().elementHtml`,async()=>{await G.click(O.getByRole(`button`,{name:`Inspect Divider`})),await U(n.querySelector(`[data-testid="divider-tag-output"]`)).toHaveTextContent(`div`)})}},Y=[`Divider`,`DividerTestSemanticsAndAttrs`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}}})))()}export{u as a,B as i,q as n,X as r,H as t};