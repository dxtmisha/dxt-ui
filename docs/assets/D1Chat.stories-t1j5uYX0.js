import{n as W,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gt as n,O as r,On as i,Pr as a,Tn as o,Tr as s,V,Vn as l,Vr as ee,Yn as u,at,b,bi as f,dr as ne,fr as p,i as re,or as m,pr as ie,rr as ae,v as oe,w as se,yi as ce}from"./iframe-DcaNqZNv.js";import{n as le}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{n as h,t as g}from"./AriaStaticInclude-BETaxNx0-CbaHi6A6.js";import{n as ue,t as _}from"./TextInclude-CM-xnE9r-DAdbgQJp.js";import{i as de,r as et}from"./button-B8or4IEw.js";import{a as tt,i as nt}from"./badge-DizkW6f-.js";import{a as rt,i as it}from"./scrollbar-fN_Tj_i9.js";import{d as te,f as ot,l as st,n as ct,o as lt,t as ut}from"./wiki-_4Is9OVk.js";import{n as dt,t as en}from"./Button-vVoLmbHD.js";import{n as tn,t as nn}from"./Badge-9gfSsnuI.js";import{n as rn,t as an}from"./Scrollbar-BiJXj3T4.js";import{a as on,n as sn,o as cn,t as ln}from"./D1ChatComposer-oeN9pEtl.js";import{n as v,t as y}from"./D1ChatMessage-DQMJTj75.js";var d,x,S,C,w;function T(){return(T=W((()=>{l(),b(),g(),_(),nt(),et(),cn(),it(),d=class extends se{props;emits;dragging=a(!1);dragDepth=0;constructor(e,t){super(),this.props=e,this.emits=t}isEnabled(){return this.props.droppable!==!1}resetDrag=()=>{this.dragDepth=0,this.dragging.value=!1};onDragEnter=e=>{this.isEnabled()&&(e.preventDefault(),this.dragDepth++,this.dragging.value=!0)};onDragLeave=e=>{this.isEnabled()&&(e.preventDefault(),this.dragDepth=Math.max(0,this.dragDepth-1),this.dragDepth===0&&(this.dragging.value=!1))};onDragOver=e=>{this.isEnabled()&&e.preventDefault()};onDrop=e=>{if(!this.isEnabled())return;let t=e.defaultPrevented;if(e.preventDefault(),this.resetDrag(),t)return;let n=e.dataTransfer?.files;n&&n.length>0&&this.emits?.(`attach`,Array.from(n))};onMounted=()=>{o()&&(this.registerEventItem(`windowBlur`,()=>new i(window,`blur`,this.resetDrag),!0),this.registerEventItem(`windowDragEnd`,()=>new i(window,`dragend`,this.resetDrag),!0))}},x=class extends oe{props;emits;atBottom=a(!0);highlightedMessageId=a(void 0);bodyElement=a(void 0);resizeObserver;unmounted=!1;constructor(e,t){super(),this.props=e,this.emits=t}isAtBottom(){return this.atBottom.value}isScrollBottomVisible(){return this.props.showScrollBottom===!1?!1:!this.atBottom.value||!!(this.props.unreadCount&&this.props.unreadCount>0)}onMounted=()=>{this.unmounted=!1,this.initResizeObserver(),this.isAutoScrollEnabled()?(this.scrollToBottom(`auto`),this.startAnimationFrame(()=>{!this.unmounted&&this.isAutoScrollEnabled()&&this.atBottom.value&&!this.highlightedMessageId.value&&this.scrollToBottom(`auto`)})):this.onScroll(),this.stopWatch(),this.registerWatch(s(()=>this.getScrollContainer(),()=>{this.initResizeObserver(),this.isAutoScrollEnabled()&&this.atBottom.value&&!this.highlightedMessageId.value?this.scrollToBottom(`auto`):this.isAutoScrollEnabled()||this.onScroll()}),s(()=>{let e=this.props.messages,t=e?.[e.length-1];return[e?.length??0,t?.content,t?.status,t?.choices]},async()=>{this.isAutoScrollEnabled()&&this.atBottom.value&&(await ie(),!this.unmounted&&this.isAutoScrollEnabled()&&this.atBottom.value&&this.scrollToBottom(`auto`))}))};onScroll=()=>{let e=this.getScrollContainer();if(!e)return;let t=this.props.scrollBottomThreshold??64,n=Number.isFinite(t)?Math.max(0,t):64,r=e.scrollHeight-e.scrollTop-e.clientHeight;this.atBottom.value=r<=n};onScrollBottomClick=()=>{this.scrollToBottom(),this.emits?.(`scrollBottom`)};onUnmounted=()=>{this.unmounted=!0,this.stopResizeObserver()};scrollToBottom=e=>{let t=this.getScrollContainer();this.atBottom.value=!0,t&&o()&&((e??(this.prefersReducedMotion()?`auto`:`smooth`))===`smooth`&&typeof t.scrollTo==`function`?t.scrollTo({top:t.scrollHeight,behavior:`smooth`}):t.scrollTop=t.scrollHeight)};scrollToMessage=e=>{if(!n(e))return;this.highlightedMessageId.value=e,this.stopTimeout(`highlight`);let t=this.props.highlightDuration??2e3;Number.isFinite(t)&&t>0&&this.startTimeout(()=>{!this.unmounted&&this.highlightedMessageId.value===e&&(this.highlightedMessageId.value=void 0)},t,`highlight`);let r=this.getScrollContainer();if(!r||!o())return;let i=typeof CSS<`u`&&typeof CSS.escape==`function`?CSS.escape(e):e.replace(/["\\]/g,`\\$&`),a=r.querySelector(`[data-message-id="${i}"]`);a&&typeof a.scrollIntoView==`function`&&a.scrollIntoView({behavior:this.prefersReducedMotion()?`auto`:`smooth`,block:`center`})};isAutoScrollEnabled(){return this.props.autoScroll!==!1}getScrollContainer(){let e=this.bodyElement.value;if(e)return ee(e.elementHtml)??e.$el??e}initResizeObserver(){if(this.stopResizeObserver(),!o()||typeof ResizeObserver!=`function`)return;let e=this.getScrollContainer();e&&(this.resizeObserver=new ResizeObserver(()=>{!this.unmounted&&this.isAutoScrollEnabled()&&this.atBottom.value&&!this.highlightedMessageId.value&&this.scrollToBottom(`auto`)}),this.resizeObserver.observe(e),e.firstElementChild&&this.resizeObserver.observe(e.firstElementChild))}prefersReducedMotion(){return!o()||typeof window.matchMedia!=`function`?!1:window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}stopResizeObserver(){this.resizeObserver&&=(this.resizeObserver.disconnect(),void 0)}},S=class extends re{constructorItems={badge:{item:tt,canCreate:()=>!!(this.props.unreadCount&&this.props.unreadCount>0),parameters:()=>[()=>({badge:this.props.unreadCount,badgeAttrs:this.props.badgeAttrs}),this.naming,this.components]},buttonScrollBottom:{item:de,canCreate:()=>this.i(`scroll`).isScrollBottomVisible(),parameters:()=>[this.props,this.naming,this.components,()=>({type:`button`,icon:this.props.iconScrollBottom,onClick:this.i(`scroll`).onScrollBottomClick,...h.label(this.i(`text`).chatScrollBottom)}),`scrollBottomButton`]},composer:{item:on,canCreate:()=>!!this.props.showComposer,parameters:()=>[this.props,this.naming,this.components,()=>({onSubmit:e=>{this.emits?.(`submit`,e)},onStop:()=>this.emits?.(`stop`),onAttach:e=>this.emits?.(`attach`,e),onAttachReject:(e,t)=>{this.emits?.(`attachReject`,e,t)}})]},drop:{item:d,conditions:()=>this.props.droppable!==!1,canCreate:()=>this.props.droppable!==!1,parameters:()=>[this.props,this.emits]},scroll:{item:x,conditions:()=>!0,parameters:()=>[this.props,this.emits]},scrollbar:{item:rt,parameters:()=>[this.props,this.naming,this.components]},text:ue.getConstrItem(this.props)};get aria(){return{...h.role(`region`),...h.label(this.i(`text`).chat)}}get binds(){let e=this.callInstance(`drop`,e=>({onDragenter:e.onDragEnter,onDragover:e.onDragOver,onDragleave:e.onDragLeave,onDrop:e.onDrop}),{});return{...this.aria,...e}}get classes(){return{[this.naming.getStatusClass(`enter`)]:this.callInstanceBoolean(`drop`,e=>e.dragging.value)}}get slotData(){let e=this.i(`scroll`);return{isEmpty:this.isEmpty(),atBottom:e.isAtBottom(),dragging:this.callInstanceBoolean(`drop`,e=>e.dragging.value),unreadCount:this.props.unreadCount??0,highlightedMessageId:e.highlightedMessageId.value,scrollToBottom:e.scrollToBottom,scrollToMessage:e.scrollToMessage}}isEmpty(){return this.slots?.default?!1:!this.props.messages||this.props.messages.length===0}isMessageGrouped(e,t){if(e.grouped!==void 0)return e.grouped;if(this.props.autoGroup===!1||t<=0||e.role===`system`)return!1;let n=this.props.messages?.[t-1];return!n||n.role===`system`?!1:(n.role??`assistant`)===(e.role??`assistant`)&&(n.authorName??``)===(e.authorName??``)}getStatusBarText(){if(n(this.props.typingText))return this.props.typingText;if(this.props.typing)return this.i(`text`).chatTyping}focusComposer=()=>{this.callInstance(`composer`,e=>e.getElement()?.focus?.())}},C=class extends r{item;constructor(e,t,n,r=S){super(e,t,n),this.item=this.createLogic(r)}renderHeader=()=>this.slots?.header?[m(`header`,{key:`header`,class:this.classes?.value.header},[this.slots.header(this.item.slotData)])]:[];renderEmpty=()=>{if(!this.item.isEmpty())return[];let e=this.props.suggestions??[],t=!!this.slots?.empty,r=n(this.props.emptyTitle)||n(this.props.emptyDescription);if(!t&&!r&&e.length===0)return[];let i=[];return this.slots?.empty?i.push(this.slots.empty(this.item.slotData)):(n(this.props.emptyTitle)&&i.push(m(`div`,{key:`emptyTitle`,class:this.classes?.value.emptyTitle},this.props.emptyTitle)),n(this.props.emptyDescription)&&i.push(m(`div`,{key:`emptyDescription`,class:this.classes?.value.emptyDescription},this.props.emptyDescription))),e.length>0&&i.push(m(`div`,{key:`suggestions`,class:this.classes?.value.suggestions},e.map(e=>m(`button`,{key:e.value,type:`button`,disabled:e.disabled||void 0,"data-chat-suggestion":e.value,onClick:()=>this.emits?.(`suggestionSelect`,e)},e.label)))),[m(`div`,{key:`empty`,class:this.classes?.value.empty},i)]};renderMessages=()=>{if(this.slots?.default)return[this.slots.default(this.item.slotData)];let e=this.props.messages??[],t=this.item.i(`scroll`),n=t.highlightedMessageId.value;return e.map((e,r)=>{let i=this.item.isMessageGrouped(e,r),a=!!(e.highlighted||n&&n===e.id);if(this.slots?.message)return this.slots.message({message:e,index:r,grouped:i,highlighted:a});if(this.components?.is(`chatMessage`)){let n=this.components.renderOne(`chatMessage`,p(this.props.chatMessageAttrs??{},at({key:e.id,id:e.id,role:e.role,align:e.align,layout:this.props.layout,authorName:e.authorName,authorBadge:e.authorBadge,avatar:e.avatar,content:e.content,time:e.time,timeTitle:e.timeTitle,status:e.status,quotes:e.quotes,attachments:e.attachments,choices:e.choices,feedback:e.feedback,grouped:i,highlighted:a,copyable:e.copyable,quotable:e.quotable,regeneratable:e.regeneratable,feedbackable:e.feedbackable,editable:e.editable,retryable:e.retryable,onQuote:e=>this.emits?.(`quote`,e),onQuoteClick:e=>{e.messageId&&t.scrollToMessage(e.messageId),this.emits?.(`quoteClick`,e)},onCopy:(e,t)=>this.emits?.(`copy`,e,t),onRegenerate:e=>this.emits?.(`regenerate`,e),onFeedback:(e,t)=>this.emits?.(`feedback`,e,t),onEdit:e=>this.emits?.(`edit`,e),onRetry:e=>this.emits?.(`retry`,e),onAttachmentClick:(e,t)=>{this.emits?.(`attachmentClick`,e,t)},onChoiceSelect:(e,t,n)=>{this.emits?.(`choiceSelect`,e,t,n)},onChoiceSubmit:(e,t,n)=>{this.emits?.(`choiceSubmit`,e,t,n)},onChoiceCancel:e=>this.emits?.(`choiceCancel`,e),onChoiceCustom:e=>this.emits?.(`choiceCustom`,e)})));if(n)return n}return m(`article`,{key:e.id,"data-message-id":e.id},e.content??``)})};renderBody=()=>{let e=this.item.i(`scroll`),t=m(`div`,{key:`messages`,class:this.classes?.value.messages,role:`log`,"aria-live":`polite`,"aria-relevant":`additions text`},[...this.renderEmpty(),...this.renderMessages()]);return this.item.i(`scrollbar`).render(()=>[t],{key:`body`,ref:e.bodyElement,class:this.classes?.value.body,onScroll:e.onScroll})};renderStatusBar=()=>{if(this.slots?.statusBar)return[m(`div`,{key:`statusBar`,class:this.classes?.value.statusBar,role:`status`,"aria-live":`polite`},[this.slots.statusBar(this.item.slotData)])];let e=this.item.getStatusBarText();return n(e)?[m(`div`,{key:`statusBar`,class:this.classes?.value.statusBar,role:`status`,"aria-live":`polite`},e)]:[]};renderScrollBottom=()=>{let e=this.item.i(`scroll`);if(!e.isScrollBottomVisible())return[];let t=this.item.callInstance(`buttonScrollBottom`,e=>e.render(),[]),n=this.item.callInstance(`badge`,e=>e.render(),[]),r=t.length>0?t:[m(`button`,{key:`scrollBottomButton`,type:`button`,"aria-label":this.item.i(`text`).chatScrollBottom,onClick:e.onScrollBottomClick},`↓`)];return[m(`div`,{key:`scrollBottom`,class:this.classes?.value.scrollBottom},[...r,...n.length>0?n:this.props.unreadCount&&this.props.unreadCount>0?[m(`span`,{key:`unread`,"data-chat-unread":this.props.unreadCount},String(this.props.unreadCount))]:[]])]};renderDropOverlay=()=>this.item.callInstanceBoolean(`drop`,e=>e.dragging.value)?[m(`div`,{key:`dropOverlay`,class:this.classes?.value.dropOverlay},this.slots?.dropOverlay?[this.slots.dropOverlay(this.item.slotData)]:[m(`div`,{key:`dropLabel`,class:this.classes?.value.dropLabel},this.item.i(`text`).dropzone)])]:[];renderFooter=()=>{if(this.slots?.footer)return[m(`footer`,{key:`footer`,class:this.classes?.value.footer},[this.slots.footer(this.item.slotData)])];if(this.props.showComposer){let e=this.item.callInstance(`composer`,e=>e.render(),[]);if(e.length>0)return[m(`footer`,{key:`footer`,class:this.classes?.value.footer},e)]}return[]};initExpose(){return{scrollToBottom:e=>this.item.i(`scroll`).scrollToBottom(e),scrollToMessage:e=>this.item.i(`scroll`).scrollToMessage(e),isAtBottom:()=>this.item.i(`scroll`).isAtBottom(),focusComposer:()=>this.item.focusComposer()}}initClasses(){return{main:this.item.classes,header:this.naming.getSubClass(`header`),body:this.naming.getSubClass(`body`),messages:this.naming.getSubClass(`messages`),empty:this.naming.getSubClass(`empty`),emptyTitle:this.naming.getSubClass(`emptyTitle`),emptyDescription:this.naming.getSubClass(`emptyDescription`),suggestions:this.naming.getSubClass(`suggestions`),statusBar:this.naming.getSubClass(`statusBar`),scrollBottom:this.naming.getSubClass(`scrollBottom`),dropOverlay:this.naming.getSubClass(`dropOverlay`),dropLabel:this.naming.getSubClass(`dropLabel`),footer:this.naming.getSubClass(`footer`)}}initRender(){return m(`section`,p(this.getAttrs(),this.item.binds,this.getRootBindings()),[...this.renderHeader(),...this.renderBody(),...this.renderScrollBottom(),...this.renderStatusBar(),...this.renderFooter(),...this.renderDropOverlay()])}},w={autoGroup:!0,autoScroll:!0,droppable:!0,highlightDuration:2e3,iconScrollBottom:`arrow_downward`,scrollBottomThreshold:64,showComposer:!1,showScrollBottom:!0,layout:`bubbles`,bordered:!0}})))()}var E;function D(){return(D=W((()=>{sn(),E=ln})))()}var O;function k(){return(k=W((()=>{v(),O=y})))()}var A,j;function M(){return(M=W((()=>{T(),A={layout:[`bubbles`,`feed`],palette:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},j={...w,layout:`bubbles`,bordered:!0}})))()}var N;function P(){return(P=W((()=>{l(),b(),T(),tn(),dt(),D(),k(),rn(),M(),N=ae({name:`D1Chat`,inheritAttrs:!1,__name:`D1Chat`,props:ne({badge:{},badgeDot:{type:Boolean},badgeAttrs:{},buttonAttrs:{},chatComposerAttrs:{},chatMessageAttrs:{},scrollbarAttrs:{},textChat:{type:[String,Function]},textChatScrollBottom:{type:[String,Function]},textChatTyping:{type:[String,Function]},textDropzone:{type:[String,Function]},messages:{},suggestions:{},emptyTitle:{},emptyDescription:{},typing:{type:Boolean},typingText:{},unreadCount:{},autoGroup:{type:Boolean},autoScroll:{type:Boolean},showScrollBottom:{type:Boolean},scrollBottomThreshold:{},highlightDuration:{},droppable:{type:Boolean},showComposer:{type:Boolean},iconScrollBottom:{},layout:{},compact:{type:Boolean},bordered:{type:Boolean},fullHeight:{type:Boolean},palette:{}},j),emits:[`attach`,`attachReject`,`submit`,`stop`,`suggestionSelect`,`scrollBottom`,`quote`,`quoteClick`,`copy`,`regenerate`,`feedback`,`edit`,`retry`,`attachmentClick`,`choiceSelect`,`choiceSubmit`,`choiceCancel`,`choiceCustom`],setup(e,{expose:t,emit:n}){let r=e,i=u(()=>({main:{"d1-chat":!0,[`d1-chat--layout--${r.layout}`]:V(A.layout,r.layout),"d1-chat--compact":r.compact,"d1-chat--bordered":r.bordered,"d1-chat--fullHeight":r.fullHeight,[`d1-palette d1-palette--${r.palette}`]:V(A.palette,r.palette)}})),a=u(()=>({})),o=new C(`d1.chat`,r,{emits:n,classes:i,styles:a,components:{badge:nn,button:en,chatComposer:E,chatMessage:O,scrollbar:an},compMod:{badge:{overlap:`circular`,size:`sm`},scrollBottomButton:{secondary:!0,roundedFull:!0,size:`sm`}}}),s=o.render();return t(o.expose()),s}})})))()}var F;function I(){return(I=W((()=>{P(),F=N})))()}var L,R,z,B;function c(){return(c=W((()=>{ut(),M(),L=[{name:`autoGroup`,type:`boolean`},{name:`autoScroll`,type:`boolean`},{name:`badge`,type:`string | number | ConstrBind<BadgeProps>`},{name:`badgeAttrs`,type:`ConstrBind<BadgeProps>`},{name:`badgeDot`,type:`boolean`},{name:`bordered`,type:`boolean`},{name:`buttonAttrs`,type:`ConstrBind<ButtonProps>`},{name:`chatComposerAttrs`,type:`ConstrBind<ChatComposerProps>`},{name:`chatMessageAttrs`,type:`ConstrBind<ChatMessageProps>`},{name:`compact`,type:`boolean`},{name:`droppable`,type:`boolean`},{name:`emptyDescription`,type:`string`},{name:`emptyTitle`,type:`string`},{name:`fullHeight`,type:`boolean`},{name:`highlightDuration`,type:`number`},{name:`iconScrollBottom`,type:`IconValue<IconProps>`},{name:`layout`,type:`string`,option:[`bubbles`,`feed`]},{name:`messages`,type:`ChatMessageItem[]`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`scrollbarAttrs`,type:`ConstrBind<ScrollbarProps>`},{name:`scrollBottomThreshold`,type:`number`},{name:`showComposer`,type:`boolean`},{name:`showScrollBottom`,type:`boolean`},{name:`suggestions`,type:`ChatChoiceOption[]`},{name:`textChat`,type:`TextValue`},{name:`textChatScrollBottom`,type:`TextValue`},{name:`textChatTyping`,type:`TextValue`},{name:`textDropzone`,type:`TextValue`},{name:`typing`,type:`boolean`},{name:`typingText`,type:`string`},{name:`unreadCount`,type:`number`}],R=[{name:`default`,description:`Message list content (overrides declarative messages rendering) / Содержимое ленты сообщений`,properties:[{name:`props`,type:`(ChatSlotData) | undefined`}]},{name:`dropOverlay`,description:`Custom drop overlay content / Пользовательское содержимое оверлея сброса файлов`,properties:[{name:`props`,type:`(ChatSlotData) | undefined`}]},{name:`empty`,description:`Custom empty state slot / Пользовательский слот пустого состояния`,properties:[{name:`props`,type:`(ChatSlotData) | undefined`}]},{name:`footer`,description:`Footer slot (typically containing ChatComposer) / Слот подвала (обычно содержит ChatComposer)`,properties:[{name:`props`,type:`(ChatSlotData) | undefined`}]},{name:`header`,description:`Top header bar slot / Слот верхней шапки чата`,properties:[{name:`props`,type:`(ChatSlotData) | undefined`}]},{name:`message`,description:`Per-item message renderer when using declarative messages / Пользовательский рендер каждого сообщения`,properties:[{name:`props`,type:`({ message: ChatMessageItem; index: number; grouped: boolean; highlighted: boolean; }) | undefined`}]},{name:`statusBar`,description:`Custom status bar slot (e.g., typing indicator) / Пользовательский слот строки статуса`,properties:[{name:`props`,type:`(ChatSlotData) | undefined`}]}],z=[{name:`attach`,description:`Emitted when files are dropped onto the chat container or attached via embedded composer / Вызывается при сбросе файлов на чат или прикреплении через композер`,properties:[{name:`files`,type:`File[]`}]},{name:`attachmentClick`,description:`Forwarded when clicking a message attachment / Пробрасывается при клике по вложению`,properties:[{name:`item`,type:`ChatAttachmentItem`},{name:`index`,type:`number`}]},{name:`attachReject`,description:`Emitted when embedded composer rejects files / Вызывается при отклонении файлов встроенным композером`,properties:[{name:`files`,type:`File[]`},{name:`reason`,type:`ChatAttachmentRejectReason`}]},{name:`choiceCancel`,description:`Forwarded when cancelling choices / Пробрасывается при отмене выбора`,properties:[{name:`id?`,type:`string | undefined`}]},{name:`choiceCustom`,description:`Forwarded when requesting custom reply in choices / Пробрасывается при выборе своего ответа`,properties:[{name:`id?`,type:`string | undefined`}]},{name:`choiceSelect`,description:`Forwarded when selecting a choice option / Пробрасывается при выборе варианта ответа`,properties:[{name:`option`,type:`ChatChoiceOption`},{name:`value`,type:`ChatChoicesValue`},{name:`id?`,type:`string | undefined`}]},{name:`choiceSubmit`,description:`Forwarded when submitting choices / Пробрасывается при подтверждении варианта ответа`,properties:[{name:`value`,type:`ChatChoicesValue`},{name:`options`,type:`ChatChoiceOption[]`},{name:`id?`,type:`string | undefined`}]},{name:`copy`,description:`Forwarded when copying a message / Пробрасывается при копировании сообщения`,properties:[{name:`value`,type:`string`},{name:`id?`,type:`string | undefined`}]},{name:`edit`,description:`Forwarded when editing a message / Пробрасывается при редактировании сообщения`,properties:[{name:`id?`,type:`string | undefined`}]},{name:`feedback`,description:`Forwarded when toggling feedback on a message / Пробрасывается при оценке сообщения`,properties:[{name:`value`,type:`ChatMessageFeedback`},{name:`id?`,type:`string | undefined`}]},{name:`quote`,description:`Forwarded from declarative ChatMessage items / Пробрасывается из декларативных ChatMessage`,properties:[{name:`item`,type:`ChatQuoteItem`}]},{name:`quoteClick`,description:`Forwarded when clicking a quote in declarative ChatMessage items / Пробрасывается при клике по цитате`,properties:[{name:`item`,type:`ChatQuoteItem`}]},{name:`regenerate`,description:`Forwarded when regenerating a message / Пробрасывается при повторной генерации`,properties:[{name:`id?`,type:`string | undefined`}]},{name:`retry`,description:`Forwarded when retrying a failed message / Пробрасывается при повторе отправки`,properties:[{name:`id?`,type:`string | undefined`}]},{name:`scrollBottom`,description:`Emitted when scroll-to-bottom button is activated / Вызывается при нажатии на кнопку прокрутки вниз`},{name:`stop`,description:`Emitted when embedded composer requests stopping generation / Вызывается при остановке генерации встроенным композером`},{name:`submit`,description:`Emitted when embedded composer submits a message / Вызывается при отправке сообщения встроенным композером`,properties:[{name:`data`,type:`ChatComposerSubmitData`}]},{name:`suggestionSelect`,description:`Emitted when a starter suggestion is clicked in empty state / Вызывается при выборе стартовой подсказки`,properties:[{name:`option`,type:`ChatChoiceOption`}]}],B={component:`Chat`,props:L,slots:R,events:z,defaults:j,wikiDesign:ct}})))()}var H;function U(){return(U=W((()=>{ot(),lt(),c(),H=new te(B.component,B.props,B.defaults,B.wikiDesign,st,le)})))()}var t=e({Chat:()=>J,ChatEmpty:()=>Y,ChatEventSuggestionSelect:()=>X,ChatTestLayouts:()=>Z,__namedExportsOrder:()=>Q,default:()=>q}),G,K,q,J,Y,X,Z,Q;function $(){return($=W((()=>{ce(),I(),U(),l(),f(),{expect:G,userEvent:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/Chat`,component:F,parameters:{design:`d1`,docs:{description:{component:H.getDescription()}}},argTypes:H.getWiki(),args:H.getValues()},J={render:e=>({components:{D1Chat:F},setup:()=>({args:e}),template:`
      <D1Chat
      style="height: 480px;"
      v-bind="args"
      show-composer
      :messages="args.messages ?? [
        { id: '1', role: 'system', content: 'Today' },
        { id: '2', role: 'user', content: 'Hello! Where is my order?' },
        { id: '3', role: 'operator', authorName: 'Anna', authorBadge: 'Operator', content: 'Hi! Let me check that for you.' },
        { id: '4', role: 'operator', authorName: 'Anna', authorBadge: 'Operator', content: 'Your parcel is on the way and arrives tomorrow.' },
        { id: '5', role: 'user', content: 'Great, thank you!' }
      ]"
    />
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-chat`);await G(t).toBeInTheDocument(),await G(t?.querySelector(`[role="log"]`)).toBeInTheDocument()}},Y={name:`Пустое состояние и стартовые подсказки`,render:()=>({components:{D1Chat:F},setup(){return{suggestions:[{value:`summary`,label:`Summarize this document`},{value:`operator`,label:`Connect to live support`}]}},template:`
        
        <D1Chat
          style="height: 360px;"
          empty-title="How can we help today?"
          empty-description="Ask our AI assistant or switch to a live operator anytime."
          :suggestions="suggestions"
        />
      
    `}),play:async({canvasElement:e})=>{await G(e.querySelector(`.d1-chat__emptyTitle`)).toHaveTextContent(`How can we help today?`),await G(e.querySelectorAll(`[data-chat-suggestion]`).length).toBe(2)}},X={name:`Событие: suggestionSelect`,render:()=>({components:{D1Chat:F},setup(){let e=a(``);return{suggestions:[{value:`summary`,label:`Summarize this document`},{value:`operator`,label:`Connect to live support`}],selectedPrompt:e,onSuggestionSelect:t=>{e.value=t.label}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Chat
            style="height: 360px;"
            empty-title="Start with a quick prompt"
            :suggestions="suggestions"
            @suggestion-select="onSuggestionSelect"
          />
          <div class="wiki-storybook-card">Selected: <span data-testid="selected">{{ selectedPrompt }}</span></div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-chat-suggestion="summary"]`);await K.click(t),await G(e.querySelector(`[data-testid="selected"]`)).toHaveTextContent(`Summarize this document`)}},Z={name:`Тест: Режимы feed и bubbles со статусом набора и бейджем непрочитанных`,render:()=>({components:{D1Chat:F},setup(){return{messages:[{id:`1`,role:`system`,content:`Today`},{id:`2`,role:`user`,content:`Hello!`},{id:`3`,role:`operator`,authorName:`Anna`,authorBadge:`Operator`,content:`Hi! How can I help?`}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Chat
            style="height: 320px;"
            layout="bubbles"
            :messages="messages"
            typing
            typing-text="Anna is typing..."
            :unread-count="2"
          />
          <D1Chat
            style="height: 320px;"
            layout="feed"
            compact
            :messages="messages"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-chat`);await G(t.length).toBe(2),await G(t[0]).toHaveClass(`d1-chat--layout--bubbles`),await G(t[1]).toHaveClass(`d1-chat--layout--feed`),await G(t[1]).toHaveClass(`d1-chat--compact`)}},Q=[`Chat`,`ChatEmpty`,`ChatEventSuggestionSelect`,`ChatTestLayouts`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Chat },
    setup: () => ({ args }),
    template: \`
      <D1Chat
      style="height: 480px;"
      v-bind="args"
      show-composer
      :messages="args.messages ?? [
        { id: '1', role: 'system', content: 'Today' },
        { id: '2', role: 'user', content: 'Hello! Where is my order?' },
        { id: '3', role: 'operator', authorName: 'Anna', authorBadge: 'Operator', content: 'Hi! Let me check that for you.' },
        { id: '4', role: 'operator', authorName: 'Anna', authorBadge: 'Operator', content: 'Your parcel is on the way and arrives tomorrow.' },
        { id: '5', role: 'user', content: 'Great, thank you!' }
      ]"
    />
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-chat')
    await expect(component).toBeInTheDocument()
    await expect(component?.querySelector('[role="log"]')).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Пустое состояние и стартовые подсказки',
  render: () => ({
    components: { D1Chat },
    setup() {
      const suggestions: ChatChoiceOption[] = [
        { value: 'summary', label: 'Summarize this document' },
        { value: 'operator', label: 'Connect to live support' }
      ]

      return { suggestions }
    },
    template: \`
        
        <D1Chat
          style="height: 360px;"
          empty-title="How can we help today?"
          empty-description="Ask our AI assistant or switch to a live operator anytime."
          :suggestions="suggestions"
        />
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-chat__emptyTitle')).toHaveTextContent('How can we help today?')
    await expect(canvasElement.querySelectorAll('[data-chat-suggestion]').length).toBe(2)
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Событие: suggestionSelect',
  render: () => ({
    components: { D1Chat },
    setup() {
      const selectedPrompt = ref('')
      const suggestions: ChatChoiceOption[] = [
        { value: 'summary', label: 'Summarize this document' },
        { value: 'operator', label: 'Connect to live support' }
      ]
      const onSuggestionSelect = (option: ChatChoiceOption) => {
        selectedPrompt.value = option.label
      }

      return { suggestions, selectedPrompt, onSuggestionSelect }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Chat
            style="height: 360px;"
            empty-title="Start with a quick prompt"
            :suggestions="suggestions"
            @suggestion-select="onSuggestionSelect"
          />
          <div class="wiki-storybook-card">Selected: <span data-testid="selected">{{ selectedPrompt }}</span></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const suggestionButton = canvasElement.querySelector('[data-chat-suggestion="summary"]') as HTMLElement
    await userEvent.click(suggestionButton)
    await expect(canvasElement.querySelector('[data-testid="selected"]')).toHaveTextContent('Summarize this document')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Режимы feed и bubbles со статусом набора и бейджем непрочитанных',
  render: () => ({
    components: { D1Chat },
    setup() {
      const messages: ChatMessageItem[] = [
        { id: '1', role: 'system', content: 'Today' },
        { id: '2', role: 'user', content: 'Hello!' },
        { id: '3', role: 'operator', authorName: 'Anna', authorBadge: 'Operator', content: 'Hi! How can I help?' }
      ]

      return { messages }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Chat
            style="height: 320px;"
            layout="bubbles"
            :messages="messages"
            typing
            typing-text="Anna is typing..."
            :unread-count="2"
          />
          <D1Chat
            style="height: 320px;"
            layout="feed"
            compact
            :messages="messages"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-chat')
    await expect(items.length).toBe(2)
    await expect(items[0]).toHaveClass('d1-chat--layout--bubbles')
    await expect(items[1]).toHaveClass('d1-chat--layout--feed')
    await expect(items[1]).toHaveClass('d1-chat--compact')
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,t as i,Y as n,H as o,X as r,U as s,J as t};