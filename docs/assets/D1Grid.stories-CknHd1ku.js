import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{O,Pr as r,V,Vn as a,Yn as s,b,bi as c,dr as v,fr as u,i,or as _,rr as p,yi as m}from"./iframe-DcaNqZNv.js";import{n}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as y,o,t as x}from"./wiki-_4Is9OVk.js";var S,C,w;function T(){return(T=e((()=>{b(),a(),S=class extends i{constructorItems={}},C={},w=class extends O{item;constructor(e,t,O,r=S){super(e,t,O),this.item=this.createLogic(r)}initClasses(){return{main:{}}}initRender(){return _(`div`,u(this.getAttrs(),this.getRootBindings()),this.initSlot(`default`))}}})))()}var E,D;function h(){return(h=e((()=>{T(),E={align:[`center`,`top`,`bottom`,`stretch`,`baseline`,`start`,`end`]},D={...C}})))()}var k;function A(){return(A=e((()=>{a(),b(),T(),h(),k=p({name:`D1Grid`,inheritAttrs:!1,__name:`D1Grid`,props:v({align:{}},D),setup(e,{expose:t,emit:O}){let r=e,a=s(()=>({main:{"d1-grid":!0,[`d1-grid--align--${r.align}`]:V(E.align,r.align)}})),b=s(()=>({})),c=new w(`d1.grid`,r,{emits:O,classes:a,styles:b}),v=c.render();return t(c.expose()),v}})})))()}var j;function M(){return(M=e((()=>{A(),j=k})))()}var N,P,F,I;function L(){return(L=e((()=>{x(),h(),N=[{name:`align`,type:`string`,option:[`center`,`top`,`bottom`,`stretch`,`baseline`,`start`,`end`]}],P=[{name:`default`,description:`Slot for default grid content / Слот для основного содержимого сетки`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]}],F=[],I={component:`Grid`,props:N,slots:P,events:F,defaults:D,wikiDesign:y}})))()}var R;function z(){return(z=e((()=>{f(),o(),L(),R=new d(I.component,I.props,I.defaults,I.wikiDesign,l,n)})))()}var B=t({Grid:()=>G,GridSlots:()=>K,GridTestAlignAll:()=>q,GridTestColumnsAndAttrs:()=>J,GridTestInteractiveAlign:()=>Y,__namedExportsOrder:()=>X,default:()=>W}),g,H,U,W,G,K,q,J,Y,X;function Z(){return(Z=e((()=>{m(),M(),z(),a(),c(),{expect:g,within:H,userEvent:U}=__STORYBOOK_MODULE_TEST__,W={title:`Ui/Grid`,component:j,parameters:{design:`d1`,docs:{description:{component:R.getDescription()}}},argTypes:R.getWiki(),args:R.getValues()},G={render:e=>({components:{D1Grid:j},setup:()=>({args:e}),template:`
      <D1Grid v-bind="args">
      <div
        class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--sm"
        style="grid-column: span 2;"
      />
      <div
        class="wiki-storybook-dummy wiki-storybook-dummy--color--red wiki-storybook-dummy--size--sm"
        style="grid-column: span 4;"
      />
      <div
        class="wiki-storybook-dummy wiki-storybook-dummy--color--green wiki-storybook-dummy--size--sm"
        style="grid-column: span 6;"
      />
    </D1Grid>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-grid`);await g(t).toBeInTheDocument(),await g(t?.children.length).toBe(3)}},K={name:`Слот по умолчанию`,render:()=>({components:{D1Grid:j},template:`
        
        <D1Grid data-testid="grid-slots">
          <template #default>
            <div
              class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--sm"
              style="grid-column: span 4;"
            >
              Column 1
            </div>
            <div
              class="wiki-storybook-dummy wiki-storybook-dummy--color--red wiki-storybook-dummy--size--sm"
              style="grid-column: span 4;"
            >
              Column 2
            </div>
            <div
              class="wiki-storybook-dummy wiki-storybook-dummy--color--green wiki-storybook-dummy--size--sm"
              style="grid-column: span 4;"
            >
              Column 3
            </div>
          </template>
        </D1Grid>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="grid-slots"]`);await g(t).toBeInTheDocument(),await g(t?.children.length).toBe(3),await g(t).toHaveTextContent(`Column 1`),await g(t).toHaveTextContent(`Column 2`),await g(t).toHaveTextContent(`Column 3`)}},q={name:`Тест: Все варианты свойства align`,render:()=>({components:{D1Grid:j},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">default (no align)</div>
            <D1Grid data-testid="grid-test-default">
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--sm" style="grid-column: span 6;"/>
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--red" style="grid-column: span 6;"/>
            </D1Grid>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">center</div>
            <D1Grid data-testid="grid-test-center" align="center">
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--sm" style="grid-column: span 6;"/>
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--red" style="grid-column: span 6;"/>
            </D1Grid>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">top</div>
            <D1Grid data-testid="grid-test-top" align="top">
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--sm" style="grid-column: span 6;"/>
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--red" style="grid-column: span 6;"/>
            </D1Grid>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">bottom</div>
            <D1Grid data-testid="grid-test-bottom" align="bottom">
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--sm" style="grid-column: span 6;"/>
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--red" style="grid-column: span 6;"/>
            </D1Grid>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">stretch</div>
            <D1Grid data-testid="grid-test-stretch" align="stretch">
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--sm" style="grid-column: span 6;"/>
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--red" style="grid-column: span 6; height: auto;"/>
            </D1Grid>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">baseline</div>
            <D1Grid data-testid="grid-test-baseline" align="baseline">
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--sm" style="grid-column: span 6; padding-top: 16px;">Baseline A</div>
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--red" style="grid-column: span 6;">Baseline B</div>
            </D1Grid>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">start</div>
            <D1Grid data-testid="grid-test-start" align="start">
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--sm" style="grid-column: span 6;"/>
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--red" style="grid-column: span 6;"/>
            </D1Grid>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">end</div>
            <D1Grid data-testid="grid-test-end" align="end">
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--sm" style="grid-column: span 6;"/>
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--red" style="grid-column: span 6;"/>
            </D1Grid>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="grid-test-default"]`);await g(t).toHaveClass(`d1-grid`),await g(t?.className).not.toContain(`d1-grid--align--`),await g(e.querySelector(`[data-testid="grid-test-center"]`)).toHaveClass(`d1-grid--align--center`),await g(e.querySelector(`[data-testid="grid-test-top"]`)).toHaveClass(`d1-grid--align--top`),await g(e.querySelector(`[data-testid="grid-test-bottom"]`)).toHaveClass(`d1-grid--align--bottom`),await g(e.querySelector(`[data-testid="grid-test-stretch"]`)).toHaveClass(`d1-grid--align--stretch`),await g(e.querySelector(`[data-testid="grid-test-baseline"]`)).toHaveClass(`d1-grid--align--baseline`),await g(e.querySelector(`[data-testid="grid-test-start"]`)).toHaveClass(`d1-grid--align--start`),await g(e.querySelector(`[data-testid="grid-test-end"]`)).toHaveClass(`d1-grid--align--end`)}},J={name:`Тест: Пользовательская CSS-переменная колонок, атрибуты и пустой слот`,render:()=>({components:{D1Grid:j},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">--d1-grid-columns: 4</div>
            <D1Grid
              data-testid="grid-columns-custom"
              style="--d1-grid-columns: 4;"
            >
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--sm" style="grid-column: span 1;"/>
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--red wiki-storybook-dummy--size--sm" style="grid-column: span 1;"/>
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--green wiki-storybook-dummy--size--sm" style="grid-column: span 1;"/>
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--sm" style="grid-column: span 1;"/>
            </D1Grid>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">attrs and class passthrough</div>
            <D1Grid
              data-testid="grid-attrs"
              class="wiki-custom-grid"
              data-custom-attr="grid-value"
              aria-label="Custom grid"
            >
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--green wiki-storybook-dummy--size--sm" style="grid-column: span 12;"/>
            </D1Grid>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">empty default slot</div>
            <D1Grid data-testid="grid-empty"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="grid-columns-custom"]`);await g(t).toBeInTheDocument(),await g(t?.style.getPropertyValue(`--d1-grid-columns`).trim()).toBe(`4`),await g(t?.children.length).toBe(4);let O=e.querySelector(`[data-testid="grid-attrs"]`);await g(O).toHaveClass(`d1-grid`),await g(O).toHaveClass(`wiki-custom-grid`),await g(O).toHaveAttribute(`data-custom-attr`,`grid-value`),await g(O).toHaveAttribute(`aria-label`,`Custom grid`);let r=e.querySelector(`[data-testid="grid-empty"]`);await g(r).toBeInTheDocument(),await g(r).toHaveClass(`d1-grid`),await g(r?.children.length).toBe(0)}},Y={name:`Тест: Реактивное переключение align`,render:()=>({components:{D1Grid:j},setup(){let e=r(`start`);return{currentAlign:e,setAlign:t=>{e.value=t}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="setAlign('center')">Center</button>
            <button type="button" class="wiki-storybook-button" @click="setAlign('top')">Top</button>
            <button type="button" class="wiki-storybook-button" @click="setAlign('bottom')">Bottom</button>
            <button type="button" class="wiki-storybook-button" @click="setAlign('stretch')">Stretch</button>
            <button type="button" class="wiki-storybook-button" @click="setAlign('baseline')">Baseline</button>
            <button type="button" class="wiki-storybook-button" @click="setAlign('start')">Start</button>
            <button type="button" class="wiki-storybook-button" @click="setAlign('end')">End</button>
          </div>
          <D1Grid data-testid="grid-interactive" :align="currentAlign">
            <div
              class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--md"
              style="grid-column: span 6;"
            >
              Item 1
            </div>
            <div
              class="wiki-storybook-dummy wiki-storybook-dummy--color--red"
              style="grid-column: span 6;"
            >
              Item 2
            </div>
          </D1Grid>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let O=H(e),r=e.querySelector(`[data-testid="grid-interactive"]`);await g(r).toHaveClass(`d1-grid--align--start`),await t(`Switch align to center`,async()=>{await U.click(O.getByRole(`button`,{name:`Center`})),await g(r).toHaveClass(`d1-grid--align--center`),await g(r).not.toHaveClass(`d1-grid--align--start`)}),await t(`Switch align to bottom`,async()=>{await U.click(O.getByRole(`button`,{name:`Bottom`})),await g(r).toHaveClass(`d1-grid--align--bottom`),await g(r).not.toHaveClass(`d1-grid--align--center`)}),await t(`Switch align to stretch`,async()=>{await U.click(O.getByRole(`button`,{name:`Stretch`})),await g(r).toHaveClass(`d1-grid--align--stretch`)}),await t(`Switch align to baseline`,async()=>{await U.click(O.getByRole(`button`,{name:`Baseline`})),await g(r).toHaveClass(`d1-grid--align--baseline`)}),await t(`Switch align to end`,async()=>{await U.click(O.getByRole(`button`,{name:`End`})),await g(r).toHaveClass(`d1-grid--align--end`)}),await t(`Switch align to top`,async()=>{await U.click(O.getByRole(`button`,{name:`Top`})),await g(r).toHaveClass(`d1-grid--align--top`)})}},X=[`Grid`,`GridSlots`,`GridTestAlignAll`,`GridTestColumnsAndAttrs`,`GridTestInteractiveAlign`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Grid },
    setup: () => ({ args }),
    template: \`
      <D1Grid v-bind="args">
      <div
        class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--sm"
        style="grid-column: span 2;"
      />
      <div
        class="wiki-storybook-dummy wiki-storybook-dummy--color--red wiki-storybook-dummy--size--sm"
        style="grid-column: span 4;"
      />
      <div
        class="wiki-storybook-dummy wiki-storybook-dummy--color--green wiki-storybook-dummy--size--sm"
        style="grid-column: span 6;"
      />
    </D1Grid>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-grid')
    await expect(component).toBeInTheDocument()
    await expect(component?.children.length).toBe(3)
  }
  // :story-main [!] System label / Системная метка
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Слот по умолчанию',
  render: () => ({
    components: { D1Grid },
    template: \`
        
        <D1Grid data-testid="grid-slots">
          <template #default>
            <div
              class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--sm"
              style="grid-column: span 4;"
            >
              Column 1
            </div>
            <div
              class="wiki-storybook-dummy wiki-storybook-dummy--color--red wiki-storybook-dummy--size--sm"
              style="grid-column: span 4;"
            >
              Column 2
            </div>
            <div
              class="wiki-storybook-dummy wiki-storybook-dummy--color--green wiki-storybook-dummy--size--sm"
              style="grid-column: span 4;"
            >
              Column 3
            </div>
          </template>
        </D1Grid>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('[data-testid="grid-slots"]')
    await expect(component).toBeInTheDocument()
    await expect(component?.children.length).toBe(3)
    await expect(component).toHaveTextContent('Column 1')
    await expect(component).toHaveTextContent('Column 2')
    await expect(component).toHaveTextContent('Column 3')
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Все варианты свойства align',
  render: () => ({
    components: { D1Grid },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">default (no align)</div>
            <D1Grid data-testid="grid-test-default">
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--sm" style="grid-column: span 6;"/>
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--red" style="grid-column: span 6;"/>
            </D1Grid>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">center</div>
            <D1Grid data-testid="grid-test-center" align="center">
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--sm" style="grid-column: span 6;"/>
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--red" style="grid-column: span 6;"/>
            </D1Grid>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">top</div>
            <D1Grid data-testid="grid-test-top" align="top">
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--sm" style="grid-column: span 6;"/>
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--red" style="grid-column: span 6;"/>
            </D1Grid>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">bottom</div>
            <D1Grid data-testid="grid-test-bottom" align="bottom">
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--sm" style="grid-column: span 6;"/>
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--red" style="grid-column: span 6;"/>
            </D1Grid>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">stretch</div>
            <D1Grid data-testid="grid-test-stretch" align="stretch">
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--sm" style="grid-column: span 6;"/>
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--red" style="grid-column: span 6; height: auto;"/>
            </D1Grid>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">baseline</div>
            <D1Grid data-testid="grid-test-baseline" align="baseline">
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--sm" style="grid-column: span 6; padding-top: 16px;">Baseline A</div>
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--red" style="grid-column: span 6;">Baseline B</div>
            </D1Grid>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">start</div>
            <D1Grid data-testid="grid-test-start" align="start">
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--sm" style="grid-column: span 6;"/>
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--red" style="grid-column: span 6;"/>
            </D1Grid>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">end</div>
            <D1Grid data-testid="grid-test-end" align="end">
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--sm" style="grid-column: span 6;"/>
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--red" style="grid-column: span 6;"/>
            </D1Grid>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const defaultElement = canvasElement.querySelector('[data-testid="grid-test-default"]')
    await expect(defaultElement).toHaveClass('d1-grid')
    await expect(defaultElement?.className).not.toContain('d1-grid--align--')

    await expect(canvasElement.querySelector('[data-testid="grid-test-center"]')).toHaveClass('d1-grid--align--center')
    await expect(canvasElement.querySelector('[data-testid="grid-test-top"]')).toHaveClass('d1-grid--align--top')
    await expect(canvasElement.querySelector('[data-testid="grid-test-bottom"]')).toHaveClass('d1-grid--align--bottom')
    await expect(canvasElement.querySelector('[data-testid="grid-test-stretch"]')).toHaveClass('d1-grid--align--stretch')
    await expect(canvasElement.querySelector('[data-testid="grid-test-baseline"]')).toHaveClass('d1-grid--align--baseline')
    await expect(canvasElement.querySelector('[data-testid="grid-test-start"]')).toHaveClass('d1-grid--align--start')
    await expect(canvasElement.querySelector('[data-testid="grid-test-end"]')).toHaveClass('d1-grid--align--end')
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Пользовательская CSS-переменная колонок, атрибуты и пустой слот',
  render: () => ({
    components: { D1Grid },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">--d1-grid-columns: 4</div>
            <D1Grid
              data-testid="grid-columns-custom"
              style="--d1-grid-columns: 4;"
            >
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--sm" style="grid-column: span 1;"/>
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--red wiki-storybook-dummy--size--sm" style="grid-column: span 1;"/>
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--green wiki-storybook-dummy--size--sm" style="grid-column: span 1;"/>
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--sm" style="grid-column: span 1;"/>
            </D1Grid>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">attrs and class passthrough</div>
            <D1Grid
              data-testid="grid-attrs"
              class="wiki-custom-grid"
              data-custom-attr="grid-value"
              aria-label="Custom grid"
            >
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--green wiki-storybook-dummy--size--sm" style="grid-column: span 12;"/>
            </D1Grid>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">empty default slot</div>
            <D1Grid data-testid="grid-empty"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const customColumnsGrid = canvasElement.querySelector('[data-testid="grid-columns-custom"]') as HTMLElement | null
    await expect(customColumnsGrid).toBeInTheDocument()
    await expect(customColumnsGrid?.style.getPropertyValue('--d1-grid-columns').trim()).toBe('4')
    await expect(customColumnsGrid?.children.length).toBe(4)

    const attrsGrid = canvasElement.querySelector('[data-testid="grid-attrs"]')
    await expect(attrsGrid).toHaveClass('d1-grid')
    await expect(attrsGrid).toHaveClass('wiki-custom-grid')
    await expect(attrsGrid).toHaveAttribute('data-custom-attr', 'grid-value')
    await expect(attrsGrid).toHaveAttribute('aria-label', 'Custom grid')

    const emptyGrid = canvasElement.querySelector('[data-testid="grid-empty"]')
    await expect(emptyGrid).toBeInTheDocument()
    await expect(emptyGrid).toHaveClass('d1-grid')
    await expect(emptyGrid?.children.length).toBe(0)
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Реактивное переключение align',
  render: () => ({
    components: { D1Grid },
    setup() {
      const currentAlign = ref<GridProps['align']>('start')
      const setAlign = (alignValue: GridProps['align']) => {
        currentAlign.value = alignValue
      }
      return {
        currentAlign,
        setAlign
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="setAlign('center')">Center</button>
            <button type="button" class="wiki-storybook-button" @click="setAlign('top')">Top</button>
            <button type="button" class="wiki-storybook-button" @click="setAlign('bottom')">Bottom</button>
            <button type="button" class="wiki-storybook-button" @click="setAlign('stretch')">Stretch</button>
            <button type="button" class="wiki-storybook-button" @click="setAlign('baseline')">Baseline</button>
            <button type="button" class="wiki-storybook-button" @click="setAlign('start')">Start</button>
            <button type="button" class="wiki-storybook-button" @click="setAlign('end')">End</button>
          </div>
          <D1Grid data-testid="grid-interactive" :align="currentAlign">
            <div
              class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--md"
              style="grid-column: span 6;"
            >
              Item 1
            </div>
            <div
              class="wiki-storybook-dummy wiki-storybook-dummy--color--red"
              style="grid-column: span 6;"
            >
              Item 2
            </div>
          </D1Grid>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const gridElement = canvasElement.querySelector('[data-testid="grid-interactive"]')

    await expect(gridElement).toHaveClass('d1-grid--align--start')

    await step('Switch align to center', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Center' }))
      await expect(gridElement).toHaveClass('d1-grid--align--center')
      await expect(gridElement).not.toHaveClass('d1-grid--align--start')
    })

    await step('Switch align to bottom', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Bottom' }))
      await expect(gridElement).toHaveClass('d1-grid--align--bottom')
      await expect(gridElement).not.toHaveClass('d1-grid--align--center')
    })

    await step('Switch align to stretch', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Stretch' }))
      await expect(gridElement).toHaveClass('d1-grid--align--stretch')
    })

    await step('Switch align to baseline', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Baseline' }))
      await expect(gridElement).toHaveClass('d1-grid--align--baseline')
    })

    await step('Switch align to end', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'End' }))
      await expect(gridElement).toHaveClass('d1-grid--align--end')
    })

    await step('Switch align to top', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Top' }))
      await expect(gridElement).toHaveClass('d1-grid--align--top')
    })
  }
}`,...Y.parameters?.docs?.source}}}})))()}export{R as a,Z as i,G as n,z as o,K as r,B as t};