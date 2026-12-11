import{n as e,r as t}from"./rolldown-runtime-DAXXjFlN.js";import{n,t as r}from"./runtime-DMGRmVmg.js";import{At as i,t as a}from"./vue.esm-bundler-DNBgFaE9.js";import{i as o,n as s,r as c,t as l}from"./TimelineItem-DzINu8qi.js";import{n as u,os as d,ss as f,t as p,us as m}from"./iframe-Be0r8N0f.js";import{n as h,t as g}from"./Comment-j6KWOHH0.js";import{t as _}from"./foundations-B26BIlYt.js";import{n as v,t as y}from"./_base-page-header-B7p-FYhk.js";import{n as b,t as x}from"./_base-form-item-read-only-Bbis7T4T.js";import{n as S,t as C}from"./_base-dot-C4UdXHVy.js";var w,T=e((()=>{o(),p(),o(),w=u(c)})),E,D=e((()=>{s(),p(),s(),E=u(l)})),O=t({TicketDetail:()=>R,__namedExportsOrder:()=>z,default:()=>N}),k,A,j,M,N,P,F,I,L,R,z,B=e((()=>{r(),a(),v(),b(),S(),T(),D(),h(),m(),_(),n(),{expect:k,userEvent:A,within:j,waitFor:M}=__STORYBOOK_MODULE_TEST__,N={title:`Patterns/Detail Page`,component:x,tags:[`!autodocs`],parameters:{layout:`fullscreen`,controls:{disable:!0},docs:{description:{component:`Ticket detail layout: header with the ticket ID, title and actions; the
description and a Conversation / Activity tab area; and a read-only
properties side panel built from \`FlotoFormItemReadOnly\`.`}}}},P=(e,t)=>e.find(e=>e.name===t)?.colourCode,F=[[`Status`,`In Progress`,P(f,`In Progress`)],[`Priority`,`High`,P(d,`High`)],[`Urgency`,`High`],[`Impact`,`On Department`],[`Technician Group`,`Network Team`],[`Assignee`,`Kenji Tanaka`],[`Department`,`Finance`],[`Location`,`Ahmedabad HQ`],[`Category`,`Network › VPN`],[`Source`,`Support Portal`],[`Due By`,`Fri, 5 Dec 2026 · 06:00 PM`]],I=[{who:`Priya Nair`,initials:`PN`,bg:`#3279be`,when:`Today, 09:12 AM`,kind:`Reply`,text:`Since the 4.2 update my VPN drops almost exactly every 60 minutes. I have to reconnect and re-enter my OTP each time.`},{who:`Kenji Tanaka`,initials:`KT`,bg:`#0d9488`,when:`Today, 09:40 AM`,kind:`Internal note`,internal:!0,text:`Matches the re-key interval in the new gateway profile. Checking whether Finance laptops got the pilot profile.`},{who:`Kenji Tanaka`,initials:`KT`,bg:`#0d9488`,when:`Today, 10:05 AM`,kind:`Reply`,text:`Hi Priya — we found the cause. Please restart your laptop after 11:00 AM so it picks up the corrected profile, and let us know if it still disconnects.`}],L=[[`green`,`Priya Nair created the request via Support Portal`,`Today, 09:12 AM`],[`blue`,`Assigned to Network Team by auto-assignment rule "VPN issues"`,`Today, 09:13 AM`],[`blue`,`Kenji Tanaka changed Status from Open to In Progress`,`Today, 09:38 AM`],[`orange`,`Priority changed from Medium to High (12 users affected)`,`Today, 09:45 AM`],[`gray`,`First response SLA met — 53 minutes`,`Today, 10:05 AM`]],R={name:`Ticket detail`,render:()=>({components:{FlotoPageHeader:y,FlotoFormItemReadOnly:x,FlotoDot:C,MTimeline:w,MTimelineItem:E,MComment:g},setup(){return{tab:i(`conversation`),properties:F,conversation:I,activity:L}},template:`
      <div style="background:var(--page-background-color);min-height:100vh;display:flex;flex-direction:column">
        <FlotoPageHeader title="VPN disconnects every hour since client 4.2 update" back-link="/request" use-divider>
          <template #resource-name>
            <span class="fd-pill font-500 me-2" style="background:var(--detail-tag-info-bg);color:var(--detail-tag-info-text);border-radius:4px">INC-1042</span>
          </template>
          <div class="flex items-center gap-2 text-neutral-light" style="font-size:var(--text-caption);font-weight:400">
            <MAvatar :size="18" style="background:#3279be;font-size:9px">PN</MAvatar>
            <span>Priya Nair</span>
            <span>·</span>
            <MIcon name="clock" size="sm" />
            <span>Created today at 09:12 AM</span>
            <span class="fd-pill" style="background:var(--detail-tag-warning-bg);color:var(--detail-tag-warning-text)">Resolution due in 7h</span>
          </div>
          <template #after-title>
            <div class="flex items-center gap-2">
              <MButton variant="default"><MIcon name="pencil" class="me-1" />Edit</MButton>
              <MButton data-testid="resolve">Resolve</MButton>
              <MButton variant="text" aria-label="More actions"><MIcon name="ellipsis-v" /></MButton>
            </div>
          </template>
        </FlotoPageHeader>

        <MRow :gutter="0" class="flex-1">
          <MCol :size="9" class="px-4 pb-6">
            <div class="text-neutral-light font-500" style="font-size:var(--text-caption);text-transform:uppercase;letter-spacing:.04em;margin:4px 0 6px">Description</div>
            <div class="text-detail" style="font-size:var(--text-body);line-height:1.6">
              Since the GlobalProtect 4.2 client update on Monday, users in Finance are disconnected from the VPN
              roughly every 60 minutes. Reconnecting requires a new OTP. 12 users affected; month-end close is on Friday.
            </div>
            <div class="flex gap-2" style="margin:10px 0 4px">
              <span class="fd-pill"><MIcon name="paperclip" size="sm" />gp-client.log</span>
              <span class="fd-pill"><MIcon name="paperclip" size="sm" />screenshot.png</span>
            </div>

            <MTab v-model:activeKey="tab" class="mt-2">
              <MTabPane key="conversation" tab="Conversation">
                <div data-testid="conversation">
                  <MComment v-for="(c, i) in conversation" :key="i" :author="c.who" :datetime="c.when"
                            :style="{ background: c.internal ? 'var(--conversation-bubble-internal-bg)' : 'var(--conversation-bubble-public-bg)', borderRadius: '8px', padding: '0 12px', marginBottom: '10px' }">
                    <template #avatar><MAvatar :size="32" :style="{ background: c.bg }">{{ c.initials }}</MAvatar></template>
                    <template #author>
                      <span class="font-500 text-regular">{{ c.who }}</span>
                      <span class="fd-pill" style="margin-inline-start:8px" :style="c.internal ? 'background:var(--conversation-internal-badge-bg);color:var(--conversation-internal-badge-text)' : ''">{{ c.kind }}</span>
                    </template>
                    <template #content><div class="text-detail" style="font-size:var(--text-body);line-height:1.6">{{ c.text }}</div></template>
                  </MComment>
                  <div class="flex gap-2 mt-2">
                    <MButton variant="default" size="small"><MIcon name="reply" class="me-1" />Reply</MButton>
                    <MButton variant="default" size="small"><MIcon name="sticky-note" class="me-1" />Add Note</MButton>
                  </div>
                </div>
              </MTabPane>
              <MTabPane key="activity" tab="Activity">
                <div data-testid="activity" class="pt-3">
                  <MTimeline mode="left">
                    <MTimelineItem v-for="(a, i) in activity" :key="i" :color="a[0]">
                      <div style="font-size:var(--text-body)">{{ a[1] }}</div>
                      <div class="text-detail-faint" style="font-size:var(--text-caption)">{{ a[2] }}</div>
                    </MTimelineItem>
                  </MTimeline>
                </div>
              </MTabPane>
            </MTab>
          </MCol>

          <MCol :size="3" class="px-4 pt-1" style="border-inline-start:1px solid var(--border-color);background:var(--detail-surface)">
            <div class="font-600" style="font-size:var(--text-title);margin:8px 0 10px">Properties</div>
            <div data-testid="properties" class="ant-form ant-form-vertical">
              <FlotoFormItemReadOnly v-for="p in properties" :key="p[0]" :label="p[0]">
                <span class="flex items-center gap-2 text-detail" style="font-size:var(--text-body)">
                  <FlotoDot v-if="p[2]" :bg="p[2]" />
                  {{ p[1] }}
                </span>
              </FlotoFormItemReadOnly>
            </div>
          </MCol>
        </MRow>
      </div>`}),play:async({canvasElement:e})=>{let t=j(e);await M(()=>k(t.getByText(`INC-1042`)).toBeVisible()),await M(()=>k(j(t.getByTestId(`properties`)).getByText(`Kenji Tanaka`)).toBeVisible()),await A.click(t.getByRole(`tab`,{name:`Activity`})),await M(()=>k(t.getByText(/First response SLA met/)).toBeVisible())}},z=[`TicketDetail`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Ticket detail',
  render: () => ({
    components: { FlotoPageHeader, FlotoFormItemReadOnly, FlotoDot, MTimeline, MTimelineItem, MComment },
    setup() {
      const tab = ref('conversation')
      return { tab, properties: PROPERTIES, conversation: CONVERSATION, activity: ACTIVITY }
    },
    template: \`
      <div style="background:var(--page-background-color);min-height:100vh;display:flex;flex-direction:column">
        <FlotoPageHeader title="VPN disconnects every hour since client 4.2 update" back-link="/request" use-divider>
          <template #resource-name>
            <span class="fd-pill font-500 me-2" style="background:var(--detail-tag-info-bg);color:var(--detail-tag-info-text);border-radius:4px">INC-1042</span>
          </template>
          <div class="flex items-center gap-2 text-neutral-light" style="font-size:var(--text-caption);font-weight:400">
            <MAvatar :size="18" style="background:#3279be;font-size:9px">PN</MAvatar>
            <span>Priya Nair</span>
            <span>·</span>
            <MIcon name="clock" size="sm" />
            <span>Created today at 09:12 AM</span>
            <span class="fd-pill" style="background:var(--detail-tag-warning-bg);color:var(--detail-tag-warning-text)">Resolution due in 7h</span>
          </div>
          <template #after-title>
            <div class="flex items-center gap-2">
              <MButton variant="default"><MIcon name="pencil" class="me-1" />Edit</MButton>
              <MButton data-testid="resolve">Resolve</MButton>
              <MButton variant="text" aria-label="More actions"><MIcon name="ellipsis-v" /></MButton>
            </div>
          </template>
        </FlotoPageHeader>

        <MRow :gutter="0" class="flex-1">
          <MCol :size="9" class="px-4 pb-6">
            <div class="text-neutral-light font-500" style="font-size:var(--text-caption);text-transform:uppercase;letter-spacing:.04em;margin:4px 0 6px">Description</div>
            <div class="text-detail" style="font-size:var(--text-body);line-height:1.6">
              Since the GlobalProtect 4.2 client update on Monday, users in Finance are disconnected from the VPN
              roughly every 60 minutes. Reconnecting requires a new OTP. 12 users affected; month-end close is on Friday.
            </div>
            <div class="flex gap-2" style="margin:10px 0 4px">
              <span class="fd-pill"><MIcon name="paperclip" size="sm" />gp-client.log</span>
              <span class="fd-pill"><MIcon name="paperclip" size="sm" />screenshot.png</span>
            </div>

            <MTab v-model:activeKey="tab" class="mt-2">
              <MTabPane key="conversation" tab="Conversation">
                <div data-testid="conversation">
                  <MComment v-for="(c, i) in conversation" :key="i" :author="c.who" :datetime="c.when"
                            :style="{ background: c.internal ? 'var(--conversation-bubble-internal-bg)' : 'var(--conversation-bubble-public-bg)', borderRadius: '8px', padding: '0 12px', marginBottom: '10px' }">
                    <template #avatar><MAvatar :size="32" :style="{ background: c.bg }">{{ c.initials }}</MAvatar></template>
                    <template #author>
                      <span class="font-500 text-regular">{{ c.who }}</span>
                      <span class="fd-pill" style="margin-inline-start:8px" :style="c.internal ? 'background:var(--conversation-internal-badge-bg);color:var(--conversation-internal-badge-text)' : ''">{{ c.kind }}</span>
                    </template>
                    <template #content><div class="text-detail" style="font-size:var(--text-body);line-height:1.6">{{ c.text }}</div></template>
                  </MComment>
                  <div class="flex gap-2 mt-2">
                    <MButton variant="default" size="small"><MIcon name="reply" class="me-1" />Reply</MButton>
                    <MButton variant="default" size="small"><MIcon name="sticky-note" class="me-1" />Add Note</MButton>
                  </div>
                </div>
              </MTabPane>
              <MTabPane key="activity" tab="Activity">
                <div data-testid="activity" class="pt-3">
                  <MTimeline mode="left">
                    <MTimelineItem v-for="(a, i) in activity" :key="i" :color="a[0]">
                      <div style="font-size:var(--text-body)">{{ a[1] }}</div>
                      <div class="text-detail-faint" style="font-size:var(--text-caption)">{{ a[2] }}</div>
                    </MTimelineItem>
                  </MTimeline>
                </div>
              </MTabPane>
            </MTab>
          </MCol>

          <MCol :size="3" class="px-4 pt-1" style="border-inline-start:1px solid var(--border-color);background:var(--detail-surface)">
            <div class="font-600" style="font-size:var(--text-title);margin:8px 0 10px">Properties</div>
            <div data-testid="properties" class="ant-form ant-form-vertical">
              <FlotoFormItemReadOnly v-for="p in properties" :key="p[0]" :label="p[0]">
                <span class="flex items-center gap-2 text-detail" style="font-size:var(--text-body)">
                  <FlotoDot v-if="p[2]" :bg="p[2]" />
                  {{ p[1] }}
                </span>
              </FlotoFormItemReadOnly>
            </div>
          </MCol>
        </MRow>
      </div>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await waitFor(() => expect(canvas.getByText('INC-1042')).toBeVisible())
    await waitFor(() => expect(within(canvas.getByTestId('properties')).getByText('Kenji Tanaka')).toBeVisible())
    await userEvent.click(canvas.getByRole('tab', { name: 'Activity' }))
    await waitFor(() => expect(canvas.getByText(/First response SLA met/)).toBeVisible())
  },
}`,...R.parameters?.docs?.source}}}}));B();export{R as TicketDetail,z as __namedExportsOrder,N as default,B as n,O as t};