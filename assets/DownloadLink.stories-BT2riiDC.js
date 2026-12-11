import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{do as r,n as i,t as a,uo as o}from"./iframe-Be0r8N0f.js";import{r as s,t as c}from"./AutoVariants-CdN6_Ohk.js";var l,u=e((()=>{r(),a(),r(),l=i(o)})),d,f,p,m,h,g,_,v,y,b,x,S;e((()=>{n(),u(),s(),t(),{expect:d,userEvent:f,within:p,waitFor:m}=__STORYBOOK_MODULE_TEST__,h=()=>new Blob([`ServiceOps agent build`],{type:`application/octet-stream`}),g={title:`App Components/Actions/Download Link`,component:l,argTypes:{url:{control:`text`,description:`API path of the file (required)`},fileName:{control:`text`,description:`Fallback file name when the response has none (required)`},title:{control:`text`,description:`Link text and aria-label`},allowBackgroundDownload:{control:`boolean`,description:`Ask the server to generate the file in the background`},default:{control:!1,description:"Link content; receives `{ downloading }`",table:{category:`Slots`}},trigger:{control:!1,description:"Replaces spinner + content; receives `{ downloading }`",table:{category:`Slots`}}},args:{url:`/download/file/agent-build-windows-x64.zip`,fileName:`serviceops-agent-windows-x64.zip`,title:`Download Windows agent (x64)`,allowBackgroundDownload:!1},parameters:{mockApi:[{url:/\/download\/file\//,delay:1200,response:h}],docs:{description:{component:"Clickable that downloads a file through the authenticated API client (so the\ntoken is sent) and shows a spinner while it runs. With\n`allowBackgroundDownload` the server generates the file and a notification\nreports the reference id instead. For a plain public URL use a normal `<a download>`."}}},render:e=>({components:{FlotoDownloadLink:l},setup:()=>({args:e}),template:`<FlotoDownloadLink v-bind="args" />`})},_={},v={name:`Button content`,render:e=>({components:{FlotoDownloadLink:l},setup:()=>({args:e}),template:`
      <FlotoDownloadLink :url="args.url" :file-name="args.fileName" title="Agent build">
        <template #default="{ downloading }">
          <MButton variant="default" :disabled="downloading">
            <MIcon name="download" class="mr-1" /> {{ downloading ? 'Preparing…' : 'Download agent' }}
          </MButton>
        </template>
      </FlotoDownloadLink>`})},y={name:`Background download`,args:{url:`/report/export/sla-breaches`,fileName:`sla-breaches.xlsx`,title:`Export SLA breaches`,allowBackgroundDownload:!0},parameters:{mockApi:[{url:/\/report\/export\//,delay:800,response:{referenceId:`EXP-20261204-0042`}}]}},b={name:`Shows spinner while downloading`,play:async({canvasElement:e})=>{let t=p(e);await f.click(t.getByRole(`button`,{name:/Download Windows agent/})),await m(()=>d(e.querySelector(`.fa-spin`)).not.toBeNull()),await m(()=>d(e.querySelector(`.fa-spin`)).toBeNull(),{timeout:5e3})}},x=c(g,`FlotoDownloadLink`),S=[`Playground`,`ButtonContent`,`BackgroundDownload`,`ShowsSpinnerWhileDownloading`,`AllVariants`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Button content',
  render: (args) => ({
    components: { FlotoDownloadLink },
    setup: () => ({ args }),
    template: \`
      <FlotoDownloadLink :url="args.url" :file-name="args.fileName" title="Agent build">
        <template #default="{ downloading }">
          <MButton variant="default" :disabled="downloading">
            <MIcon name="download" class="mr-1" /> {{ downloading ? 'Preparing…' : 'Download agent' }}
          </MButton>
        </template>
      </FlotoDownloadLink>\`,
  }),
}`,...v.parameters?.docs?.source},description:{story:`Custom content through the default slot, as the header Help button does.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Background download',
  args: { url: '/report/export/sla-breaches', fileName: 'sla-breaches.xlsx', title: 'Export SLA breaches', allowBackgroundDownload: true },
  parameters: {
    mockApi: [{ url: /\\/report\\/export\\//, delay: 800, response: { referenceId: 'EXP-20261204-0042' } }],
  },
}`,...y.parameters?.docs?.source},description:{story:`Background generation: the server queues the export and returns a reference.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Shows spinner while downloading',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: /Download Windows agent/ }))
    await waitFor(() => expect(canvasElement.querySelector('.fa-spin')).not.toBeNull())
    await waitFor(() => expect(canvasElement.querySelector('.fa-spin')).toBeNull(), { timeout: 5000 })
  },
}`,...b.parameters?.docs?.source},description:{story:`Clicking shows a spinner until the request finishes.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoDownloadLink')`,...x.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...x.parameters?.docs?.description}}}}))();export{x as AllVariants,y as BackgroundDownload,v as ButtonContent,_ as Playground,b as ShowsSpinnerWhileDownloading,S as __namedExportsOrder,g as default};