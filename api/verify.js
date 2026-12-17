const {bech32Address,validTxid,sats,analyzeTransaction}=require('../public/core.js');
// One fixed testnet endpoint; never accept upstream URLs or keys from client.
module.exports=async function(req,res){
  res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');
  const reply=(code,data)=>res.status(code).json(data);
  if(req.method!=='POST'){res.setHeader('Allow','POST');return reply(405,{error:'Use POST.'});}
  try{
    if(!String(req.headers['content-type']||'').startsWith('application/json'))return reply(415,{error:'JSON required.'});
    if(Number(req.headers['content-length']||0)>2048)return reply(413,{error:'Request too large.'});
    let b=req.body;if(typeof b==='string'){if(b.length>2048)return reply(413,{error:'Request too large.'});b=JSON.parse(b);}
    if(!b||typeof b!=='object'||Array.isArray(b)||Object.keys(b).some(k=>!['txid','address','amountSats'].includes(k)))return reply(400,{error:'Invalid request.'});
    if(!validTxid(b.txid)||!bech32Address(b.address))return reply(400,{error:'Enter a valid transaction ID and lowercase checksummed tb1 address.'});
    let amount;try{amount=sats(b.amountSats)}catch(e){return reply(400,{error:e.message});}
    const upstream=await fetch('https://mempool.space/signet/api/tx/'+b.txid.toLowerCase(),{signal:AbortSignal.timeout(7500),redirect:'error',headers:{Accept:'application/json'}});
    if(upstream.status===404)return reply(404,{error:'Transaction not found on Bitcoin Signet.'});
    if(!upstream.ok)return reply(502,{error:'Signet explorer is unavailable.'});
    const raw=await upstream.text();if(raw.length>2000000)return reply(502,{error:'Explorer response too large.'});
    const tx=JSON.parse(raw);if(tx.txid!==b.txid.toLowerCase())return reply(502,{error:'Explorer returned a different transaction.'});
    return reply(200,analyzeTransaction(tx,b.address,amount));
  }catch(e){return reply(502,{error:'Unable to verify through the Signet explorer. Please retry later.'});}
};
