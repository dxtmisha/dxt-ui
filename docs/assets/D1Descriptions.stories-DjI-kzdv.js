import{n as W,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gt as n,O as r,Pr as f,V,Vn as o,Yn as s,b,bi as l,dr as u,fr as d,i,ln as p,mt as m,or as h,rr as g,tn as ee,v,yi as _,yn as y}from"./iframe-DcaNqZNv.js";import{n as te}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{n as c,t as ne}from"./AriaStaticInclude-BETaxNx0-CbaHi6A6.js";import{n as re,t as ie}from"./TextInclude-CM-xnE9r-DAdbgQJp.js";import{n as ae,t as oe}from"./SkeletonInclude-Dwxu1AHn-BI-dh04L.js";import{n as se,t as ce}from"./LabelInclude-DVJTFCyu-xZj2OvAP.js";import{n as le,t as ue}from"./DescriptionInclude-Blo8ql52-CEJC6WAP.js";import{n as de,t as et}from"./SlotStaticInclude-WjMXWcpu-D-j-G99U.js";import{n as tt,t as x}from"./SchemaStaticInclude-D-PV5YoS-LCA4cqMD.js";import{d as nt,f as rt,l as it,n as at,o as ot,t as st}from"./wiki-_4Is9OVk.js";import{n as ct,t as lt}from"./Icon-nMBRmcMw.js";import{n as ut,t as dt}from"./D1Skeleton-D8JGZ40E.js";var S,C,w,T,E,D,O,k;function A(){return(A=W((()=>{o(),b(),tt(),ne(),ue(),se(),ie(),ae(),de(),S=1800,C=class extends v{emits;unmounted=!1;constructor(e){super(),this.emits=e}copiedKey=f(void 0);isCopied(e){return this.copiedKey.value===e}async copy(e,t){if(this.unmounted||p(t.value))return;let n=String(t.value);await ee(n)&&!this.unmounted&&(this.copiedKey.value=e,this.emits?.(`copy`,n,t),this.startTimeout(()=>{!this.unmounted&&this.copiedKey.value===e&&(this.copiedKey.value=void 0)},S,`copied`))}onMounted=()=>{this.unmounted=!1};onUnmounted=()=>{this.unmounted=!0}},w=class e{props;slots;static is(e){return!(!e.schema||e.isSkeleton)}constructor(e,t){this.props=e,this.slots=t}is(){return e.is(this.props)}isItem(e){return!(!this.is()||e.hide||m(this.slots?.item)||!n(e.label)&&!m(this.slots?.itemLabel)||!y(e.value)&&!m(this.slots?.itemValue))}getItemBinds(e){return this.isItem(e)?x.item(`additionalProperty`,`PropertyValue`):{}}getTermBinds(e){return this.isItem(e)&&!this.isColonMeta()?x.property(`name`):{}}getValueBinds(e){return this.isItem(e)?x.property(`value`):{}}renderItemMeta(e){return this.isItem(e)&&this.isColonMeta()?x.renderMeta(`name`,e.label):[]}isColonMeta(){return!(!this.props.colon||m(this.slots?.itemLabel))}},T=1,E=6,D=class extends i{constructorItems={copy:{item:C,parameters:()=>[this.emits]},description:le.getConstrItem(this.props,this.naming,this.slots,()=>this.callInstance(`skeleton`,e=>e)),label:{item:ce,canCreate:()=>ce.is(this.props,this.getLabelSlots()),parameters:()=>[this.props,this.naming,void 0,this.slots,void 0,void 0,!0,()=>this.callInstance(`skeleton`,e=>e)]},schema:{item:w,canCreate:()=>w.is(this.props),parameters:()=>[this.props,this.slots]},skeleton:oe.getConstrItem(this.props,this.naming,[`classText`]),text:re.getConstrItem(this.props)};get aria(){if(this.props.ariaLabel)return{...c.role(`region`),...c.label(this.props.ariaLabel)};let e=this.callInstance(`label`,e=>e.is?e.id:void 0);return e?{...c.role(`region`),...c.labelledby(e)}:{}}get binds(){return{...this.aria}}get styles(){let e=this.getColumns();return{[this.naming.getStyle(`columns`)]:String(e)}}isItemCopied(e,t){return e.copyable?this.callInstanceBoolean(`copy`,n=>n.isCopied(this.getItemKey(e,t))):!1}getColumns(){let e=Number(this.props.columns??T);return Number.isFinite(e)?Math.min(E,Math.max(T,Math.floor(e))):T}getCopyBinds(e,t){let n=this.isItemCopied(e,t),r=this.i(`text`),f=n?r.copiedClipboard:r.copy,V=e.label?.trim(),o=f&&V?`${f}: ${V}`:f;return{type:`button`,...c.label(o),onClick:()=>{this.i(`copy`).copy(this.getItemKey(e,t),e)}}}getItemKey(e,t){return e.key??`${t}-${e.label}`}getItemRowIndices(e){let t=this.getColumns(),n=[],r=0,f=0;for(let V of e){let e=this.getItemSpan(V,t);f>0&&f+e>t&&(r+=1,f=0),n.push(r),(f+=e)>=t&&(r+=1,f=0)}return n}getItems(){return(this.props.items??[]).filter(e=>!e.hide)}getItemStyles(e){let t=this.getColumns(),n=this.getItemSpan(e,t);return n<=1||t<=1?{}:{[this.naming.getStyle(`span`)]:String(n)}}getSkeletonClass(e){return this.callInstance(`skeleton`,t=>this.props.isSkeleton?{[t.classesSkeleton[e]]:!0}:{},{})}getSlotData(e,t){return{item:e,index:t,copied:this.isItemCopied(e,t),copy:()=>this.i(`copy`).copy(this.getItemKey(e,t),e)}}getItemSpan(e,t){let n=p(e.span)?1:Math.floor(Number(e.span));return!Number.isFinite(n)||n<=1?1:Math.min(n,t)}getLabelSlots(){return m(this.slots?.label)?{label:this.slots.label}:void 0}},O=class extends r{item;constructor(e,t,n,r=D){super(e,t,n),this.item=this.createLogic(r)}renderCopy=(e,t)=>{if(!e.copyable||p(e.value))return[];let n=this.item.isItemCopied(e,t),r=n?this.props.iconCopied:this.props.iconCopy,f=r?this.components?.render(`icon`,d(this.props.iconAttrs??{},{icon:r,...c.hidden()}))??[]:[];return[h(`button`,d({key:`copy-${t}`,class:[this.classes?.value.copy,this.item.getSkeletonClass(`classNone`),{[this.naming.getStatusClass(`copied`)]:n}]},this.item.getCopyBinds(e,t)),f)]};renderHeader=()=>{let e=[...this.item.callInstanceArray(`label`,e=>e.render()),...this.item.callInstanceArray(`description`,e=>e.render())],t=m(this.slots?.extra)?[this.slots.extra()]:[],n=et.hasContent(t);return e.length===0&&!n?[]:[h(`div`,this.getKeyClass(`header`),[...e.length>0?[h(`div`,this.getKeyClass(`heading`),e)]:[],...n?[h(`div`,this.getKeyClass(`extra`),t)]:[]])]};renderItem=(e,t,n=t)=>{let r=this.item.getItemKey(e,t),f=this.item.getSlotData(e,t),V=this.item.getItemStyles(e),o=[this.classes?.value.item,{[this.naming.getStatusClass(`even`)]:n%2==1}];if(m(this.slots?.item))return h(`div`,{key:r,class:o,style:V},[this.slots.item(f)]);let s=m(this.slots?.itemLabel)?[this.slots.itemLabel(f)]:[this.props.colon?`${e.label}:`:e.label],b=m(this.slots?.itemValue)?[this.slots.itemValue(f)]:[p(e.value)?``:String(e.value)],l=this.item.callInstance(`schema`,e=>e),u=l?.isItem(e)?l:void 0,i=u?u.getItemBinds(e):{},g=u?u.getTermBinds(e):{},ee=u?u.renderItemMeta(e):[],v=u?u.getValueBinds(e):{},_=this.item.getSkeletonClass(`classText`),y=this.item.getSkeletonClass(`classTextVariant`);return h(`div`,d({key:r,class:o,style:V},i),[h(`dt`,d({class:[this.classes?.value.term,y]},g),[...s,...ee]),...this.props.dotted?[h(`span`,{class:[this.classes?.value.leader,this.item.getSkeletonClass(`classNone`)],...c.hidden()})]:[],h(`dd`,{class:this.classes?.value.detail},[h(`span`,d({class:[this.classes?.value.value,_]},v),b),...this.renderCopy(e,t)])])};renderList=()=>{let e=this.item.getItems();if(e.length===0)return[];let t=this.item.getItemRowIndices(e);return[h(`dl`,{key:`list`,class:[this.classes?.value.list,...this.props.bordered?[this.item.getSkeletonClass(`classBorder`)]:[]]},e.map((e,n)=>this.renderItem(e,n,t[n]??n)))]};initClasses(){return{main:{},header:this.naming.getSubClass(`header`),heading:this.naming.getSubClass(`heading`),label:this.naming.getSubClass(`label`),description:this.naming.getSubClass(`description`),extra:this.naming.getSubClass(`extra`),list:this.naming.getSubClass(`list`),item:this.naming.getSubClass(`item`),term:this.naming.getSubClass(`term`),leader:this.naming.getSubClass(`leader`),detail:this.naming.getSubClass(`detail`),value:this.naming.getSubClass(`value`),copy:this.naming.getSubClass(`copy`)}}initRender(){let e=[...this.renderHeader(),...this.renderList()];return this.initSlot(`default`,e),h(`div`,d(this.getAttrs(),this.item.binds,this.getRootBindings()),e)}initStyles(){return this.item.styles}},k={columns:1,colon:!1,iconCopy:`content_copy`,iconCopied:`check`,layout:`horizontal`}})))()}var j,M;function N(){return(N=W((()=>{A(),j={layout:[`horizontal`,`vertical`],size:[`sm`,`md`,`lg`],palette:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},M={...k,layout:`horizontal`,size:`md`}})))()}var P;function F(){return(F=W((()=>{o(),b(),A(),ct(),N(),P=g({name:`D1Descriptions`,inheritAttrs:!1,__name:`D1Descriptions`,props:u({ariaLabel:{},description:{},descriptionId:{},label:{},labelId:{},schema:{type:Boolean},isSkeleton:{type:Boolean},textCopiedClipboard:{type:[String,Function]},textCopy:{type:[String,Function]},items:{},columns:{},colon:{type:Boolean},iconCopy:{},iconCopied:{},iconAttrs:{},layout:{},bordered:{type:Boolean},dotted:{type:Boolean},striped:{type:Boolean},compact:{type:Boolean},size:{},palette:{}},M),emits:[`copy`],setup(e,{expose:t,emit:n}){let r=e,f=s(()=>({main:{"d1-descriptions":!0,[`d1-descriptions--layout--${r.layout}`]:V(j.layout,r.layout),"d1-descriptions--bordered":r.bordered,"d1-descriptions--dotted":r.dotted,"d1-descriptions--striped":r.striped,"d1-descriptions--compact":r.compact,[`d1-descriptions--size--${r.size}`]:V(j.size,r.size),[`d1-palette d1-palette--${r.palette}`]:V(j.palette,r.palette)}})),o=s(()=>({})),b=new O(`d1.descriptions`,r,{emits:n,classes:f,styles:o,components:{icon:lt}}),l=b.render();return t(b.expose()),l}})})))()}var I;function L(){return(L=W((()=>{F(),I=P})))()}var R,z,B,a;function en(){return(en=W((()=>{st(),N(),R=[{name:`ariaLabel`,type:`string`},{name:`bordered`,type:`boolean`},{name:`colon`,type:`boolean`},{name:`columns`,type:`number`},{name:`compact`,type:`boolean`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`dotted`,type:`boolean`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconCopied`,type:`IconValue<IconProps>`},{name:`iconCopy`,type:`IconValue<IconProps>`},{name:`isSkeleton`,type:`boolean`},{name:`items`,type:`readonly DescriptionsItem[]`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`layout`,type:`string`,option:[`horizontal`,`vertical`]},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`schema`,type:`boolean`},{name:`size`,type:`string`,option:[`sm`,`md`,`lg`]},{name:`striped`,type:`boolean`},{name:`textCopiedClipboard`,type:`TextValue`},{name:`textCopy`,type:`TextValue`}],z=[{name:`default`,description:`Default slot appended below the list / Основной слот под списком записей`,properties:[{name:`props`,type:`(() => any) | undefined`}]},{name:`description`,description:`Header description slot / Слот описания заголовка`,properties:[{name:`props`,type:`(() => any) | undefined`}]},{name:`extra`,description:`Extra content in the header end area / Дополнительное содержимое справа в заголовке`,properties:[{name:`props`,type:`(() => any) | undefined`}]},{name:`item`,description:`Custom full item slot / Пользовательский слот записи целиком`,properties:[{name:`props`,type:`(DescriptionsSlotData) | undefined`}]},{name:`itemLabel`,description:`Custom item label slot / Пользовательский слот названия записи`,properties:[{name:`props`,type:`(DescriptionsSlotData) | undefined`}]},{name:`itemValue`,description:`Custom item value slot / Пользовательский слот значения записи`,properties:[{name:`props`,type:`(DescriptionsSlotData) | undefined`}]},{name:`label`,description:`Header label slot / Слот заголовка`,properties:[{name:`props`,type:`(() => any) | undefined`}]}],B=[{name:`copy`,description:`Emitted when a copyable item value is copied / Испускается при копировании значения записи`,properties:[{name:`value`,type:`string`},{name:`item`,type:`DescriptionsItem`}]}],a={component:`Descriptions`,props:R,slots:z,events:B,defaults:M,wikiDesign:at}})))()}var H;function U(){return(U=W((()=>{rt(),ot(),en(),H=new nt(a.component,a.props,a.defaults,a.wikiDesign,it,te)})))()}var t=e({Descriptions:()=>q,DescriptionsCopyable:()=>X,DescriptionsLayout:()=>J,DescriptionsStyles:()=>Y,DescriptionsTestSkeleton:()=>Q,DescriptionsTestStates:()=>Z,__namedExportsOrder:()=>nn,default:()=>tn}),G,K,tn,q,J,Y,X,Z,Q,nn;function $(){return($=W((()=>{_(),L(),U(),ut(),o(),l(),{expect:G,within:K}=__STORYBOOK_MODULE_TEST__,tn={title:`Ui/Descriptions`,component:I,parameters:{design:`d1`,docs:{description:{component:H.getDescription()}}},argTypes:H.getWiki(),args:H.getValues()},q={render:e=>({components:{D1Descriptions:I},setup:()=>({args:e}),template:`
      <D1Descriptions
      v-bind="args"
      :items="[
        { label: 'SKU', value: 'APL-4092', copyable: true },
        { label: 'Weight', value: '1.2 kg' },
        { label: 'Origin', value: 'Vietnam' }
      ]"
    />
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-descriptions`);await G(t).toBeInTheDocument(),await G(t?.querySelector(`dl`)).toBeInTheDocument(),await G(t?.querySelectorAll(`dt`).length).toBe(3),await G(t?.querySelectorAll(`dd`).length).toBe(3)}},J={name:`Раскладка, колонки и двоеточия`,render:()=>({components:{D1Descriptions:I},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card" data-testid="layout-horizontal">
            <D1Descriptions
              label="Horizontal (2 columns, colon)"
              :columns="2"
              colon
              :items="[
                { label: 'SKU', value: 'GRN-102' },
                { label: 'Weight', value: '500 g' },
                { label: 'Origin', value: 'Dalat highlands, Vietnam', span: 2 }
              ]"
            />
          </div>
          <div class="wiki-storybook-card" data-testid="layout-vertical">
            <D1Descriptions
              label="Vertical (2 columns)"
              layout="vertical"
              :columns="2"
              :items="[
                { label: 'Recipient', value: 'Alex Morgan' },
                { label: 'Delivery window', value: 'Tomorrow, 10:00–14:00' }
              ]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=K(e),n=t.getByTestId(`layout-horizontal`).querySelector(`.d1-descriptions`),r=t.getByTestId(`layout-vertical`).querySelector(`.d1-descriptions`);await G(n).toHaveClass(`d1-descriptions--layout--horizontal`),await G(n?.querySelector(`dt`)).toHaveTextContent(`SKU:`),await G(r).toHaveClass(`d1-descriptions--layout--vertical`)}},Y={name:`Модификаторы оформления (bordered, dotted, striped, compact)`,render:()=>({components:{D1Descriptions:I},template:`
        
        <div class="wiki-storybook-flex-column">
          <div data-testid="style-dotted">
            <D1Descriptions
              dotted
              :items="[
                { label: 'Subtotal', value: '$42.50' },
                { label: 'Delivery', value: '$4.90' },
                { label: 'Total', value: '$47.40' }
              ]"
            />
          </div>
          <div data-testid="style-bordered">
            <D1Descriptions
              bordered
              striped
              compact
              :items="[
                { label: 'Calories', value: '52 kcal' },
                { label: 'Carbs', value: '14 g' },
                { label: 'Fiber', value: '2.4 g' }
              ]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=K(e),n=t.getByTestId(`style-dotted`).querySelector(`.d1-descriptions`),r=t.getByTestId(`style-bordered`).querySelector(`.d1-descriptions`);await G(n).toHaveClass(`d1-descriptions--dotted`),await G(n?.querySelectorAll(`.d1-descriptions__leader`).length).toBe(3),await G(r).toHaveClass(`d1-descriptions--bordered`),await G(r).toHaveClass(`d1-descriptions--striped`),await G(r).toHaveClass(`d1-descriptions--compact`)}},X={name:`Копируемые значения и событие copy`,render:()=>({components:{D1Descriptions:I},setup(){let e=f(`none`);return{lastCopied:e,onCopy:(t,n)=>{e.value=n.label+`: `+t}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Descriptions
            data-testid="copyable-list"
            :items="[
              { label: 'Order ID', value: 'ORD-2026-0042', copyable: true },
              { label: 'Tracking code', value: 'TRK-998811', copyable: true }
            ]"
            @copy="onCopy"
          />
          <div class="wiki-storybook-card" data-testid="copy-output">{{ lastCopied }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-descriptions__copy`);await G(t).not.toBeNull(),await G(t).toHaveAttribute(`type`,`button`)}},Z={name:`Тест: скрытые записи, ariaLabel и слоты`,render:()=>({components:{D1Descriptions:I},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Descriptions
            aria-label="Product metadata"
            data-testid="state-list"
            :items="[
              { key: 'a', label: 'Visible', value: 'Yes' },
              { key: 'b', label: 'Hidden', value: 'No', hide: true }
            ]"
          >
            <template #extra>
              <span data-testid="slot-extra">Extra action</span>
            </template>
            <template #itemLabel="{ item }">
              <strong>{{ item.label }}</strong>
            </template>
            <template #itemValue="{ item }">
              <em>{{ item.value }}</em>
            </template>
          </D1Descriptions>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=K(e),n=t.getByTestId(`state-list`);await G(n).toHaveAttribute(`aria-label`,`Product metadata`),await G(n.querySelectorAll(`dt`).length).toBe(1),await G(t.getByTestId(`slot-extra`)).toHaveTextContent(`Extra action`),await G(n.querySelector(`strong`)).toHaveTextContent(`Visible`),await G(n.querySelector(`em`)).toHaveTextContent(`Yes`)}},Q={name:`Тест: состояние скелетона`,render:()=>({components:{D1Descriptions:I,D1Skeleton:dt},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton">
              <D1Descriptions is-skeleton :items="[{ label: 'SKU', value: 'APL-4092' }]"/>
            </div>
          </D1Skeleton>
          <div data-testid="ready">
            <D1Descriptions :items="[{ label: 'SKU', value: 'APL-4092' }]"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=K(e);await G(t.getByTestId(`skeleton`).querySelector(`[class*="skeleton"]`)).not.toBeNull(),await G(t.getByTestId(`ready`).querySelector(`[class*="skeleton"]`)).toBeNull()}},nn=[`Descriptions`,`DescriptionsLayout`,`DescriptionsStyles`,`DescriptionsCopyable`,`DescriptionsTestStates`,`DescriptionsTestSkeleton`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Descriptions },
    setup: () => ({ args }),
    template: \`
      <D1Descriptions
      v-bind="args"
      :items="[
        { label: 'SKU', value: 'APL-4092', copyable: true },
        { label: 'Weight', value: '1.2 kg' },
        { label: 'Origin', value: 'Vietnam' }
      ]"
    />
    \`
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.d1-descriptions')
    await expect(root).toBeInTheDocument()
    await expect(root?.querySelector('dl')).toBeInTheDocument()
    await expect(root?.querySelectorAll('dt').length).toBe(3)
    await expect(root?.querySelectorAll('dd').length).toBe(3)
  }
  // :story-main [!] System label / Системная метка
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Раскладка, колонки и двоеточия',
  render: () => ({
    components: { D1Descriptions },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card" data-testid="layout-horizontal">
            <D1Descriptions
              label="Horizontal (2 columns, colon)"
              :columns="2"
              colon
              :items="[
                { label: 'SKU', value: 'GRN-102' },
                { label: 'Weight', value: '500 g' },
                { label: 'Origin', value: 'Dalat highlands, Vietnam', span: 2 }
              ]"
            />
          </div>
          <div class="wiki-storybook-card" data-testid="layout-vertical">
            <D1Descriptions
              label="Vertical (2 columns)"
              layout="vertical"
              :columns="2"
              :items="[
                { label: 'Recipient', value: 'Alex Morgan' },
                { label: 'Delivery window', value: 'Tomorrow, 10:00–14:00' }
              ]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const horizontalRoot = canvas.getByTestId('layout-horizontal').querySelector('.d1-descriptions')
    const verticalRoot = canvas.getByTestId('layout-vertical').querySelector('.d1-descriptions')

    await expect(horizontalRoot).toHaveClass('d1-descriptions--layout--horizontal')
    await expect(horizontalRoot?.querySelector('dt')).toHaveTextContent('SKU:')
    await expect(verticalRoot).toHaveClass('d1-descriptions--layout--vertical')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Модификаторы оформления (bordered, dotted, striped, compact)',
  render: () => ({
    components: { D1Descriptions },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div data-testid="style-dotted">
            <D1Descriptions
              dotted
              :items="[
                { label: 'Subtotal', value: '$42.50' },
                { label: 'Delivery', value: '$4.90' },
                { label: 'Total', value: '$47.40' }
              ]"
            />
          </div>
          <div data-testid="style-bordered">
            <D1Descriptions
              bordered
              striped
              compact
              :items="[
                { label: 'Calories', value: '52 kcal' },
                { label: 'Carbs', value: '14 g' },
                { label: 'Fiber', value: '2.4 g' }
              ]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const dottedRoot = canvas.getByTestId('style-dotted').querySelector('.d1-descriptions')
    const borderedRoot = canvas.getByTestId('style-bordered').querySelector('.d1-descriptions')

    await expect(dottedRoot).toHaveClass('d1-descriptions--dotted')
    await expect(dottedRoot?.querySelectorAll('.d1-descriptions__leader').length).toBe(3)
    await expect(borderedRoot).toHaveClass('d1-descriptions--bordered')
    await expect(borderedRoot).toHaveClass('d1-descriptions--striped')
    await expect(borderedRoot).toHaveClass('d1-descriptions--compact')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Копируемые значения и событие copy',
  render: () => ({
    components: { D1Descriptions },
    setup() {
      const lastCopied = ref('none')
      const onCopy = (value: string, item: DescriptionsItem) => {
        lastCopied.value = item.label + ': ' + value
      }
      return { lastCopied, onCopy }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Descriptions
            data-testid="copyable-list"
            :items="[
              { label: 'Order ID', value: 'ORD-2026-0042', copyable: true },
              { label: 'Tracking code', value: 'TRK-998811', copyable: true }
            ]"
            @copy="onCopy"
          />
          <div class="wiki-storybook-card" data-testid="copy-output">{{ lastCopied }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const copyButton = canvasElement.querySelector('.d1-descriptions__copy') as HTMLButtonElement | null
    await expect(copyButton).not.toBeNull()
    await expect(copyButton).toHaveAttribute('type', 'button')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: скрытые записи, ariaLabel и слоты',
  render: () => ({
    components: { D1Descriptions },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Descriptions
            aria-label="Product metadata"
            data-testid="state-list"
            :items="[
              { key: 'a', label: 'Visible', value: 'Yes' },
              { key: 'b', label: 'Hidden', value: 'No', hide: true }
            ]"
          >
            <template #extra>
              <span data-testid="slot-extra">Extra action</span>
            </template>
            <template #itemLabel="{ item }">
              <strong>{{ item.label }}</strong>
            </template>
            <template #itemValue="{ item }">
              <em>{{ item.value }}</em>
            </template>
          </D1Descriptions>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const root = canvas.getByTestId('state-list')
    await expect(root).toHaveAttribute('aria-label', 'Product metadata')
    await expect(root.querySelectorAll('dt').length).toBe(1)
    await expect(canvas.getByTestId('slot-extra')).toHaveTextContent('Extra action')
    await expect(root.querySelector('strong')).toHaveTextContent('Visible')
    await expect(root.querySelector('em')).toHaveTextContent('Yes')
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1Descriptions, D1Skeleton },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton">
              <D1Descriptions is-skeleton :items="[{ label: 'SKU', value: 'APL-4092' }]"/>
            </div>
          </D1Skeleton>
          <div data-testid="ready">
            <D1Descriptions :items="[{ label: 'SKU', value: 'APL-4092' }]"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton"]')).not.toBeNull()
    await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton"]')).toBeNull()
  }
}`,...Q.parameters?.docs?.source}}}})))()}export{Y as a,U as c,J as i,q as n,$ as o,X as r,H as s,t};