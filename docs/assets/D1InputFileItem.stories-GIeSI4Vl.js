import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as e,Vn as p,vi as g,yi as a}from"./iframe-BzIxgMt0.js";import{n as c}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{d,f,l,n as u,o,s,t}from"./wiki-B-HQl-Q9.js";import{n as m,t as h}from"./D1Skeleton-CPlE4ah8.js";import{i,n as _,r as v,t as y}from"./D1InputFileItem-k9j4SuTg.js";var b,x,S,C;function w(){return(w=n((()=>{t(),i(),b=[{name:`appearance`,type:`string`,option:[`list`,`compact`,`tile`]},{name:`buttonAttrs`,type:`ConstrBind<ButtonProps>`},{name:`confirmDelete`,type:`boolean`},{name:`crop`,type:`boolean`},{name:`disabled`,type:`boolean`},{name:`file`,type:`File`},{name:`focus`,type:`boolean`},{name:`iconCrop`,type:`string`},{name:`iconDelete`,type:`string`},{name:`iconError`,type:`string`},{name:`iconRetry`,type:`string`},{name:`iconSuccess`,type:`string`},{name:`iconWarning`,type:`string`},{name:`image`,type:`string | ConstrBind<ImageProps>`},{name:`imageAttrs`,type:`ConstrBind<ImageProps>`},{name:`imageCropAttrs`,type:`ConstrBind<ImageCropProps>`},{name:`isSkeleton`,type:`boolean`},{name:`loading`,type:`boolean | ConstrBind<ProgressProps>`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`readonly`,type:`boolean`},{name:`selected`,type:`boolean`},{name:`status`,type:`string`,option:[`uploading`,`uploaded`,`error`,`idle`]},{name:`textCrop`,type:`TextValue`},{name:`textDelete`,type:`TextValue`},{name:`textDeleteConfirm`,type:`TextValue`},{name:`textError`,type:`TextValue`},{name:`textLoadingFile`,type:`TextValue`},{name:`textRetry`,type:`TextValue`},{name:`textUploadSuccess`,type:`TextValue`},{name:`value`,type:`FieldFileValue`}],x=[{name:`actions`,description:`Actions slot / Слот действий`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`default`,description:`Default slot / Слот по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`thumbnail`,description:`Thumbnail slot / Слот миниатюры`,properties:[{name:`props`,type:`(any) | undefined`}]}],S=[{name:`crop`,description:`Crop event / Событие кадрирования`,properties:[{name:`file?`,type:`FieldFileValue | undefined`}]},{name:`delete`,description:`Delete event / Событие удаления`,properties:[{name:`file?`,type:`FieldFileValue | undefined`}]},{name:`retry`,description:`Retry event / Событие повтора`,properties:[{name:`file?`,type:`FieldFileValue | undefined`}]}],C={component:`InputFileItem`,props:b,slots:x,events:S,defaults:v,wikiDesign:u}})))()}var T;function E(){return(E=n((()=>{f(),o(),w(),T=new d(C.component,C.props,C.defaults,C.wikiDesign,s,c)})))()}var D=r({InputFileItem:()=>M,InputFileItemAppearance:()=>N,InputFileItemSkeleton:()=>P,InputFileItemTestExposeAndEvents:()=>F,__namedExportsOrder:()=>I,default:()=>j}),O,k,A,j,M,N,P,F,I;function L(){return(L=n((()=>{g(),_(),E(),m(),p(),o(),a(),{expect:O,within:k,userEvent:A}=__STORYBOOK_MODULE_TEST__,j={title:`Ui/InputFileItem`,component:y,parameters:{design:`d1`,docs:{description:{component:T.getDescription()}}},argTypes:T.getWiki(),args:T.getValues()},M={},N={name:`Режимы отображения и состояния`,render:()=>({components:{D1InputFileItem:y},setup(){return{image1:l}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <span class="wiki-storybook-item__label wiki-storybook-item__label--static">List appearance:</span>
            <div class="wiki-storybook-flex-column">
              <D1InputFileItem
                appearance="list"
                status="idle"
                :value="{ name: 'document-contract.pdf', size: 1048576 }"
              />
              <D1InputFileItem
                appearance="list"
                status="uploading"
                :loading="{ visible: true, value: 1400000 }"
                :value="{ name: 'image.jpg', size: 2097152, thumbnail: image1 }"
              />
              <D1InputFileItem
                appearance="list"
                status="uploaded"
                :value="{ name: 'photo.jpg', size: 3145728, thumbnail: image1 }"
              />
              <D1InputFileItem
                appearance="list"
                status="error"
                :value="{ name: 'archive-backup.zip', size: 5242880 }"
              />
            </div>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <span class="wiki-storybook-item__label wiki-storybook-item__label--static">Compact appearance:</span>
            <div class="wiki-storybook-column">
              <D1InputFileItem
                appearance="compact"
                status="idle"
                :value="{ name: 'document.pdf', size: 1048576 }"
              />
              <D1InputFileItem
                appearance="compact"
                status="uploading"
                :loading="{ visible: true, value: 500000 }"
                :value="{ name: 'archive.zip', size: 1048576 }"
              />
              <D1InputFileItem
                appearance="compact"
                status="uploaded"
                :value="{ name: 'avatar.png', size: 512000 }"
              />
              <D1InputFileItem
                appearance="compact"
                status="error"
                :value="{ name: 'invoice.pdf', size: 120000 }"
              />
            </div>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <span class="wiki-storybook-item__label wiki-storybook-item__label--static">Tile appearance:</span>
            <div class="wiki-storybook-flex">
              <D1InputFileItem
                appearance="tile"
                status="idle"
                :value="{ name: 'scenery.jpg', size: 4194304, thumbnail: image1 }"
              />
              <D1InputFileItem
                appearance="tile"
                status="uploading"
                :loading="{ visible: true, value: 1400000 }"
                :value="{ name: 'uploading.jpg', size: 2097152, thumbnail: image1 }"
              />
              <D1InputFileItem
                appearance="tile"
                status="uploaded"
                :value="{ name: 'photo.jpg', size: 3145728, thumbnail: image1 }"
              />
              <D1InputFileItem
                appearance="tile"
                status="error"
                :value="{ name: 'corrupted.jpg', size: 1048576, thumbnail: image1 }"
              />
              <D1InputFileItem
                appearance="tile"
                status="idle"
                :value="{ name: 'document.pdf', size: 1048576 }"
              />
              <D1InputFileItem
                appearance="tile"
                status="uploading"
                :loading="{ visible: true, value: 650000 }"
                :value="{ name: 'archive.zip', size: 2097152 }"
              />
              <D1InputFileItem
                appearance="tile"
                status="uploaded"
                :value="{ name: 'spreadsheet.xlsx', size: 524288 }"
              />
              <D1InputFileItem
                appearance="tile"
                status="error"
                :value="{ name: 'presentation.key', size: 8388608 }"
              />
            </div>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <span class="wiki-storybook-item__label wiki-storybook-item__label--static">States:</span>
            <div class="wiki-storybook-flex-column">
              <D1InputFileItem
                selected
                :value="{ name: 'selected-item.pdf', size: 854000 }"
              />
              <D1InputFileItem
                disabled
                :value="{ name: 'disabled-file.docx', size: 420000 }"
              />
              <D1InputFileItem
                readonly
                :value="{ name: 'readonly-record.pdf', size: 1250000 }"
              />
            </div>
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=k(n);await O(r.getByText(`document-contract.pdf`)).toBeInTheDocument(),await O(r.getByText(`disabled-file.docx`)).toBeInTheDocument()}},P={name:`Скелетон`,render:()=>({components:{D1InputFileItem:y,D1Skeleton:h},template:`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-flex-column">
            <D1InputFileItem isSkeleton :value="{ name: 'loading-file.pdf', size: 1048576 }" />
          </div>
        </D1Skeleton>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`[aria-busy]`);await O(r).toBeInTheDocument()}},F={name:`Тест: Expose API, delete, retry и crop`,render:()=>({components:{D1InputFileItem:y},setup(){let n=e(null),r=e(``),p=e(``);return{fileItemReference:n,statusText:r,eventText:p,testFile:new File([`abc`],`contract-draft.pdf`,{type:`application/pdf`}),inspectItem:()=>{r.value=String(n.value?.getStatus()??``)+`:`+String(n.value?.getFile()?.name??``)},callRetry:()=>n.value?.retry(),callDelete:()=>n.value?.delete(),onRetry:()=>{p.value=`retry`},onDelete:()=>{p.value=`delete`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="inspectItem">Inspect</button>
            <button type="button" class="wiki-storybook-button" @click="callRetry">Call retry()</button>
            <button type="button" class="wiki-storybook-button" @click="callDelete">Call delete()</button>
            <span data-testid="ifi-test-status">{{ statusText }}</span>
            <span data-testid="ifi-test-event">{{ eventText }}</span>
          </div>
          <D1InputFileItem
            ref="fileItemReference"
            status="error"
            :file="testFile"
            :confirmDelete="false"
            :crop="true"
            :value="{ name: 'contract-draft.pdf', size: 3, crop: [10, 10, 10, 10] }"
            @retry="onRetry"
            @delete="onDelete"
          />
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=k(n);await A.click(r.getByRole(`button`,{name:`Inspect`})),await O(r.getByTestId(`ifi-test-status`)).toHaveTextContent(`error:contract-draft.pdf`),await A.click(r.getByRole(`button`,{name:`Call retry()`})),await O(r.getByTestId(`ifi-test-event`)).toHaveTextContent(`retry`),await A.click(r.getByRole(`button`,{name:`Call delete()`})),await O(r.getByTestId(`ifi-test-event`)).toHaveTextContent(`delete`)}},I=[`InputFileItem`,`InputFileItemAppearance`,`InputFileItemSkeleton`,`InputFileItemTestExposeAndEvents`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  // :story-main [!] System label / Системная метка
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Режимы отображения и состояния',
  render: () => ({
    components: { D1InputFileItem },
    setup() {
      return {
        image1
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <span class="wiki-storybook-item__label wiki-storybook-item__label--static">List appearance:</span>
            <div class="wiki-storybook-flex-column">
              <D1InputFileItem
                appearance="list"
                status="idle"
                :value="{ name: 'document-contract.pdf', size: 1048576 }"
              />
              <D1InputFileItem
                appearance="list"
                status="uploading"
                :loading="{ visible: true, value: 1400000 }"
                :value="{ name: 'image.jpg', size: 2097152, thumbnail: image1 }"
              />
              <D1InputFileItem
                appearance="list"
                status="uploaded"
                :value="{ name: 'photo.jpg', size: 3145728, thumbnail: image1 }"
              />
              <D1InputFileItem
                appearance="list"
                status="error"
                :value="{ name: 'archive-backup.zip', size: 5242880 }"
              />
            </div>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <span class="wiki-storybook-item__label wiki-storybook-item__label--static">Compact appearance:</span>
            <div class="wiki-storybook-column">
              <D1InputFileItem
                appearance="compact"
                status="idle"
                :value="{ name: 'document.pdf', size: 1048576 }"
              />
              <D1InputFileItem
                appearance="compact"
                status="uploading"
                :loading="{ visible: true, value: 500000 }"
                :value="{ name: 'archive.zip', size: 1048576 }"
              />
              <D1InputFileItem
                appearance="compact"
                status="uploaded"
                :value="{ name: 'avatar.png', size: 512000 }"
              />
              <D1InputFileItem
                appearance="compact"
                status="error"
                :value="{ name: 'invoice.pdf', size: 120000 }"
              />
            </div>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <span class="wiki-storybook-item__label wiki-storybook-item__label--static">Tile appearance:</span>
            <div class="wiki-storybook-flex">
              <D1InputFileItem
                appearance="tile"
                status="idle"
                :value="{ name: 'scenery.jpg', size: 4194304, thumbnail: image1 }"
              />
              <D1InputFileItem
                appearance="tile"
                status="uploading"
                :loading="{ visible: true, value: 1400000 }"
                :value="{ name: 'uploading.jpg', size: 2097152, thumbnail: image1 }"
              />
              <D1InputFileItem
                appearance="tile"
                status="uploaded"
                :value="{ name: 'photo.jpg', size: 3145728, thumbnail: image1 }"
              />
              <D1InputFileItem
                appearance="tile"
                status="error"
                :value="{ name: 'corrupted.jpg', size: 1048576, thumbnail: image1 }"
              />
              <D1InputFileItem
                appearance="tile"
                status="idle"
                :value="{ name: 'document.pdf', size: 1048576 }"
              />
              <D1InputFileItem
                appearance="tile"
                status="uploading"
                :loading="{ visible: true, value: 650000 }"
                :value="{ name: 'archive.zip', size: 2097152 }"
              />
              <D1InputFileItem
                appearance="tile"
                status="uploaded"
                :value="{ name: 'spreadsheet.xlsx', size: 524288 }"
              />
              <D1InputFileItem
                appearance="tile"
                status="error"
                :value="{ name: 'presentation.key', size: 8388608 }"
              />
            </div>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <span class="wiki-storybook-item__label wiki-storybook-item__label--static">States:</span>
            <div class="wiki-storybook-flex-column">
              <D1InputFileItem
                selected
                :value="{ name: 'selected-item.pdf', size: 854000 }"
              />
              <D1InputFileItem
                disabled
                :value="{ name: 'disabled-file.docx', size: 420000 }"
              />
              <D1InputFileItem
                readonly
                :value="{ name: 'readonly-record.pdf', size: 1250000 }"
              />
            </div>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('document-contract.pdf')).toBeInTheDocument()
    await expect(canvas.getByText('disabled-file.docx')).toBeInTheDocument()
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Скелетон',
  render: () => ({
    components: { D1InputFileItem, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-flex-column">
            <D1InputFileItem isSkeleton :value="{ name: 'loading-file.pdf', size: 1048576 }" />
          </div>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const item = canvasElement.querySelector('[aria-busy]')
    await expect(item).toBeInTheDocument()
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Expose API, delete, retry и crop',
  render: () => ({
    components: { D1InputFileItem },
    setup() {
      const fileItemReference = ref<InputFileItemExpose | null>(null)
      const statusText = ref('')
      const eventText = ref('')
      const testFile = new File(['abc'], 'contract-draft.pdf', { type: 'application/pdf' })
      return {
        fileItemReference,
        statusText,
        eventText,
        testFile,
        inspectItem: () => {
          statusText.value = String(fileItemReference.value?.getStatus() ?? '') + ':' + String(fileItemReference.value?.getFile()?.name ?? '')
        },
        callRetry: () => fileItemReference.value?.retry(),
        callDelete: () => fileItemReference.value?.delete(),
        onRetry: () => { eventText.value = 'retry' },
        onDelete: () => { eventText.value = 'delete' }
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="inspectItem">Inspect</button>
            <button type="button" class="wiki-storybook-button" @click="callRetry">Call retry()</button>
            <button type="button" class="wiki-storybook-button" @click="callDelete">Call delete()</button>
            <span data-testid="ifi-test-status">{{ statusText }}</span>
            <span data-testid="ifi-test-event">{{ eventText }}</span>
          </div>
          <D1InputFileItem
            ref="fileItemReference"
            status="error"
            :file="testFile"
            :confirmDelete="false"
            :crop="true"
            :value="{ name: 'contract-draft.pdf', size: 3, crop: [10, 10, 10, 10] }"
            @retry="onRetry"
            @delete="onDelete"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Inspect' }))
    await expect(canvas.getByTestId('ifi-test-status')).toHaveTextContent('error:contract-draft.pdf')

    await userEvent.click(canvas.getByRole('button', { name: 'Call retry()' }))
    await expect(canvas.getByTestId('ifi-test-event')).toHaveTextContent('retry')

    await userEvent.click(canvas.getByRole('button', { name: 'Call delete()' }))
    await expect(canvas.getByTestId('ifi-test-event')).toHaveTextContent('delete')
  }
}`,...F.parameters?.docs?.source}}}})))()}export{L as a,P as i,M as n,T as o,N as r,E as s,D as t};