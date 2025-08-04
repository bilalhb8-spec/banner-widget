<!-- EMBED THIS on the DUDA page -->
<div id="banner-widget"></div>
<script>
  (function(){
    // your site-ID lets you scope to the right config
    const siteId = "MY_DUDA_SITE_123";
    const API = "https://api.mycompany.com/banners?site=" + siteId;

    function render(banner) {
      const container = document.getElementById("banner-widget");
      container.innerHTML = ""; // clear
      const div = document.createElement("div");
      div.style.width  = banner.width  + "px";
      div.style.height = banner.height + "px";
      div.style.background = banner.bgType === "color"
        ? banner.backgroundColor
        : `url(${banner.backgroundImage}) center/cover no-repeat`;
      div.style.position = "relative";

      // header
      const h1 = document.createElement("h1");
      h1.innerText = banner.headerText;
      h1.style.color = banner.textColor;
      h1.style.margin = 0;
      h1.style.padding = "0.5em";
      div.appendChild(h1);

      // subheader
      if (banner.subHeaderText) {
        const h2 = document.createElement("h2");
        h2.innerText = banner.subHeaderText;
        h2.style.color = banner.textColor;
        h2.style.margin = 0;
        h2.style.padding = "0.25em 0.5em";
        div.appendChild(h2);
      }

      // CTA button
      if (banner.ctaText) {
        const a = document.createElement("a");
        a.href = banner.ctaLink;
        a.innerText = banner.ctaText;
        Object.assign(a.style, {
          display: "inline-block",
          position: "absolute",
          bottom: "0.5em",
          left: "50%",
          transform: "translateX(-50%)",
          background: banner.ctaBgColor,
          color: banner.ctaTextColor,
          padding: "0.5em 1em",
          borderRadius: "4px",
          textDecoration: "none"
        });
        div.appendChild(a);
      }

      container.appendChild(div);
    }

    async function loadAndShow() {
      try {
        const res = await fetch(API);
        const banners = await res.json();
        const now = Date.now();
        // find the first banner whose start ≤ now ≤ end
        const live = banners.find(b => now >= new Date(b.start).valueOf()
                                   && now <= new Date(b.end).valueOf());
        if (live) render(live);
      } catch (e) {
        console.error("Banner load error:", e);
      }
    }

    // initial
    loadAndShow();
    // re-check every minute in case schedule changes
    setInterval(loadAndShow, 60_000);
  })();
</script>


interface Banner {
  id: string;              // uuid or timestamp
  site: string;            // your Duda site ID
  name: string;
  bgType: "image"|"color";
  backgroundImage?: string;
  backgroundColor?: string;
  width: number;
  height: number;
  headerText: string;
  subHeaderText?: string;
  textColor: string;
  ctaText?: string;
  ctaLink?: string;
  ctaBgColor?: string;
  ctaTextColor?: string;
  start: string;           // ISO datetime
  end:   string;           // ISO datetime
}
