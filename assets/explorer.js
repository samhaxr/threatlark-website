/* ThreatLark Exposure Explorer | Original illustrative 3D models and sample data.
   Place <threatlark-explorer></threatlark-explorer> on the page and load this script once. */
(()=>{
'use strict';
if(customElements.get('threatlark-explorer'))return;
const data=[
 {
  "label": "Discovery",
  "title": "Discovery Scan",
  "route": "attack-surface",
  "icon": "radar",
  "owner": "IT operations"
 },
 {
  "label": "Attack surface",
  "title": "Attack Surface Management",
  "route": "attack-surface",
  "icon": "layers",
  "owner": "Network security"
 },
 {
  "label": "OT",
  "title": "OT Exposure",
  "route": "attack-surface",
  "icon": "factory",
  "owner": "Plant engineering"
 },
 {
  "label": "IoT",
  "title": "IoT Exposure",
  "route": "attack-surface",
  "icon": "camera",
  "owner": "Site security"
 },
 {
  "label": "API",
  "title": "API Security Scanner",
  "route": "scanners",
  "icon": "code",
  "owner": "API engineering"
 },
 {
  "label": "Secrets",
  "title": "Secret Scanner",
  "route": "scanners",
  "icon": "key",
  "owner": "Application security"
 },
 {
  "label": "Auth Spray",
  "title": "Network Auth Spray",
  "route": "scanners",
  "icon": "lock",
  "owner": "Identity team"
 },
 {
  "label": "ThreatLeak",
  "title": "ThreatLeak",
  "route": "threatleak",
  "icon": "eye",
  "owner": "Incident response"
 },
 {
  "label": "Web AppSec",
  "title": "Web AppSec",
  "route": "web-appsec",
  "icon": "browser",
  "owner": "Web engineering"
 }
];
const ids=['discovery','attack-surface','ot','iot','api','secrets','auth','threatleak','web-appsec'];
const options=[
 ['Confirm who owns the server','Ignore it until an outage','An unknown owner makes it harder to decide who should respond.'],
 ['Leave access open for convenience','Restrict the management route','Only authorised users need access to the administrative service.'],
 ['Agree a change with plant engineers','Disconnect the controller immediately','An unplanned change could interrupt production or affect safety.'],
 ['Keep the current guest access','Isolate device administration','Guest users do not need access to camera management.'],
 ['Hide the note in the browser','Limit fields in the API response','A hidden field can still reach the customer in the response.'],
 ['Revoke and replace the token','Only remove the published file','Someone may already have copied the old token.'],
 ['Change the default credential','Rename the gateway','Renaming a system leaves the credential in use.'],
 ['Announce a confirmed breach','Verify the claim independently','A listing alone does not prove the company lost data.'],
 ['Limit framing to trusted sites','Change the page title','The browser needs a policy defining which sites may frame the page.']
];
const correct=[0,1,0,1,1,0,0,1,0];
// Each scenario describes an observation, the human response, and how to check the result.
// These are illustrative issue names, not an authoritative catalogue of product checks.
const examples=[
 [
 ['Unowned server','Warehouse server','A new database server appears in the warehouse inventory without an owner. No team is responsible for reviewing it yet.','Confirm who deployed it, why it is needed and who maintains it.','The inventory now lists the Logistics team and a review date.'],
 ['New SSH service','Office network','The inventory now shows SSH, a service for remote administration, on a server previously used only for the staff portal.','Compare the change with approved work and ask the owner whether the extra service is needed.','The owner records its purpose or retires it. The next inventory matches the approved services.'],
 ['Forgotten test host','Training lab','A test machine is still active after a training project ends. It may no longer receive updates.','Confirm that no one depends on the system, then retire it through the normal change process.','The team checks that the retired machine no longer appears as active.']
 ],
 [
 ['Unauthenticated database','MongoDB · Warehouse database','MongoDB accepts anonymous access. A second finding confirms that database and collection names are visible. Access to the records inside them remains unverified.','Require authentication and limit access to approved applications. Review past access with the data owner.','A follow-up check confirms that anonymous access is denied and the warehouse app still works.'],
 ['Public admin panel','Facilities portal','An internal administration page is visible from outside the company. The sign-in page is reachable by a much wider audience than intended.','Restrict the management page to the approved network and confirm that staff can still use it.','A follow-up review finds that only the management network can reach the page.'],
 ['Anonymous FTP','File exchange','An FTP service lets visitors read files without a named account. The folder is intended for warehouse staff.','Ask the owner to disable anonymous access, review what was shared and move the files to an approved transfer service.','Only approved staff can access the exchange. The owner confirms that the transfer workflow still works.']
 ],
 [
 ['Exposed controller','Packaging line','An industrial controller answers from the office network. The approved design allows only plant systems to reach it.','Agree a safe change window with plant engineers. Preserve the connections the production line needs.','Plant engineers confirm that the line still operates and the office can no longer reach the controller.'],
 ['Unexpected gateway','Plant network','A gateway that links control systems appears in a network zone where the plant team did not expect it.','Review the asset and its approved connections with operations before making changes.','The plant inventory and the approved network design now agree.'],
 ['Remote maintenance','Production cell','A maintenance service remains reachable outside the planned service area. That widens access to production equipment.','Have the plant owner confirm the business need and review maintenance access with the network team.','The team confirms that only the agreed maintenance route is available.']
 ],
 [
 ['Camera exposure','Loading bay camera','Visitors on guest Wi-Fi can reach the camera’s management page. Guests should not have access to camera settings.','Move administration to the approved device network and verify monitoring still works.','The security team retains access. The guest network cannot reach camera settings.'],
 ['MQTT unauthenticated','Building sensors','The messaging service that carries sensor readings allows a connection without a sign-in. Only approved devices and staff need access.','Confirm the required connections with the device owner and require an identity for each device.','Approved sensors still report readings and anonymous connections are blocked.'],
 ['Unknown device','Meeting room','A connected display appears without an assigned owner. Security updates may be missed.','Identify the device and record which team is responsible for its updates.','The next asset review shows the display and its maintenance owner.']
 ],
 [
 ['Excess data','Delivery API','A delivery update includes an internal staff note. The website hides the note, but the customer still receives it in the data.','Return only the fields each role needs. Add a regression test for the customer view.','The customer response contains delivery details only. Internal notes stay in the staff view.'],
 ['Missing sign-in','Orders API','An account-only response is available without a valid user session. The application may disclose private data.','Enforce sign-in on the service and add tests for signed-out visitors.','The service rejects signed-out requests and approved users can still see their orders.'],
 ['Role mismatch','Reporting API','A standard user receives manager-only information. The service is applying the wrong access rules.','Check permissions on the server and test both standard and manager roles.','Each role receives only the information it needs.']
 ],
 [
 ['Secret leak','Service token · Web release','A published file contains what looks like a service token. A token can let software act on behalf of an account. Its value is hidden here.','Ask the owner to revoke and replace the exposed token, review its use and remove it from the release.','The old token is no longer valid. The team verifies that the new release contains no copy.'],
 ['Exposed API key','Browser bundle','A key meant for the server appears in code delivered to visitors. Removing the visible copy alone would leave the original key usable.','Revoke the key, review its permissions and keep the replacement in approved server-side storage.','The team verifies that the old key is inactive and the new build contains no private key material.'],
 ['Published credentials','Configuration file','A public configuration file appears to include sign-in details for a service. The sample omits the values.','Restrict the file, rotate affected credentials and check release rules with the service owner.','The file is private and the service uses a replacement credential.']
 ],
 [
 ['Default password','Legacy gateway','An authorised review flags an account that still uses its factory password. The service owner needs to replace it.','Change the default credential and review account permissions with the service owner.','The original credential has been retired and approved accounts still work.'],
 ['Weak credential','Staff portal','An approved review identifies a weak credential on a staff account. It offers too little protection for the data involved.','Follow the organisation’s reset process and review multi-factor authentication with the account owner.','The identity team verifies that the credential was replaced and the required protections are active.'],
 ['Old service account','Archive service','A credential issue belongs to a service account whose original project has ended. The team needs to confirm whether it is still required.','Review dependencies with the owner before retiring or updating the account.','The team records who owns any remaining access and confirms obsolete access has ended.']
 ],
 [
 ['Ransomware claim','Company name match','A listing names the fictional company and gives a 48-hour deadline. The claim is unverified. A name match alone is not proof of a breach.','Preserve the available evidence, involve the response lead and investigate the claim independently.','The incident stays unverified until evidence supports a conclusion.'],
 ['Similar name','Alias match','A listing uses a name similar to the company’s trading name. It could refer to a different organisation.','Compare the company name, domain and aliases before drawing a conclusion.','The team documents whether the match is relevant and records its decision.'],
 ['Deadline reminder','Open incident','A claimed publication deadline is approaching. The listing is still an allegation, even as the deadline approaches.','Update the response lead and agree when the team will review the available evidence again.','The incident record contains an owner, a next review time and the current claim status.']
 ],
 [
 ['Exposed heap dump','Customer portal','A diagnostic snapshot of application memory is publicly accessible. A heap dump may contain personal data, session details or credentials.','Restrict diagnostic access, remove any public copy and ask the response team to assess possible exposure.','A follow-up review confirms the snapshot is no longer public. The response team checks whether any secrets need replacing.'],
 ['Missing framing policy','Account page','The portal does not limit which sites may embed it. Another site could disguise a sensitive account action inside its own page.','Identify trusted integrations and apply a browser policy that allows only approved sites to frame the page.','Approved integrations still work. Unrelated sites can no longer frame the page.'],
 ['Public backup','Web application','A website backup is visible to visitors. Copies of old files can contain information that the live site no longer displays.','Move backups out of public storage and ask the owner to assess what the copy contained.','The team confirms the backup is private and future releases exclude backup files.']
 ]
];
const summaries=[
 'Discovery lists the devices and services on your network. The inventory gives each team a starting point for review.',
 'Attack Surface shows which services people can reach and where important protections may be missing.',
 'Operational technology (OT) runs equipment such as production lines. Read-only checks help identify industrial services across network boundaries.',
 'Internet of Things (IoT) devices include cameras and sensors. ThreatLark shows where their services are visible.',
 'An API lets applications exchange data. ThreatLark checks whether the right users receive the right information.',
 'Secret Scanner looks for possible keys, tokens and credentials in web content and published files.',
 'Auth Spray helps authorised teams review weak and default credentials. This demonstration uses fictional results only.',
 'ThreatLeak matches company names and domains against ransomware listings. It keeps a claim separate from a confirmed breach.',
 'Web application security (AppSec) covers what a site publishes and how it protects visitors. ThreatLark flags exposures for the web team.'
];
const journey=[
 [0,'Discovery Scan','Find the server','A new server appears at the warehouse. ThreatLark records the database service in the asset inventory.','Asset inventory','Warehouse database','New asset · Owner unknown','Check its exposure'],
 [1,'Attack surface','Spot the missing sign-in','MongoDB accepts a connection without a sign-in. A separate check shows that a visitor can see the names of the stock and dispatch collections. Access to records remains unverified.','Finding','Unauthenticated database','Critical · Open · MongoDB','Review in ThreatLark'],
 [9,'ThreatLark console','Assign the fix','The team reviews the evidence in ThreatLark and assigns the issue to the database owner. The owner requires sign-in and limits access to the warehouse app.','Findings','Warehouse database','Database team · In progress','Validate fix'],
 [9,'Validation','Verify the change','A follow-up check confirms that anonymous access is blocked. The warehouse team also confirms its application still works. The team records the result in ThreatLark.','Follow-up report','Unauthenticated access blocked','Verified · Fixed','Explore modules']
];

const svgPaths={
 browser:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20M6 6.5h1m6 6-3 2 3 2"/>',
 radar:'<circle cx="12" cy="12" r="2"/><path d="M21.5 9a10 10 0 1 1-7-6.7M18 11a6 6 0 1 1-5-5M13 11l8-8"/>',
 layers:'<path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
 factory:'<path d="M2 21V4h4l1 9 7-5v5l8-5v13ZM6 17h1m4 0h1m4 0h1"/>',
 camera:'<path d="m3 5 3-3 15 6-4 8L2 10zm15 9 3 1 2-5-3-1M9 14l-2 5H2M2 16v6"/>',
 code:'<path d="m7 6-6 6 6 6M17 6l6 6-6 6M15 3l-6 18"/>',
 key:'<circle cx="16" cy="8" r="6"/><path d="m11 11-9 9v2h5v-3h3v-3l3-3m4-7 1 1"/>',
 lock:'<rect x="4" y="10" width="16" height="12" rx="3"/><path d="M7 10V7a5 5 0 0 1 10 0v3M12 15v3"/>',
 eye:'<path d="M1 12q11-17 22 0-11 17-22 0Z"/><circle cx="12" cy="12" r="3.5"/>',
 play:'<path fill="currentColor" d="M6 4v16l14-8Z"/>',
 pause:'<path stroke-width="4" d="M8 5v14m8-14v14"/>',
 reset:'<path d="M3 10a9 9 0 1 1 1 7M3 4v6h6"/>',
 plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',
 drag:'<path d="M8 3H7a5 5 0 0 0-5 5v1m0 6v1a5 5 0 0 0 5 5h1m8 0h1a5 5 0 0 0 5-5v-1m0-6V8a5 5 0 0 0-5-5h-1"/><ellipse cx="12" cy="12" rx="6.5" ry="3"/><circle cx="12" cy="12" r="1"/>',
 alert:'<path d="M10.3 4a2 2 0 0 1 3.4 0l8.4 14.5A1.8 1.8 0 0 1 20.5 21h-17a1.8 1.8 0 0 1-1.6-2.5zM12 9v4m0 4h.01"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 prev:'<path d="m15 6-6 6 6 6"/>',next:'<path d="m9 6 6 6-6 6"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/>'
};
function icon(name){return '<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+svgPaths[name]+'</svg>'}
const css=`
:host{display:block;container:tl / inline-size;color-scheme:dark;text-align:left;isolation:isolate}
*{box-sizing:border-box}
.app{--cyan:#05d1ff;--dim:#acbdd5;--muted:#90a8c7;--line:#1e3654;--amber:#ffbd4b;--mint:#5ee8bb;--mono:'SFMono-Regular',Consolas,'Liberation Mono',monospace;background:radial-gradient(ellipse at 39% 45%,#0b2444 0%,#07162e 43%,#050d1e 80%);color:#edf5ff;font:16px/1.5 Inter,'Segoe UI',Arial,sans-serif;letter-spacing:normal;overflow:hidden}
button,a{font:inherit;cursor:pointer;color:inherit;display:inline-flex;align-items:center;justify-content:center;gap:8px;touch-action:manipulation;text-decoration:none;line-height:1.25;transition:color .18s,background .18s,border-color .18s;white-space:nowrap}
button{background:none;border:0;padding:0}
button:hover,a:hover{color:white}
:is(button,a):focus-visible{outline:3px solid #ffbd4b;outline-offset:3px}
svg{display:block;width:19px;height:19px;flex:none}
.top,.brand,.tools,.controls,.row,.head,.title,.tags,.foot,.guide,.control{display:flex;align-items:center}
.top{height:76px;justify-content:space-between;max-width:1580px;margin:auto;padding-inline:3.3%;gap:20px}
header{background:#060e20e6;border-bottom:1px solid var(--line)}
.brand{font-size:23px;letter-spacing:-1px;font-weight:800;line-height:1}
.brand svg{width:40px;height:40px;margin-right:8px}
.brand span{color:var(--cyan)}
.brand b{font-size:15px;font-weight:500;letter-spacing:.1px;color:#bdcee6;border-left:1px solid #324360;margin-left:21px;padding:4px 0 4px 20px}
.tools{gap:22px}
.request,.primary{background:var(--cyan);color:#041329;font-size:15px;font-weight:700;border:1px solid #39d6ff;border-radius:9px;height:43px;padding:0 20px;box-shadow:0 3px 16px #00cbff0e}
.request:hover,.primary:hover{background:#64e3ff;color:#06162a}
.tour{font-size:14px;color:#d1e5fa;font-weight:600}
.tour svg{color:var(--cyan);width:16px}
main{max-width:1580px;margin:auto;display:grid;grid-template-columns:minmax(0,1fr) clamp(368px,30cqw,450px);padding:0 3.3% 0 1.2%;align-items:center;gap:1.1%;position:relative}
.stage{min-width:0;display:flex;position:relative;flex-direction:column;height:clamp(660px,calc(100svh - 77px),1020px)}
.map{position:relative;width:100%;flex:1;isolation:isolate;min-height:0}
canvas,.labels{width:100%;height:100%;position:absolute;inset:0}
canvas{touch-action:pan-y;cursor:grab}
.labels{pointer-events:none}
.label{font-size:14px;font-weight:600;line-height:1.1;position:absolute;transform:translate(-50%,-50%);pointer-events:auto;background:#081831ed;border:1px solid #2c4b69;color:#e1edff;border-radius:7px;padding:8px 13px;gap:8px;box-shadow:0 5px 14px #020c1e66;user-select:none}
.label i{width:7px;height:7px;flex:none;border-radius:50%;background:#ffb642;box-shadow:0 0 9px #ffb72c70}
.label.checked i{background:var(--mint);box-shadow:0 0 9px #59edbc66}
.label:hover,.label.hover{border-color:#75dbff;background:#0e2e4b}
.label[aria-pressed=true]{color:#041425;background:var(--cyan);border-color:#82eeff;box-shadow:0 0 22px #00cffe40}
.label[aria-pressed=true] i{background:#063958;box-shadow:none}
.controls{margin:0 1.8% 20px 3.4%;justify-content:space-between;gap:8px;min-height:40px}
.guide{font-size:13px;gap:9px;color:var(--dim)}
.guide svg{color:var(--cyan)}
.control{background:#0b1c34;border-radius:9px;border:1px solid #254363;overflow:hidden}
.control button{width:39px;height:36px;color:#c0d6ee}
.control button+button{border-left:1px solid #254363}
.control button:hover,.step:hover,.tools .motion:hover{background:#193656}
.control button:focus-visible{outline-offset:-3px}
.control button:disabled{opacity:.42;cursor:default}
.control svg{width:17px}
article{background:linear-gradient(150deg,#0d2240ee,#09172e 70%);border-radius:19px;border:1px solid #234466;box-shadow:0 22px 66px #0003,inset 0 1px #ffffff06;padding:clamp(22px,2.05cqw,32px);margin-block:24px;position:relative}
.head,.foot,.row{justify-content:space-between;gap:8px}
.eyebrow,.counter,.flag{font:600 12px/1.45 var(--mono);text-transform:uppercase;letter-spacing:1.45px;color:var(--cyan)}
.counter{letter-spacing:1px;color:var(--muted)}
.counter b{color:#eef7ff}
.progress{display:flex;gap:5px;position:relative;margin:6px 0 16px}
.progress button{flex:1;height:16px;position:relative}
.progress button:before{content:"";height:4px;position:absolute;width:100%;border-radius:8px;background:#233e5a}
.progress button.on:before{background:var(--cyan);box-shadow:0 0 9px #05cfff55}
.progress button.checked:not(.on):before{background:#3f918c}
.progress button:hover:before{background:#c0e8ff}
.title{gap:12px}
.title .symbol{display:grid;place-items:center;width:42px;height:42px;color:var(--cyan);background:#093453;border:1px solid #155374;border-radius:12px;flex:none}
.symbol svg{width:25px;height:25px}
h2,h3,p{margin:0}
h2{font-size:clamp(24px,2.13cqw,34px);letter-spacing:-1px;line-height:1.12}
p{font-size:16px;line-height:1.55;color:#b9cae0;margin:14px 0 19px}
.example{border-radius:12px;background:linear-gradient(125deg,#15253c,#101f36);border:1px solid #32435b;padding:17px 18px}
.flag{letter-spacing:1.14px;color:var(--amber);display:flex;align-items:center;gap:8px}
.flag svg{width:17px;height:17px}
h3{font-size:19px;line-height:1.24;margin-top:11px;letter-spacing:-.38px}
.example p{margin:7px 0 0;font-size:15px;line-height:1.48}
.example.response{background:#0c2835;border-color:#235259}
.critical .flag{color:#ff6283}.response .flag{color:var(--mint)}
.response p+p{color:#bcf1e5;border-top:1px solid #235259;padding-top:10px;margin-top:10px}
.switch{font-size:14px;font-weight:600;color:var(--cyan);margin-top:14px;gap:6px}
.switch svg{width:16px;height:16px}
.foot{border-top:1px solid var(--line);padding-top:20px;margin-top:22px;gap:10px}
.step{width:45px;height:44px;border:1px solid #2c4a68;border-radius:9px;background:#112642;flex-shrink:0}
.primary{flex:1;height:44px}
.details{font-size:14px;color:#b2cbe7;display:inline-flex;border-bottom:1px solid #4c647e;padding:0 0 2px}
.row{margin-top:16px;gap:12px}
.note{font-size:13px;color:var(--muted)}
.motion{width:35px;height:35px;border-radius:8px;color:#b9d2e9}
.motion svg{width:16px}
[hidden]{display:none!important}
@container tl (min-width:901px) and (max-width:1100px){
 main{grid-template-columns:minmax(0,1fr) 351px;gap:0;padding-right:2%;padding-left:0}
 .label{font-size:13px;padding:7px 10px}
 article{padding:20px}
 .guide{font-size:12px;gap:5px}
 .example{padding:15px}
}
@container tl (max-width:900px){
 main{grid-template-columns:100%;padding:0;gap:0;max-width:730px}
 .stage{height:clamp(385px,98cqw,716px)}
 .top{height:62px}
 .brand{font-size:20px}
 .brand svg{width:33px;height:33px}
 .brand b{font-size:14px;margin-left:13px;padding-left:13px}
 .tools{gap:15px}
 .request{font-size:14px;height:37px;padding:0 14px}
 article{margin:6px 3.5% 22px;padding:20px}
 .controls{margin:0 4% 6px;min-height:34px}
 .control button{height:32px;width:35px}
 .label{font-size:13px;padding:6px 9px;gap:6px}
 .example{padding:15px}
 .progress{margin:4px 0 10px}
 .primary{flex:initial}
 .step{margin-left:auto}
 .details{margin-right:auto}
}
@container tl (max-width:620px){
 .brand b{display:none}
 .label{font-size:clamp(11px,3.1cqw,13px);padding:6px 7px}
 .label i{width:5px;height:5px}
 .tools{gap:10px}
 .tour{font-size:13px}
 .guide{font-size:12px;gap:5px}
 .guide svg{width:16px}
 .stage{height:calc(103cqw + 48px)}
 .top{height:56px;gap:8px}
 .request{font-size:13px;padding:0 10px;height:34px}
 .brand{font-size:19px}
 .brand svg{margin-right:5px}
 .symbol svg{width:22px;height:22px}
 .title .symbol{width:36px;height:36px}
 .title{gap:9px}
 article{padding:17px}
 p{margin:10px 0 14px;font-size:15px}
 .note{font-size:12px}
 .primary{flex:1}
 .step{margin:0}
 .foot{gap:8px}
}
@container tl (max-width:420px){
 .label{gap:4px;padding:6px}
 .guide svg,.label i,.tour svg{display:none}
 .control button{width:32px}
 .primary{font-size:14px;padding:0 12px}
 .details{font-size:13px}
 .guide{font-size:11px}
 .tools{gap:10px}
 .brand{font-size:18px}
 .brand svg{width:27px}
 .flag,.eyebrow{letter-spacing:1px}
}
@container tl (max-width:355px){
 .details{font-size:12px}
 .step{width:34px}
 .guide{max-width:123px}
 .tour{font-size:12px}
 .request{font-size:12px;padding:0 6px}
 .label{font-size:10px}
}
.app{--cyan:#22d3e7;--dim:#b4c4da;--line:#253143;--muted:#96aac2;--amber:#f7b955;background:radial-gradient(ellipse at 34% 48%,#0d2438 0%,#0a1322 43%,#080b13 84%);font-family:DM,'Segoe UI',Arial,sans-serif;color:#eff4ff}
header{background:#0a101b}.top{height:64px}
.brand{margin:0;font-size:clamp(21px,2cqw,28px)}
.stage{height:clamp(610px,calc(100svh - 155px),940px)}
article{scroll-margin-top:65px;background:linear-gradient(145deg,#101a28,#0d121f);border:1px solid var(--line);border-radius:15px;padding:clamp(18px,1.7cqw,26px)}
.label,.control,.step,.challenge,.case,.choice,.overview{background:#101929;border:1px solid #324055;color:#d6e1ef}
.label:hover,.label.hover,.control button:hover,.step:hover,.challenge:hover,.case:hover,.choice:hover,.overview:hover{background:#0c2d3c;color:#fff;border-color:#21bcd6}
.challenge,.overview{padding:9px 13px;border-radius:8px;font-weight:600;font-size:14px}
.control button+button{border-color:var(--line)}
.label[aria-pressed=true],.primary{background:var(--cyan);border-color:#57e3f6;color:#031320}
.label[aria-pressed=true] i{background:#041625}
.primary{padding:0 12px}
.primary:hover{background:#7eeeff;color:#040f19}
.label i{background:var(--cyan);box-shadow:none}
.hub{font-weight:700;border-color:var(--cyan)}
.title .symbol{background:#092d39;border-color:#135162}
.title h2{font-size:clamp(21px,1.8cqw,28px)}
h2 span,.switch,.stage-name{color:var(--cyan)}
.example{background:#0b111d;border-color:#283648;padding:15px}
p,.example p{color:#b8c7db}
p{margin:12px 0 15px;font-size:15px}
.asset,.stage-name{font-size:14px;margin-top:5px;color:var(--cyan)}
.choices{display:grid;gap:8px;margin-top:10px}
.choices:empty,.feedback:empty{display:none}
.choice{white-space:normal;text-align:left;justify-content:flex-start;padding:10px 14px;border-radius:8px;font-size:15px}
.choice.wrong{border-color:#d14666;color:#ff8da7;cursor:default}
.feedback{font-size:14px;color:#ff91aa;margin:10px 0}
.example.response{background:#0b2426;border-color:#195653}
.response p+p{border-color:#245054;color:#a2e6d0}
.cases{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px}
.case{font-size:13px;padding:6px 9px;white-space:normal;text-align:left;border-radius:6px}
.case[aria-pressed=true],.challenge[aria-pressed=true]{background:#0c2d3d;color:#36dff6;border-color:#18bed6}
.overview{margin-left:auto;color:var(--cyan)}
.head{margin-bottom:12px}.backmap{display:none}@container tl (max-width:900px){.backmap{display:inline-flex;color:var(--cyan);font-weight:700;font-size:13px;padding:4px}.head .counter{margin-left:auto}.head .eyebrow,.head .counter{font-size:11px;letter-spacing:.5px}}
.progress{margin:-6px 0 12px}
.process{list-style:none;margin:15px 0 0;padding:0;counter-reset:lesson}
.process li{position:relative;padding:12px 0 12px 43px;border-top:1px solid var(--line);color:#afc0d5;font-size:14px}
.process li:before{counter-increment:lesson;content:counter(lesson);position:absolute;left:0;top:14px;display:grid;place-items:center;width:29px;height:29px;color:var(--cyan);background:#0b2d3a;border-radius:8px;font-weight:bold}
.process b{font-size:16px;color:white;display:block}
.prompt{padding:12px 14px;background:#0c2835;color:#b6eaf4;border-radius:8px;margin-top:5px;font-size:14px}
.trail,.stage-name{display:flex;gap:7px;align-items:center;margin-bottom:12px}
.trail i{height:4px;border-radius:7px;flex:1;background:#26364b}
.trail i.lit{background:var(--cyan)}
.foot{margin-top:17px;padding-top:17px}
.row{margin-top:13px}.note{font-size:12px}
@container tl (max-width:900px){.stage{height:clamp(350px,98cqw,710px)}.top{height:62px}.brand{font-size:21px}}
@container tl (max-width:620px){.stage{height:calc(95cqw + 48px)}.challenge,.overview{font-size:13px;padding:7px}.tools{gap:10px}.label{padding:6px 5px;font-size:clamp(10px,2.9cqw,13px)}.label i{display:none}.guide{max-width:148px}.top{padding:0 3%;gap:5px}.brand{font-size:18px}}
@container tl (max-width:440px){.tour svg{display:none}.tour,.challenge,.overview{font-size:12px}.tools{gap:7px}.brand{font-size:16px}.label{padding:6px 4px}.note{font-size:11px}.step{width:35px}}
@container tl (max-width:370px){.brand{font-size:14px}.top{padding:0 2%}.challenge,.overview{padding:7px 4px;font-size:11px}.primary{font-size:13px;padding:0 8px}.label{font-size:10px}}
`;
function control(key,name,ico){return '<button type="button" class="'+key+'" title="'+name+'" aria-label="'+name+'">'+icon(ico)+'</button>'}
class Explorer extends HTMLElement{
 connectedCallback(){
 if(this.stop)return;
 const root=this.shadowRoot||this.attachShadow({mode:'open'});
 const q=sel=>root.querySelector(sel);
 root.innerHTML='<style>'+css+'</style>'+ `
 <div class="app">
 <header><div class="top">
 <h1 class="brand">3D Explorer</h1>
 <button type="button" class="overview">Overview</button><div class="tools"><button class="tour" type="button"></button><button type="button" class="challenge">Test yourself</button></div>
 </div></header>
 <main>
 <section class="stage" aria-label="Interactive 3D environment">
 <div class="map"><canvas aria-hidden="true"></canvas><div class="labels" role="group" aria-label="Select ThreatLark or a module"></div></div>
 <div class="controls">
 <div class="guide">${icon('drag')}Drag to rotate · Select a module</div>
 <div class="control">${control('out','Zoom out','minus')}${control('in','Zoom in','plus')}${control('reset','Reset view','reset')}${control('motion','Pause motion','pause')}</div>
 </div>
 </section>
 <article aria-label="Example findings">
 <div class="head"><div class="eyebrow">Platform tour</div><div class="counter"></div><button class="backmap" type="button">Map ↑</button></div>
 <div class="progress" role="group" aria-label="Jump to a scenario"></div>
 <div class="story" aria-live="polite" aria-atomic="true"></div>
 <div class="cases" role="group" aria-label="Example findings"></div>
 <section class="example example-main" aria-live="polite"></section>
 <div class="answers choices"></div><p class="feedback" role="status"></p>
 <div class="foot">
 <a class="details" >Learn more</a>
 ${control('step','Previous example','prev')}
 <button class="primary" type="button">Next example</button></div>
 <div class="row"><span class="note">Illustrative data · No live scans</span><span class="note reviewed"></span></div>
 </article>
 </main></div>`;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const param=new URLSearchParams(location.search);
 const chosen=ids.indexOf(param.get('case'));
 const HUB=9;
 // An example link may open a specific finding within a module.
 const exampleNames=[
 ['unowned-server','ssh','test-host'],['mongodb','admin','ftp'],
 ['controller','gateway','maintenance'],['camera','mqtt','unknown-device'],
 ['excess-data','session','role'],['token','key','credentials'],
 ['default','weak','old-account'],['claim','alias','deadline'],
 ['heap-dump','framing','backup']
 ];
 const initialExample=chosen<0?0:Math.max(0,exampleNames[chosen].indexOf(param.get('example')));
 let index=chosen<0?HUB:chosen,which=initialExample,walk=-1,response=false,quiz=false,touring=false,ts=0,seen=new Set(),solved=new Set(),missed=new Set(),paused=reduce.matches,alive=true;
 const labels=[],bars=[],hub={label:'ThreatLark',title:'How ThreatLark works',icon:'radar',route:'platform'};
 const directory=[...data,hub];
 const makeBtn=(el,text,fn,cls='')=>{
 const b=document.createElement('button');b.type='button';b.className=cls;b.textContent=text;b.onclick=fn;el.append(b);return b
 };
 directory.forEach((item,i)=>{
 const btn=makeBtn(q('.labels'),'',()=>{choose(i);showCard()},'label'+(i===HUB?' hub':''));
 btn.innerHTML='<i></i>'+item.label;
 btn.setAttribute('aria-label',i===HUB?'ThreatLark overview':item.label+' — '+item.title);
 btn.title=item.title;
 btn.onpointerenter=()=>focusNode(i);btn.onpointerleave=()=>focusNode(-1);
 labels.push(btn);
 if(i!==HUB){
 const bar=makeBtn(q('.progress'),'',()=>choose(i));
 bar.title=item.title;bar.setAttribute('aria-label',item.title);bars.push(bar)
 }
 });
 const intro='<h2>How Threat<span>Lark</span> works</h2><p>ThreatLark is a self-hosted security console. The nine modules around it help your team find risks and decide what to fix first.</p>'+
 '<ol class="process"><li><b>Discover your assets</b>See which devices and services are on your network.</li><li><b>Review the evidence</b>See what each module found and why it matters.</li><li><b>Assign and verify the fix</b>Give the issue to its owner and check the result in ThreatLark.</li></ol>'+
 '<div class="prompt">Start with a warehouse database that allows access without a sign-in, or select any module on the map.</div>';
 function display(){
 const home=walk<0&&index===HUB,d=directory[index],guide=walk>=0;
 const story=q('.story'),primary=q('.primary'),prev=q('.step'),read=q('.details');
 q('.counter').textContent=home?'9 modules':guide?'Step '+(walk+1)+' / 4':(index+1)+' / 9';
 q('.eyebrow').textContent=home?'Start here':guide?'Follow a finding':quiz?'What would you do?':'Module overview';
 q('.progress').hidden=home||guide;
 prev.hidden=home;prev.title=guide?'Previous step':'Previous module';prev.setAttribute('aria-label',prev.title);
 read.hidden=guide;read.href=d.route+'.html';read.textContent=home?'Platform':'Learn more';
 if(home)read.href='platform.html';
 read.setAttribute('aria-label',home?'Platform overview':'Learn more about '+d.title);
 q('.overview').hidden=home;
 q('.reviewed').textContent=quiz?(solved.size===9?(9-missed.size)+'/9 first try':solved.size+'/9 solved'):seen.size?seen.size+'/9 reviewed':'';
 q('.challenge').textContent=quiz?'Exit quiz':'Test yourself';
 q('.challenge').setAttribute('aria-pressed',String(quiz));
 q('.tour').hidden=quiz;
 labels.forEach((el,i)=>{
 const selected=i===index;
 for(const b of [el,bars[i]])if(b){
 b.classList.toggle('checked',quiz?solved.has(i):seen.has(i));
 b.classList.toggle('on',selected);b.setAttribute('aria-pressed',String(selected))
 }
 });
 q('.cases').hidden=true;q('.cases').replaceChildren();
 q('.example-main').hidden=true;q('.answers').replaceChildren();
 q('.feedback').textContent='';
 if(home){
 story.innerHTML=intro;
 primary.textContent='Follow a finding'
 }else if(guide){
 const [station,stage,title,desc,kind,what,status,next]=journey[walk];
 story.innerHTML='<div class="trail">'+journey.map((item,k)=>'<i class="'+(k<=walk?'lit':'')+'"></i>').join('')+'</div><div class="stage-name">'+icon(directory[station].icon)+stage+'</div><h2>'+title+'</h2><p>'+desc+'</p><section class="example ticket '+(walk===3?'response':walk===1?'critical':'')+'"><div class="flag">'+icon(walk===3?'check':walk===1?'alert':'info')+kind+'</div><h3>'+what+'</h3><p>'+status+'</p></section>';
 primary.textContent=next;
 }else{
 const d=data[index],chosenExample=quiz?[0,1,0,0,0,0,0,0,1][index]:which;
 const [name,asset,why,action,check]=examples[index][chosenExample];
 const team=index===1&&chosenExample===0?'Database team':d.owner;
 const critical=(index===1&&chosenExample===0)||(index===3&&chosenExample===1);
 q('.example-main').classList.toggle('critical',!response&&critical);
 story.innerHTML='<div class="title"><div class="symbol">'+icon(d.icon)+'</div><h2>'+d.title+'</h2></div><p>'+summaries[index]+'</p>';
 if(!quiz){
 const list=q('.cases');list.hidden=false;
 examples[index].forEach(([name],k)=>{
 let b=makeBtn(list,name,()=>{tour(false);which=k;response=false;display();q('.cases').children[k].focus({preventScroll:true})},'case');
 b.setAttribute('aria-pressed',String(k===which))
 })
 }
 const card=q('.example-main');card.hidden=false;
 card.classList.toggle('response',response);
 card.innerHTML=response?'<div class="flag">'+icon('check')+(quiz?'Correct · ':'')+'Team response</div><h3>'+team+'</h3><p>'+action+'</p><p><b>Follow-up</b> · '+check+'</p>':'<div class="flag">'+icon(index===0?'info':'alert')+(index===7?'Sample alert':index===0?'Sample asset':critical?'Critical · Open':'Sample finding')+'</div><h3>'+name+'</h3><div class="asset">'+asset+'</div><p>'+why+'</p>';
 if(!quiz||response){
 makeBtn(card,response?'Back to finding':'See team response',()=>{
 tour(false);response=!response;
 if(response)seen.add(index);display();q('.example-main button').focus({preventScroll:true});
 },'switch');
 }else{
 options[index].slice(0,2).forEach((word,i)=>{
 const btn=makeBtn(q('.answers'),word,()=>{
 if(i===correct[index]){solved.add(index);seen.add(index);response=true;display();primary.focus({preventScroll:true})}
 else{missed.add(index);btn.classList.add('wrong');btn.disabled=true;q('.feedback').textContent=options[index][2]+' Try again.'}
 },'choice')
 })
 }
 primary.textContent=quiz&&solved.size===9?'Finish quiz':index===8&&!quiz?'Overview':'Next module'
 }
 dirty=true
 }
 function tour(v){touring=v;ts=0;q('.tour').innerHTML=icon(v?'pause':'play')+(v?'Pause tour':'Play tour');q('.tour').setAttribute('aria-pressed',String(v))}
 function showCard(){
 const panel=q('article');
 if(window.innerWidth<=900&&panel.getBoundingClientRect().top>window.innerHeight*.42){
 panel.scrollIntoView({behavior:reduce.matches?'instant':'smooth',block:'start'})
 }
 }
 function overview(){tour(false);quiz=false;walk=-1;index=HUB;response=false;display();resetView()}
 function follow(n){tour(false);quiz=false;walk=n;index=journey[n][0];response=false;display();resetView()}
 function choose(i,keep=false){
 if(i===HUB)return overview();
 if(!keep)tour(false);
 walk=-1;index=(i+9)%9;which=0;response=quiz&&solved.has(index);display();resetView()
 }
 q('.overview').onclick=overview;
 q('.backmap').onclick=()=>{q('header').scrollIntoView({block:'start',behavior:reduce.matches?'instant':'smooth'});labels[index].focus({preventScroll:true})};
 q('.primary').onclick=()=>{
 if(walk>=0){if(walk===3)choose(0);else follow(walk+1);return}
 if(index===HUB)return follow(0);
 if(quiz&&solved.size===9){overview();q('.reviewed').textContent=(9-missed.size)+'/9 first try';return}
 if(quiz){let n=(index+1)%9;while(solved.has(n))n=(n+1)%9;choose(n);return}
 if(index===8)overview();else choose(index+1)
 };
 q('.step').onclick=()=>walk===0?overview():walk>0?follow(walk-1):choose(index-1);
 q('.challenge').onclick=()=>{
 if(quiz)return overview();
 if(solved.size===9){solved.clear();missed.clear()}
 quiz=true;choose(index===HUB?0:index);showCard()
 };
 q('.tour').onclick=()=>{
 if(touring)return tour(false);
 if(index===HUB||walk!==-1||(index===8&&response))choose(0);
 tour(true)
 };
 function advance(delta){
 if(!touring)return;
 ts+=delta;if(ts<(response?12000:14000))return;ts=0;
 if(!response){response=true;seen.add(index);display()}
 else if(index===8)tour(false);
 else choose(index+1,true)
 }
 function motion(){
 const el=q('.motion');el.innerHTML=icon(paused?'play':'pause');
 el.title=paused?'Resume motion':'Pause motion';el.setAttribute('aria-label',el.title)
 }
 q('.motion').onclick=()=>{paused=!paused;motion();if(paused)tour(false)};
 // Orthographic camera. Models are assembled in local coordinates and sorted by depth.
 const canvas=q('canvas'),screen=canvas.getContext('2d'),groundLayer=document.createElement('canvas'),models=document.createElement('canvas');
 const pi=Math.PI,TAU=pi*2,{cos,sin,abs,max,min}=Math;
 let scale=1,dirty=true,width,height,mid,ground,ctx,dpr,yaw=0,elev=.69,zoom=.72,hover=-1;
 const blue='#14d2ff',amber='#ffb833',ice='#daefff',steel='#607d9e',slate='#294363',dark='#101f37';
 const stations=[[-4.57,-6.12],[0,-6.12],[-4.89,0],[4.89,0],[-5.07,6.12],[-1.69,6.12],[1.69,6.12],[5.07,6.12],[4.57,-6.12],[0,0]].map(([x,z],i)=>({x,z,i,a:[.54,-.34,.45,-.55,.4,.4,-.42,-.5,-.35,0][i],color:blue}));
 function project(x,y,z){
 const X=x*cos(yaw)-z*sin(yaw),Z=z*cos(yaw)+x*sin(yaw);
 return [mid+X*scale,ground+(Z*sin(elev)-y*cos(elev))*scale,Z*cos(elev)+y*sin(elev),scale]
 }
let O=[0,0,0],A=0
function origin(x,y,z,a=0){O=[x,y,z];A=a}
function at(x,y,z){return project(O[0]+cos(A)*x+sin(A)*z,O[1]+y,O[2]+cos(A)*z-sin(A)*x)}
function shade(col,m){let v=parseInt(col.slice(1),16);return 'rgb('+[v>>16,(v>>8)&255,v&255].map(n=>min(255,(n*m)|0)).join(',')+')'}
function path(points){ctx.beginPath();for(let p of points)ctx.lineTo(p[0],p[1])}
function face(points,color,stroke=color,w=.55){
 path(points);ctx.closePath();ctx.fillStyle=color;ctx.fill();if(w){ctx.strokeStyle=stroke;ctx.lineWidth=w;ctx.stroke()}
}
function line(points,color,w=1,glow=0){
 path(points);ctx.strokeStyle=color;ctx.lineWidth=w;if(glow){ctx.shadowBlur=glow*dpr;ctx.shadowColor=color}ctx.stroke();ctx.shadowBlur=0
}
function dot(p,r,col){ctx.beginPath();ctx.arc(p[0],p[1],r,0,TAU);ctx.fillStyle=col;ctx.fill()}
function glow(p,r,col,power=1,sy=1){
 ctx.save();ctx.translate(p[0],p[1]);ctx.scale(1,sy);ctx.globalAlpha=power;let g=ctx.createRadialGradient(0,0,0,0,0,r)
 g.addColorStop(0,col);g.addColorStop(.42,col+'60');g.addColorStop(1,col+'00');ctx.fillStyle=g;ctx.fillRect(-r,-r,r*2,r*2);ctx.restore()
}
function rect(w,d,b){
 let h=w/2,l=d/2;b=min(h*.96,l*.96,b)
 return [[-h+b,-l],[h-b,-l],[h,-l+b],[h,l-b],[h-b,l],[-h+b,l],[-h,l-b],[-h,-l+b]]
}
function prism(x,y,z,verts,h,col,light=0,top=null){
 let u=verts.map(([i,j])=>at(x+i,y+h,z+j)),v=verts.map(([i,j])=>at(x+i,y,z+j))
 let n=v.length
 for(let i=0;i<n;i++){
 let j=(i+1)%n,f=u[i],g=u[j],b=v[i]
 if((g[0]-f[0])*(b[1]-f[1])-(g[1]-f[1])*(b[0]-f[0])>0)continue
 let dx=verts[j][0]-verts[i][0],dz=verts[j][1]-verts[i][1]
 let k=.56+(-dz*.17-dx*.11)/Math.hypot(dx,dz)
 face([f,g,v[j],v[i]],shade(col,light||k))
 }
 face(u,top||col,shade(col,1.06),.55)
}
function box(x,y,z,w,h,d,col,b=.025,l=0,top){prism(x,y,z,rect(w,d,b),h,col,l,top)}
function disc(x,y,z,r,h,col,l=0,n=32){prism(x,y,z,Array.from({length:n},(_,i)=>[cos(i*TAU/n)*r,sin(i*TAU/n)*r]),h,col,l)}
function circle(x,y,z,r,col,w=1,gl=0){line(Array.from({length:65},(_,i)=>at(x+r*cos(i*pi/32),y,z+r*sin(i*pi/32))),col,w,gl)}
function lit(x,y,z,w,h,d,col){box(x,y,z,w,h,d,col,.004,1)}
function front(){return at(0,1,.6)[2]>at(0,1,0)[2]+.04}
function antenna(s){
 let p=blue
 disc(0,.49,0,.63,.14,'#596d8a')
 disc(0,.63,0,.58,.05,p,1)
 disc(0,.68,0,.56,.12,'#98aac5')
 disc(0,.8,0,.25,.53,'#485877')
 // A concave parabolic dish with a tilted axis and receiver.
 let a=.81
 function pt(i,r,d=0){let t=i*pi/20,u=cos(t)*r,v=sin(t)*r,y=r*r*.49+d
 return at(u,1.27+y*cos(a)-v*sin(a),y*sin(a)+v*cos(a))}
 function ring(r,d=0){return Array.from({length:41},(_,i)=>pt(i,r,d))}
 let out=ring(.88),back=ring(.87,-.082)
 let f=pt(0,0,-.14)
 let fv=pt(0,0,1)[2]>pt(0,0,0)[2]
 let feed=pt(0,0,1.06)
 function receiver(){for(let k of [3,17,30])line([pt(k,.8),feed],'#485673',.035*scale);dot(feed,.103*scale,'#23314a');dot(feed,.072*scale,p);glow(feed,.28*scale,p,.44)}
 if(!fv)receiver()
 if(fv)face(back,'#526284')
 for(let i=0;i<40;i++)face([out[i],out[i+1],f],shade('#72aaff',.78+sin(i*pi/20)*.26))
 if(fv){
 for(let j=4;j>0;j--){
 let a=ring(.22*j),b=ring(.22*(j-1))
 for(let i=0;i<40;i++)face([a[i],a[i+1],b[i+1],b[i]],shade('#f4faff',.74+.035*j+.13*sin(i*pi/20)))
 }
 for(let k=0;k<40;k+=5)line([pt(k,0),pt(k,.88)],'#8597b0',.7)
 line(ring(.48),'#8299b5',1)
 line(out,'#f4f7ff',.042*scale);line(ring(.835),p,.025*scale,4)
 receiver()
 }
}
function globe(s){
 let col=s.color
 disc(0,.49,0,.77,.13,'#495f81')
 disc(0,.62,0,.7,.052,col,1)
 disc(0,.672,0,.69,.125,'#93b2c7')
 disc(0,.8,0,.6,.025,'#113b4d')
 circle(0,.84,0,.46,col,1.6,4)
 let o=at(0,1.695,0),r=.78
 glow(o,scale*1.25,col,.24)
 dot(o,o[3]*r,'#104354')
 let g=ctx.createRadialGradient(o[0]-.2*scale,o[1]-.2*scale,0,o[0],o[1],o[3]*r);g.addColorStop(0,'#255c72');g.addColorStop(.78,'#0b3549');g.addColorStop(1,'#1375ab');dot(o,o[3]*r,g)
 function arc(fn){
 let ps=[]
 for(let i=0;i<=80;i++){let p=fn(i*TAU/80);if(p[2]<o[2]+.02){ps=[];continue}if(ps.length)line([ps[0],p],col,1.25);ps=[p]}
 }
 for(let i=-3;i<=3;i++){
 let k=i*pi/8;arc(a=>at(cos(a)*r*cos(k),1.695+sin(k)*r,sin(a)*r*cos(k)))
 }
 for(let i=0;i<6;i++){let k=i*pi/6;arc(a=>at(cos(k)*r*cos(a),1.695+sin(a)*r,sin(k)*r*cos(a)))}
 ctx.beginPath();ctx.arc(o[0],o[1],r*o[3],0,TAU);ctx.strokeStyle='#b2edff';ctx.lineWidth=1.65;ctx.stroke()
}
 function pad(s){
 const c=s.color,sel=s.i===index||s.i===hover
 box(0,.04,0,2.27,.16,2.11,'#213858',.28)
 box(0,.196,0,2.36,.06,2.2,c,.27,sel?1:.71)
 box(0,.25,0,2.39,.14,2.23,'#456284',.28)
 box(0,.384,0,2.35,.028,2.19,sel?'#52e1ff':'#7da6c9',.27)
 box(0,.412,0,2.28,.042,2.12,sel?'#16496b':'#263f60',.26)
 let p=rect(2.14,1.98,.23).map(([x,z])=>at(x,.46,z))
 line([...p,p[0]],c+'99',.86)
 for(let k of [-1,1]){
 for(let j of [-1,1]){let x=.88*k,z=.81*j;disc(x,.46,z,.046,.014,'#7c99b0',0,8)}
 for(let j=-1;j<=1;j++)box(.52*k+.112*j,.461,.89,.069,.014,.034,j==0?ice:c,.002)
 }
 if(sel){
 const outline=rect(2.72,2.54,.46).map(([x,z])=>at(x,.02,z))
 for(let i=0;i<8;i+=2){
 let l=outline[(i+7)%8],a=outline[i],b=outline[i+1],r=outline[(i+2)%8]
 line([[l[0]*.18+a[0]*.82,l[1]*.18+a[1]*.82],a,b,[b[0]*.82+r[0]*.18,b[1]*.82+r[1]*.18]],'#58e8ff',2.3,7)
 }
 }
 }
 function stack(s){
 const api=s.i===4;
 const w=api?1.44:1.27,d=api?1.16:1.12
 box(0,.47,0,w+.1,.11,d+.1,dark,.07)
 let count=api?3:4,h=api?.445:.368
 for(let i=0;i<count;i++){
 const y=.58+i*h
 box(0,y,0,w-.12,.08,d-.12,dark,.055)
 box(0,y+.07,0,w,h-.07,d,api?'#65c1ef':'#afcbe8',.06,.83)
 for(let k=-2;k<=2;k++)box((at(1,0,0)[2]>at(0,0,0)[2]?1:-1)*w/2,y+.13,k*.134,.013,h-.19,.057,slate,.004)
 if(front()){
 box(0,y+.1,d/2,w-.14,h-.13,.029,dark,.01)
 for(let k=0;k<3;k++)lit(-w*.32+k*.083,y+.17,d/2+.02,.045,.06,.016,k===0&&i===count-1?amber:blue)
 lit(.24,y+.17,d/2+.02,.41,.045,.016,i===1?blue:'#6083aa')
 }
 }
 let top=.58+count*h
 box(0,top,0,w+.01,.042,d+.01,ice,.06)
 box(0,top+.045,0,w-.16,.016,d-.16,api?'#12517a':'#759ac1',.04)
 if(api){
 let p=(x,z)=>at(x,top+.07,z)
 for(let v of [-1,1])line([p(.23*v,-.18),p(.455*v,0),p(.23*v,.18)],ice,.065*scale)
 line([p(.076,-.23),p(-.076,.23)],blue,.063*scale,3)
 }else{
 for(let k=-3;k<=3;k++)box(.1*k,top+.062,0,.049,.012,.56,slate,.008)
 }
 }
 function factory(){
 for(let i=0;i<2;i++){
 let x=-.59+i*.51,z=-.52,t=1.97+i*.36
 disc(x,.46,z,.212,.44,steel,0,12)
 disc(x,.9,z,.156,t-.9,ice,0,16)
 for(let j=0;j<2;j++)disc(x,t-.48+j*.27,z,.16,.122,'#2acfe4',.92,16)
 disc(x,t,z,.17,.053,ice)
 disc(x,t+.054,z,.124,.01,dark)
 }
 box(.57,.47,-.35,.62,.89,.69,'#9db8d6',.048,.7)
 box(.57,1.36,-.35,.72,.07,.8,ice,.03)
 for(let i=0;i<2;i++)disc(.56,1.43,-.53+i*.36,.14,.065,steel,0,12)
 box(0,.47,.283,1.78,.755,.91,'#b3cfe6',.02,.8)
 if(front()){
 for(let i=0;i<5;i++)lit(-.705+i*.35,.95,.747,.24,.133,.024,i===2?amber:'#155074')
 box(.435,.49,.746,.58,.389,.026,slate,.01)
 for(let i=1;i<4;i++)lit(.435,.494+.083*i,.758,.5,.021,.018,'#7295b6')
 for(let i=0;i<3;i++)lit(-.705+i*.298,.561,.746,.194,.21,.024,'#0f5b81')
 }
 for(let k=0;k<3;k++){
 let x=-.91+k*.61
 function p(dx,dy,z){return at(x+dx,1.22+dy,z)}
 face([p(0,0,.77),p(.58,.22,.77),p(.58,0,.77)],'#5b799b')
 face([p(.58,.22,.77),p(.58,.22,-.2),p(.58,0,-.2),p(.58,0,.77)],'#87a7c6')
 face([p(0,0,.77),p(.58,.225,.77),p(.58,.225,-.2),p(0,0,-.2)],ice)
 line([p(.19,.08,.65),p(.19,.08,-.08)],'#97bdd9',.043*scale)
 }
 }
 function cam(){
 disc(0,.46,0,.58,.1,steel)
 disc(0,.56,0,.50,.05,blue,1)
 disc(0,.61,0,.49,.1,ice)
 disc(0,.71,0,.17,.63,'#849fbf')
 disc(0,1.22,0,.24,.135,slate)
 box(0,1.32,0,.9,.64,1.58,ice,.105,.84)
 box(0,1.96,-.025,1.02,.108,1.85,'#f5fcff',.13,.86)
 for(let j=-2;j<=2;j++)box(.45*(at(1,0,0)[2]>at(0,0,0)[2]?1:-1),1.46,j*.11-.13,.012,.25,.045,steel,.007)
 if(front()){
 box(0,1.34,.79,.73,.602,.04,dark,.02)
 let pt=at(0,1.64,.86)
 for(let [r,c] of [[.29,'#3581ab'],[.239,'#16283e'],[.184,blue],[.124,'#082745']])dot(pt,scale*r,c)
 dot(at(-.041,1.714,.89),.05*scale,ice);dot(at(.288,1.82,.83),scale*.036,amber)
 }
 }
 function safe(){
 box(0,.49,0,1.56,1.4,1.23,'#d2e9ff',.112,.87)
 box(0,1.894,0,1.27,.026,.95,'#91b4d4',.065)
 if(!front())return
 box(0,.56,.597,1.39,1.24,.12,slate,.055)
 box(0,.63,.67,1.23,1.092,.086,'#779bbe',.033,.95)
 for(let j of [.75,1.45])box(-.558,j,.75,.114,.22,.085,ice)
 let p=at(.038,1.22,.8)
 for(let [r,c] of [[.41,'#35516d'],[.337,ice],[.259,'#213954'],[.145,amber]])dot(p,scale*r,c)
 for(let i=0;i<8;i++){let t=TAU*i/8;line([.19,.23].map(r=>[p[0]+scale*r*cos(t),p[1]+scale*r*sin(t)]),ice,.021*scale)}
 line([p,[p[0]+.13*scale,p[1]-.13*scale]],'#654220',scale*.045)
 }
 function lock(){
 let loop=Array.from({length:24},(_,i)=>at(.465*cos(i*pi/23),1.72+.59*sin(i*pi/23),0))
 loop.unshift(at(.465,1.37,0));loop.push(at(-.465,1.37,0))
 line(loop,'#425d80',.254*scale);line(loop,ice,.163*scale)
 box(0,.475,0,1.495,1.11,.855,'#96e4ff',.105,.89)
 if(front()){
 box(0,.535,.433,1.26,.97,.048,'#22badb',.015,1)
 dot(at(0,1.17,.475),scale*.16,dark)
 line([at(0,1.17,.49),at(0,.84,.49)],dark,scale*.114)
 }
 }
 function core(){
 box(0,.47,.02,1.46,.1,.9,'#6888a4',.1)
 box(0,.57,-.02,.4,.45,.24,'#87aeca')
 box(0,.78,0,1.98,1.52,.26,'#95badc',.08)
 if(!front())return
 box(0,.814,.13,1.89,1.41,.08,'#0a1c30',.04)
 box(0,1.984,.171,1.79,.16,.015,'#244360',.008,1)
 for(let i=0;i<3;i++)dot(at(-.755+.102*i,2.067,.185),.035*scale,[blue,amber,ice][i])
 for(let i=0;i<4;i++)lit(-.46,1.7-i*.17,.18,i%2?.52:.65,.064,.02,i==0?blue:steel)
 let p=at(.42,1.436,.19),v=(x,y)=>[p[0]+x*scale,p[1]+y*scale]
 glow(p,.86*scale,blue,.4)
 face([[0,-.49],[.401,-.32],[.34,.17],[.19,.37],[0,.49],[-.19,.37],[-.34,.17],[-.401,-.32]].map(t=>v(...t)),blue,'#90efff',1.4)
 line([v(-.18,-.02),v(-.04,.12),v(.18,-.15)],ice,scale*.077)
 }
 function alertGlobe(s){
 globe(s)
 let p=at(.55,1.58,.41);dot(p,.33*scale,'#132b45');dot(p,.283*scale,amber)
 line([[p[0],p[1]-.136*scale],[p[0],p[1]+.035*scale]],'#47311a',.064*scale);dot([p[0],p[1]+.142*scale],scale*.036,'#47311a')
 }
 // ThreatLark is a separate console, connected to each module by a signal path.
 function consoleHub(){
 const accent=walk===3?'#58f3c2':'#13d6ff';
 disc(0,.02,0,1.89,.13,'#2a415e',0,12);
 disc(0,.15,0,1.86,.056,accent,1,12);
 disc(0,.206,0,1.8,.2,'#436078',0,12);
 disc(0,.406,0,1.69,.044,'#0e263e',0,12);
 circle(0,.46,0,1.5,accent,1.6,8);
 circle(0,.46,0,1.33,'#255778',1.4);
 for(let k=0;k<24;k++){
 const a=k*pi/12;
 line([1.36,1.45].map(r=>at(r*cos(a),.465,r*sin(a))),k%3?'#5aaaee':ice,1.45)
 }
 disc(0,.46,0,1.1,.12,steel,0,12);
 disc(0,.58,0,1.04,.08,accent,1,12);
 disc(0,.66,0,.96,.1,'#0b223d',0,12);
 glow(at(0,.82,0),scale*2.45,accent,.32,.73);
 // Upright glass display, always facing the camera so the mark stays legible.
 const center=project(0,1.96,0),v=(x,y)=>[center[0]+x*scale,center[1]+y*scale];
 const ring=(w,h,b,y=0)=>rect(w,h,b).map(([x,z])=>v(x,z+y));
 face(ring(3.05,1.89,.15,.1),'#356080','#427e9c',1);
 face(ring(3.05,1.89,.15),'#15293d',accent,1.6);
 face(ring(2.86,1.72,.1),'#061325','#214f69',1);
 line([v(-1.36,-.57),v(1.36,-.57)],'#27516b',1);
 [accent,'#ffd049','#50ddad'].forEach((c,i)=>dot(v(-1.21+i*.14,-.714),.041*scale,c));
 for(let i=0;i<4;i++)line([v(.64+i*.16,-.71),v(.75+i*.16,-.71)],'#457b96',scale*.03);
 glow(v(0,-.08),scale*1.23,accent,.22);
 // The same four facets as the site mark, in display coordinates.
 const bird=(points,color)=>face(points.map(([x,y])=>v((x-24.5)*.022,(y-22)*.020-.08)),color,color,0);
 bird([[0,18],[12,13],[20,16],[46,1],[29,21],[15,23]],'#21d4ed');
 bird([[15,23],[29,21],[49,33],[25,27],[6,43]],'#93f5ff');
 bird([[31,20],[46,9],[34,22]],'#08aadd');
 bird([[15,23],[25,27],[6,43]],'#1277b4');
 ctx.save();ctx.font='bold '+(.359*scale)+'px Arial, sans-serif';ctx.textBaseline='middle';ctx.textAlign='center';
 let mark=v(0,.57);ctx.fillStyle='#f6fdff';ctx.fillText('ThreatLark',mark[0],mark[1]);ctx.restore()
 }
 const drawModel=[antenna,stack,factory,cam,stack,safe,lock,alertGlobe,core,consoleHub];
 function setup(layer){
 ctx=layer.getContext('2d');ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,width,height);ctx.lineJoin='round';ctx.lineCap='round'
 }
 function coords(){
 scale=Math.min(width/13.75,height/12.16)*zoom;
 mid=width*.5;ground=height*.5+.528*scale
 }
 function build(){
 dirty=false;coords();setup(groundLayer);
 // Subtle board traces behind the stations
 const t=.68
 for(let j=-22;j<=22;j++){
 let k=t*j
 line([project(k,-.24,-15),project(k,-.24,15)],'#3d88b51c',.88)
 line([project(-15,-.24,k),project(15,-.24,k)],'#3d88b51c',.88)
 for(let i=-20;i<=20;i+=2){
 if(!(j%2)){let p=project(t*i,-.24,k);dot(p,.92,'#62bfe044')}
 }
 }
 for(let s of stations){
 const {x,z,i}=s
 let p=s.point=project(x,0,z),hot=i===index||i===hover
 s.color=seen.has(i)?'#5ef5ba':blue
 glow(p,scale*2.02,hot?blue:'#0a83f5',hot?.48:.24,.65)
 glow(p,scale*1.7,'#010819',.79,.61)
 
 let route=abs(x)<2&&x?[[0,0],[x,z*.43],[x,z]]:x*z?[[0,0],[x*.375,z*.51],[x*.78,z*.51],[x,z*.67],[x,z]]:[[0,0],[x,z]]
 s.road=route.map(([u,v])=>project(u,.03,v))
 line(s.road,'#051222',scale*.151)
 line(s.road,hot?'#04c9ff99':'#1e6ba199',max(2,scale*.093),hot?9:0)
 line(s.road,hot?'#a4f6ff':s.color+'b9',max(1,scale*.023),4)
 for(let t of s.road.slice(1,-1)){dot(t,scale*.055,'#005c9b');dot(t,scale*.031,hot?ice:blue)}
 const label=labels[i]
 label.style.left=p[0]+'px';label.style.top=(p[1]+(i===9?1.21:.94)*scale)+'px';
 label.style.zIndex=String(20+Math.round(p[2]))
 label.classList.toggle('hover',hover===i)
 s.hot=hot
 }
 setup(models)
 for(let s of [...stations].sort((a,b)=>a.point[2]-b.point[2])){
 origin(s.x,0,s.z,s.a)
 if(s.i!==9)pad(s)
 drawModel[s.i](s)
 }
 }
 function render(t){
 if(dirty)build()
 setup(canvas)
 ctx.drawImage(groundLayer,0,0,width,height)
 origin(0,0,0)
 for(const k of [0,1,2]){
 let start=k*TAU/3+t*.00034,r=2.01
 line(Array.from({length:41},(_,j)=>at(r*cos(start+j*.04),0,r*sin(start+j*.04))),'#238abe99',1.5)
 for(let j=0;j<14;j++){const a=start+.12*j,b=j===0?1.775:1.698
 line([at(1.64*cos(a),0,1.64*sin(a)),at(b*cos(a),0,b*sin(a))],j===0?'#7af0ff':'#4eb3d988',1.25)}
 }
 const active=stations[index],phase=(t%2700)/2700
 origin(active.x,0,active.z,active.a)
 let ring=rect(2.56+phase*.72,2.4+phase*.72,.39).map(([x,z])=>at(x,.01,z))
 ctx.globalAlpha=(index===9?0:.58)*(1-phase);line([...ring,ring[0]],active.color,1.35,5);ctx.globalAlpha=1
 for(const s of stations.slice(0,9)){
 let pts=s.road.slice().reverse()
 for(let i=0;i<2;i++){
 let d=((t/(s.hot?2650:4900)+s.i*.11+i*.5)%1)*(pts.length-1)
 let j=Math.floor(d),u=d-j,p=pts[j],b=pts[j+1]
 let a=[p[0]+(b[0]-p[0])*u,p[1]+(b[1]-p[1])*u]
 glow(a,scale*.22,s.color,.85);dot(a,scale*.037,'#e6faff')
 }
 }
 ctx.drawImage(models,0,0,width,height)
 }
 let drag=null;
 function focusNode(i){if(i!==hover){hover=i;dirty=true}}
 function pick(e){
 const r=canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top
 let sorted=[...stations].sort((a,b)=>b.point[2]-a.point[2])
 return sorted.find(s=>s.i===9?abs(s.point[0]-x)<scale*1.54&&y>s.point[1]-scale*2.45&&y<s.point[1]+scale*.75:Math.hypot((s.point[0]-x)/scale,(s.point[1]-.62*scale-y)/(1.12*scale))<1.31)?.i??-1
 }
 function resetView(){zoom=.72;elev=.69;yaw=0;dirty=true;focusNode(-1);zoomButtons()}
 function zoomButtons(){q('.in').disabled=zoom>=1.55;q('.out').disabled=zoom<=.44}
 function scaleBy(dx){zoom=max(.44,min(1.55,zoom+dx));dirty=true;zoomButtons()}
 q('.in').onclick=()=>scaleBy(.14);q('.out').onclick=()=>scaleBy(-.14);q('.reset').onclick=resetView
 canvas.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return;
 drag={x:e.clientX,y:e.clientY,angle:yaw,tilt:elev,moved:false};
 canvas.setPointerCapture(e.pointerId)
 }
 canvas.onpointermove=e=>{
 if(!e.isPrimary||!stations[0].point)return
 if(!drag){
 let i=pick(e);focusNode(i);canvas.style.cursor=hover>=0?'pointer':'grab';return
 }
 let dx=e.clientX-drag.x,dy=e.clientY-drag.y
 if(Math.hypot(dx,dy)<5&&!drag.moved)return
 drag.moved=true;focusNode(-1);canvas.style.cursor='grabbing';
 yaw=drag.angle-dx*.006;elev=min(1.09,max(.44,drag.tilt+.003*dy));dirty=true
 }
 canvas.onpointerup=e=>{
 if(!drag||!e.isPrimary)return;
 if(!drag.moved&&stations[0].point){let i=pick(e);if(i>=0){choose(i);showCard()}}
 drag=null;canvas.style.cursor='grab'
 }
 canvas.onpointercancel=()=>{drag=null;canvas.style.cursor='grab'}
 canvas.onpointerleave=()=>focusNode(-1)
 function size(){
 const r=canvas.getBoundingClientRect()
 if(!r.width||!r.height)return
 width=r.width;height=r.height;dpr=Math.min(2,window.devicePixelRatio||1,2300/width,2050/height)
 for(let layer of [canvas,models,groundLayer]){layer.width=Math.round(width*dpr);layer.height=Math.round(height*dpr)}
 dirty=true;render(time)
 }
 let time=0,last=0,raf=0,visible=true;
 function loop(t){
 if(!alive||!visible)return
 raf=requestAnimationFrame(loop);
 if(!width||document.hidden||(!dirty&&t-last<33))return;
 const delta=Math.max(0,Math.min(100,t-last));last=t;
 if(touring)advance(delta);
 if(!paused)time+=delta;
 if(dirty||!paused)render(time)
 }
 const observer=new ResizeObserver(size);observer.observe(canvas);
 const io=new IntersectionObserver(([entry])=>{
 visible=entry.isIntersecting;cancelAnimationFrame(raf);if(visible){last=performance.now();raf=requestAnimationFrame(loop)}
 });
 io.observe(this);
 this.stop=()=>{alive=false;observer.disconnect();io.disconnect();cancelAnimationFrame(raf)};
 if(param.get("case")==="walkthrough")follow(0);else display();
 motion();tour(false);size();raf=requestAnimationFrame(loop)
 }
 disconnectedCallback(){this.stop?.();this.stop=null}
}
customElements.define('threatlark-explorer',Explorer)
})();
