// Dışa aktarılan sürümde Claude desteği: yalnızca ölçüm sayıları gönderilir
window.claude={use:async n=>{const k=document.getElementById('key').value.trim();if(n!=='sample'||!k)return null;
return{json:async prompt=>{const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'content-type':'application/json','x-api-key':k,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify({model:'claude-sonnet-5-6',max_tokens:4000,messages:[{role:'user',content:prompt}]})});
if(!r.ok)throw{code:r.status==429?'rate_limited':'api'};const t=(await r.json()).content.map(c=>c.text||'').join('');return JSON.parse(t.slice(t.indexOf('{'),t.lastIndexOf('}')+1))}}}};
