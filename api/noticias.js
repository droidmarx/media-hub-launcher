export default async function handler(req,res){
 try{
  const r=await fetch('https://feeds.bbci.co.uk/portuguese/rss.xml',{headers:{'User-Agent':'Mozilla/5.0 MediaHub'}});
  const xml=await r.text();
  const dec=s=>(s||'').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1').replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").trim();
  const items=[...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0,18).map(m=>{const b=m[1];const g=t=>{const x=b.match(new RegExp('<'+t+'[^>]*>([\\s\\S]*?)</'+t+'>'));return x?dec(x[1]):''};const img=b.match(/<media:thumbnail[^>]+url="([^"]+)"/);return{title:g('title'),description:g('description'),link:g('link'),date:g('pubDate')?new Date(g('pubDate')).toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo'}):'',image:img?img[1]:''}});
  res.setHeader('Cache-Control','s-maxage=600, stale-while-revalidate=1200');
  res.status(200).json({items});
 }catch(e){res.status(502).json({items:[],error:'feed indisponivel'})}
}
