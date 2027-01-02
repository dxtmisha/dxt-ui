import{n as c,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{At as n,En as r,Gt as i,O as a,Pr as o,Tn as s,V,Vn as l,Yn as u,a as ee,b,bi as te,dr as ne,fr as f,i as re,jn as p,or as m,rr as ie,un as h,yi as ae}from"./iframe-DcaNqZNv.js";import{n as oe}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{n as g,t as se}from"./AriaStaticInclude-BETaxNx0-CbaHi6A6.js";import{n as _,t as ce}from"./TextInclude-CM-xnE9r-DAdbgQJp.js";import{n as le,t as ue}from"./EnabledInclude-DhOm4h2O-CKGgPmp-.js";import{n as de,t as et}from"./SkeletonInclude-Dwxu1AHn-BI-dh04L.js";import{n as tt,t as v}from"./LabelInclude-DVJTFCyu-xZj2OvAP.js";import{n as nt,t as rt}from"./ModelValueInclude-1tvOZe2t-DVauTJhJ.js";import{n as it,t as y}from"./Image-CFohzWCQ.js";import{d as at,f as ot,l as st,n as ct,o as d,t as lt}from"./wiki-_4Is9OVk.js";import{n as ut,t as dt}from"./Icon-nMBRmcMw.js";import{n as en,t as tn}from"./D1Skeleton-D8JGZ40E.js";var x,S,C,w,T;function E(){return(E=c((()=>{b(),l(),se(),le(),tt(),rt(),ce(),de(),x=class{props;enabled;model;emits;constructor(e,t,n,r){this.props=e,this.enabled=t,this.model=n,this.emits=r}isItemDisabled(e){return this.enabled().isDisabled||e.disabled?!0:!(!e.outOfStock||this.props.allowOutOfStockClick)}isSelected(e){let t=this.getValue();return this.props.multiple?p(t)&&t.includes(e):t===e}getItems(){return this.props.items??[]}getSelectedItems(){let e=this.getValue();if(this.props.multiple){if(!p(e)||e.length===0)return[];let t=new Set(e);return this.getItems().filter(e=>t.has(e.value))}return e===void 0?[]:this.getItems().filter(t=>t.value===e)}getSelectedLabel(){return this.getSelectedItems().map(e=>e.label).join(`, `)}getValue(){return this.model().get()}clear(){if(!this.enabled().isEnabled)return;let e=this.getValue();if(this.props.multiple){if(p(e)&&e.length===0)return;this.model().set([])}else e!==void 0&&this.model().set(void 0)}select(e){let t=this.getItems().find(t=>t.value===e),n=this.getValue(),r,i;if(!t||!this.enabled().isEnabled||this.isItemDisabled(t))return n;if(this.props.multiple){let t=p(n)?[...n]:[],a=t.indexOf(e);a>=0?(t.splice(a,1),i=!1):(t.push(e),i=!0),r=t}else if(n===e&&this.props.allowEmpty)r=void 0,i=!1;else if(n===e)return n;else r=e,i=!0;this.model().set(r);let a={value:r,item:t,selected:i};return this.emits?.(`change`,r,a),r}},S=/[;{}<>'"\\\r\n]|\/\*|\*\/|\b(?:url|expression)\s*\(|@import\b/i,C=class e extends re{static sanitizeColor(e){if(!n(e)||!i(e))return;let t=e.trim();if(!(t.length===0||S.test(t)))return t}constructorItems={enabled:{item:ue,parameters:()=>[this.props]},label:{item:v,canCreate:()=>v.is(this.props,this.slots?.label?{label:this.slots.label}:void 0),parameters:()=>[this.props,this.naming,void 0,this.slots,void 0,void 0,!0,()=>this.callInstance(`skeleton`,e=>e)]},model:{item:nt,parameters:()=>[`value`,this.emits,void 0,u(()=>this.props.modelValue??this.props.value),()=>this.props.readonly]},skeleton:et.getConstrItem(this.props,this.naming,[`classText`]),state:{item:x,parameters:()=>[this.props,()=>this.i(`enabled`),()=>this.i(`model`),this.emits]},text:_.getConstrItem(this.props)};activeTabIndex=u(()=>{let e=this.i(`state`),t=e.getItems(),n=t.findIndex(t=>e.isSelected(t.value)&&!e.isItemDisabled(t));return n>=0?n:t.findIndex(t=>!e.isItemDisabled(t))});get ariaList(){let e=this.callInstance(`label`,e=>e.is?e.id:void 0);return{...g.role(this.props.multiple?`group`:`radiogroup`),...this.props.ariaLabel?g.label(this.props.ariaLabel):e?g.labelledby(e):{},...g.readonly(!!this.props.readonly)}}get classes(){return{[this.naming.getStatusClass(`multiple`)]:!!this.props.multiple}}isVisualSwatch(t){return!!e.sanitizeColor(t.color)||i(t.image)}getItemBinds(e,t){let n=this.i(`state`),r=this.i(`enabled`),i=n.isSelected(e.value),a=n.isItemDisabled(e),o=e.outOfStock?this.i(`text`).unavailable:void 0,s=this.isVisualSwatch(e)?void 0:e.caption?.trim(),V=[e.label];s&&V.push(s),e.outOfStock&&o&&V.push(o);let l=V.join(`, `),u=this.props.multiple?void 0:this.getRovingTabIndex(t,a);return{type:`button`,...this.props.multiple?g.pressed(i):{...g.role(`radio`),...g.checked(i),tabindex:u},...g.label(l),disabled:a,...r.isReadonly&&!a?g.disabled(!0):{},onClick:()=>n.select(e.value),onKeydown:e=>this.onKeydown(e,t)}}getItemClasses(t){let n=this.i(`state`),r=this.isVisualSwatch(t);return{[this.naming.getStatusClass(`selected`)]:n.isSelected(t.value),[this.naming.getStatusClass(`disabled`)]:n.isItemDisabled(t),[this.naming.getStatusClass(`outOfStock`)]:!!t.outOfStock,[this.naming.getStatusClass(`visual`)]:r,[this.naming.getStatusClass(`split`)]:r&&!!e.sanitizeColor(t.colorSecondary)}}getItemStyles(t){let n={},r=e.sanitizeColor(t.color),i=e.sanitizeColor(t.colorSecondary);return r&&(n[this.naming.getStyle(`color`)]=r),i&&(n[this.naming.getStyle(`color-secondary`)]=i),n}getSkeletonClass(e){return this.callInstance(`skeleton`,t=>this.props.isSkeleton?{[t.classesSkeleton[e]]:!0}:{},{})}getSlotData(e,t){let n=this.i(`state`);return{item:e,index:t,selected:n.isSelected(e.value),disabled:n.isItemDisabled(e),outOfStock:!!e.outOfStock,select:()=>n.select(e.value)}}getRovingTabIndex(e,t){return t?-1:e===this.activeTabIndex.value?0:-1}onKeydown(e,t){if(e.isComposing||r(e))return;let n=this.i(`state`),i=n.getItems();if(i.length===0)return;let a=0,o;switch(e.key){case`ArrowRight`:a=h(this.element.value)?-1:1;break;case`ArrowLeft`:a=h(this.element.value)?1:-1;break;case`ArrowDown`:a=1;break;case`ArrowUp`:a=-1;break;case`Home`:o=0;break;case`End`:o=i.length-1}if(a===0&&o===void 0)return;if(a!==0)for(let e=1;e<=i.length;e++){let r=((t+a*e)%i.length+i.length)%i.length,s=i[r];if(s&&!n.isItemDisabled(s)){o=r;break}}else if(o!==void 0){let e=o===0?1:-1;for(let t=0;t<i.length;t++){let r=o+e*t,a=i[r];if(a&&!n.isItemDisabled(a)){o=r;break}}}if(o===void 0)return;let V=i[o];if(V&&!n.isItemDisabled(V)&&(e.preventDefault(),this.props.multiple||n.select(V.value),s()&&this.element.value)){let e=`button.${this.naming.getSubClass(`item`)}`;this.element.value.querySelectorAll(e)[o]?.focus()}}},w=class extends a{item;constructor(e,t,n,r=C){super(e,t,n),this.item=this.createLogic(r)}renderHeader=()=>{let e=this.item.callInstanceArray(`label`,e=>e.render()),t=this.props.selectedLabelShow?this.item.i(`state`).getSelectedLabel():``,n=t.trim().length>0;return e.length===0&&!n?[]:[m(`div`,this.getKeyClass(`header`),[...e,...n?[m(`span`,{key:`selectedLabel`,class:[this.classes?.value.selectedLabel,this.item.getSkeletonClass(`classTextVariant`)]},t)]:[]])]};renderItem=(e,t)=>{let n=this.item.getSlotData(e,t),r=[this.classes?.value.item,this.item.getItemClasses(e),this.item.getSkeletonClass(`classBackground`)],a=f({key:e.value,class:r,style:this.item.getItemStyles(e)},this.item.getItemBinds(e,t));if(this.slots?.item)return m(`button`,a,[this.slots.item(n)]);let o=this.item.isVisualSwatch(e),s=[];if(o){let t=[];if(C.sanitizeColor(e.colorSecondary)&&t.push(m(`span`,{class:this.classes?.value.swatchSecondary,...g.hidden()})),i(e.image)&&t.push(...this.components?.render(`image`,f(this.props.imageAttrs??{},{value:e.image,class:this.classes?.value.image,alt:``}))??[]),n.selected&&i(this.props.iconCheck)){let e=this.components?.render(`icon`,f(this.props.iconAttrs??{},ee(this.props.iconCheck,`icon`)))??[];e.length>0&&t.push(m(`span`,{class:this.classes?.value.check,...g.hidden()},e))}s.push(m(`span`,{class:this.classes?.value.swatch},t))}else s.push(m(`span`,{class:this.classes?.value.text},[e.label,...e.caption?.trim()?[m(`span`,{class:this.classes?.value.caption},e.caption)]:[]]));return e.outOfStock&&s.push(m(`span`,{class:this.classes?.value.strike,...g.hidden()})),m(`button`,a,s)};initClasses(){return{main:this.item.classes,header:this.naming.getSubClass(`header`),label:this.naming.getSubClass(`label`),selectedLabel:this.naming.getSubClass(`selectedLabel`),list:this.naming.getSubClass(`list`),item:this.naming.getSubClass(`item`),swatch:this.naming.getSubClass(`swatch`),swatchSecondary:this.naming.getSubClass(`swatchSecondary`),image:this.naming.getSubClass(`image`),text:this.naming.getSubClass(`text`),check:this.naming.getSubClass(`check`),strike:this.naming.getSubClass(`strike`),caption:this.naming.getSubClass(`caption`)}}initExpose(){return{getValue:()=>this.item.i(`state`).getValue(),select:e=>this.item.i(`state`).select(e),clear:()=>this.item.i(`state`).clear()}}initRender(){let e=this.item.i(`state`).getItems(),t=[...this.renderHeader(),m(`div`,f(this.getKeyClass(`list`),this.item.ariaList),e.map((e,t)=>this.renderItem(e,t)))];return this.initSlot(`default`,t),m(`div`,f(this.getAttrs(),this.getRootBindings()),t)}},T={iconCheck:`check`,selectedLabelShow:!0,shape:`rounded`,wrap:!0}})))()}var D,O;function k(){return(k=c((()=>{E(),D={shape:[`circle`,`rounded`,`square`,`pill`],size:[`sm`,`md`,`lg`],palette:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},O={...T,shape:`rounded`,wrap:!0,size:`md`}})))()}var A;function j(){return(j=c((()=>{l(),b(),E(),ut(),it(),k(),A=ie({name:`D1Swatch`,inheritAttrs:!1,__name:`D1Swatch`,props:ne({ariaLabel:{},readonly:{type:Boolean},disabled:{type:Boolean},label:{},labelId:{},modelValue:{},"onUpdate:value":{type:[Function,Array]},"onUpdate:modelValue":{type:[Function,Array]},isSkeleton:{type:Boolean},textUnavailable:{type:[String,Function]},value:{},items:{},multiple:{type:Boolean},allowEmpty:{type:Boolean},selectedLabelShow:{type:Boolean},allowOutOfStockClick:{type:Boolean},iconCheck:{},imageAttrs:{},iconAttrs:{},shape:{},wrap:{type:Boolean},size:{},palette:{}},O),emits:[`update:value`,`update:modelValue`,`change`],setup(e,{expose:t,emit:n}){let r=e,i=u(()=>({main:{"d1-swatch":!0,[`d1-swatch--shape--${r.shape}`]:V(D.shape,r.shape),"d1-swatch--wrap":r.wrap,"d1-swatch--disabled":r.disabled,"d1-swatch--readonly":r.readonly,[`d1-swatch--size--${r.size}`]:V(D.size,r.size),[`d1-palette d1-palette--${r.palette}`]:V(D.palette,r.palette)}})),a=u(()=>({})),o=new w(`d1.swatch`,r,{emits:n,classes:i,styles:a,components:{icon:dt,image:y}}),s=o.render();return t(o.expose()),s}})})))()}var M;function N(){return(N=c((()=>{j(),M=A})))()}var P,F,I,L;function R(){return(R=c((()=>{lt(),k(),P=[{name:`allowEmpty`,type:`boolean`},{name:`allowOutOfStockClick`,type:`boolean`},{name:`ariaLabel`,type:`string`},{name:`disabled`,type:`boolean`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconCheck`,type:`IconValue<IconProps>`},{name:`imageAttrs`,type:`ConstrBind<ImageProps>`},{name:`isSkeleton`,type:`boolean`},{name:`items`,type:`readonly SwatchItem[]`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`modelValue`,type:`SwatchValue`},{name:`multiple`,type:`boolean`},{name:`onUpdate:modelValue`,type:`ModelUpdateHandler<SwatchValue>`},{name:`onUpdate:value`,type:`ModelUpdateHandler<SwatchValue>`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`readonly`,type:`boolean`},{name:`selectedLabelShow`,type:`boolean`},{name:`shape`,type:`string`,option:[`circle`,`rounded`,`square`,`pill`]},{name:`size`,type:`string`,option:[`sm`,`md`,`lg`]},{name:`textUnavailable`,type:`TextValue`},{name:`value`,type:`SwatchValue`},{name:`wrap`,type:`boolean`}],F=[{name:`default`,description:`Extra content appended to the root / Дополнительное содержимое в корне`,properties:[{name:`props`,type:`(() => any) | undefined`}]},{name:`item`,description:`Custom swatch item content slot / Пользовательский слот содержимого варианта`,properties:[{name:`props`,type:`(SwatchSlotData) | undefined`}]},{name:`label`,description:`Custom group label slot / Пользовательский слот заголовка группы`,properties:[{name:`props`,type:`(() => any) | undefined`}]}],I=[{name:`change`,description:`Emitted when the selected swatch value changes / Испускается при изменении выбранного варианта`,properties:[{name:`value`,type:`SwatchValue`},{name:`data`,type:`SwatchEventData`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`SwatchValue`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`SwatchValue`}]}],L={component:`Swatch`,props:P,slots:F,events:I,defaults:O,wikiDesign:ct}})))()}var z;function B(){return(B=c((()=>{ot(),d(),R(),z=new at(L.component,L.props,L.defaults,L.wikiDesign,st,oe)})))()}var t=e({Swatch:()=>q,SwatchColorsAndSplit:()=>J,SwatchTestSkeleton:()=>Z,SwatchTestStates:()=>X,SwatchTextAndMultiple:()=>Y,__namedExportsOrder:()=>Q,default:()=>K}),H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=c((()=>{ae(),N(),B(),en(),l(),te(),{expect:H,within:U,userEvent:W,waitFor:G}=__STORYBOOK_MODULE_TEST__,K={title:`Ui/Swatch`,component:M,parameters:{design:`d1`,docs:{description:{component:z.getDescription()}}},argTypes:z.getWiki(),args:z.getValues()},q={render:e=>({components:{D1Swatch:M},setup:()=>({args:e}),template:`
      <D1Swatch
      v-bind="args"
      label="Color"
      value="forest"
      :items="[
        { value: 'forest', label: 'Forest Green', color: '#2e6f40' },
        { value: 'cream', label: 'Cream', color: '#f5f0e6' },
        { value: 'navy', label: 'Navy', color: '#1b365d', outOfStock: true }
      ]"
    />
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-swatch`);await H(t).toBeInTheDocument(),await H(t?.querySelector(`[role="radiogroup"]`)).toBeInTheDocument(),await H(t?.querySelectorAll(`button`).length).toBe(3)}},J={name:`Цвета, двухцветные комбинации и формы`,render:()=>({components:{D1Swatch:M},setup(){return{selectedColor:o(`olive`),colorItems:[{value:`olive`,label:`Olive`,color:`#556b2f`},{value:`duotone`,label:`Ocean / Sand`,color:`#1d4ed8`,colorSecondary:`#f5deb3`},{value:`white`,label:`Chalk White`,color:`#ffffff`}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Swatch
            v-model="selectedColor"
            label="Finish"
            shape="circle"
            :items="colorItems"
            data-testid="swatch-circle"
          />
          <D1Swatch
            v-model="selectedColor"
            shape="square"
            :selected-label-show="false"
            :items="colorItems"
            data-testid="swatch-square"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=U(e),n=t.getByTestId(`swatch-circle`);await H(n).toHaveClass(`d1-swatch--shape--circle`),await H(n.querySelector(`.d1-swatch__selectedLabel`)).toHaveTextContent(`Olive`),await H(n.querySelector(`.d1-swatch__swatchSecondary`)).toBeInTheDocument(),await H(t.getByTestId(`swatch-square`)).toHaveClass(`d1-swatch--shape--square`)}},Y={name:`Текстовые пилюли, множественный выбор и наличие`,render:()=>({components:{D1Swatch:M},setup(){let e=o([`500g`]),t=o(`none`);return{selectedSizes:e,lastEvent:t,sizeItems:[{value:`250g`,label:`250 g`},{value:`500g`,label:`500 g`,caption:`Popular`},{value:`1kg`,label:`1 kg`,outOfStock:!0}],onChange:(e,n)=>{t.value=n.item.label+` -> `+String(e)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Swatch
            v-model="selectedSizes"
            label="Pack weight"
            shape="pill"
            multiple
            :items="sizeItems"
            data-testid="swatch-multiple"
            @change="onChange"
          />
          <div class="wiki-storybook-card" data-testid="swatch-output">{{ lastEvent }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=U(e),n=t.getByTestId(`swatch-multiple`);await H(n).toHaveClass(`d1-swatch--multiple`);let r=n.querySelectorAll(`button`);await H(r[2]).toBeDisabled(),await W.click(r[0]),await G(async()=>{await H(t.getByTestId(`swatch-output`)).toHaveTextContent(`250 g`)})}},X={name:`Тест: методы expose, wrap, disabled и readonly`,render:()=>({components:{D1Swatch:M},setup(){let e=o(),t=o(`s`);return{swatchReference:e,exposeValue:t,items:[{value:`s`,label:`S`},{value:`m`,label:`M`}],clearValue:()=>{e.value?.clear(),t.value=e.value?.getValue()}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Swatch ref="swatchReference" v-model="exposeValue" :wrap="false" :items="items" data-testid="swatch-nowrap" />
          <button class="wiki-storybook-button" data-testid="swatch-clear" @click="clearValue">Clear</button>
          <div class="wiki-storybook-card" data-testid="swatch-expose-output">{{ String(exposeValue) }}</div>
          <D1Swatch disabled :items="items" data-testid="swatch-disabled" />
          <D1Swatch readonly :items="items" data-testid="swatch-readonly" />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=U(e);await H(t.getByTestId(`swatch-nowrap`)).not.toHaveClass(`d1-swatch--wrap`),await H(t.getByTestId(`swatch-disabled`)).toHaveClass(`d1-swatch--disabled`),await H(t.getByTestId(`swatch-readonly`)).toHaveClass(`d1-swatch--readonly`),await W.click(t.getByTestId(`swatch-clear`)),await G(async()=>{await H(t.getByTestId(`swatch-expose-output`)).toHaveTextContent(`undefined`)})}},Z={name:`Тест: состояние скелетона`,render:()=>({components:{D1Swatch:M,D1Skeleton:tn},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton">
              <D1Swatch is-skeleton :items="[{ value: 'a', label: 'Red', color: '#dc2626' }]" />
            </div>
          </D1Skeleton>
          <div data-testid="ready">
            <D1Swatch :items="[{ value: 'a', label: 'Red', color: '#dc2626' }]" />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=U(e);await H(t.getByTestId(`skeleton`).querySelector(`[class*="skeleton"]`)).not.toBeNull(),await H(t.getByTestId(`ready`).querySelector(`[class*="skeleton"]`)).toBeNull()}},Q=[`Swatch`,`SwatchColorsAndSplit`,`SwatchTextAndMultiple`,`SwatchTestStates`,`SwatchTestSkeleton`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Swatch },
    setup: () => ({ args }),
    template: \`
      <D1Swatch
      v-bind="args"
      label="Color"
      value="forest"
      :items="[
        { value: 'forest', label: 'Forest Green', color: '#2e6f40' },
        { value: 'cream', label: 'Cream', color: '#f5f0e6' },
        { value: 'navy', label: 'Navy', color: '#1b365d', outOfStock: true }
      ]"
    />
    \`
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.d1-swatch')
    await expect(root).toBeInTheDocument()
    await expect(root?.querySelector('[role="radiogroup"]')).toBeInTheDocument()
    await expect(root?.querySelectorAll('button').length).toBe(3)
  }
  // :story-main [!] System label / Системная метка
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Цвета, двухцветные комбинации и формы',
  render: () => ({
    components: { D1Swatch },
    setup() {
      const selectedColor = ref<SwatchValue>('olive')
      const colorItems = [
        { value: 'olive', label: 'Olive', color: '#556b2f' },
        { value: 'duotone', label: 'Ocean / Sand', color: '#1d4ed8', colorSecondary: '#f5deb3' },
        { value: 'white', label: 'Chalk White', color: '#ffffff' }
      ]
      return { selectedColor, colorItems }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Swatch
            v-model="selectedColor"
            label="Finish"
            shape="circle"
            :items="colorItems"
            data-testid="swatch-circle"
          />
          <D1Swatch
            v-model="selectedColor"
            shape="square"
            :selected-label-show="false"
            :items="colorItems"
            data-testid="swatch-square"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const circleRoot = canvas.getByTestId('swatch-circle')
    await expect(circleRoot).toHaveClass('d1-swatch--shape--circle')
    await expect(circleRoot.querySelector('.d1-swatch__selectedLabel')).toHaveTextContent('Olive')
    await expect(circleRoot.querySelector('.d1-swatch__swatchSecondary')).toBeInTheDocument()
    await expect(canvas.getByTestId('swatch-square')).toHaveClass('d1-swatch--shape--square')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Текстовые пилюли, множественный выбор и наличие',
  render: () => ({
    components: { D1Swatch },
    setup() {
      const selectedSizes = ref<SwatchValue>(['500g'])
      const lastEvent = ref('none')
      const sizeItems = [
        { value: '250g', label: '250 g' },
        { value: '500g', label: '500 g', caption: 'Popular' },
        { value: '1kg', label: '1 kg', outOfStock: true }
      ]
      const onChange = (value: SwatchValue, data: SwatchEventData) => {
        lastEvent.value = data.item.label + ' -> ' + String(value)
      }
      return { selectedSizes, lastEvent, sizeItems, onChange }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Swatch
            v-model="selectedSizes"
            label="Pack weight"
            shape="pill"
            multiple
            :items="sizeItems"
            data-testid="swatch-multiple"
            @change="onChange"
          />
          <div class="wiki-storybook-card" data-testid="swatch-output">{{ lastEvent }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const root = canvas.getByTestId('swatch-multiple')
    await expect(root).toHaveClass('d1-swatch--multiple')
    const buttons = root.querySelectorAll('button')
    await expect(buttons[2]).toBeDisabled()
    await userEvent.click(buttons[0])
    await waitFor(async () => {
      await expect(canvas.getByTestId('swatch-output')).toHaveTextContent('250 g')
    })
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: методы expose, wrap, disabled и readonly',
  render: () => ({
    components: { D1Swatch },
    setup() {
      const swatchReference = ref<SwatchExposeType>()
      const exposeValue = ref<SwatchValue>('s')
      const items = [{ value: 's', label: 'S' }, { value: 'm', label: 'M' }]
      const clearValue = () => {
        swatchReference.value?.clear()
        exposeValue.value = swatchReference.value?.getValue()
      }
      return { swatchReference, exposeValue, items, clearValue }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Swatch ref="swatchReference" v-model="exposeValue" :wrap="false" :items="items" data-testid="swatch-nowrap" />
          <button class="wiki-storybook-button" data-testid="swatch-clear" @click="clearValue">Clear</button>
          <div class="wiki-storybook-card" data-testid="swatch-expose-output">{{ String(exposeValue) }}</div>
          <D1Swatch disabled :items="items" data-testid="swatch-disabled" />
          <D1Swatch readonly :items="items" data-testid="swatch-readonly" />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('swatch-nowrap')).not.toHaveClass('d1-swatch--wrap')
    await expect(canvas.getByTestId('swatch-disabled')).toHaveClass('d1-swatch--disabled')
    await expect(canvas.getByTestId('swatch-readonly')).toHaveClass('d1-swatch--readonly')
    await userEvent.click(canvas.getByTestId('swatch-clear'))
    await waitFor(async () => {
      await expect(canvas.getByTestId('swatch-expose-output')).toHaveTextContent('undefined')
    })
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1Swatch, D1Skeleton },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton">
              <D1Swatch is-skeleton :items="[{ value: 'a', label: 'Red', color: '#dc2626' }]" />
            </div>
          </D1Skeleton>
          <div data-testid="ready">
            <D1Swatch :items="[{ value: 'a', label: 'Red', color: '#dc2626' }]" />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton"]')).not.toBeNull()
    await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton"]')).toBeNull()
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,Y as i,q as n,z as o,J as r,B as s,t};