// Subnet adapter seams. DEMO by default. Live only with operator's own keys, never shipped here.
// Env names for live mode: CHUTES_API_KEY, DESEARCH_API_KEY (operator supplied, optional).
export async function callSubnet(name,payload,mode='demo'){
 if(mode!=='live') return {subnet:name,mode:'DEMO',label:'Sample data — not a live subnet call',echo:payload};
 throw new Error('Live mode: wire operator key for '+name+' here; no keys/spend in this repo.');}
