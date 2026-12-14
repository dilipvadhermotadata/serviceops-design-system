import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,C as i,D as a,O as o,Ot as ee,Q as s,S as c,Vt as te,Wt as l,b as u,f as ne,gt as d,m as f,nt as re,pt as ie,t as p,x as ae,y as m}from"./vue.esm-bundler-DNBgFaE9.js";import{E as h,M as g,T as oe,a as _,j as se,o as v}from"./DsFileUpload-CXXH1EAY.js";import{a as y,c as b,n as x,o as S,s as C,t as ce}from"./DsBadge-W5oOfy-B.js";import{C as w,S as le,b as ue,g as T}from"./MenuChoices-QxfO9VV4.js";import{i as de,n as E}from"./RulesView-Du8EFGdr.js";import{H as D,U as O}from"./suggested-CyESN3qt.js";import{n as k,t as fe}from"./VariantSheet-CyRJCRqr.js";import{a as pe,t as me}from"./data-display-DyI5DX1W.js";import{n as he,t as ge}from"./Button-Cn1edzjo.js";import{n as _e,t as A}from"./Comment-9c2imiAw.js";var ve=e((()=>{})),j,M,N,P,F,ye,be,xe,Se,Ce,we,Te,Ee,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve,He,Ue,We=e((()=>{p(),h(),w(),x(),b(),S(),v(),g(),ve(),j={class:`ds-et`,"aria-label":`Conversation`},M={key:0,class:`ds-et__rule`},N=[`aria-expanded`],P={class:`ds-et__list`},F={key:0,class:`ds-et__rule ds-et__day`,role:`separator`},ye=[`aria-label`],be={class:`ds-et__body`},xe={class:`ds-et__head`},Se={class:`ds-et__author`},Ce={class:`ds-et__time`},we={class:`ds-et__to`,tabindex:`0`},Te={key:1,class:`ds-et__ref`},Ee={class:`ds-et__ref-who`},De={class:`ds-et__ref-text`},Oe={key:2,class:`ds-et__subject`},ke={class:`ds-et__bubble`},Ae=[`aria-expanded`,`aria-label`,`onClick`],je={key:0,class:`ds-et__quote`},Me={key:3,class:`ds-et__files`,"aria-label":`Attachments`},Ne=[`aria-label`],Pe={class:`ds-et__file-name`},Fe={class:`ds-et__file-size`},Ie=[`onSubmit`],Le={class:`ds-et__composer-head`},Re={key:0,class:`ds-et__composer-to`},ze={key:1},Be=[`for`],Ve={class:`ds-et__composer-actions`},He={key:0,class:`ds-et__actions`},Ue=Object.assign({name:`DsEmailThread`},{__name:`DsEmailThread`,props:{items:{type:Array,default:()=>[]},fold:{type:Boolean,default:!0},keep:{type:Number,default:3},me:{type:Object,default:()=>({name:`Arnav Desai`,email:`arnav.desai@motadata.com`,tone:`amber`})}},emits:[`send`],setup(e,{emit:t}){let n=e,p=t,h=r([...n.items]);ie(()=>n.items,e=>h.value=[...e]);let g=r(!1),v=ee({}),b=r(null),x=m(()=>Object.fromEntries(h.value.map(e=>[e.id,e]))),S=m(()=>n.fold&&n.items.length>n.keep?n.items.length-n.keep:0),w=m(()=>h.value.slice(0,S.value)),ue=m(()=>g.value?0:S.value),T=m(()=>h.value.slice(ue.value)),de=m(()=>[...new Map(w.value.map(e=>[e.author.name,{name:e.author.name,src:e.author.src}])).values()]),E=e=>`${e.forwarded?`Forwarded to`:`Replied to`} ${e.to.join(`, `)}${e.cc?.length?`, Cc: ${e.cc.join(`, `)}`:``}`,D=e=>e.author.email===n.me.email?e.to||[]:[e.author.email],O=m(()=>h.value.find(e=>e.subject)?.subject),k=(e,t)=>b.value={id:e.id,mode:t,text:``,to:``},fe=e=>{let t=b.value,r={id:`local-${Date.now()}`,kind:`email`,author:n.me,day:`Today`,time:`just now`,to:t.mode===`reply`?D(e):[t.to.trim()],forwarded:t.mode===`forward`,subject:t.mode===`forward`?`Fwd: ${e.subject||O.value||`Ticket conversation`}`:void 0,text:t.text.trim(),inReplyTo:t.mode===`reply`?e.id:void 0};h.value=[...h.value,r],p(`send`,r),b.value=null};return(e,t)=>(s(),i(`section`,j,[w.value.length?(s(),i(`div`,M,[u(`button`,{type:`button`,class:`ds-et__pill`,"aria-expanded":String(g.value),onClick:t[0]||=e=>g.value=!g.value},[o(le,{people:de.value,size:`xs`,max:3},null,8,[`people`]),u(`span`,null,l(g.value?`Show fewer`:`${w.value.length} ${w.value.length===1?`activity`:`activities`}`),1),o(C,{name:`lucide-chevrons-up-down`,size:`xs`,tone:`muted`})],8,N)])):c(``,!0),u(`ol`,P,[(s(!0),i(f,null,re(T.value,(e,n)=>(s(),i(f,{key:e.id},[n===0||T.value[n-1].day!==e.day?(s(),i(`li`,F,[u(`span`,null,l(e.day),1)])):c(``,!0),u(`li`,{class:te([`ds-et__item`,e.kind===`note`&&`ds-et__item--note`])},[u(`article`,{"aria-label":`${e.kind===`note`?`Internal note`:`Email`} from ${e.author.name}, ${e.time}`},[o(oe,{class:`ds-et__avatar`,name:e.author.name,src:e.author.src,tone:e.author.tone,size:`md`},null,8,[`name`,`src`,`tone`]),u(`div`,be,[u(`header`,xe,[u(`b`,Se,l(e.author.name),1),u(`span`,Ce,l(e.time),1),e.kind===`note`?(s(),i(f,{key:0},[o(ce,{tone:`danger`,size:`sm`},{leading:d(()=>[o(C,{name:`lucide-file-text`,size:`xs`})]),default:d(()=>[t[4]||=a(`Note`,-1)]),_:1}),o(ce,{tone:`neutral`,size:`sm`},{leading:d(()=>[o(C,{name:`lucide-lock`,size:`xs`})]),default:d(()=>[t[5]||=a(`Internal`,-1)]),_:1})],64)):c(``,!0)]),e.kind===`email`&&e.to?.length?(s(),ae(_,{key:0,content:E(e),placement:`bottom`,class:`ds-et__to-tip`},{default:d(()=>[u(`div`,we,l(E(e)),1)]),_:2},1032,[`content`])):c(``,!0),e.inReplyTo&&x.value[e.inReplyTo]?(s(),i(`div`,Te,[o(C,{name:`lucide-reply`,size:`xs`,tone:`muted`}),u(`span`,Ee,`In reply to `+l(x.value[e.inReplyTo].author.name)+` · `+l(x.value[e.inReplyTo].time),1),u(`span`,De,`“`+l(x.value[e.inReplyTo].text)+`”`,1)])):c(``,!0),e.subject?(s(),i(`div`,Oe,l(e.subject),1)):c(``,!0),u(`div`,ke,[u(`p`,null,l(e.text),1),e.quote?(s(),i(f,{key:0},[u(`button`,{type:`button`,class:`ds-et__trail`,"aria-expanded":String(!!v[e.id]),"aria-label":v[e.id]?`Hide quoted text`:`Show quoted text`,onClick:t=>v[e.id]=!v[e.id]},[o(C,{name:`ellipsis-h`,size:`sm`})],8,Ae),v[e.id]?(s(),i(`blockquote`,je,l(e.quote),1)):c(``,!0)],64)):c(``,!0)]),e.attachments?.length?(s(),i(`ul`,Me,[(s(!0),i(f,null,re(e.attachments,e=>(s(),i(`li`,{key:e.name},[u(`a`,{class:`ds-et__file`,href:`javascript:;`,"aria-label":`Download ${e.name}, ${e.size}`},[o(C,{name:`lucide-file-text`,size:`md`,tone:`muted`}),u(`span`,Pe,l(e.name),1),u(`span`,Fe,l(e.size),1)],8,Ne)]))),128))])):c(``,!0),b.value?.id===e.id?(s(),i(`form`,{key:4,class:`ds-et__composer`,onSubmit:ne(t=>fe(e),[`prevent`])},[u(`div`,Le,[o(C,{name:b.value.mode===`reply`?`lucide-reply`:`lucide-forward`,size:`xs`,tone:`muted`},null,8,[`name`]),b.value.mode===`reply`?(s(),i(`span`,Re,[t[6]||=a(`Reply to `,-1),u(`b`,null,l(D(e).join(`, `)),1)])):(s(),i(`span`,ze,`Forward “`+l(e.subject||O.value||e.text.slice(0,40)+`…`)+`”`,1))]),b.value.mode===`forward`?(s(),ae(se,{key:0,modelValue:b.value.to,"onUpdate:modelValue":t[1]||=e=>b.value.to=e,type:`email`,size:`sm`,placeholder:`To: name@company.com`,"input-attrs":{"aria-label":`Forward to`}},null,8,[`modelValue`])):c(``,!0),u(`label`,{class:`ds-sr-only`,for:`ds-et-${e.id}`},l(b.value.mode===`reply`?`Reply`:`Message`),9,Be),o(se,{id:`ds-et-${e.id}`,modelValue:b.value.text,"onUpdate:modelValue":t[2]||=e=>b.value.text=e,type:`textarea`,rows:3,placeholder:`Write your reply…`},null,8,[`id`,`modelValue`]),u(`div`,Ve,[o(y,{variant:`tertiary`,size:`sm`,onClick:t[3]||=e=>b.value=null},{default:d(()=>[...t[7]||=[a(`Cancel`,-1)]]),_:1}),o(y,{variant:`primary`,size:`sm`,type:`submit`,disabled:!b.value.text.trim()||b.value.mode===`forward`&&!b.value.to.trim()},{default:d(()=>[a(l(b.value.mode===`reply`?`Send reply`:`Forward`),1)]),_:1},8,[`disabled`])])],40,Ie)):c(``,!0)]),e.kind===`email`?(s(),i(`div`,He,[o(_,{content:`Reply`,placement:`bottom`},{default:d(()=>[o(y,{variant:`tertiary`,size:`sm`,"icon-only":``,"aria-label":`Reply to ${e.author.name}`,onClick:t=>k(e,`reply`)},{default:d(()=>[o(C,{name:`lucide-reply`,size:`sm`})]),_:1},8,[`aria-label`,`onClick`])]),_:2},1024),o(_,{content:`Forward`,placement:`bottom`},{default:d(()=>[o(y,{variant:`tertiary`,size:`sm`,"icon-only":``,"aria-label":`Forward email from ${e.author.name}`,onClick:t=>k(e,`forward`)},{default:d(()=>[o(C,{name:`lucide-forward`,size:`sm`})]),_:1},8,[`aria-label`,`onClick`])]),_:2},1024)])):c(``,!0)],8,ye)],2)],64))),128))])]))}})})),I,L,Ge,Ke,qe,R,z,B,V,H,U,Je,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{n(),E(),p(),k(),O(),_e(),he(),pe(),ue(),We(),t(),{expect:I,userEvent:L,within:Ge,waitFor:Ke}=__STORYBOOK_MODULE_TEST__,qe={title:`Components/Comment`,component:A,argTypes:{author:{control:`text`,description:"Author name (or `#author` slot)"},avatarSrc:{control:`text`,description:"Avatar image URL (or `#avatar` slot)"},datetime:{control:`text`,description:"Time label (or `#datetime` slot)"},content:{control:`text`,description:`Message body`,table:{category:`Slots`}},actions:{control:!1,description:`Action links under the content (Reply, Edit…)`,table:{category:`Slots`}},avatar:{control:!1,description:`Custom avatar`,table:{category:`Slots`}},default:{control:!1,description:`Not used: the product never nests comments (one message per comment)`,table:{category:`Slots`}}},args:{author:me[0].name,avatarSrc:me[0].avatar,datetime:`Today, 10:42 AM (5 minutes ago)`,content:`Hi Meera, I have pushed VPN client 7.4.2 to your laptop. Could you reconnect and confirm whether the drops continue?`},render:e=>({components:{MComment:A},setup:()=>({args:e}),template:`
      <div style="max-width:640px">
        <MComment :author="args.author" :avatar-src="args.avatarSrc" :datetime="args.datetime">
          <template #content><p>{{ args.content }}</p></template>
          <template #actions><a href="javascript:;">Reply</a><a href="javascript:;">Edit</a></template>
        </MComment>
      </div>`}),parameters:{docs:{description:{component:`A single entry in a conversation — author, avatar, time, content and
actions. One message per comment: the product never nests comments.
The ticket conversation is the flat v2 list (\`components/conversation/v2\`, see Email Thread);
MComment shows single messages (conversation drawer, reply box, email notification).
For a chronological audit trail use \`MTimeline\` instead.`}}}},R={},z={render:()=>({components:{MComment:A},template:`
      <MComment author="System" datetime="Yesterday, 18:00">
        <template #content><p>Request moved to <b>Resolved</b> automatically after 72h without requester response.</p></template>
      </MComment>`})},B={render:()=>({components:{MComment:A},template:`
      <MComment author="Meera Iyer (Requester)" datetime="Today, 10:15 AM">
        <template #avatar><MAvatar :size="32" style="background:#8e5ad6">MI</MAvatar></template>
        <template #content><p>VPN keeps disconnecting every 10 minutes since yesterday's Windows update.</p></template>
      </MComment>`})},V={name:`Arnav Desai`,email:`arnav.desai@motadata.com`,tone:`amber`},H={name:`Sarah Chen`,email:`sarah.chen@motadata.com`,tone:`blue`},U={name:`Priya Sharma`,email:`priya.sharma@motadata.com`,src:T.find(e=>e.name===`Priya Sharma`).src},Je=[{id:`e1`,kind:`email`,author:H,day:`4 Days Ago`,time:`4 days ago`,to:[`servicedesk@motadata.com`],subject:`Migrate the Finance file server to the new cluster`,text:`We need the Finance file server moved to the new storage cluster before month end. Can you share a plan?`},{id:`e2`,kind:`email`,author:V,day:`4 Days Ago`,time:`4 days ago`,to:[`sarah.chen@motadata.com`],text:`Received. I will check the current shares and come back with a plan by Friday.`},{id:`e3`,kind:`note`,author:U,day:`3 Days Ago`,time:`3 days ago`,text:`Storage team confirmed 4 TB is free on the new cluster.`},{id:`e4`,kind:`email`,author:H,day:`3 Days Ago`,time:`3 days ago`,to:[`arnav.desai@motadata.com`],cc:[`ops.team@motadata.com`],text:`Please also include the Payroll share; it lives on the same server.`,inReplyTo:`e2`},{id:`e5`,kind:`email`,author:V,day:`2 Days Ago`,time:`2 days ago`,to:[`sarah.chen@motadata.com`,`ops.team@motadata.com`],cc:[`infrastructure.team@motadata.com`,`storage.team@motadata.com`],text:`Thanks for reaching out! I've reviewed your requirements and prepared a migration plan. The attached documents outline the implementation steps and timeline.`,quote:`On Mon, Sarah Chen wrote:
Please also include the Payroll share; it lives on the same server.`,attachments:[{name:`task-changes.doc`,size:`674 KB`},{name:`network-diagnosis.pdf`,size:`2 MB`}],inReplyTo:`e4`},{id:`e6`,kind:`note`,author:V,day:`Yesterday`,time:`1 day ago`,text:`Migration testing scheduled for this weekend. Will update the requester once we complete the initial deployment phase.`},{id:`e7`,kind:`email`,author:V,day:`Today`,time:`8 hours ago`,to:[`saahil.pandya@motadata.com`,`keertan@motadata.com`],cc:[`database.team@motadata.com`,`sarah.chen@motadata.com`],text:`Initial deployment completed successfully. I've attached the post-deployment report and monitoring dashboard access credentials. Please review and let me know if you need any adjustments.`}],W={render:()=>({components:{DsEmailThread:Ue},setup:()=>({items:Je}),template:`<div style="max-width:860px"><DsEmailThread :items="items" /></div>`})},G={render:()=>({components:{MComment:A,MButton:ge},setup(){let e=r([]),t=r(``);return{replies:e,draft:t,post:()=>{t.value.trim()&&(e.value.push(t.value.trim()),t.value=``)},a:{name:`Priya Sharma`,avatar:T.find(e=>e.name===`Priya Sharma`).src}}},template:`
      <div style="max-width:640px">
        <MComment author="Meera Iyer · Requester" datetime="Today, 10:15 AM">
          <template #avatar><MAvatar :size="32" style="background:#8e5ad6">MI</MAvatar></template>
          <template #content><p>Outlook is not syncing the Finance shared mailbox.</p></template>
        </MComment>
        <MComment v-for="(r, i) in replies" :key="i" :author="a.name" :avatar-src="a.avatar" datetime="just now">
          <template #content><p>{{ r }}</p></template>
        </MComment>
        <div class="sb-row" style="margin-top:8px">
          <input v-model="draft" aria-label="Reply" class="ant-input" style="flex:1" placeholder="Write a reply…" />
          <MButton @click="post">Post</MButton>
        </div>
      </div>`}),play:async({canvasElement:e})=>{let t=Ge(e);await L.type(t.getByRole(`textbox`,{name:/reply/i}),`Re-added your mailbox permissions, please restart Outlook.`),await L.click(t.getByRole(`button`,{name:/post/i})),await Ke(async()=>I(await t.findByText(/Re-added your mailbox permissions/)).toBeVisible()),await I(e.querySelectorAll(`.ant-comment`)).toHaveLength(2)}},K=(e,t)=>`<div class="sb-not-in-ds">
      <p class="sb-not-in-ds__note" role="note"><b>Not part of the design system.</b> ${e} Shown as a record only: do not build or use it.</p>
      <div class="sb-not-in-ds__body" inert aria-hidden="true">${t}</div>
    </div>`,q={name:`Ticket Conversation Thread (not in the design system)`,parameters:{docs:{description:{story:`Not part of our design system: the product never nests replies inside a comment. The ticket conversation is a flat list in time order (see Email Thread).`}}},render:()=>({components:{MComment:A},setup:()=>({a:[`Priya Sharma`,`Rahul Mehta`].map(e=>({name:e,avatar:T.find(t=>t.name===e).src}))}),template:K(`The product never nests replies inside a comment: the ticket conversation is a flat list in time order (see Email Thread).`,`
      <div style="max-width:680px">
        <MComment author="Meera Iyer · Requester" datetime="Today, 10:15 AM">
          <template #avatar><MAvatar :size="32" style="background:#8e5ad6">MI</MAvatar></template>
          <template #content>
            <p>VPN keeps disconnecting every 10 minutes since yesterday's Windows update. I lose my Teams calls each time.</p>
          </template>
          <template #actions><a href="javascript:;">Reply</a></template>

          <MComment :author="a[0].name + ' · Technician'" :avatar-src="a[0].avatar" datetime="Today, 10:42 AM">
            <template #content>
              <p>Thanks Meera. I have pushed VPN client 7.4.2 to <b>LAPTOP-AHM-0381</b>. Please reconnect and let me know.</p>
            </template>
            <template #actions><a href="javascript:;">Reply</a><a href="javascript:;">Edit</a></template>

            <MComment author="Meera Iyer · Requester" datetime="Today, 11:30 AM">
              <template #avatar><MAvatar :size="32" style="background:#8e5ad6">MI</MAvatar></template>
              <template #content><p>Connected for an hour now without a drop. Looks fixed, thank you!</p></template>
            </MComment>
          </MComment>

          <MComment :author="a[1].name + ' · Network Team'" :avatar-src="a[1].avatar" datetime="Today, 11:05 AM">
            <template #content>
              <p style="background:#fff8e6;padding:6px 8px;border-radius:4px"><MIcon name="lock" size="sm" /> <i>Private note:</i> Same issue reported from 6 other Windows 11 machines — linking to problem PRB-210.</p>
            </template>
          </MComment>
        </MComment>
      </div>`)})},J=[[`Meera Iyer · Requester`,`09:02 AM`,`Outlook will not open the Finance shared mailbox since this morning.`],[`Priya Sharma · Technician`,`09:10 AM`,`Can you tell me the exact error you see?`],[`Meera Iyer · Requester`,`09:14 AM`,`"Cannot expand the folder. The set of folders cannot be opened."`],[`Priya Sharma · Technician`,`09:21 AM`,`I have re-added your permissions. Please restart Outlook.`],[`Meera Iyer · Requester`,`09:35 AM`,`Restarted, still the same error.`],[`Rahul Mehta · Network Team`,`09:48 AM`,`The mailbox is on the old Exchange server; moving it now. About 20 minutes.`],[`Meera Iyer · Requester`,`10:20 AM`,`It opens now, but the Inbox is empty.`],[`Priya Sharma · Technician`,`10:26 AM`,`Items are still syncing after the move. Give it 10 more minutes.`],[`Meera Iyer · Requester`,`10:41 AM`,`Everything is there now. Thank you both!`],[`Priya Sharma · Technician`,`10:43 AM`,`Great. I will close the ticket tonight unless you need anything else.`]],Y=(e=0)=>{if(e>=J.length)return``;let[t,n,r]=J[e],i=t.split(` · `)[0],a=i===`Meera Iyer`?`<template #avatar><MAvatar :size="32" style="background:#8e5ad6">MI</MAvatar></template>`:``;return`<MComment author="${t}" datetime="Today, ${n}"${i===`Meera Iyer`?``:` :avatar-src="photo('${i}')"`}>${a}<template #content><p>${r}</p></template><template #actions><a href="javascript:;">Reply</a></template>${Y(e+1)}</MComment>`},X={name:`Long Thread (not in the design system)`,parameters:{docs:{description:{story:`Not part of our design system: the product conversation has no long reply chains (10 levels of reply-to-reply). Shown disabled as a record only; do not build or use it.`}}},render:()=>({components:{MComment:A},setup:()=>({photo:e=>T.find(t=>t.name===e).src}),template:K(`The product conversation has no long reply chains, so this pattern is switched off.`,`<div style="max-width:680px">${Y()}</div>`)})},Z=de(`Comment`),Q=fe({component:A,name:`MComment`,slot:`Restarted the service; monitoring now.`,wrap:D(320),sections:[{title:`Content`,items:[{label:`author + datetime`,props:{author:`Priya Sharma`,datetime:`2 hours ago`}},{label:`text only`,props:{}}]}]}),$=[`Playground`,`Minimal`,`InitialsAvatar`,`EmailThread`,`PostReply`,`TicketConversationThread`,`LongThread`,`Rules`,`AllVariants`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MComment },
    template: \`
      <MComment author="System" datetime="Yesterday, 18:00">
        <template #content><p>Request moved to <b>Resolved</b> automatically after 72h without requester response.</p></template>
      </MComment>\`,
  }),
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MComment },
    template: \`
      <MComment author="Meera Iyer (Requester)" datetime="Today, 10:15 AM">
        <template #avatar><MAvatar :size="32" style="background:#8e5ad6">MI</MAvatar></template>
        <template #content><p>VPN keeps disconnecting every 10 minutes since yesterday's Windows update.</p></template>
      </MComment>\`,
  }),
}`,...B.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { DsEmailThread },
    setup: () => ({ items: EMAIL_THREAD }),
    template: \`<div style="max-width:860px"><DsEmailThread :items="items" /></div>\`,
  }),
}`,...W.parameters?.docs?.source},description:{story:`Product pattern: the ticket conversation as a normal email thread (the product's new conversation view).
One flat list in time order under date dividers; older activity folds behind "N activities".
Hover an email for Reply / Forward: the reply is written under that email and says which email it answers.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MComment, MButton },
    setup() {
      const replies = ref([])
      const draft = ref('')
      const post = () => {
        if (!draft.value.trim()) return
        replies.value.push(draft.value.trim())
        draft.value = ''
      }
      return { replies, draft, post, a: { name: 'Priya Sharma', avatar: PEOPLE.find((x) => x.name === 'Priya Sharma').src } }
    },
    template: \`
      <div style="max-width:640px">
        <MComment author="Meera Iyer · Requester" datetime="Today, 10:15 AM">
          <template #avatar><MAvatar :size="32" style="background:#8e5ad6">MI</MAvatar></template>
          <template #content><p>Outlook is not syncing the Finance shared mailbox.</p></template>
        </MComment>
        <MComment v-for="(r, i) in replies" :key="i" :author="a.name" :avatar-src="a.avatar" datetime="just now">
          <template #content><p>{{ r }}</p></template>
        </MComment>
        <div class="sb-row" style="margin-top:8px">
          <input v-model="draft" aria-label="Reply" class="ant-input" style="flex:1" placeholder="Write a reply…" />
          <MButton @click="post">Post</MButton>
        </div>
      </div>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.type(canvas.getByRole('textbox', { name: /reply/i }), 'Re-added your mailbox permissions, please restart Outlook.')
    await userEvent.click(canvas.getByRole('button', { name: /post/i }))
    await waitFor(async () => expect(await canvas.findByText(/Re-added your mailbox permissions/)).toBeVisible())
    await expect(canvasElement.querySelectorAll('.ant-comment')).toHaveLength(2)
  },
}`,...G.parameters?.docs?.source},description:{story:`Interaction: typing a reply and posting it adds it as the next message in the list (never inside the first one, as in the product).`,...G.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Ticket Conversation Thread (not in the design system)',
  parameters: { docs: { description: { story: 'Not part of our design system: the product never nests replies inside a comment. The ticket conversation is a flat list in time order (see Email Thread).' } } },
  render: () => ({
    components: { MComment },
    // Real sample photos for the two agents (same people as the Avatar pages); Meera has no photo (initials).
    setup: () => ({ a: ['Priya Sharma', 'Rahul Mehta'].map((n) => ({ name: n, avatar: PEOPLE.find((x) => x.name === n).src })) }),
    template: notInDs('The product never nests replies inside a comment: the ticket conversation is a flat list in time order (see Email Thread).', \`
      <div style="max-width:680px">
        <MComment author="Meera Iyer · Requester" datetime="Today, 10:15 AM">
          <template #avatar><MAvatar :size="32" style="background:#8e5ad6">MI</MAvatar></template>
          <template #content>
            <p>VPN keeps disconnecting every 10 minutes since yesterday's Windows update. I lose my Teams calls each time.</p>
          </template>
          <template #actions><a href="javascript:;">Reply</a></template>

          <MComment :author="a[0].name + ' · Technician'" :avatar-src="a[0].avatar" datetime="Today, 10:42 AM">
            <template #content>
              <p>Thanks Meera. I have pushed VPN client 7.4.2 to <b>LAPTOP-AHM-0381</b>. Please reconnect and let me know.</p>
            </template>
            <template #actions><a href="javascript:;">Reply</a><a href="javascript:;">Edit</a></template>

            <MComment author="Meera Iyer · Requester" datetime="Today, 11:30 AM">
              <template #avatar><MAvatar :size="32" style="background:#8e5ad6">MI</MAvatar></template>
              <template #content><p>Connected for an hour now without a drop. Looks fixed, thank you!</p></template>
            </MComment>
          </MComment>

          <MComment :author="a[1].name + ' · Network Team'" :avatar-src="a[1].avatar" datetime="Today, 11:05 AM">
            <template #content>
              <p style="background:#fff8e6;padding:6px 8px;border-radius:4px"><MIcon name="lock" size="sm" /> <i>Private note:</i> Same issue reported from 6 other Windows 11 machines — linking to problem PRB-210.</p>
            </template>
          </MComment>
        </MComment>
      </div>\`),
  }),
}`,...q.parameters?.docs?.source},description:{story:`NOT PART OF THE DESIGN SYSTEM (checked in the product code 2026-12-11): no screen nests one MComment inside another.
The ticket conversation is the flat v2 list (components/conversation/v2/conversation-container-v2.vue): see Email Thread.`,...q.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Long Thread (not in the design system)',
  parameters: { docs: { description: { story: 'Not part of our design system: the product conversation has no long reply chains (10 levels of reply-to-reply). Shown disabled as a record only; do not build or use it.' } } },
  render: () => ({
    components: { MComment },
    setup: () => ({ photo: (n) => PEOPLE.find((x) => x.name === n).src }),
    template: notInDs('The product conversation has no long reply chains, so this pattern is switched off.', \`<div style="max-width:680px">\${longThreadTemplate()}</div>\`),
  }),
}`,...X.parameters?.docs?.source},description:{story:`NOT PART OF THE DESIGN SYSTEM (user decision 2026-12-11): the product's conversation has no long reply chains,
so this pattern is switched off. Kept only as a record: greyed out, not clickable, hidden from keyboard and screen readers.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`rulesStory('Comment')`,...Z.parameters?.docs?.source},description:{story:`Comment has no style props: only content shapes.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`allVariants({
  component: MComment,
  name: 'MComment',
  slot: 'Restarted the service; monitoring now.',
  wrap: box(320),
  sections: [
    {
      title: 'Content',
      items: [
        { label: 'author + datetime', props: { author: 'Priya Sharma', datetime: '2 hours ago' } },
        { label: 'text only', props: {} },
      ],
    },
  ],
})`,...Q.parameters?.docs?.source}}}}))();export{Q as AllVariants,W as EmailThread,B as InitialsAvatar,X as LongThread,z as Minimal,R as Playground,G as PostReply,Z as Rules,q as TicketConversationThread,$ as __namedExportsOrder,qe as default};