import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{n as r,no as i,ro as a,t as o}from"./iframe-Be0r8N0f.js";import{r as s,t as c}from"./AutoVariants-CdN6_Ohk.js";var l,u=e((()=>{a(),o(),a(),l=r(i)})),d,f,p,m,h,g,_,v,y,b,x,S,C,w,T;e((()=>{n(),u(),s(),t(),{fn:d,expect:f,userEvent:p,within:m,waitFor:h}=__STORYBOOK_MODULE_TEST__,g=(e=600)=>()=>new Promise(t=>setTimeout(t,e)),_={title:`App Components/Actions/Export Popover`,component:l,argTypes:{title:{control:`text`,description:`Panel heading; defaults to “Export”`},formats:{control:`object`,description:"`{ text, value, icon }[]`; defaults to Image + PDF"},downloadFn:{control:!1,description:`Required. Called on Download`},exportFn:{control:!1,description:`Required. Called on Export (email)`},"onDownload-image":{action:`download-image`,table:{category:`Events`}},trigger:{control:!1,description:`Element that opens the popover`,table:{category:`Slots`}}},args:{title:`Export Dashboard`,downloadFn:d(g()),exportFn:d(g()),"onDownload-image":d()},render:e=>({components:{FlotoExportPopover:l},setup:()=>({args:e}),template:`
      <div style="padding-left:420px">
        <FlotoExportPopover v-bind="args">
          <template #trigger>
            <MButton shape="circle" variant="neutral-lighter" :shadow="false" aria-label="Export dashboard">
              <MIcon name="file-export" />
            </MButton>
          </template>
        </FlotoExportPopover>
      </div>`}),parameters:{docs:{description:{component:"Download / Export panel for dashboards and reports. *Download* returns the\nfile now (PDF or image, optional password for PDFs); *Export* emails it to\nrecipients. The caller supplies `downloadFn` / `exportFn` (each receives\n`{ format, emails, enabled, protectedPassword }` and returns a promise); the\n`image` format is handed back through `@download-image` because the caller\ncaptures it from the live DOM."}}}},v={},y={name:`Custom formats`,args:{title:`Export Report`,formats:[{text:`CSV`,value:`csv`,icon:`file-csv`},{text:`Excel`,value:`xlsx`,icon:`file-excel`},{text:`PDF`,value:`pdf`,icon:`file-alt`}]}},b=async e=>{await p.click(m(e).getByRole(`button`,{name:`Export dashboard`}));let t=m(document.body);return await h(()=>f(t.getByText(`Export Dashboard`)).toBeVisible()),t},x={name:`Download PDF`,play:async({canvasElement:e,args:t})=>{let n=await b(e);await p.click(n.getByRole(`button`,{name:/^Download$/})),await h(()=>f(t.downloadFn).toHaveBeenCalledWith(f.objectContaining({format:`pdf`})))}},S={name:`Download image`,play:async({canvasElement:e,args:t})=>{let n=await b(e);await p.click(n.getByText(`Image`)),await p.click(n.getByRole(`button`,{name:/^Download$/})),await h(()=>f(t[`onDownload-image`]).toHaveBeenCalled()),f(t.downloadFn).not.toHaveBeenCalled()}},C={name:`Export requires recipients`,play:async({canvasElement:e,args:t})=>{let n=await b(e);await p.click(n.getByRole(`tab`,{name:`Export`})),await h(()=>f(n.getByText(/Email/)).toBeVisible()),await p.click(n.getAllByRole(`button`,{name:/^Export$/}).at(-1)),await h(()=>f(document.querySelector(`.ant-form-item-has-error, .ant-form-item-explain-error`)).not.toBeNull()),f(t.exportFn).not.toHaveBeenCalled()}},w=c(_,`FlotoExportPopover`),T=[`Playground`,`CustomFormats`,`DownloadPdf`,`DownloadImage`,`ExportRequiresRecipients`,`AllVariants`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Custom formats',
  args: {
    title: 'Export Report',
    formats: [
      { text: 'CSV', value: 'csv', icon: 'file-csv' },
      { text: 'Excel', value: 'xlsx', icon: 'file-excel' },
      { text: 'PDF', value: 'pdf', icon: 'file-alt' },
    ],
  },
}`,...y.parameters?.docs?.source},description:{story:`Spreadsheet-style formats instead of Image/PDF.`,...y.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Download PDF',
  play: async ({ canvasElement, args }) => {
    const body = await open(canvasElement)
    await userEvent.click(body.getByRole('button', { name: /^Download$/ }))
    await waitFor(() => expect(args.downloadFn).toHaveBeenCalledWith(expect.objectContaining({ format: 'pdf' })))
  },
}`,...x.parameters?.docs?.source},description:{story:"Opens on click; default format is PDF and Download calls `downloadFn`.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Download image',
  play: async ({ canvasElement, args }) => {
    const body = await open(canvasElement)
    await userEvent.click(body.getByText('Image'))
    await userEvent.click(body.getByRole('button', { name: /^Download$/ }))
    await waitFor(() => expect(args['onDownload-image']).toHaveBeenCalled())
    expect(args.downloadFn).not.toHaveBeenCalled()
  },
}`,...S.parameters?.docs?.source},description:{story:"Picking Image hands back to the caller via `download-image`.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Export requires recipients',
  play: async ({ canvasElement, args }) => {
    const body = await open(canvasElement)
    await userEvent.click(body.getByRole('tab', { name: 'Export' }))
    await waitFor(() => expect(body.getByText(/Email/)).toBeVisible())
    await userEvent.click(body.getAllByRole('button', { name: /^Export$/ }).at(-1))
    await waitFor(() => expect(document.querySelector('.ant-form-item-has-error, .ant-form-item-explain-error')).not.toBeNull())
    expect(args.exportFn).not.toHaveBeenCalled()
  },
}`,...C.parameters?.docs?.source},description:{story:`Export tab requires at least one recipient: submitting empty fails validation.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoExportPopover')`,...w.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...w.parameters?.docs?.description}}}}))();export{w as AllVariants,y as CustomFormats,S as DownloadImage,x as DownloadPdf,C as ExportRequiresRecipients,v as Playground,T as __namedExportsOrder,_ as default};