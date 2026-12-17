// Busca de vídeos do YouTube para o portal do Media Hub.
// Lê a página pública de resultados e devolve JSON limpo (sem CORS).
module.exports = async (req, res) => {
  const q = (req.query.q || "").toString().slice(0, 120).trim();
  const termo = q || "vídeos em alta brasil hoje";
  const url = "https://www.youtube.com/results?search_query=" +
    encodeURIComponent(termo) + "&hl=pt&gl=BR&sp=EgIQAQ%253D%253D";
  try {
    const r = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (SMART-TV; Linux; Tizen 6.0) AppleWebKit/538.1",
        "Accept-Language": "pt-BR,pt;q=0.9"
      }
    });
    const html = await r.text();
    const m = html.match(/var ytInitialData = (\{.*?\});<\/script>/s);
    if (!m) throw new Error("sem dados");
    const data = JSON.parse(m[1]);
    const videos = [];
    const seen = new Set();
    (function walk(o) {
      if (!o || typeof o !== "object" || videos.length >= 40) return;
      if (o.videoRenderer && o.videoRenderer.videoId) {
        const v = o.videoRenderer;
        if (!seen.has(v.videoId)) {
          seen.add(v.videoId);
          const titulo = (v.title && v.title.runs && v.title.runs.map(x => x.text).join("")) || "";
          const canal = (v.ownerText && v.ownerText.runs && v.ownerText.runs[0].text) || "";
          const dur = (v.lengthText && v.lengthText.simpleText) || "";
          const views = (v.viewCountText && (v.viewCountText.simpleText ||
            (v.viewCountText.runs || []).map(x => x.text).join(""))) || "";
          if (titulo) videos.push({ id: v.videoId, titulo, canal, dur, views });
        }
      }
      for (const k in o) walk(o[k]);
    })(data);
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Cache-Control", "s-maxage=600, stale-while-revalidate=3600");
    res.status(200).json({ termo, videos });
  } catch (e) {
    res.status(502).json({ erro: "busca indisponível", videos: [] });
  }
};
