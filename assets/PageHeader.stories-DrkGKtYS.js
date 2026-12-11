import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{n as r,t as i}from"./_base-page-header-B7p-FYhk.js";import{r as a,t as o}from"./AutoVariants-CdN6_Ohk.js";var s,c,l,u,d,f,p,m,h,g,_,v,y,b;e((()=>{n(),r(),a(),t(),{expect:s,within:c,userEvent:l,waitFor:u}=__STORYBOOK_MODULE_TEST__,d={title:`App Components/Layout/Page Header`,component:i,argTypes:{title:{control:`text`,description:"Title text. Over 100 chars is trimmed with `...`; full text shows in a tooltip."},backLink:{control:`object`,description:"Route (string or location object). Renders `FlotoBackButton` before the title."},useDivider:{control:`boolean`,description:"Draw an `MDivider` under the header."},isAdditionalInfoExpanded:{control:`boolean`,description:`Removes the divider bottom margin (when an expanded info row follows).`},usePadding:{control:`boolean`,description:"Horizontal padding on the header column (`p-3`); `false` gives `px-0`."},default:{control:!1,description:`Content below the title (sub-title, metadata).`,table:{category:`Slots`}},"back-button":{control:!1,description:`Replace the back button.`,table:{category:`Slots`}},"before-title":{control:!1,description:`Before the title (icons, badges).`,table:{category:`Slots`}},"resource-name":{control:!1,description:`Inline before the title text (e.g. ticket ID).`,table:{category:`Slots`}},"title-append":{control:!1,description:`After the title (tags, status).`,table:{category:`Slots`}},"after-title":{control:!1,description:`Right-aligned actions.`,table:{category:`Slots`}},"additional-rows":{control:!1,description:"Extra `MCol` rows inside the header row.",table:{category:`Slots`}}},args:{title:`Service Level Agreements`,backLink:void 0,useDivider:!1,isAdditionalInfoExpanded:!1,usePadding:!0},render:e=>({components:{FlotoPageHeader:i},setup:()=>({args:e}),template:`<div style="max-width:960px"><FlotoPageHeader v-bind="args" /></div>`}),parameters:{docs:{description:{component:`Header row at the top of every product page and drawer: optional back link,
a title that truncates (with a tooltip carrying the full text), and slots for
actions, metadata and extra rows. Titles over 100 characters are cut with \`...\`.

Use it for page/panel titles. For a section heading *inside* a page use plain
typography; for a tabbed module header add \`FlotoModuleTabs\` below it.`}}}},f={},p={args:{title:`Edit Workflow — Auto-assign VPN incidents`,backLink:`/admin/workflows`,useDivider:!0}},m={render:()=>({template:`
      <div style="max-width:960px">
        <FlotoPageHeader title="Incidents" use-divider>
          <template #after-title>
            <div class="flex items-center gap-2">
              <MButton variant="neutral-lightest" :shadow="false">
                <MIcon name="file-export" class="mr-1" /> Export
              </MButton>
              <MButton id="create-btn">Create Incident</MButton>
            </div>
          </template>
        </FlotoPageHeader>
      </div>`})},h={render:()=>({template:`
      <div style="max-width:960px">
        <FlotoPageHeader back-link="/tickets" title="Unable to connect to VPN from home office" use-divider>
          <template #resource-name>
            <span class="text-neutral-light mr-2 font-normal">INC-1042</span>
          </template>
          <template #title-append>
            <MTag class="ml-2" color="processing" :closable="false">In Progress</MTag>
          </template>
          <template #after-title>
            <MButton variant="neutral-lightest" :shadow="false">Watch</MButton>
          </template>
          <small class="text-neutral-light">
            Requested by Priya Nair · Finance · Created 2 hours ago
          </small>
        </FlotoPageHeader>
      </div>`})},g={args:{backLink:`/tickets`,title:`Quarter-close blocker: Finance users on 3rd floor guest Wi-Fi cannot authenticate to GlobalProtect VPN after MFA approval (error 691), affecting SAP production access for 14 people`},render:e=>({components:{FlotoPageHeader:i},setup:()=>({args:e}),template:`<div style="width:520px" class="sb-frame"><FlotoPageHeader v-bind="args" /></div>`}),play:async({canvasElement:e})=>{let t=await c(e).findByText(/^Quarter-close blocker/);await s(t.textContent.trim().endsWith(`...`)).toBe(!0),await s(t.textContent.trim().length).toBe(103),await l.hover(t),await u(()=>s(c(document.body).getByText(/affecting SAP production access for 14 people$/)).toBeInTheDocument())}},_={args:{usePadding:!1,useDivider:!0,title:`Embedded panel header`}},v={render:()=>({template:`
      <div style="max-width:960px">
        <FlotoPageHeader title="Change CHG-208 — Core switch firmware upgrade">
          <template #back-button>
            <MButton variant="text" :shadow="false" size="small" class="mx-1">
              <MIcon name="times" />
            </MButton>
          </template>
        </FlotoPageHeader>
      </div>`})},y=o(d,`FlotoPageHeader`,{only:[`useDivider`,`usePadding`]}),b=[`Playground`,`WithBackLink`,`WithActions`,`TicketDetail`,`LongTitleTruncation`,`NoPadding`,`CustomBackButton`,`AllVariants`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: { title: 'Edit Workflow — Auto-assign VPN incidents', backLink: '/admin/workflows', useDivider: true },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => ({
    template: \`
      <div style="max-width:960px">
        <FlotoPageHeader title="Incidents" use-divider>
          <template #after-title>
            <div class="flex items-center gap-2">
              <MButton variant="neutral-lightest" :shadow="false">
                <MIcon name="file-export" class="mr-1" /> Export
              </MButton>
              <MButton id="create-btn">Create Incident</MButton>
            </div>
          </template>
        </FlotoPageHeader>
      </div>\`,
  }),
}`,...m.parameters?.docs?.source},description:{story:`Typical list-page header: title, actions on the right, divider below.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => ({
    template: \`
      <div style="max-width:960px">
        <FlotoPageHeader back-link="/tickets" title="Unable to connect to VPN from home office" use-divider>
          <template #resource-name>
            <span class="text-neutral-light mr-2 font-normal">INC-1042</span>
          </template>
          <template #title-append>
            <MTag class="ml-2" color="processing" :closable="false">In Progress</MTag>
          </template>
          <template #after-title>
            <MButton variant="neutral-lightest" :shadow="false">Watch</MButton>
          </template>
          <small class="text-neutral-light">
            Requested by Priya Nair · Finance · Created 2 hours ago
          </small>
        </FlotoPageHeader>
      </div>\`,
  }),
}`,...h.parameters?.docs?.source},description:{story:`Detail-page header: back link, ticket ID, status tag and a metadata line.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    backLink: '/tickets',
    title:
      'Quarter-close blocker: Finance users on 3rd floor guest Wi-Fi cannot authenticate to GlobalProtect VPN after MFA approval (error 691), affecting SAP production access for 14 people',
  },
  render: (args) => ({
    components: { FlotoPageHeader },
    setup: () => ({ args }),
    template: '<div style="width:520px" class="sb-frame"><FlotoPageHeader v-bind="args" /></div>',
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const text = await canvas.findByText(/^Quarter-close blocker/)
    await expect(text.textContent.trim().endsWith('...')).toBe(true)
    await expect(text.textContent.trim().length).toBe(103)
    await userEvent.hover(text)
    await waitFor(() =>
      expect(within(document.body).getByText(/affecting SAP production access for 14 people$/)).toBeInTheDocument()
    )
  },
}`,...g.parameters?.docs?.source},description:{story:`Long titles truncate to one line; past 100 characters the text itself is cut.

Known quirk (product): the inner row uses \`flex-no-wrap\`, which is not a
Tailwind v4 utility, so in narrow containers the back button wraps onto its
own line above a long title.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ args: { usePadding: false, useDivider: true, title: 'Embedded panel header' } }`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => ({
    template: \`
      <div style="max-width:960px">
        <FlotoPageHeader title="Change CHG-208 — Core switch firmware upgrade">
          <template #back-button>
            <MButton variant="text" :shadow="false" size="small" class="mx-1">
              <MIcon name="times" />
            </MButton>
          </template>
        </FlotoPageHeader>
      </div>\`,
  }),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoPageHeader', { only: ['useDivider', 'usePadding'] })`,...y.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...y.parameters?.docs?.description}}}}))();export{y as AllVariants,v as CustomBackButton,g as LongTitleTruncation,_ as NoPadding,f as Playground,h as TicketDetail,m as WithActions,p as WithBackLink,b as __namedExportsOrder,d as default};