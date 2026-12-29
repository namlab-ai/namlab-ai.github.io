---
title: Contact
nav:
  order: 5
  tooltip: Email, address, and location
---

# {% include icon.html icon="fa-regular fa-envelope" %}Contact

We welcome inquiries from prospective students, collaborators, and industry partners. Please feel free to contact us by email.

<div class="contact">
<div>
  <div class="contact-block">
    <h2>Email &amp; phone</h2>
    <p class="contact-big"><a href="mailto:namly@tmu.ac.jp">namly@tmu.ac.jp</a></p>
    <p class="contact-big"><a href="tel:+81426771111">+81-42-677-1111</a> <span>(ext. 4442)</span></p>
  </div>
  <div class="contact-block">
    <h2>Postal address</h2>
    <address>
      NamLab<br>
      Graduate School of Urban Environmental Sciences<br>
      Tokyo Metropolitan University<br>
      Building 9, Room 432<br>
      1-1 Minami-Osawa, Hachioji<br>
      Tokyo 192-0397, Japan
    </address>
  </div>
</div>
<div class="contact-block" id="access">
  <h2>Office &amp; directions</h2>
  <p><strong>Building 9, Room 432</strong>, Minami-Osawa Campus</p>
  <div class="contact-map" id="contact-map" role="region" aria-label="Map showing Building 9, Minami-Osawa Campus, Tokyo Metropolitan University"></div>
  <p>10-minute walk from Minami-Osawa Station (Keio Sagamihara Line)</p>
  <p>Please contact us by email at least one day in advance before visiting.</p>
  <p><a href="https://www.google.com/maps/search/?api=1&amp;query=東京都立大学+南大沢キャンパス+9号館">Open in Google Maps</a></p>
</div>
<div class="contact-block contact-full">
  <h2>Lab &amp; PI profiles</h2>
  <ul class="contact-links">
      <li><a href="https://namtuanly.github.io/">Nam Tuan Ly’s homepage</a></li>
      <li><a href="https://scholar.google.com/citations?user=4n6BDKIAAAAJ">Google Scholar</a></li>
      <li><a href="https://researchmap.jp/namly?lang=en">researchmap</a></li>
      <li><a href="https://orcid.org/0000-0002-0856-3196">ORCID</a></li>
      <li><a href="https://www.researchgate.net/profile/Nam-Ly-12">ResearchGate</a></li>
      <li><a href="https://github.com/namlab-ai">GitHub</a></li>
  </ul>
</div>
</div>

<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/maplibre-gl@6.23.1/dist/maplibre-gl.css">
<script type="module">
  // OpenStreetMap map with English labels only (Google Maps always adds Japanese ones in Japan)
  import * as maplibregl from "https://cdn.jsdelivr.net/npm/maplibre-gl@6.23.1/dist/maplibre-gl.mjs";
  const office = [139.382217, 35.620386];
  const map = new maplibregl.Map({
    container: "contact-map",
    style: "https://tiles.openfreemap.org/styles/liberty",
    center: office,
    zoom: 15.3,
    cooperativeGestures: true,
    pitchWithRotate: false,
    dragRotate: false,
  });
  map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "bottom-right");
  map.on("style.load", () => {
    for (const layer of map.getStyle().layers) {
      const text = layer.type === "symbol" && layer.layout && layer.layout["text-field"];
      if (text && JSON.stringify(text).includes("name"))
        map.setLayoutProperty(layer.id, "text-field", ["coalesce", ["get", "name:en"], ["get", "name_en"], ["get", "name:latin"], ""]);
    }
  });
  const popup = new maplibregl.Popup({ closeButton: false, closeOnClick: false, offset: 38, maxWidth: "260px" })
    .setHTML("<strong>Building 9</strong><br>Tokyo Metropolitan University");
  new maplibregl.Marker({ color: "#d93025" }).setLngLat(office).setPopup(popup).addTo(map).togglePopup();
</script>
