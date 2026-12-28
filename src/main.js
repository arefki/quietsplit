import * as sdk from "@anomaorg/anoma-app-sdk";
const $=id=>document.getElementById(id);
let ready=false;
try{ if(sdk.initSdk) await sdk.initSdk(); ready=true; $("status").textContent="SDK status: Anoma App SDK loaded, WASM ready."; }
catch(e){ $("status").textContent="SDK status: failed to load WASM — "+e.message; }
$("gen").onclick=()=>{ if(!ready)return; const kr=sdk.createUserKeyring(); const a=sdk.getPayAddressFromKeyring(kr); $("addr").textContent=a; sessionStorage.setItem("quietsplit-keyring",sdk.toUserKeyringJson(kr)); };
$("plan").onclick=()=>{ const total=parseFloat($("total").value||0), n=Math.max(1,parseInt($("people").value||1)); const lines=$("recipients").value.split(/\n/).map(s=>s.trim()).filter(Boolean);
 const each=(total/n).toFixed(2); let out=`Each person pays ${each} USDT privately.\n`;
 lines.forEach((a,i)=>{ out+=`${i+1}. ${a.slice(0,18)}… valid Pay Address: ${ready?sdk.isValidPayAddress(a):"SDK not ready"}\n`; });
 if(!lines.length) out+="Paste Pay Addresses to validate them with the real SDK.\n";
 out+="\nNext step in production: shield USDT via Permit2, then send shielded resources to each Pay Address. Sending needs Anoma backend/indexer access issued by Heliax — QuietSplit never fakes a completed payment.";
 $("out").textContent=out; };
