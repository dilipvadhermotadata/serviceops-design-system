import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{N as r,it as i,t as a}from"./vue.esm-bundler-DNBgFaE9.js";import{n as o,t as s}from"./Upload-C4pQFy35.js";import{n as c,t as l}from"./iframe-Be0r8N0f.js";import{n as u,t as d}from"./VariantSheet-D-YiejSQ.js";import{a as f,i as p,n as m}from"./_variant-items-BVap0D92.js";var h,g=e((()=>{o(),l(),o(),h=c(s)})),_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R;e((()=>{if(n(),a(),g(),u(),m(),t(),{fn:_,expect:v,userEvent:y,within:b,waitFor:x}=__STORYBOOK_MODULE_TEST__,typeof window<`u`&&!window.__sbMutedUploadRemoveWarning){window.__sbMutedUploadRemoveWarning=!0;let e=console.error;console.error=(...t)=>{t.some(e=>typeof e==`string`&&/\[ant-design-vue: Upload\] `remove` props is deprecated/.test(e))||e.apply(console,t)}}S=({file:e,onProgress:t,onSuccess:n})=>{let r=0,i=setInterval(()=>{r+=25,t({percent:r}),r>=100&&(clearInterval(i),n({refFileName:`att-${e.uid}`,realName:e.name},e))},120)},C=({onError:e})=>setTimeout(()=>e(Error(`Upload failed`)),300),w=[{uid:`-1`,name:`vpn-error-screenshot.png`,status:`done`,url:`#`},{uid:`-2`,name:`outlook-crash-log.txt`,status:`done`,url:`#`},{uid:`-3`,name:`network-diagram.pdf`,status:`error`,response:`Server error`}],T={title:`Components/Upload`,component:h,argTypes:{accept:{control:`text`,description:"Native `accept` filter, e.g. `.png,.pdf`."},action:{control:`text`,description:"Upload URL (unused here — `customRequest` fakes the upload)."},multiple:{control:`boolean`},disabled:{control:`boolean`},directory:{control:`boolean`,description:`Pick a whole folder.`},listType:{control:`inline-radio`,options:[`text`,`picture`,`picture-card`]},showUploadList:{control:`boolean`,description:"Render the file list (or `{ showRemoveIcon … }`)."},openFileDialogOnClick:{control:`boolean`},name:{control:`text`,description:`Form field name of the file part.`},withCredentials:{control:`boolean`},defaultFileList:{control:`object`,description:`Initial files (uncontrolled).`},fileList:{control:`object`,description:`Controlled file list.`},beforeUpload:{control:!1,description:"Return `false` to keep the file locally without uploading."},customRequest:{control:!1,description:`Replace the XHR upload.`},headers:{control:`object`},data:{control:`object`},confirmBeforeRemove:{control:`boolean`,description:`Declared but not used by the component.`},onChange:{action:`change`,description:"`{ file, fileList }` on every status change.",table:{category:`Events`}},onRemove:{action:`remove`,table:{category:`Events`}},onPreview:{action:`preview`,table:{category:`Events`}},default:{control:!1,description:`Trigger element.`,table:{category:`Slots`}}},args:{multiple:!0,disabled:!1,listType:`text`,showUploadList:!0,openFileDialogOnClick:!0,customRequest:S,onChange:_(),onRemove:_()},render:e=>({components:{MUpload:h},setup:()=>({args:e}),template:`
      <div style="width:420px">
        <MUpload v-bind="args">
          <MButton variant="default" :disabled="args.disabled"><MIcon name="upload" class="mr-2" />Attach Files</MButton>
        </MUpload>
      </div>`}),parameters:{docs:{description:{component:"Attaches files to tickets, comments and knowledge articles. Wraps Ant's\n`Upload`; the default slot is the trigger (button, link or drop zone) and the\nfile list renders underneath. In product forms prefer `FlotoAttachment`, which\ntalks to the attachment API and enforces size/extension rules."}}}},E={},D=e=>e.label===`picture-card`?r(`div`,null,`+ Upload`):r(i(`MButton`),{variant:`default`},()=>`Upload`),O={args:{defaultFileList:w}},k={render:e=>({components:{MUpload:h},setup:()=>({args:e}),template:`
      <div style="width:480px">
        <MUpload v-bind="args" class="block w-full">
          <div
            class="flex flex-col items-center justify-center gap-1 rounded-md p-6 text-center cursor-pointer"
            style="border:1px dashed var(--border-color); width:440px"
          >
            <MIcon name="upload" size="lg" class="text-primary" />
            <div class="font-semibold">Drop files here or <span class="text-primary">browse</span></div>
            <div class="text-neutral-light" style="font-size:12px">PNG, JPG, PDF, TXT · up to 10 MB each</div>
          </div>
        </MUpload>
      </div>`}),args:{accept:`.png,.jpg,.pdf,.txt`}},A={render:e=>({components:{MUpload:h},setup:()=>({args:e}),template:`
      <MUpload v-bind="args">
        <a class="text-neutral"><MIcon name="paperclip" class="mr-1" />Add attachment</a>
      </MUpload>`})},j={args:{listType:`picture`,defaultFileList:[{uid:`-1`,name:`printer-error-panel.png`,status:`done`,url:`/favicon.ico`,thumbUrl:`/favicon.ico`}]}},M={args:{disabled:!0,defaultFileList:w.slice(0,2)}},N={args:{showUploadList:!1}},P={args:{customRequest:C},play:async({canvasElement:e})=>{let t=e.querySelector(`input[type="file"]`);await y.upload(t,new File([`log`],`agent-install.log`,{type:`text/plain`})),await x(()=>v(e.querySelector(`.ant-upload-list-item-error`)).toBeTruthy(),{timeout:3e3})}},F={play:async({canvasElement:e,args:t})=>{let n=b(e),r=e.querySelector(`input[type="file"]`);await y.upload(r,new File([`(screenshot)`],`blue-screen.png`,{type:`image/png`})),await x(()=>v(n.getByText(`blue-screen.png`)).toBeVisible()),await x(()=>v(e.querySelector(`.ant-upload-list-item-done`)).toBeTruthy(),{timeout:3e3}),await v(t.onChange).toHaveBeenCalled()}},I={args:{defaultFileList:w.slice(0,1)},play:async({canvasElement:e,args:t})=>{let n=b(e);await x(()=>v(n.getByText(`vpn-error-screenshot.png`)).toBeVisible());let r=e.querySelector(`.ant-upload-list-item-actions button, .ant-upload-list-item-card-actions-btn`);await y.click(r),await v(t.onRemove).toHaveBeenCalledTimes(1),await x(()=>v(n.queryByText(`vpn-error-screenshot.png`)).toBeNull())}},L=d({component:h,name:`MUpload`,base:{customRequest:S},slot:D,wrap:f(300),sections:[p(`MUpload`,`listType`,[`text`,`picture`,`picture-card`],{default:`text`,props:{defaultFileList:w.slice(0,2)}}),p(`MUpload`,`showUploadList`,[!0,!1],{default:!0,props:{defaultFileList:w.slice(0,2)}}),p(`MUpload`,`multiple`,[!1,!0],{default:!1}),p(`MUpload`,`disabled`,[!1,!0],{default:!1})]}),R=[`Playground`,`WithFileList`,`DragArea`,`AsLink`,`PictureList`,`Disabled`,`HiddenFileList`,`UploadFails`,`SelectFile`,`RemoveFile`,`AllVariants`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{}`,...E.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{ args: { defaultFileList: EXISTING } }`,...O.parameters?.docs?.source},description:{story:`MUpload list types and options, with product usage.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: (args) => ({
    components: { MUpload },
    setup: () => ({ args }),
    template: \`
      <div style="width:480px">
        <MUpload v-bind="args" class="block w-full">
          <div
            class="flex flex-col items-center justify-center gap-1 rounded-md p-6 text-center cursor-pointer"
            style="border:1px dashed var(--border-color); width:440px"
          >
            <MIcon name="upload" size="lg" class="text-primary" />
            <div class="font-semibold">Drop files here or <span class="text-primary">browse</span></div>
            <div class="text-neutral-light" style="font-size:12px">PNG, JPG, PDF, TXT · up to 10 MB each</div>
          </div>
        </MUpload>
      </div>\`,
  }),
  args: { accept: '.png,.jpg,.pdf,.txt' },
}`,...k.parameters?.docs?.source},description:{story:`Drop zone: the whole dashed area is the trigger; files can be dropped on it.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: (args) => ({
    components: { MUpload },
    setup: () => ({ args }),
    template: \`
      <MUpload v-bind="args">
        <a class="text-neutral"><MIcon name="paperclip" class="mr-1" />Add attachment</a>
      </MUpload>\`,
  }),
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    listType: 'picture',
    defaultFileList: [{ uid: '-1', name: 'printer-error-panel.png', status: 'done', url: '/favicon.ico', thumbUrl: '/favicon.ico' }],
  },
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{ args: { disabled: true, defaultFileList: EXISTING.slice(0, 2) } }`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{ args: { showUploadList: false } }`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: { customRequest: failingUpload },
  play: async ({ canvasElement }) => {
    const input = canvasElement.querySelector('input[type="file"]')
    await userEvent.upload(input, new File(['log'], 'agent-install.log', { type: 'text/plain' }))
    await waitFor(() => expect(canvasElement.querySelector('.ant-upload-list-item-error')).toBeTruthy(), { timeout: 3000 })
  },
}`,...P.parameters?.docs?.source},description:{story:`Upload error: the file stays in the list, marked red.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const input = canvasElement.querySelector('input[type="file"]')
    await userEvent.upload(input, new File(['(screenshot)'], 'blue-screen.png', { type: 'image/png' }))
    await waitFor(() => expect(canvas.getByText('blue-screen.png')).toBeVisible())
    await waitFor(() => expect(canvasElement.querySelector('.ant-upload-list-item-done')).toBeTruthy(), { timeout: 3000 })
    await expect(args.onChange).toHaveBeenCalled()
  },
}`,...F.parameters?.docs?.source},description:{story:`Selecting a file adds it to the list, shows progress, then marks it done.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: { defaultFileList: EXISTING.slice(0, 1) },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await waitFor(() => expect(canvas.getByText('vpn-error-screenshot.png')).toBeVisible())
    const remove = canvasElement.querySelector('.ant-upload-list-item-actions button, .ant-upload-list-item-card-actions-btn')
    await userEvent.click(remove)
    await expect(args.onRemove).toHaveBeenCalledTimes(1)
    await waitFor(() => expect(canvas.queryByText('vpn-error-screenshot.png')).toBeNull())
  },
}`,...I.parameters?.docs?.source},description:{story:"Removing a file from the list emits `remove`.",...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`allVariants({
  component: MUpload,
  name: 'MUpload',
  base: { customRequest: fakeUpload },
  slot: uploadTrigger,
  wrap: width(300),
  sections: [
    section('MUpload', 'listType', ['text', 'picture', 'picture-card'], { default: 'text', props: { defaultFileList: EXISTING.slice(0, 2) } }),
    section('MUpload', 'showUploadList', [true, false], { default: true, props: { defaultFileList: EXISTING.slice(0, 2) } }),
    section('MUpload', 'multiple', [false, true], { default: false }),
    section('MUpload', 'disabled', [false, true], { default: false }),
  ],
})`,...L.parameters?.docs?.source}}}}))();export{L as AllVariants,A as AsLink,M as Disabled,k as DragArea,N as HiddenFileList,j as PictureList,E as Playground,I as RemoveFile,F as SelectFile,P as UploadFails,O as WithFileList,R as __namedExportsOrder,T as default};