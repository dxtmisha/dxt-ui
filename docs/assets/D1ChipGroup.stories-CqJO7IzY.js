import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{En as n,Hn as r,Pt as i,Rn as a,Tn as o,bn as s,c,f as l,gn as u,mn as d,s as ee,vn as te,vr as ne,y as re,yr as ie}from"./iframe-DVSrIVEG.js";import{t as f}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{n as p,t as m}from"./EventClickInclude-BsREgudw-DqHsrNYl.js";import{d as h,f as g,n as _,o as v,s as y,t as b}from"./wiki-DjMatuzr.js";import{n as x,t as S}from"./ModelValueInclude-CgKFxIp5-Dh-52cEN.js";import{n as C,t as w}from"./D1Chip-DX9PwVLQ.js";import{n as T,t as E}from"./Chip-DmAqiF6r.js";var D,O,k;function A(){return(A=e((()=>{d(),l(),p(),S(),D=class extends re{constructorItems={data:{item:c,parameters:()=>[r(this.props,`list`),void 0,void 0,void 0,void 0,u(()=>this.i(`model`).value.value),r(this.props,`keyValue`),r(this.props,`keyLabel`)]},event:{item:m,parameters:()=>[void 0,void 0,this.emits]},model:{item:x,parameters:()=>[`selected`,this.emits,void 0,u(()=>this.props.modelSelected??this.props.selected),()=>this.props.readonly,()=>this.props.multiple]}};getList(){return this.i(`data`).fullData.value}onClick=(e,t)=>{this.i(`model`).onClick(e,t),this.i(`event`).onClick(e,t)}},O=class extends ee{item;constructor(e,t,n,r=D){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}renderList=()=>{let e=[];for(let t of this.item.getList()){let n=this.renderItem(t);n&&e.push(n)}return e};renderItem=e=>this.components?.renderOne(`chip`,n(i({class:this.classes?.value.item,iconHide:this.props.iconWhenSelected?!e.selected:void 0,onClick:this.item.onClick}),i(this.props.chipAttrs??{}),i(e)),void 0,String(e.index));initClasses(){return{main:{},item:this.naming.getSubClass(`item`)}}initExpose(){return{}}initRender(){let e=this.renderList();return this.initSlot(`default`,e),s(`div`,n(this.getAttrs(),{ref:this.element,class:this.classes?.value.main,style:this.styles?.value}),e)}initStyles(){return{}}},k={modelSelected:void 0,selected:void 0,readonly:!0}})))()}var j;function M(){return(M=e((()=>{A(),j={...k}})))()}var N;function P(){return(P=e((()=>{d(),A(),T(),M(),N=te({name:`D1ChipGroup`,inheritAttrs:!1,__name:`D1ChipGroup`,props:o({modelSelected:{type:[Number,String,Boolean,Array]},"onUpdate:selected":{type:Function},"onUpdate:modelSelected":{type:Function},readonly:{type:Boolean},selected:{type:[Number,String,Boolean,Array]},list:{},iconWhenSelected:{type:Boolean},multiple:{type:Boolean},keyLabel:{},keyValue:{},chipAttrs:{}},j),emits:[`click`,`clickLite`,`update:selected`,`update:modelSelected`],setup(e,{expose:t,emit:n}){let r=n,i=e,a=u(()=>({main:{"d1-chipGroup":!0}})),o=u(()=>({})),s=new O(`d1.chipGroup`,i,{emits:r,classes:a,styles:o,components:{chip:E}}),c=s.render();return t(s.expose()),c}})})))()}var F;function I(){return(I=e((()=>{P(),F=N})))()}var L,R,z,B;function V(){return(V=e((()=>{b(),M(),L=[{name:`chipAttrs`,type:`ConstrBind<ChipProps>`},{name:`iconWhenSelected`,type:`boolean`},{name:`keyLabel`,type:`string`},{name:`keyValue`,type:`string`},{name:`list`,type:`ChipGroupData`},{name:`modelSelected`,type:`ListSelectedList`},{name:`multiple`,type:`boolean`},{name:`onUpdate:modelSelected`,type:`((value: ListSelectedList) => void)`},{name:`onUpdate:selected`,type:`((value: ListSelectedList) => void)`},{name:`readonly`,type:`boolean`},{name:`selected`,type:`ListSelectedList`}],R=[{name:`default`,description:`Slot for displaying a custom list of chips / Слот для отображения пользовательского списка чипов`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]}],z=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`update:modelSelected`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`ListSelectedList`}]},{name:`update:selected`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`ListSelectedList`}]}],B={component:`ChipGroup`,props:L,slots:R,events:z,defaults:j,wikiDesign:_}})))()}var H;function U(){return(U=e((()=>{g(),v(),V(),H=new h(B.component,B.props,B.defaults,B.wikiDesign,y,f)})))()}var W=t({ChipGroup:()=>J,ChipGroupSelection:()=>Y,ChipGroupTestPropsAndSlots:()=>Z,ChipGroupVModel:()=>X,__namedExportsOrder:()=>Q,default:()=>q}),G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ne(),I(),U(),C(),d(),ie(),{expect:G,userEvent:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/ChipGroup`,component:F,parameters:{design:`d1`,docs:{description:{component:H.getDescription()}}},argTypes:H.getWiki(),args:H.getValues()},J={render:e=>({components:{D1ChipGroup:F},setup:()=>({args:e}),template:`
      <D1ChipGroup v-bind="args" />
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-chipGroup`);await G(t).toBeInTheDocument()}},Y={name:`Состояния выбора`,render:()=>({components:{D1ChipGroup:F},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ChipGroup data-testid="cg-single" :list="['Option 1', 'Option 2', 'Option 3']" selected="2"/>
          <D1ChipGroup data-testid="cg-multi" :list="['Option 1', 'Option 2', 'Option 3', 'Option 4']" :selected="['2', '3']"/>
          <D1ChipGroup
            data-testid="cg-icon-selected"
            :list="[
              { label: 'Option 1', icon: 'check', value: 'option1' },
              { label: 'Option 2', icon: 'check', value: 'option2' },
              { label: 'Option 3', icon: 'check', value: 'option3' }
            ]"
            :selected="['option2']"
            :icon-when-selected="true"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{await G(e.querySelectorAll(`[data-testid="cg-single"] .d1-chipGroup__item`).length).toBe(3),await G(e.querySelectorAll(`[data-testid="cg-multi"] .d1-chipGroup__item`).length).toBe(4),await G(e.querySelectorAll(`[data-testid="cg-icon-selected"] .d1-chipGroup__item`).length).toBe(3)}},X={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1ChipGroup:F},setup(){return{multipleSelected:a([`option1`,`option3`])}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="cg-vmodel-value">Current value: {{ multipleSelected }}</span>
            <button data-testid="cg-btn-12" class="wiki-storybook-button" @click="multipleSelected = ['option1', 'option2']">Select 1,2</button>
            <button data-testid="cg-btn-123" class="wiki-storybook-button" @click="multipleSelected = ['option1', 'option2', 'option3']">Add 3</button>
            <button data-testid="cg-btn-clear" class="wiki-storybook-button wiki-storybook-button--warning" @click="multipleSelected = []">Clear all</button>
          </div>
          <D1ChipGroup
            data-testid="cg-vmodel"
            v-model:selected="multipleSelected"
            :list="[
              { label: 'Option 1', value: 'option1', icon: 'check' },
              { label: 'Option 2', value: 'option2', icon: 'check' },
              { label: 'Option 3', value: 'option3', icon: 'check' }
            ]"
            :readonly="false"
            multiple
            :icon-when-selected="true"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`[data-testid="cg-vmodel"] .d1-chipGroup__item`)[1];t&&await K.click(t),await G(e.querySelector(`[data-testid="cg-vmodel-value"]`)).toHaveTextContent(`option2`);let n=e.querySelector(`[data-testid="cg-btn-clear"]`);n&&await K.click(n),await G(e.querySelector(`[data-testid="cg-vmodel-value"]`)).toHaveTextContent(`[]`)}},Z={name:`Тест: Кастомные ключи, числовой ноль, readonly, chipAttrs, события и слот default`,render:()=>({components:{D1ChipGroup:F,D1Chip:w},setup(){let e=a(0),t=a(`none`);return{selected:e,lastClicked:t,onClickLite:e=>{t.value=e?.value}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ChipGroup
            data-testid="cg-custom"
            v-model:selected="selected"
            :list="[
              { title: 'Zero Choice', code: 0 },
              { title: 'Second Choice', code: 'two' }
            ]"
            key-label="title"
            key-value="code"
            :readonly="false"
            :chip-attrs="{ inverse: true }"
            @click-lite="onClickLite"
          >
            <template #default>
              <D1Chip data-testid="cg-slot-chip" label="Slot Chip" />
            </template>
          </D1ChipGroup>
          <D1ChipGroup
            data-testid="cg-readonly"
            :list="[
              { label: 'Locked 1', value: 'l1' },
              { label: 'Locked 2', value: 'l2' }
            ]"
            selected="l1"
            readonly
          />
          <output data-testid="cg-test-output">{{ String(selected) }}:{{ String(lastClicked) }}</output>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`[data-testid="cg-custom"] .d1-chipGroup__item`);await G(t.length).toBe(2),await G(t[0]).toHaveTextContent(`Zero Choice`),await G(e.querySelector(`[data-testid="cg-slot-chip"]`)).toHaveTextContent(`Slot Chip`),t[1]&&await K.click(t[1]),await G(e.querySelector(`[data-testid="cg-test-output"]`)).toHaveTextContent(`two:two`),t[0]&&await K.click(t[0]),await G(e.querySelector(`[data-testid="cg-test-output"]`)).toHaveTextContent(`0:0`)}},Q=[`ChipGroup`,`ChipGroupSelection`,`ChipGroupVModel`,`ChipGroupTestPropsAndSlots`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChipGroup },
    setup: () => ({ args }),
    template: \`
      <D1ChipGroup v-bind="args" />
    \`
  }),
  play: async ({ canvasElement }) => {
    const groupElement = canvasElement.querySelector('.d1-chipGroup')
    await expect(groupElement).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Состояния выбора',
  render: () => ({
    components: { D1ChipGroup },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ChipGroup data-testid="cg-single" :list="['Option 1', 'Option 2', 'Option 3']" selected="2"/>
          <D1ChipGroup data-testid="cg-multi" :list="['Option 1', 'Option 2', 'Option 3', 'Option 4']" :selected="['2', '3']"/>
          <D1ChipGroup
            data-testid="cg-icon-selected"
            :list="[
              { label: 'Option 1', icon: 'check', value: 'option1' },
              { label: 'Option 2', icon: 'check', value: 'option2' },
              { label: 'Option 3', icon: 'check', value: 'option3' }
            ]"
            :selected="['option2']"
            :icon-when-selected="true"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('[data-testid="cg-single"] .d1-chipGroup__item').length).toBe(3)
    await expect(canvasElement.querySelectorAll('[data-testid="cg-multi"] .d1-chipGroup__item').length).toBe(4)
    await expect(canvasElement.querySelectorAll('[data-testid="cg-icon-selected"] .d1-chipGroup__item').length).toBe(3)
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1ChipGroup },
    setup() {
      const multipleSelected = ref<string[]>(['option1', 'option3'])
      return {
        multipleSelected
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="cg-vmodel-value">Current value: {{ multipleSelected }}</span>
            <button data-testid="cg-btn-12" class="wiki-storybook-button" @click="multipleSelected = ['option1', 'option2']">Select 1,2</button>
            <button data-testid="cg-btn-123" class="wiki-storybook-button" @click="multipleSelected = ['option1', 'option2', 'option3']">Add 3</button>
            <button data-testid="cg-btn-clear" class="wiki-storybook-button wiki-storybook-button--warning" @click="multipleSelected = []">Clear all</button>
          </div>
          <D1ChipGroup
            data-testid="cg-vmodel"
            v-model:selected="multipleSelected"
            :list="[
              { label: 'Option 1', value: 'option1', icon: 'check' },
              { label: 'Option 2', value: 'option2', icon: 'check' },
              { label: 'Option 3', value: 'option3', icon: 'check' }
            ]"
            :readonly="false"
            multiple
            :icon-when-selected="true"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const secondChip = canvasElement.querySelectorAll('[data-testid="cg-vmodel"] .d1-chipGroup__item')[1]
    if (secondChip) {
      await userEvent.click(secondChip)
    }
    await expect(canvasElement.querySelector('[data-testid="cg-vmodel-value"]')).toHaveTextContent('option2')

    const clearButton = canvasElement.querySelector('[data-testid="cg-btn-clear"]')
    if (clearButton) {
      await userEvent.click(clearButton)
    }
    await expect(canvasElement.querySelector('[data-testid="cg-vmodel-value"]')).toHaveTextContent('[]')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Кастомные ключи, числовой ноль, readonly, chipAttrs, события и слот default',
  render: () => ({
    components: { D1ChipGroup, D1Chip },
    setup() {
      const selected = ref<number | string>(0)
      const lastClicked = ref<unknown>('none')
      const onClickLite = (payload: { value?: unknown }) => {
        lastClicked.value = payload?.value
      }
      return { selected, lastClicked, onClickLite }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ChipGroup
            data-testid="cg-custom"
            v-model:selected="selected"
            :list="[
              { title: 'Zero Choice', code: 0 },
              { title: 'Second Choice', code: 'two' }
            ]"
            key-label="title"
            key-value="code"
            :readonly="false"
            :chip-attrs="{ inverse: true }"
            @click-lite="onClickLite"
          >
            <template #default>
              <D1Chip data-testid="cg-slot-chip" label="Slot Chip" />
            </template>
          </D1ChipGroup>
          <D1ChipGroup
            data-testid="cg-readonly"
            :list="[
              { label: 'Locked 1', value: 'l1' },
              { label: 'Locked 2', value: 'l2' }
            ]"
            selected="l1"
            readonly
          />
          <output data-testid="cg-test-output">{{ String(selected) }}:{{ String(lastClicked) }}</output>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const customItems = canvasElement.querySelectorAll('[data-testid="cg-custom"] .d1-chipGroup__item')
    await expect(customItems.length).toBe(2)
    await expect(customItems[0]).toHaveTextContent('Zero Choice')
    await expect(canvasElement.querySelector('[data-testid="cg-slot-chip"]')).toHaveTextContent('Slot Chip')

    if (customItems[1]) {
      await userEvent.click(customItems[1])
    }
    await expect(canvasElement.querySelector('[data-testid="cg-test-output"]')).toHaveTextContent('two:two')

    if (customItems[0]) {
      await userEvent.click(customItems[0])
    }
    await expect(canvasElement.querySelector('[data-testid="cg-test-output"]')).toHaveTextContent('0:0')
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,W as i,Y as n,H as o,X as r,U as s,J as t};