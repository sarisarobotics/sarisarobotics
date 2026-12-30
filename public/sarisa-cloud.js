(()=>{
const {Client,Endpoint,project}={"project": "SarisaRobotics", "Client": "6al32kffv0pu42o97ijp1kap8f", "Endpoint": "https://gjtpil4vq1.execute-api.ap-south-1.amazonaws.com"};
const $=id=>document.getElementById(id),page=$('page'),status=$('status'),logout=$('logout'),intro=$('intro'),key=project+'-cloud';
let token=sessionStorage.getItem(key),email='',mode='login',busy=false;
function el(tag,text,parent=page){const e=document.createElement(tag);e.textContent=text;parent.append(e);return e}
function button(parent,label,fn){const b=el('button',label,parent);b.type='button';b.onclick=()=>run(fn);return b}
async function run(fn){if(busy)return;busy=true;status.textContent='Working…';try{const result=await fn();status.textContent=typeof result==='string'?result:''}catch(e){status.textContent=e.message||'Request failed'}finally{busy=false}}
function signout(){sessionStorage.removeItem(key);token=null;location.replace('/cloud.html')}
logout.onclick=signout
async function auth(action,params){
const r=await fetch('https://cognito-idp.ap-south-1.amazonaws.com/',{method:'POST',headers:{'Content-Type':'application/x-amz-json-1.1','X-Amz-Target':'AWSCognitoIdentityProviderService.'+action},body:JSON.stringify({ClientId:Client,...params})})
const data=await r.json();if(!r.ok)throw Error(data.message||'Sign-in failed');return data}
async function api(path,body){
const r=await fetch(Endpoint+path,{method:body?'POST':'GET',headers:{authorization:'Bearer '+token,...(body?{'content-type':'application/json'}:{})},body:body?JSON.stringify(body):undefined})
if(r.status===401){signout();throw Error('Sign in again')}
const data=await r.json();if(!r.ok)throw Error(data.error||'Could not complete the request');return data}
function form(label,fields,submit,handler){
const f=el('form','');el('h2',label,f)
for(const [id,title,type,max,value] of fields){
const l=el('label',title,f),input=el(Array.isArray(type)?'select':type==='area'?'textarea':'input','',l)
input.name=id;input.required=true
if(Array.isArray(type)){for(const s of type)el('option',s,input)}else if(type==='area')input.rows=4;else input.type=type
if(max)input.maxLength=max;if(value)input.value=value
if(type==='email')input.autocomplete='username'
if(type==='password'){input.autocomplete=mode==='login'?'current-password':'new-password';input.minLength=12}
}
const row=el('div','',f);row.className='row';el('button',submit,row).type='submit'
f.onsubmit=e=>{e.preventDefault();run(()=>handler(Object.fromEntries(new FormData(f))))};return row}
function login(m='login'){
page.replaceChildren();mode=m;const fields=[['email','Email','email',254,email]]
if(['confirm','reset'].includes(m))fields.push(['code','Email verification code','text',12])
if(!['confirm','forgot'].includes(m))fields.push(['pw',m==='login'?'Password':'Password · 12+ characters including upper and lower case and a number','password',128])
const label={login:'Sign in',signup:'Create account',confirm:'Verify email',forgot:'Request reset code',reset:'Set new password'}[m]
const row=form(label,fields,label,async x=>{
email=x.email.trim();const user={Username:email}
if(m==='signup'){await auth('SignUp',{...user,Password:x.pw});login('confirm');return 'Check your email for a code.'}
if(m==='confirm'){await auth('ConfirmSignUp',{...user,ConfirmationCode:x.code.trim()});login();return 'Verified. Sign in to continue.'}
if(m==='forgot'){await auth('ForgotPassword',user);login('reset');return 'Check your email for a code.'}
if(m==='reset'){await auth('ConfirmForgotPassword',{...user,ConfirmationCode:x.code.trim(),Password:x.pw});login();return 'Password changed.'}
const d=await auth('InitiateAuth',{AuthFlow:'USER_PASSWORD_AUTH',AuthParameters:{USERNAME:email,PASSWORD:x.pw}})
token=d.AuthenticationResult?.AccessToken;if(!token)throw Error('Sign-in requires another step.')
sessionStorage.setItem(key,token);return home()})
if(m==='login'){button(row,'Create account',()=>login('signup'));button(row,'Verify email',()=>login('confirm'));button(row,'Forgot password',()=>login('forgot'))}
else button(row,'Back to sign in',()=>login())
if(m==='confirm')button(row,'Resend code',async()=>{await auth('ResendConfirmationCode',{Username:row.closest('form').elements.email.value.trim()});return 'Code sent.'})}
function read(k){return JSON.parse(sessionStorage.getItem(k)||'null')}
async function home(){
logout.hidden=false;page.replaceChildren();intro.textContent=''
if(project==='SarisaRobotics'){
const values=read('workbench-draft')
intro.textContent='Save a snapshot of the numeric calculator inputs or load one into the workbench.'
el('a','Open workbench').href='/workbench/'
if(values)form('Current workbench inputs',[['preset','Preset name · an existing name will be replaced','text',80]],'Save preset',async x=>{await api('/presets',{...x,values});sessionStorage.removeItem('workbench-draft');await home();return 'Preset saved.'})
el('h2','Saved presets');let after=''
do{const r=await api('/presets'+after);for(const item of r.items){const a=el('article','');el('strong',item.preset,a);el('p',Object.keys(item.values).length+' input values',a);button(a,'Load in workbench',()=>{sessionStorage.setItem('workbench-load',JSON.stringify(item.values));location.assign('/workbench/')})}
if(!after&&!r.items.length)el('p','No saved presets yet.');after=r.next?'?after='+encodeURIComponent(r.next.preset):''}while(after)
el('h2','ROS 2 compatibility');for(const {data} of await api('/matrix')){const a=el('article','');el('strong',data.name,a);el('p',data.ubuntuTarget+' · End of life '+(data.eolDate||'rolling'),a)}
}else if(project==='RoboAtlas'){
intro.textContent='Browse the cloud catalog or propose a resource for editorial review.'
form('Suggest a resource',[['title','Title','text',200],['url','HTTPS link','url',1500],['domain','Domain',['General','Ground','Air','Water','Space','Humanoids']],['note','What makes it useful?','area',2000]],'Submit for review',async x=>{if(new URL(x.url).protocol!=='https:')throw Error('Use an HTTPS link.');const r=await api('/submissions',x);page.querySelector('form').reset();return 'Submitted for review · '+r.id})
el('h2','Resource library');let after=''
async function more(){const r=await api('/entries'+after);for(const item of r.items){const a=el('article','');if(/^https:\/\//i.test(item.url)){const link=el('a',item.title,a);link.href=item.url;link.rel='noreferrer';link.target='_blank'}else el('strong',item.title,a);el('p',item.note,a)}if(r.next){after='?after='+encodeURIComponent(r.next.id);const b=button(page,'Load more',async()=>{await more();b.remove()})}}
await more()
}else{
intro.textContent='Only turns you choose to save are uploaded. Saved turns expire after 30 days. Templates remain until replaced.'
const draft=read('chat-draft')
if(draft){const a=el('article','');el('strong','Last completed turn',a);el('pre',draft.prompt+'\n\n'+draft.answer,a);button(a,'Save this turn',async()=>{await api('/history',{...draft,session_id:'saved'});sessionStorage.removeItem('chat-draft');await home();return 'Turn saved.'});button(a,'Discard draft',()=>{sessionStorage.removeItem('chat-draft');return home()})}
form('Prompt templates',[['name','Name · reuse to replace','text',80],['body','Prompt','area',3000]],'Save template',async x=>{await api('/templates',x);await home();return 'Template saved.'})
for(const t of await api('/templates')){const a=el('article','');el('strong',t.name,a);el('pre',t.body,a);button(a,'Use in chat',()=>{sessionStorage.setItem('chat-template',t.body);location.assign('/')})}
el('h2','Saved turns');let after=''
async function more(){const r=await api('/history?session_id=saved'+after);for(const t of r.items){const a=el('article','');el('strong',t.prompt,a);el('pre',t.answer,a)}if(!r.items.length)el('p','No saved turns yet.');if(r.next){after='&after='+encodeURIComponent(r.next.timestamp);const b=button(page,'Earlier turns',async()=>{await more();b.remove()})}}await more()
}}
if(token)run(home);else login()
})()
