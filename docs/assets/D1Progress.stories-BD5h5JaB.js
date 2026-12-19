import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,mn as r,vr as i,yr as a}from"./iframe-DVSrIVEG.js";import{t as o}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{i as s,n as c,r as l,t as u}from"./D1Progress-CvBxElAi.js";import{d,f,n as p,o as m,s as h,t as g}from"./wiki-DjMatuzr.js";var _,v,y,b;function x(){return(x=e((()=>{g(),s(),_=[{name:`ariaLabel`,type:`string`},{name:`circular`,type:`boolean`},{name:`clientOnly`,type:`boolean`},{name:`delay`,type:`string | number`},{name:`delayHide`,type:`string | number`},{name:`dense`,type:`boolean`},{name:`indeterminate`,type:`string`,option:[`type1`,`type2`,`type3`]},{name:`inverse`,type:`boolean`},{name:`linear`,type:`boolean`},{name:`max`,type:`string | number`},{name:`palette`,type:`string`,option:[`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`,`white`]},{name:`point`,type:`boolean`},{name:`position`,type:`string`,option:[`top`,`bottom`,`static`]},{name:`size`,type:`string`,option:[`sm`,`md`,`lg`]},{name:`textLoading`,type:`TextValue`},{name:`value`,type:`string | number`},{name:`visible`,type:`boolean`}],v=[],y=[],b={component:`Progress`,props:_,slots:v,events:y,defaults:l,wikiDesign:p}})))()}var S;function C(){return(C=e((()=>{f(),m(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,h,o)})))()}var w=t({Progress:()=>A,ProgressCircular:()=>N,ProgressDelays:()=>F,ProgressLinear:()=>M,ProgressTestAriaAndPositions:()=>L,ProgressTestInteractive:()=>R,ProgressTestStates:()=>I,ProgressTypes:()=>j,ProgressValues:()=>P,__namedExportsOrder:()=>z,default:()=>k}),T,E,D,O,k,A,j,M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{i(),c(),C(),r(),a(),{expect:T,within:E,userEvent:D,waitFor:O}=__STORYBOOK_MODULE_TEST__,k={title:`Ui/Progress`,component:u,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},A={render:e=>({components:{D1Progress:u},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center">
        <D1Progress v-bind="args"/>
      </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-progress`);await T(t).toBeInTheDocument()}},j={name:`Типы`,render:()=>({components:{D1Progress:u},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Linear Progress</div>
            <D1Progress visible indeterminate="type2" linear position="static"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">Circular Progress</div>
            <D1Progress visible indeterminate="type2" circular/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-progress`);await T(t.length).toBe(2);let n=t[0];await T(n).toHaveClass(`d1-progress--linear`),await T(n.tagName.toLowerCase()).toBe(`div`),await T(n).toHaveAttribute(`role`,`status`);let r=t[1];await T(r).toHaveClass(`d1-progress--circular`),await T(r.tagName.toLowerCase()).toBe(`svg`),await T(r.querySelectorAll(`circle`).length).toBe(2),await T(r).toHaveAttribute(`role`,`status`)}},M={name:`Линейный прогресс`,render:()=>({components:{D1Progress:u},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Value: 50</div>
            <D1Progress visible linear position="static" :value="50" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Point</div>
            <D1Progress visible linear position="static" point :value="75" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Position: bottom</div>
            <D1Progress visible linear position="bottom" :value="60" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Indeterminate: type1</div>
            <D1Progress visible linear position="static" indeterminate="type1" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Indeterminate: type2</div>
            <D1Progress visible linear position="static" indeterminate="type2" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Indeterminate: type3</div>
            <D1Progress visible linear position="static" indeterminate="type3" />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-progress`);await T(t.length).toBe(6);let n=t[0];await T(n).toHaveAttribute(`role`,`progressbar`),await T(n).toHaveAttribute(`aria-valuenow`,`50`),await T(n).toHaveAttribute(`aria-valuemin`,`0`),await T(n).toHaveAttribute(`aria-valuemax`,`100`),await T(n.style.getPropertyValue(`--d1-progress-sys-value`)).toBe(`50%`);let r=t[1];await T(r).toHaveClass(`d1-progress--point`),await T(r.querySelector(`span`)).toBeInTheDocument(),await T(r).toHaveAttribute(`role`,`progressbar`),await T(r).toHaveAttribute(`aria-valuenow`,`75`),await T(r.style.getPropertyValue(`--d1-progress-sys-value`)).toBe(`25%`);let i=t[2];await T(i).toHaveClass(`d1-progress--position--bottom`),await T(i).toHaveAttribute(`aria-valuenow`,`60`);let a=t[3];await T(a).toHaveClass(`d1-progress--indeterminate--type1`),await T(a).toHaveAttribute(`role`,`status`);let o=t[4];await T(o).toHaveClass(`d1-progress--indeterminate--type2`),await T(o).toHaveAttribute(`role`,`status`);let s=t[5];await T(s).toHaveClass(`d1-progress--indeterminate--type3`),await T(s).toHaveAttribute(`role`,`status`)}},N={name:`Круглый прогресс`,render:()=>({components:{D1Progress:u},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Basic</div>
            <D1Progress visible circular :value="50" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Dense</div>
            <D1Progress visible circular dense :value="75" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Indeterminate</div>
            <D1Progress visible circular indeterminate="type1" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Dense Indeterminate</div>
            <D1Progress visible circular dense indeterminate="type2" />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-progress`);await T(t.length).toBe(4);let n=t[0];await T(n.tagName.toLowerCase()).toBe(`svg`),await T(n).toHaveAttribute(`role`,`progressbar`),await T(n).toHaveAttribute(`aria-valuenow`,`50`),await T(n.style.getPropertyValue(`--d1-progress-sys-value`)).toBe(`50`),await T(n.querySelectorAll(`circle`).length).toBe(2);let r=t[1];await T(r).toHaveClass(`d1-progress--dense`),await T(r).toHaveAttribute(`aria-valuenow`,`75`),await T(r.style.getPropertyValue(`--d1-progress-sys-value`)).toBe(`75`);let i=t[2];await T(i).toHaveClass(`d1-progress--indeterminate--type1`),await T(i).toHaveAttribute(`role`,`status`);let a=t[3];await T(a).toHaveClass(`d1-progress--dense`),await T(a).toHaveClass(`d1-progress--indeterminate--type2`),await T(a).toHaveAttribute(`role`,`status`)}},P={name:`Значения`,render:()=>({components:{D1Progress:u},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">value: 25, max: 100</div>
            <D1Progress visible position="static" :value="25" :max="100"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">value: 75, max: 100</div>
            <D1Progress visible position="static" :value="75" :max="100"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">value: 50, max: 200</div>
            <D1Progress visible circular :value="50" :max="200"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">value: 75, max: 200</div>
            <D1Progress visible circular :value="75" :max="200"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-progress`);await T(t.length).toBe(4);let n=t[0];await T(n).toHaveAttribute(`aria-valuenow`,`25`),await T(n).toHaveAttribute(`aria-valuemax`,`100`),await T(n.style.getPropertyValue(`--d1-progress-sys-value`)).toBe(`75%`);let r=t[1];await T(r).toHaveAttribute(`aria-valuenow`,`75`),await T(r).toHaveAttribute(`aria-valuemax`,`100`),await T(r.style.getPropertyValue(`--d1-progress-sys-value`)).toBe(`25%`);let i=t[2];await T(i).toHaveAttribute(`aria-valuenow`,`50`),await T(i).toHaveAttribute(`aria-valuemax`,`200`),await T(i.style.getPropertyValue(`--d1-progress-sys-value`)).toBe(`25`);let a=t[3];await T(a).toHaveAttribute(`aria-valuenow`,`75`),await T(a).toHaveAttribute(`aria-valuemax`,`200`),await T(a.style.getPropertyValue(`--d1-progress-sys-value`)).toBe(`37.5`)}},F={name:`Задержки`,render:()=>({components:{D1Progress:u},setup(){let e=n(!1);return{isVisible:e,onToggle:()=>{e.value=!e.value}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="onToggle">Toggle Visible: {{ isVisible }}</button>
          </div>

          <div>
            <div class="wiki-storybook-group">
              <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
                <div class="wiki-storybook-item__label">Standard delays (360/200)</div>
                <D1Progress :visible="isVisible" circular position="static" delay="360" delayHide="200" />
              </div>
              <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
                <div class="wiki-storybook-item__label">Fast appearance (100/200)</div>
                <D1Progress :visible="isVisible" linear position="static" delay="100" delayHide="200" />
              </div>
              <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
                <div class="wiki-storybook-item__label">No delays (0/0)</div>
                <D1Progress :visible="isVisible" linear position="static" delay="0" delayHide="0" />
              </div>
            </div>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=E(e).getByRole(`button`,{name:/Toggle Visible:/});await T(n).toBeInTheDocument();let r=e.querySelectorAll(`.d1-progress`);await T(r.length).toBe(3),await T(r[0]).not.toHaveClass(`d1-progress--visible`),await T(r[1]).not.toHaveClass(`d1-progress--visible`),await T(r[2]).not.toHaveClass(`d1-progress--visible`),await t(`Toggle visibility on`,async()=>{await D.click(n),await O(async()=>{await T(r[2]).toHaveClass(`d1-progress--visible`)})}),await t(`Wait for delayed items to become visible`,async()=>{await O(async()=>{await T(r[0]).toHaveClass(`d1-progress--visible`),await T(r[1]).toHaveClass(`d1-progress--visible`)},{timeout:1500})}),await t(`Toggle visibility off`,async()=>{await D.click(n),await O(async()=>{await T(r[2]).not.toHaveClass(`d1-progress--visible`)})})}},I={name:`Тест: Модификаторы, inverse, point и нулевое значение`,render:()=>({components:{D1Progress:u},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">inverse linear</div>
            <D1Progress visible linear position="static" inverse :value="40"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">circular dense inverse</div>
            <D1Progress visible circular dense inverse :value="60"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">point + inverse</div>
            <D1Progress visible linear point inverse position="static" :value="80"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">value 0 (progressbar role)</div>
            <D1Progress visible linear position="static" :value="0"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await O(async()=>{let t=e.querySelectorAll(`.d1-progress`);await T(t.length).toBe(4);let n=t[0];await T(n).toHaveClass(`d1-progress--inverse`),await T(n).toHaveClass(`d1-progress--linear`),await T(n).toHaveAttribute(`role`,`progressbar`);let r=t[1];await T(r).toHaveClass(`d1-progress--circular`),await T(r).toHaveClass(`d1-progress--dense`),await T(r).toHaveClass(`d1-progress--inverse`);let i=t[2];await T(i).toHaveClass(`d1-progress--point`),await T(i).toHaveClass(`d1-progress--inverse`),await T(i.querySelector(`span`)).toBeInTheDocument();let a=t[3];await T(a).toHaveAttribute(`role`,`progressbar`),await T(a).toHaveAttribute(`aria-valuenow`,`0`)})}},L={name:`Тест: ARIA метки, позиционирование и clientOnly`,render:()=>({components:{D1Progress:u},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">Custom ariaLabel</div>
            <D1Progress visible linear position="static" ariaLabel="Custom file upload in progress" :value="45"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">Custom textLoading</div>
            <D1Progress visible linear position="static" textLoading="Loading files"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">Default loading aria-label</div>
            <D1Progress visible linear position="static"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">position: top</div>
            <D1Progress visible linear position="top"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">clientOnly: false</div>
            <D1Progress visible circular :clientOnly="false" :value="30"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await O(async()=>{let t=e.querySelectorAll(`.d1-progress`);await T(t.length).toBe(5);let n=t[0];await T(n).toHaveAttribute(`aria-label`,`Custom file upload in progress`),await T(n).toHaveAttribute(`role`,`progressbar`);let r=t[1];await T(r).toHaveAttribute(`aria-label`,`Loading files`),await T(r).toHaveAttribute(`role`,`status`);let i=t[2];await T(i).toHaveAttribute(`aria-label`),await T(i).toHaveAttribute(`role`,`status`);let a=t[3];await T(a).toHaveClass(`d1-progress--position--top`);let o=t[4];await T(o).toHaveAttribute(`role`,`progressbar`),await T(o).toHaveAttribute(`aria-valuenow`,`30`)})}},R={name:`Тест: Интерактивное динамическое обновление значений и модификаторов`,render:()=>({components:{D1Progress:u},setup(){let e=n(10),t=n(!1),r=n(!1);return{progressValue:e,isDense:t,isPoint:r,onIncrement:()=>{e.value=e.value>=100?0:e.value+25},onReset:()=>{e.value=0},onToggleDense:()=>{t.value=!t.value},onTogglePoint:()=>{r.value=!r.value}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="onIncrement">Increment Value ({{ progressValue }})</button>
            <button class="wiki-storybook-button" @click="onReset">Reset Zero</button>
            <button class="wiki-storybook-button" @click="onToggleDense">Toggle Dense ({{ isDense }})</button>
            <button class="wiki-storybook-button" @click="onTogglePoint">Toggle Point ({{ isPoint }})</button>
          </div>

          <div class="wiki-storybook-group">
            <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
              <div class="wiki-storybook-item__label">Linear dynamic</div>
              <D1Progress visible linear position="static" :point="isPoint" :value="progressValue"/>
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
              <div class="wiki-storybook-item__label">Circular dynamic</div>
              <D1Progress visible circular :dense="isDense" :value="progressValue"/>
            </div>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=E(e),r=n.getByRole(`button`,{name:/Increment Value/}),i=n.getByRole(`button`,{name:`Reset Zero`}),a=n.getByRole(`button`,{name:/Toggle Dense/}),o=n.getByRole(`button`,{name:/Toggle Point/}),s=e.querySelectorAll(`.d1-progress`);await T(s.length).toBe(2);let c=s[0],l=s[1];await T(c).toHaveAttribute(`aria-valuenow`,`10`),await T(l).toHaveAttribute(`aria-valuenow`,`10`),await t(`Increment progress value by 25`,async()=>{await D.click(r),await O(async()=>{await T(c).toHaveAttribute(`aria-valuenow`,`35`),await T(l).toHaveAttribute(`aria-valuenow`,`35`)})}),await t(`Toggle Point mode on linear progress`,async()=>{await D.click(o),await O(async()=>{await T(c).toHaveClass(`d1-progress--point`),await T(c.querySelector(`span`)).toBeInTheDocument()})}),await t(`Toggle Dense mode on circular progress`,async()=>{await D.click(a),await O(async()=>{await T(l).toHaveClass(`d1-progress--dense`)})}),await t(`Reset progress value to zero`,async()=>{await D.click(i),await O(async()=>{await T(c).toHaveAttribute(`role`,`progressbar`),await T(c).toHaveAttribute(`aria-valuenow`,`0`),await T(l).toHaveAttribute(`role`,`progressbar`),await T(l).toHaveAttribute(`aria-valuenow`,`0`)})})}},z=[`Progress`,`ProgressTypes`,`ProgressLinear`,`ProgressCircular`,`ProgressValues`,`ProgressDelays`,`ProgressTestStates`,`ProgressTestAriaAndPositions`,`ProgressTestInteractive`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Progress },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center">
        <D1Progress v-bind="args"/>
      </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-progress')
    await expect(component).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Типы',
  render: () => ({
    components: { D1Progress },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Linear Progress</div>
            <D1Progress visible indeterminate="type2" linear position="static"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">Circular Progress</div>
            <D1Progress visible indeterminate="type2" circular/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-progress')
    await expect(items.length).toBe(2)

    const linearElement = items[0]
    await expect(linearElement).toHaveClass('d1-progress--linear')
    await expect(linearElement.tagName.toLowerCase()).toBe('div')
    await expect(linearElement).toHaveAttribute('role', 'status')

    const circularElement = items[1]
    await expect(circularElement).toHaveClass('d1-progress--circular')
    await expect(circularElement.tagName.toLowerCase()).toBe('svg')
    await expect(circularElement.querySelectorAll('circle').length).toBe(2)
    await expect(circularElement).toHaveAttribute('role', 'status')
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Линейный прогресс',
  render: () => ({
    components: { D1Progress },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Value: 50</div>
            <D1Progress visible linear position="static" :value="50" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Point</div>
            <D1Progress visible linear position="static" point :value="75" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Position: bottom</div>
            <D1Progress visible linear position="bottom" :value="60" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Indeterminate: type1</div>
            <D1Progress visible linear position="static" indeterminate="type1" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Indeterminate: type2</div>
            <D1Progress visible linear position="static" indeterminate="type2" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Indeterminate: type3</div>
            <D1Progress visible linear position="static" indeterminate="type3" />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-progress')
    await expect(items.length).toBe(6)

    // 1. Value: 50
    const itemValue50 = items[0] as HTMLElement
    await expect(itemValue50).toHaveAttribute('role', 'progressbar')
    await expect(itemValue50).toHaveAttribute('aria-valuenow', '50')
    await expect(itemValue50).toHaveAttribute('aria-valuemin', '0')
    await expect(itemValue50).toHaveAttribute('aria-valuemax', '100')
    await expect(itemValue50.style.getPropertyValue('--d1-progress-sys-value')).toBe('50%')

    // 2. Point with value 75
    const itemPoint = items[1] as HTMLElement
    await expect(itemPoint).toHaveClass('d1-progress--point')
    await expect(itemPoint.querySelector('span')).toBeInTheDocument()
    await expect(itemPoint).toHaveAttribute('role', 'progressbar')
    await expect(itemPoint).toHaveAttribute('aria-valuenow', '75')
    await expect(itemPoint.style.getPropertyValue('--d1-progress-sys-value')).toBe('25%')

    // 3. Position: bottom
    const itemBottom = items[2]
    await expect(itemBottom).toHaveClass('d1-progress--position--bottom')
    await expect(itemBottom).toHaveAttribute('aria-valuenow', '60')

    // 4. Indeterminate type1
    const itemIndeterminate1 = items[3]
    await expect(itemIndeterminate1).toHaveClass('d1-progress--indeterminate--type1')
    await expect(itemIndeterminate1).toHaveAttribute('role', 'status')

    // 5. Indeterminate type2
    const itemIndeterminate2 = items[4]
    await expect(itemIndeterminate2).toHaveClass('d1-progress--indeterminate--type2')
    await expect(itemIndeterminate2).toHaveAttribute('role', 'status')

    // 6. Indeterminate type3
    const itemIndeterminate3 = items[5]
    await expect(itemIndeterminate3).toHaveClass('d1-progress--indeterminate--type3')
    await expect(itemIndeterminate3).toHaveAttribute('role', 'status')
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Круглый прогресс',
  render: () => ({
    components: { D1Progress },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Basic</div>
            <D1Progress visible circular :value="50" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Dense</div>
            <D1Progress visible circular dense :value="75" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Indeterminate</div>
            <D1Progress visible circular indeterminate="type1" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Dense Indeterminate</div>
            <D1Progress visible circular dense indeterminate="type2" />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-progress')
    await expect(items.length).toBe(4)

    // 1. Basic circular value 50
    const itemBasic = items[0] as HTMLElement
    await expect(itemBasic.tagName.toLowerCase()).toBe('svg')
    await expect(itemBasic).toHaveAttribute('role', 'progressbar')
    await expect(itemBasic).toHaveAttribute('aria-valuenow', '50')
    await expect(itemBasic.style.getPropertyValue('--d1-progress-sys-value')).toBe('50')
    await expect(itemBasic.querySelectorAll('circle').length).toBe(2)

    // 2. Dense circular value 75
    const itemDense = items[1] as HTMLElement
    await expect(itemDense).toHaveClass('d1-progress--dense')
    await expect(itemDense).toHaveAttribute('aria-valuenow', '75')
    await expect(itemDense.style.getPropertyValue('--d1-progress-sys-value')).toBe('75')

    // 3. Indeterminate circular
    const itemIndeterminate = items[2]
    await expect(itemIndeterminate).toHaveClass('d1-progress--indeterminate--type1')
    await expect(itemIndeterminate).toHaveAttribute('role', 'status')

    // 4. Dense indeterminate circular
    const itemDenseIndeterminate = items[3]
    await expect(itemDenseIndeterminate).toHaveClass('d1-progress--dense')
    await expect(itemDenseIndeterminate).toHaveClass('d1-progress--indeterminate--type2')
    await expect(itemDenseIndeterminate).toHaveAttribute('role', 'status')
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Значения',
  render: () => ({
    components: { D1Progress },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">value: 25, max: 100</div>
            <D1Progress visible position="static" :value="25" :max="100"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">value: 75, max: 100</div>
            <D1Progress visible position="static" :value="75" :max="100"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">value: 50, max: 200</div>
            <D1Progress visible circular :value="50" :max="200"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">value: 75, max: 200</div>
            <D1Progress visible circular :value="75" :max="200"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-progress')
    await expect(items.length).toBe(4)

    const itemLinear25 = items[0] as HTMLElement
    await expect(itemLinear25).toHaveAttribute('aria-valuenow', '25')
    await expect(itemLinear25).toHaveAttribute('aria-valuemax', '100')
    await expect(itemLinear25.style.getPropertyValue('--d1-progress-sys-value')).toBe('75%')

    const itemLinear75 = items[1] as HTMLElement
    await expect(itemLinear75).toHaveAttribute('aria-valuenow', '75')
    await expect(itemLinear75).toHaveAttribute('aria-valuemax', '100')
    await expect(itemLinear75.style.getPropertyValue('--d1-progress-sys-value')).toBe('25%')

    const itemCircular50 = items[2] as HTMLElement
    await expect(itemCircular50).toHaveAttribute('aria-valuenow', '50')
    await expect(itemCircular50).toHaveAttribute('aria-valuemax', '200')
    await expect(itemCircular50.style.getPropertyValue('--d1-progress-sys-value')).toBe('25')

    const itemCircular75 = items[3] as HTMLElement
    await expect(itemCircular75).toHaveAttribute('aria-valuenow', '75')
    await expect(itemCircular75).toHaveAttribute('aria-valuemax', '200')
    await expect(itemCircular75.style.getPropertyValue('--d1-progress-sys-value')).toBe('37.5')
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Задержки',
  render: () => ({
    components: { D1Progress },
    setup() {
      const isVisible = ref(false)
      const onToggle = () => {
        isVisible.value = !isVisible.value
      }
      return {
        isVisible,
        onToggle
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="onToggle">Toggle Visible: {{ isVisible }}</button>
          </div>

          <div>
            <div class="wiki-storybook-group">
              <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
                <div class="wiki-storybook-item__label">Standard delays (360/200)</div>
                <D1Progress :visible="isVisible" circular position="static" delay="360" delayHide="200" />
              </div>
              <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
                <div class="wiki-storybook-item__label">Fast appearance (100/200)</div>
                <D1Progress :visible="isVisible" linear position="static" delay="100" delayHide="200" />
              </div>
              <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
                <div class="wiki-storybook-item__label">No delays (0/0)</div>
                <D1Progress :visible="isVisible" linear position="static" delay="0" delayHide="0" />
              </div>
            </div>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const toggleButton = canvas.getByRole('button', { name: /Toggle Visible:/ })
    await expect(toggleButton).toBeInTheDocument()

    const items = canvasElement.querySelectorAll('.d1-progress')
    await expect(items.length).toBe(3)

    // Initially not visible
    await expect(items[0]).not.toHaveClass('d1-progress--visible')
    await expect(items[1]).not.toHaveClass('d1-progress--visible')
    await expect(items[2]).not.toHaveClass('d1-progress--visible')

    await step('Toggle visibility on', async () => {
      await userEvent.click(toggleButton)
      await waitFor(async () => {
        // No-delay item becomes visible immediately
        await expect(items[2]).toHaveClass('d1-progress--visible')
      })
    })

    await step('Wait for delayed items to become visible', async () => {
      await waitFor(async () => {
        await expect(items[0]).toHaveClass('d1-progress--visible')
        await expect(items[1]).toHaveClass('d1-progress--visible')
      }, { timeout: 1500 })
    })

    await step('Toggle visibility off', async () => {
      await userEvent.click(toggleButton)
      await waitFor(async () => {
        await expect(items[2]).not.toHaveClass('d1-progress--visible')
      })
    })
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Модификаторы, inverse, point и нулевое значение',
  render: () => ({
    components: { D1Progress },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">inverse linear</div>
            <D1Progress visible linear position="static" inverse :value="40"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">circular dense inverse</div>
            <D1Progress visible circular dense inverse :value="60"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">point + inverse</div>
            <D1Progress visible linear point inverse position="static" :value="80"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">value 0 (progressbar role)</div>
            <D1Progress visible linear position="static" :value="0"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(async () => {
      const items = canvasElement.querySelectorAll('.d1-progress')
      await expect(items.length).toBe(4)

      // 1. inverse linear
      const itemInverse = items[0]
      await expect(itemInverse).toHaveClass('d1-progress--inverse')
      await expect(itemInverse).toHaveClass('d1-progress--linear')
      await expect(itemInverse).toHaveAttribute('role', 'progressbar')

      // 2. circular dense inverse
      const itemCircularDenseInverse = items[1]
      await expect(itemCircularDenseInverse).toHaveClass('d1-progress--circular')
      await expect(itemCircularDenseInverse).toHaveClass('d1-progress--dense')
      await expect(itemCircularDenseInverse).toHaveClass('d1-progress--inverse')

      // 3. point + inverse
      const itemPointInverse = items[2]
      await expect(itemPointInverse).toHaveClass('d1-progress--point')
      await expect(itemPointInverse).toHaveClass('d1-progress--inverse')
      await expect(itemPointInverse.querySelector('span')).toBeInTheDocument()

      // 4. value 0 is a determinate progress value
      const itemValueZero = items[3]
      await expect(itemValueZero).toHaveAttribute('role', 'progressbar')
      await expect(itemValueZero).toHaveAttribute('aria-valuenow', '0')
    })
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Тест: ARIA метки, позиционирование и clientOnly',
  render: () => ({
    components: { D1Progress },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">Custom ariaLabel</div>
            <D1Progress visible linear position="static" ariaLabel="Custom file upload in progress" :value="45"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">Custom textLoading</div>
            <D1Progress visible linear position="static" textLoading="Loading files"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">Default loading aria-label</div>
            <D1Progress visible linear position="static"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">position: top</div>
            <D1Progress visible linear position="top"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">clientOnly: false</div>
            <D1Progress visible circular :clientOnly="false" :value="30"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(async () => {
      const items = canvasElement.querySelectorAll('.d1-progress')
      await expect(items.length).toBe(5)

      // 1. Custom ariaLabel
      const itemCustomLabel = items[0]
      await expect(itemCustomLabel).toHaveAttribute('aria-label', 'Custom file upload in progress')
      await expect(itemCustomLabel).toHaveAttribute('role', 'progressbar')

      // 2. Custom textLoading
      const itemCustomTextLoading = items[1]
      await expect(itemCustomTextLoading).toHaveAttribute('aria-label', 'Loading files')
      await expect(itemCustomTextLoading).toHaveAttribute('role', 'status')

      // 3. Default loading aria-label
      const itemDefaultLabel = items[2]
      await expect(itemDefaultLabel).toHaveAttribute('aria-label')
      await expect(itemDefaultLabel).toHaveAttribute('role', 'status')

      // 4. position: top
      const itemPositionTop = items[3]
      await expect(itemPositionTop).toHaveClass('d1-progress--position--top')

      // 5. clientOnly: false
      const itemClientOnlyFalse = items[4]
      await expect(itemClientOnlyFalse).toHaveAttribute('role', 'progressbar')
      await expect(itemClientOnlyFalse).toHaveAttribute('aria-valuenow', '30')
    })
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Интерактивное динамическое обновление значений и модификаторов',
  render: () => ({
    components: { D1Progress },
    setup() {
      const progressValue = ref(10)
      const isDense = ref(false)
      const isPoint = ref(false)

      const onIncrement = () => {
        progressValue.value = progressValue.value >= 100 ? 0 : progressValue.value + 25
      }

      const onReset = () => {
        progressValue.value = 0
      }

      const onToggleDense = () => {
        isDense.value = !isDense.value
      }

      const onTogglePoint = () => {
        isPoint.value = !isPoint.value
      }

      return {
        progressValue,
        isDense,
        isPoint,
        onIncrement,
        onReset,
        onToggleDense,
        onTogglePoint
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="onIncrement">Increment Value ({{ progressValue }})</button>
            <button class="wiki-storybook-button" @click="onReset">Reset Zero</button>
            <button class="wiki-storybook-button" @click="onToggleDense">Toggle Dense ({{ isDense }})</button>
            <button class="wiki-storybook-button" @click="onTogglePoint">Toggle Point ({{ isPoint }})</button>
          </div>

          <div class="wiki-storybook-group">
            <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
              <div class="wiki-storybook-item__label">Linear dynamic</div>
              <D1Progress visible linear position="static" :point="isPoint" :value="progressValue"/>
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
              <div class="wiki-storybook-item__label">Circular dynamic</div>
              <D1Progress visible circular :dense="isDense" :value="progressValue"/>
            </div>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const incrementButton = canvas.getByRole('button', { name: /Increment Value/ })
    const resetButton = canvas.getByRole('button', { name: 'Reset Zero' })
    const denseButton = canvas.getByRole('button', { name: /Toggle Dense/ })
    const pointButton = canvas.getByRole('button', { name: /Toggle Point/ })

    const items = canvasElement.querySelectorAll('.d1-progress')
    await expect(items.length).toBe(2)

    const linearDynamic = items[0] as HTMLElement
    const circularDynamic = items[1] as HTMLElement

    // Initial state: value 10
    await expect(linearDynamic).toHaveAttribute('aria-valuenow', '10')
    await expect(circularDynamic).toHaveAttribute('aria-valuenow', '10')

    await step('Increment progress value by 25', async () => {
      await userEvent.click(incrementButton)
      await waitFor(async () => {
        await expect(linearDynamic).toHaveAttribute('aria-valuenow', '35')
        await expect(circularDynamic).toHaveAttribute('aria-valuenow', '35')
      })
    })

    await step('Toggle Point mode on linear progress', async () => {
      await userEvent.click(pointButton)
      await waitFor(async () => {
        await expect(linearDynamic).toHaveClass('d1-progress--point')
        await expect(linearDynamic.querySelector('span')).toBeInTheDocument()
      })
    })

    await step('Toggle Dense mode on circular progress', async () => {
      await userEvent.click(denseButton)
      await waitFor(async () => {
        await expect(circularDynamic).toHaveClass('d1-progress--dense')
      })
    })

    await step('Reset progress value to zero', async () => {
      await userEvent.click(resetButton)
      await waitFor(async () => {
        await expect(linearDynamic).toHaveAttribute('role', 'progressbar')
        await expect(linearDynamic).toHaveAttribute('aria-valuenow', '0')
        await expect(circularDynamic).toHaveAttribute('role', 'progressbar')
        await expect(circularDynamic).toHaveAttribute('aria-valuenow', '0')
      })
    })
  }
}`,...R.parameters?.docs?.source}}}})))()}export{M as a,B as c,F as i,S as l,A as n,j as o,N as r,P as s,w as t,C as u};