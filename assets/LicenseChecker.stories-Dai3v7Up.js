import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{Ia as r,La as i,n as a,t as o}from"./iframe-Be0r8N0f.js";import{Lt as s,Rt as c,Vt as l,kt as u,zt as d}from"./suggested-BHE8RDF5.js";import{r as f,t as p}from"./AutoVariants-CdN6_Ohk.js";var m,h=e((()=>{i(),o(),i(),m=a(r)})),g,_,v,y,b,x,S,C,w,T;e((()=>{n(),h(),c(),f(),t(),{expect:g,within:_,waitFor:v}=__STORYBOOK_MODULE_TEST__,s(),y=e=>({method:`get`,url:/\/tenant\/licenseCode/,response:d(e)}),b={title:`App Components/Feedback & Loading/License Checker`,component:m,decorators:[l(u)],argTypes:{default:{control:!1,description:`App content shown while the license is valid.`,table:{category:`Slots`}},"support-portal-layout-class":{control:`text`,description:`Attr: class added to the content wrapper (support portal).`}},render:()=>({components:{FlotoLicenseChecker:m},template:`
      <div class="sb-frame flex flex-col" style="width:720px; min-height:240px">
        <FlotoLicenseChecker>
          <div class="p-4" data-testid="app-content">
            <h4>Service Desk Overview</h4>
            <p class="text-neutral-light">14 open incidents · 3 breaching SLA · 2 pending approvals</p>
          </div>
        </FlotoLicenseChecker>
      </div>`}),parameters:{docs:{description:{component:`Gate around the whole app layout (technician and support portal). On mount it
fetches the tenant license (\`GET /tenant/licenseCode\`); while the license or
trial is valid it renders its slot, otherwise it replaces the app with a
"license expired — contact sales" message. It keeps watching the license store
every 60 s.

Layout-level only: never wrap individual pages with it.`}}}},x={parameters:{mockApi:[y({expiresInDays:200})]},play:async({canvasElement:e})=>{await v(async()=>g(await _(e).findByTestId(`app-content`)).toBeVisible())}},S={parameters:{mockApi:[y({expiresInDays:-3})]},play:async({canvasElement:e})=>{let t=_(e);await g(await t.findByText(`sales@motadata.com`)).toBeInTheDocument(),await g(t.queryByTestId(`app-content`)).toBeNull()}},C={parameters:{mockApi:[y({trial:!0,expiresInDays:-1})]}},w=p(b,`FlotoLicenseChecker`,{auto:!1,parameters:{mockApi:[y()]}}),T=[`ValidLicense`,`LicenseExpired`,`TrialExpired`,`AllVariants`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  parameters: { mockApi: [licenseRoute({ expiresInDays: 200 })] },
  play: async ({ canvasElement }) => {
    await waitFor(async () => expect(await within(canvasElement).findByTestId('app-content')).toBeVisible())
  },
}`,...x.parameters?.docs?.source},description:{story:`Active subscription: the app content renders.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  parameters: { mockApi: [licenseRoute({ expiresInDays: -3 })] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(await canvas.findByText('sales@motadata.com')).toBeInTheDocument()
    await expect(canvas.queryByTestId('app-content')).toBeNull()
  },
}`,...S.parameters?.docs?.source},description:{story:`Subscription expiry date passed: the app is replaced by the contact-sales notice.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  parameters: { mockApi: [licenseRoute({ trial: true, expiresInDays: -1 })] },
}`,...C.parameters?.docs?.source},description:{story:`Trial ended: same notice, worded for the trial.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoLicenseChecker', {
  // A layout wrapper with no visual props: one sample, with a valid license.
  auto: false,
  parameters: { mockApi: [licenseRoute()] },
})`,...w.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...w.parameters?.docs?.description}}}}))();export{w as AllVariants,S as LicenseExpired,C as TrialExpired,x as ValidLicense,T as __namedExportsOrder,b as default};