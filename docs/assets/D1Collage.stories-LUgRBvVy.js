import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{A as n,An as r,Ct as i,En as a,F as o,Hn as s,Pt as c,Rn as l,Rt as ee,Tn as te,Xt as ne,bn as u,c as re,f as d,gn as f,jn as ie,m as ae,mn as p,s as oe,u as m,vn as se,vr as ce,y as le,yn as ue,yr as de}from"./iframe-DVSrIVEG.js";import{t as et}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{n as tt,t as nt}from"./EventClickInclude-BsREgudw-DqHsrNYl.js";import{a as h,d as rt,f as it,l as g,n as at,o as _,s as ot,t as st}from"./wiki-DjMatuzr.js";import{n as ct,t as lt}from"./FocusDirectionInclude-BKo_wRdz-C73I20GQ.js";import{n as ut,t as dt}from"./ModelValueInclude-CgKFxIp5-Dh-52cEN.js";import{n as en,o as tn,t as nn}from"./D1CollageItem-868e-zBR.js";var v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{d(),p(),tt(),ct(),dt(),tn(),v=class{element;previousWidth=0;constructor(e){this.element=e}is(){return!!this.element.value}isResize(){let e=this.element.value?.offsetWidth??0;return e!==this.previousWidth&&(this.previousWidth=e,!0)}getElement(){return this.element}getItems(e){return this.element.value?Array.from(this.element.value.querySelectorAll(`[data-collage-item]${e??``}`)):[]}},y=class{naming;elementItem;static is(e){return e?.variant===`masonryHorizontal`||e?.variant===`masonryVertical`}propertyGrow;constructor(e,t){this.naming=e,this.elementItem=t,this.propertyGrow=e.getStyle(`item-grow`)}setGrow(e,t){e.style.setProperty(this.propertyGrow,String(t))}resetGrow(){this.elementItem().getItems().forEach(e=>this.resetGrowItem(e))}resetGrowItem(e){e.style.removeProperty(this.propertyGrow)}},b=class extends m{elementItem;grow;static is(e){return e?.variant===`masonryHorizontal`}constructor(e,t){super(),this.elementItem=e,this.grow=t}cancel(){this.stopAnimationFrame()}onUnmounted=()=>{this.cancel()};resize(){this.startAnimationFrame(()=>{if(!this.elementItem().is())return;let e=this.getLines(),t=e.length-1;if(t<=0)return;let{columnsTotals:n,maxColumns:r}=this.getColumnsTotals(e),i=this.grow();e.forEach((e,a)=>{if(a<t){let t=r-n[a];if(t<=0)return;let o=Math.ceil(t/e.length);e.forEach(e=>{let n=0;t>=o?(n=o,t-=o):t>0&&(n=t,t=0),n>0&&i.setGrow(e,n)})}})})}getColumnsTotals(e){let t=[],n=0;return e.forEach(e=>{let r=0;e.forEach(e=>{let t=parseInt(e.dataset.width||`1`,10);r+=Number.isNaN(t)||t<=0?1:t}),n<r&&(n=r),t.push(r)}),{columnsTotals:t,maxColumns:n}}getItemCenter(e){return Math.ceil(e.offsetTop+e.offsetHeight/2)}getLines(){let e=[];return this.elementItem().getItems().forEach(t=>{let n=this.getItemCenter(t),r=e.find(e=>Math.abs(e.center-n)<=16);r?r.items.push(t):e.push({center:n,items:[t]})}),e.sort((e,t)=>e.center-t.center).map(e=>e.items)}},x=class extends m{elementItem;grow;static is(e){return e?.variant===`masonryVertical`}constructor(e,t){super(),this.elementItem=e,this.grow=t}cancel(){this.stopAnimationFrame()}onUnmounted=()=>{this.cancel()};resize(){this.startAnimationFrame(()=>{let e=this.elementItem();if(!e.is())return;let t=[];if(e.getItems().forEach(e=>{let n=parseInt(e.dataset.height||`1`,10),r=!Number.isNaN(n)&&n>0?n:1,i=getComputedStyle(e),a=parseFloat(i.minHeight||`0`),o=a/r;Number.isFinite(o)&&o>0&&e.scrollHeight>a+4&&t.push({element:e,growValue:Math.round(e.scrollHeight/o)})}),t.length>0){let e=this.grow();t.forEach(({element:t,growValue:n})=>{e.setGrow(t,n)})}})}},S=class e extends ae{props;elementItem;grow;masonryHorizontal;masonryVertical;woven;static is(e){return e?.variant===`woven`||e?.variant===`masonryHorizontal`||e?.variant===`masonryVertical`}constructor(e,t,n,r,i,a){super(),this.props=e,this.elementItem=t,this.grow=n,this.masonryHorizontal=r,this.masonryVertical=i,this.woven=a}update=()=>{let e=this.elementItem();if(e.is()&&this.isResize()){let t=e.getElement().value;t&&(this.hasEventItem(`resize`)&&this.getEventItem(`resize`)?.getElement()!==t&&this.removeEventItem(`resize`),this.registerEventItem(`resize`,()=>new ne(t,[`resize`],this.updateByTime),!0)),this.resize()}else this.stopEvents()};updateByTime=()=>{i()&&this.elementItem().isResize()&&this.startTimeout(this.resize,320)};onMounted=()=>{this.stopWatch(),this.registerWatch(ie([()=>this.props.variant,()=>this.props.columns,()=>this.props.cellSize,()=>this.props.images],this.update)),this.update()};onUnmounted=()=>{this.stopAll(),this.stopEvents()};isResize(){return e.is(this.props)}resize=()=>{switch(this.stopTimeout(),this.woven()?.reset(),this.masonryHorizontal()?.cancel(),this.masonryVertical()?.cancel(),this.grow()?.resetGrow(),this.props.variant){case`woven`:this.woven()?.resize();break;case`masonryHorizontal`:this.masonryHorizontal()?.resize();break;case`masonryVertical`:this.masonryVertical()?.resize()}};stopEvents(){this.removeEventItem(`resize`),this.stopTimeout(),this.woven()?.reset(),this.masonryHorizontal()?.cancel(),this.masonryVertical()?.cancel(),this.grow()?.resetGrow()}},C=class extends m{naming;elementItem;static is(e){return e?.variant===`woven`}classCompact;constructor(e,t){super(),this.naming=e,this.elementItem=t,this.classCompact=`${e.getName()}Item--compact`}reset(){this.cancel(),this.elementItem().getItems(`.${this.classCompact}`).forEach(e=>this.resetItem(e))}cancel(){this.stopAnimationFrame()}onUnmounted=()=>{this.cancel()};resize(){this.startAnimationFrame(()=>{let e=this.elementItem();if(!e.is())return;let t=e.getItems(),n=this.getColumns(t);n<=0||t.forEach((e,t)=>{let r=(Math.floor(t/n)+t%n)%2==1;this.setCompact(e,r)})})}isRtl(e){let t=this.elementItem().getElement().value??e,n=getComputedStyle(t).direction;return n?n===`rtl`:t.closest(`[dir]`)?.getAttribute(`dir`)?.toLowerCase()===`rtl`}getColumns(e){let t=e.length;if(t===0)return 0;let n=this.isRtl(e[0]),r=e[0].offsetLeft;for(let i=1;i<t;i++){let t=e[i].offsetLeft;if(n?t>=r:t<=r)return i;r=t}return t}setCompact(e,t){e.classList.toggle(this.classCompact,t)}resetItem(e){e.classList.remove(this.classCompact)}},w=class extends le{constructorItems={data:{item:re,canCreate:()=>ee(this.props.images),parameters:()=>[s(this.props,`images`),void 0,void 0,void 0,void 0,f(()=>this.i(`model`).value.value),s(this.props,`keyValue`),s(this.props,`keyLabel`)]},elementItem:{item:v,parameters:()=>[this.element]},event:{item:nt,parameters:()=>[void 0,void 0,this.emits]},focusDirection:{item:lt,canCreate:()=>!!this.props.control,parameters:()=>[this.element,`[data-collage-item]`,`.${this.naming.getDesign()}-collageItem--selected`,`${this.naming.getDesign()}-collageItem--focus`,()=>this.props.control]},grow:{item:y,canCreate:()=>y.is(this.props),parameters:()=>[this.naming,()=>this.i(`elementItem`)]},masonryHorizontal:{item:b,canCreate:()=>b.is(this.props),parameters:()=>[()=>this.i(`elementItem`),()=>this.i(`grow`)]},masonryVertical:{item:x,canCreate:()=>x.is(this.props),parameters:()=>[()=>this.i(`elementItem`),()=>this.i(`grow`)]},model:{item:ut,parameters:()=>[`selected`,this.emits,void 0,f(()=>this.props.modelSelected??this.props.selected),()=>!this.props.control,!0]},variant:{item:S,canCreate:()=>S.is(this.props),conditions:()=>S.is(this.props),parameters:()=>[this.props,()=>this.i(`elementItem`),()=>this.callInstance(`grow`,e=>e),()=>this.callInstance(`masonryHorizontal`,e=>e),()=>this.callInstance(`masonryVertical`,e=>e),()=>this.callInstance(`woven`,e=>e)]},woven:{item:C,canCreate:()=>C.is(this.props),parameters:()=>[this.naming,()=>this.i(`elementItem`)]}};constructor(e,t,n,i,a,o,s,c=!0){super(e,t,n,i,a,o,s,c),ue()&&r(`collage-update`,this.update)}get binds(){return this.callInstance(`focusDirection`,e=>e.binds,{})}get styles(){let e={},t=this.getCellSize();return t!==void 0&&(e[`--${this.naming.getName()}-cell-size`]=t),e}getBindsItem(){return this.callInstance(`focusDirection`,e=>e.bindsItem(),{})}getList(){return this.callInstance(`data`,e=>e.fullData.value,[])}update=()=>{this.callInstance(`variant`,e=>e.update())};onClick=(e,t)=>{this.i(`model`).onClick(e,t),this.i(`event`).onClick(e,t)};getCellSize(){let e=this.props.cellSize;return e===void 0?void 0:o(e)?`${String(e).trim()}px`:typeof e==`number`?void 0:String(e).trim()||void 0}},T=class extends oe{item;constructor(e,t,n,r=w){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}renderBody=()=>u(`div`,{class:this.classes?.value.body},this.renderList());renderItem=(e,t)=>this.components?.renderOne(`collageItem`,a(c({class:this.classes?.value.item,onClick:this.item.onClick,...this.item.getBindsItem()}),c(this.props.collageItemAttrs??{}),c(e)),void 0,String(e.value??e.index??t));renderList=()=>{let e=[],t=this.item.getList(),n=t.length;for(let r=0;r<n;r++){let n=this.renderItem(t[r],r);n&&e.push(n)}return this.initSlot(`default`,e),e};initExpose(){return{getValue:()=>this.item.i(`event`).expose.getValue?.(),getDetail:()=>this.item.i(`event`).expose.getDetail?.(),update:this.item.update}}initClasses(){return{main:{},body:this.naming.getSubClass(`body`),item:this.naming.getSubClass(`item`)}}initStyles(){return this.item.styles}initRender(){return u(`div`,a(this.getAttrs(),this.item.binds,{ref:this.element,class:this.classes?.value.main,style:this.styles?.value}),this.renderBody())}},E={modelSelected:void 0,selected:void 0,columns:`4`,variant:`standard`}})))()}var O;function k(){return(k=e((()=>{en(),O=nn})))()}var A,j;function M(){return(M=e((()=>{D(),A={columns:[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`11`,`12`],variant:[`standard`,`quilted`,`woven`,`masonryHorizontal`,`masonryVertical`]},j={...E,columns:`4`,variant:`standard`}})))()}var N;function P(){return(P=e((()=>{p(),D(),d(),k(),M(),N=se({name:`D1Collage`,inheritAttrs:!1,__name:`D1Collage`,props:te({collageItemAttrs:{},modelSelected:{type:[Number,String,Boolean,Array]},"onUpdate:selected":{type:Function},"onUpdate:modelSelected":{type:Function},images:{},selected:{type:[Number,String,Boolean,Array]},keyValue:{},keyLabel:{},cellSize:{},control:{type:Boolean},columns:{},variant:{}},j),emits:[`click`,`clickLite`,`update:selected`,`update:modelSelected`],setup(e,{expose:t,emit:r}){let i=r,a=e,o=f(()=>({main:{"d1-collage":!0,[`d1-collage--columns--${a.columns}`]:n(A.columns,a.columns),[`d1-collage--variant--${a.variant}`]:n(A.variant,a.variant)}})),s=f(()=>({})),c=new T(`d1.collage`,a,{emits:i,classes:o,styles:s,components:{collageItem:O}}),l=c.render();return t(c.expose()),l}})})))()}var F;function I(){return(I=e((()=>{P(),F=N})))()}var L,R,z,B;function V(){return(V=e((()=>{st(),M(),L=[{name:`cellSize`,type:`string | number`},{name:`collageItemAttrs`,type:`ConstrBind<CollageItemProps>`},{name:`columns`,type:`string`,option:[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`11`,`12`]},{name:`control`,type:`boolean`},{name:`images`,type:`ListRecord<CollageItemProps>`},{name:`keyLabel`,type:`string`},{name:`keyValue`,type:`string`},{name:`modelSelected`,type:`ListSelectedList`},{name:`onUpdate:modelSelected`,type:`((value: ListSelectedList) => void)`},{name:`onUpdate:selected`,type:`((value: ListSelectedList) => void)`},{name:`selected`,type:`ListSelectedList`},{name:`variant`,type:`string`,option:[`standard`,`quilted`,`woven`,`masonryHorizontal`,`masonryVertical`]}],R=[{name:`default`,description:`Default slot for custom content / Слот по умолчанию для пользовательского содержимого`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]}],z=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`update:modelSelected`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`ListSelectedList`}]},{name:`update:selected`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`ListSelectedList`}]}],B={component:`Collage`,props:L,slots:R,events:z,defaults:j,wikiDesign:at}})))()}var H;function U(){return(U=e((()=>{it(),_(),V(),H=new rt(B.component,B.props,B.defaults,B.wikiDesign,ot,et)})))()}var rn=t({Collage:()=>J,CollageTestKeysSlotAndEvents:()=>Z,CollageVModel:()=>X,CollageVariants:()=>Y,__namedExportsOrder:()=>Q,default:()=>q}),W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ce(),I(),U(),p(),_(),de(),{expect:W,within:G,userEvent:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/Collage`,component:F,parameters:{design:`d1`,docs:{description:{component:H.getDescription()}}},argTypes:H.getWiki(),args:H.getValues()},J={render:e=>({components:{D1Collage:F},setup:()=>({args:e}),template:`
      <D1Collage v-bind="args" />
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-collage`);await W(t).toBeInTheDocument()}},Y={name:`Варианты макета`,render:()=>({components:{D1Collage:F},setup(){return{image1:g,image2:h}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowAuto wiki-storybook-item--borderNone">
            <div class="wiki-storybook-item__label">variant: standard</div>
            <D1Collage
              variant="standard"
              columns="4"
              :images="[
                { image: image1, label: 'Item 1' },
                { image: image2, label: 'Item 2' },
                { image: image1, label: 'Item 3' },
                { image: image2, label: 'Item 4' }
              ]"
            />
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowAuto wiki-storybook-item--borderNone">
            <div class="wiki-storybook-item__label">variant: quilted</div>
            <D1Collage
              variant="quilted"
              columns="4"
              :images="[
                { image: image1, span: 'large', label: 'Large (2x2)' },
                { image: image2, span: 'standard', label: 'Standard 1' },
                { image: image1, span: 'tall', label: 'Tall (1x2)' },
                { image: image2, span: 'wide', label: 'Wide (2x1)' }
              ]"
            />
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowAuto wiki-storybook-item--borderNone">
            <div class="wiki-storybook-item__label">variant: woven</div>
            <D1Collage
              variant="woven"
              columns="3"
              :images="[
                { image: image1, label: 'Item 1' },
                { image: image2, label: 'Item 2' },
                { image: image1, label: 'Item 3' },
                { image: image2, label: 'Item 4' },
                { image: image1, label: 'Item 5' },
                { image: image2, label: 'Item 6' }
              ]"
            />
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowAuto wiki-storybook-item--borderNone">
            <div class="wiki-storybook-item__label">variant: masonryHorizontal</div>
            <D1Collage
              variant="masonryHorizontal"
              cell-size="140px"
              :images="[
                { image: image1, label: 'Image 1' },
                { image: image2, label: 'Image 2' },
                { image: image1, label: 'Image 3' }
              ]"
            />
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowAuto wiki-storybook-item--borderNone">
            <div class="wiki-storybook-item__label">variant: masonryVertical</div>
            <D1Collage
              variant="masonryVertical"
              columns="3"
              :images="[
                { image: image1, label: 'Pin 1' },
                { image: image2, label: 'Pin 2' },
                { image: image1, label: 'Pin 3' },
                { image: image2, label: 'Pin 4' }
              ]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-collage`);await W(t.length).toBe(5),await W(t[0]).toHaveClass(`d1-collage--variant--standard`),await W(t[1]).toHaveClass(`d1-collage--variant--quilted`),await W(t[2]).toHaveClass(`d1-collage--variant--woven`),await W(t[3]).toHaveClass(`d1-collage--variant--masonryHorizontal`),await W(t[4]).toHaveClass(`d1-collage--variant--masonryVertical`)}},X={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1Collage:F},setup(){return{selected:l([`select-1`,`select-3`]),images:[{image:g,label:`Item 1`,value:`select-1`},{image:h,label:`Item 2`,value:`select-2`},{image:g,label:`Item 3`,value:`select-3`},{image:h,label:`Item 4`,value:`select-4`}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="collage-vmodel-value">Selected: {{ selected.join(',') }}</span>
            <button class="wiki-storybook-button" @click="selected = ['select-1', 'select-2']">Select 1, 2</button>
            <button class="wiki-storybook-button wiki-storybook-button--warning" @click="selected = []">Clear</button>
          </div>

          <D1Collage
            control
            columns="4"
            variant="standard"
            :images="images"
            v-model:selected="selected"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=G(e);await W(t.getByTestId(`collage-vmodel-value`)).toHaveTextContent(`Selected: select-1,select-3`),await K.click(t.getByText(`Select 1, 2`)),await W(t.getByTestId(`collage-vmodel-value`)).toHaveTextContent(`Selected: select-1,select-2`),await K.click(t.getByText(`Clear`)),await W(t.getByTestId(`collage-vmodel-value`)).toHaveTextContent(`Selected:`)}},Z={name:`Тест: Ключи keyValue/keyLabel, collageItemAttrs, слот, клик и expose update`,render:()=>({components:{D1Collage:F},setup(){let e=l(),t=l(``),n=l(!1);return{collageRef:e,customImages:[{image:g,id:0,title:`Zero Item`},{image:h,id:`custom-2`,title:`Custom Key Item`}],lastClicked:t,updated:n,onClickLite:e=>{t.value=String(e.value)},triggerUpdate:()=>{e.value?.update(),n.value=!0}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="collage-test-click">{{ lastClicked }}</span>
            <span data-testid="collage-test-update">{{ updated ? 'updated' : 'idle' }}</span>
            <button class="wiki-storybook-button" @click="triggerUpdate">Update</button>
          </div>
          <D1Collage
            ref="collageRef"
            columns="2"
            variant="standard"
            cell-size="120px"
            key-value="id"
            key-label="title"
            :images="customImages"
            :collage-item-attrs="{ collageBarPosition: 'static' }"
            @click-lite="onClickLite"
          />
          <D1Collage columns="2" variant="standard">
            <div data-testid="collage-test-slot-child">Slot Child</div>
          </D1Collage>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=G(e),n=e.querySelectorAll(`.d1-collage`);await W(n.length).toBe(2),await W(n[0]).toHaveTextContent(`Zero Item`),await W(n[0]).toHaveTextContent(`Custom Key Item`),await W(t.getByTestId(`collage-test-slot-child`)).toBeInTheDocument(),await K.click(t.getByText(`Update`)),await W(t.getByTestId(`collage-test-update`)).toHaveTextContent(`updated`);let r=n[0].querySelector(`a`);r&&await K.click(r),await W(t.getByTestId(`collage-test-click`)).toHaveTextContent(`0`)}},Q=[`Collage`,`CollageVariants`,`CollageVModel`,`CollageTestKeysSlotAndEvents`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Collage },
    setup: () => ({ args }),
    template: \`
      <D1Collage v-bind="args" />
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-collage')
    await expect(component).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Варианты макета',
  render: () => ({
    components: { D1Collage },
    setup() {
      return { image1, image2 }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowAuto wiki-storybook-item--borderNone">
            <div class="wiki-storybook-item__label">variant: standard</div>
            <D1Collage
              variant="standard"
              columns="4"
              :images="[
                { image: image1, label: 'Item 1' },
                { image: image2, label: 'Item 2' },
                { image: image1, label: 'Item 3' },
                { image: image2, label: 'Item 4' }
              ]"
            />
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowAuto wiki-storybook-item--borderNone">
            <div class="wiki-storybook-item__label">variant: quilted</div>
            <D1Collage
              variant="quilted"
              columns="4"
              :images="[
                { image: image1, span: 'large', label: 'Large (2x2)' },
                { image: image2, span: 'standard', label: 'Standard 1' },
                { image: image1, span: 'tall', label: 'Tall (1x2)' },
                { image: image2, span: 'wide', label: 'Wide (2x1)' }
              ]"
            />
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowAuto wiki-storybook-item--borderNone">
            <div class="wiki-storybook-item__label">variant: woven</div>
            <D1Collage
              variant="woven"
              columns="3"
              :images="[
                { image: image1, label: 'Item 1' },
                { image: image2, label: 'Item 2' },
                { image: image1, label: 'Item 3' },
                { image: image2, label: 'Item 4' },
                { image: image1, label: 'Item 5' },
                { image: image2, label: 'Item 6' }
              ]"
            />
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowAuto wiki-storybook-item--borderNone">
            <div class="wiki-storybook-item__label">variant: masonryHorizontal</div>
            <D1Collage
              variant="masonryHorizontal"
              cell-size="140px"
              :images="[
                { image: image1, label: 'Image 1' },
                { image: image2, label: 'Image 2' },
                { image: image1, label: 'Image 3' }
              ]"
            />
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowAuto wiki-storybook-item--borderNone">
            <div class="wiki-storybook-item__label">variant: masonryVertical</div>
            <D1Collage
              variant="masonryVertical"
              columns="3"
              :images="[
                { image: image1, label: 'Pin 1' },
                { image: image2, label: 'Pin 2' },
                { image: image1, label: 'Pin 3' },
                { image: image2, label: 'Pin 4' }
              ]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-collage')
    await expect(items.length).toBe(5)
    await expect(items[0]).toHaveClass('d1-collage--variant--standard')
    await expect(items[1]).toHaveClass('d1-collage--variant--quilted')
    await expect(items[2]).toHaveClass('d1-collage--variant--woven')
    await expect(items[3]).toHaveClass('d1-collage--variant--masonryHorizontal')
    await expect(items[4]).toHaveClass('d1-collage--variant--masonryVertical')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1Collage },
    setup() {
      const selected = ref<string[]>(['select-1', 'select-3'])
      const images = [
        { image: image1, label: 'Item 1', value: 'select-1' },
        { image: image2, label: 'Item 2', value: 'select-2' },
        { image: image1, label: 'Item 3', value: 'select-3' },
        { image: image2, label: 'Item 4', value: 'select-4' }
      ]
      return { selected, images }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="collage-vmodel-value">Selected: {{ selected.join(',') }}</span>
            <button class="wiki-storybook-button" @click="selected = ['select-1', 'select-2']">Select 1, 2</button>
            <button class="wiki-storybook-button wiki-storybook-button--warning" @click="selected = []">Clear</button>
          </div>

          <D1Collage
            control
            columns="4"
            variant="standard"
            :images="images"
            v-model:selected="selected"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('collage-vmodel-value')).toHaveTextContent('Selected: select-1,select-3')
    await userEvent.click(canvas.getByText('Select 1, 2'))
    await expect(canvas.getByTestId('collage-vmodel-value')).toHaveTextContent('Selected: select-1,select-2')
    await userEvent.click(canvas.getByText('Clear'))
    await expect(canvas.getByTestId('collage-vmodel-value')).toHaveTextContent('Selected:')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Ключи keyValue/keyLabel, collageItemAttrs, слот, клик и expose update',
  render: () => ({
    components: { D1Collage },
    setup() {
      const collageRef = ref<{ update: () => void }>()
      const lastClicked = ref('')
      const updated = ref(false)
      const customImages = [
        { image: image1, id: 0, title: 'Zero Item' },
        { image: image2, id: 'custom-2', title: 'Custom Key Item' }
      ]
      const onClickLite = (value: EventClickValue) => {
        lastClicked.value = String(value.value)
      }
      const triggerUpdate = () => {
        collageRef.value?.update()
        updated.value = true
      }
      return { collageRef, customImages, lastClicked, updated, onClickLite, triggerUpdate }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="collage-test-click">{{ lastClicked }}</span>
            <span data-testid="collage-test-update">{{ updated ? 'updated' : 'idle' }}</span>
            <button class="wiki-storybook-button" @click="triggerUpdate">Update</button>
          </div>
          <D1Collage
            ref="collageRef"
            columns="2"
            variant="standard"
            cell-size="120px"
            key-value="id"
            key-label="title"
            :images="customImages"
            :collage-item-attrs="{ collageBarPosition: 'static' }"
            @click-lite="onClickLite"
          />
          <D1Collage columns="2" variant="standard">
            <div data-testid="collage-test-slot-child">Slot Child</div>
          </D1Collage>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const collages = canvasElement.querySelectorAll('.d1-collage')
    await expect(collages.length).toBe(2)
    await expect(collages[0]).toHaveTextContent('Zero Item')
    await expect(collages[0]).toHaveTextContent('Custom Key Item')
    await expect(canvas.getByTestId('collage-test-slot-child')).toBeInTheDocument()
    await userEvent.click(canvas.getByText('Update'))
    await expect(canvas.getByTestId('collage-test-update')).toHaveTextContent('updated')
    const firstBody = collages[0].querySelector('a') as HTMLElement | null
    if (firstBody) {
      await userEvent.click(firstBody)
    }
    await expect(canvas.getByTestId('collage-test-click')).toHaveTextContent('0')
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,rn as i,X as n,H as o,Y as r,U as s,J as t};