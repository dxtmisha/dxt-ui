import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{A as n,En as r,Rn as i,Tn as a,bn as o,f as s,gn as c,mn as l,s as u,vn as d,vr as f,y as p,yr as m}from"./iframe-DVSrIVEG.js";import{t as h}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as g,f as _,n as v,o as y,s as b,t as x}from"./wiki-DjMatuzr.js";var S,C,w;function T(){return(T=e((()=>{s(),l(),S=class extends p{constructorItems={}},C={},w=class extends u{item;constructor(e,t,n,r=S){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}initExpose(){return{}}initClasses(){return{main:{}}}initStyles(){return{}}initRender(){return o(`div`,r(this.getAttrs(),{ref:this.element,class:this.classes?.value.main,style:this.styles?.value}),this.initSlot(`default`))}}})))()}var E,D;function O(){return(O=e((()=>{T(),E={align:[`center`,`top`,`bottom`,`stretch`,`baseline`,`start`,`end`]},D={...C}})))()}var k;function A(){return(A=e((()=>{l(),s(),T(),O(),k=d({name:`D1Grid`,inheritAttrs:!1,__name:`D1Grid`,props:a({align:{}},D),setup(e,{expose:t,emit:r}){let i=r,a=e,o=c(()=>({main:{"d1-grid":!0,[`d1-grid--align--${a.align}`]:n(E.align,a.align)}})),s=c(()=>({})),l=new w(`d1.grid`,a,{emits:i,classes:o,styles:s}),u=l.render();return t(l.expose()),u}})})))()}var j;function M(){return(M=e((()=>{A(),j=k})))()}var N,P,F,I;function L(){return(L=e((()=>{x(),O(),N=[{name:`align`,type:`string`,option:[`center`,`top`,`bottom`,`stretch`,`baseline`,`start`,`end`]}],P=[{name:`default`,description:`Slot for default grid content / Слот для основного содержимого сетки`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]}],F=[],I={component:`Grid`,props:N,slots:P,events:F,defaults:D,wikiDesign:v}})))()}var R;function z(){return(z=e((()=>{_(),y(),L(),R=new g(I.component,I.props,I.defaults,I.wikiDesign,b,h)})))()}var B=t({Grid:()=>G,GridBasic:()=>K,GridSlots:()=>q,GridTestAlignAll:()=>J,GridTestColumnsAndAttrs:()=>Y,GridTestInteractiveAlign:()=>X,__namedExportsOrder:()=>Z,default:()=>W}),V,H,U,W,G,K,q,J,Y,X,Z;function Q(){return(Q=e((()=>{f(),M(),z(),l(),m(),{expect:V,within:H,userEvent:U}=__STORYBOOK_MODULE_TEST__,W={title:`Ui/Grid`,component:j,parameters:{design:`d1`,docs:{description:{component:R.getDescription()}}},argTypes:R.getWiki(),args:R.getValues()},G={render:e=>({components:{D1Grid:j},setup:()=>({args:e}),template:`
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
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-grid`);await V(t).toBeInTheDocument(),await V(t?.children.length).toBe(3)}},K={name:`Базовая сетка`,render:()=>({components:{D1Grid:j},template:`
        
        <D1Grid data-testid="grid-basic">
          <div
            class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--sm"
            style="grid-column: span 6;"
          />
          <div
            class="wiki-storybook-dummy wiki-storybook-dummy--color--red wiki-storybook-dummy--size--sm"
            style="grid-column: span 6;"
          />
          <div
            class="wiki-storybook-dummy wiki-storybook-dummy--color--green wiki-storybook-dummy--size--sm"
            style="grid-column: span 4;"
          />
          <div
            class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--sm"
            style="grid-column: span 4;"
          />
          <div
            class="wiki-storybook-dummy wiki-storybook-dummy--color--red wiki-storybook-dummy--size--sm"
            style="grid-column: span 4;"
          />
        </D1Grid>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="grid-basic"]`);await V(t).toBeInTheDocument(),await V(t).toHaveClass(`d1-grid`),await V(t?.children.length).toBe(5)}},q={name:`Слот по умолчанию`,render:()=>({components:{D1Grid:j},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="grid-slots"]`);await V(t).toBeInTheDocument(),await V(t?.children.length).toBe(3),await V(t).toHaveTextContent(`Column 1`),await V(t).toHaveTextContent(`Column 2`),await V(t).toHaveTextContent(`Column 3`)}},J={name:`Тест: Все варианты свойства align`,render:()=>({components:{D1Grid:j},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="grid-test-default"]`);await V(t).toHaveClass(`d1-grid`),await V(t?.className).not.toContain(`d1-grid--align--`),await V(e.querySelector(`[data-testid="grid-test-center"]`)).toHaveClass(`d1-grid--align--center`),await V(e.querySelector(`[data-testid="grid-test-top"]`)).toHaveClass(`d1-grid--align--top`),await V(e.querySelector(`[data-testid="grid-test-bottom"]`)).toHaveClass(`d1-grid--align--bottom`),await V(e.querySelector(`[data-testid="grid-test-stretch"]`)).toHaveClass(`d1-grid--align--stretch`),await V(e.querySelector(`[data-testid="grid-test-baseline"]`)).toHaveClass(`d1-grid--align--baseline`),await V(e.querySelector(`[data-testid="grid-test-start"]`)).toHaveClass(`d1-grid--align--start`),await V(e.querySelector(`[data-testid="grid-test-end"]`)).toHaveClass(`d1-grid--align--end`)}},Y={name:`Тест: Пользовательская CSS-переменная колонок, атрибуты и пустой слот`,render:()=>({components:{D1Grid:j},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="grid-columns-custom"]`);await V(t).toBeInTheDocument(),await V(t?.style.getPropertyValue(`--d1-grid-columns`).trim()).toBe(`4`),await V(t?.children.length).toBe(4);let n=e.querySelector(`[data-testid="grid-attrs"]`);await V(n).toHaveClass(`d1-grid`),await V(n).toHaveClass(`wiki-custom-grid`),await V(n).toHaveAttribute(`data-custom-attr`,`grid-value`),await V(n).toHaveAttribute(`aria-label`,`Custom grid`);let r=e.querySelector(`[data-testid="grid-empty"]`);await V(r).toBeInTheDocument(),await V(r).toHaveClass(`d1-grid`),await V(r?.children.length).toBe(0)}},X={name:`Тест: Реактивное переключение align`,render:()=>({components:{D1Grid:j},setup(){let e=i(`start`);return{currentAlign:e,setAlign:t=>{e.value=t}}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:t})=>{let n=H(e),r=e.querySelector(`[data-testid="grid-interactive"]`);await V(r).toHaveClass(`d1-grid--align--start`),await t(`Switch align to center`,async()=>{await U.click(n.getByRole(`button`,{name:`Center`})),await V(r).toHaveClass(`d1-grid--align--center`),await V(r).not.toHaveClass(`d1-grid--align--start`)}),await t(`Switch align to bottom`,async()=>{await U.click(n.getByRole(`button`,{name:`Bottom`})),await V(r).toHaveClass(`d1-grid--align--bottom`),await V(r).not.toHaveClass(`d1-grid--align--center`)}),await t(`Switch align to stretch`,async()=>{await U.click(n.getByRole(`button`,{name:`Stretch`})),await V(r).toHaveClass(`d1-grid--align--stretch`)}),await t(`Switch align to baseline`,async()=>{await U.click(n.getByRole(`button`,{name:`Baseline`})),await V(r).toHaveClass(`d1-grid--align--baseline`)}),await t(`Switch align to end`,async()=>{await U.click(n.getByRole(`button`,{name:`End`})),await V(r).toHaveClass(`d1-grid--align--end`)}),await t(`Switch align to top`,async()=>{await U.click(n.getByRole(`button`,{name:`Top`})),await V(r).toHaveClass(`d1-grid--align--top`)})}},Z=[`Grid`,`GridBasic`,`GridSlots`,`GridTestAlignAll`,`GridTestColumnsAndAttrs`,`GridTestInteractiveAlign`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
  name: 'Базовая сетка',
  render: () => ({
    components: { D1Grid },
    template: \`
        
        <D1Grid data-testid="grid-basic">
          <div
            class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--sm"
            style="grid-column: span 6;"
          />
          <div
            class="wiki-storybook-dummy wiki-storybook-dummy--color--red wiki-storybook-dummy--size--sm"
            style="grid-column: span 6;"
          />
          <div
            class="wiki-storybook-dummy wiki-storybook-dummy--color--green wiki-storybook-dummy--size--sm"
            style="grid-column: span 4;"
          />
          <div
            class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--sm"
            style="grid-column: span 4;"
          />
          <div
            class="wiki-storybook-dummy wiki-storybook-dummy--color--red wiki-storybook-dummy--size--sm"
            style="grid-column: span 4;"
          />
        </D1Grid>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('[data-testid="grid-basic"]')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveClass('d1-grid')
    await expect(component?.children.length).toBe(5)
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source}}}})))()}export{Q as a,q as i,G as n,R as o,K as r,z as s,B as t};