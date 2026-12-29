// English-only map of the office (OpenStreetMap data).
// Google Maps always adds Japanese labels in Japan, even with hl=en.
// If the map cannot run in a browser, Google Maps is shown instead.
import * as maplibregl from "./maplibre-gl.mjs";

const box = document.getElementById("contact-map");
const office = [139.382217, 35.620386];

const useGoogleMaps = () => {
  const frame = document.createElement("iframe");
  frame.className = "contact-map";
  frame.title = "Office location on Google Maps";
  frame.src = `https://maps.google.com/maps?q=${office[1]},${office[0]}&z=16&hl=en&output=embed`;
  box.replaceWith(frame);
};

try {
  const map = new maplibregl.Map({
    container: box,
    style: "https://tiles.openfreemap.org/styles/liberty",
    center: office,
    zoom: 15.3,
    cooperativeGestures: true,
    dragRotate: false,
    pitchWithRotate: false,
  });
  map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "bottom-right");

  // keep English names only
  map.on("style.load", () => {
    for (const layer of map.getStyle().layers) {
      const text = layer.type === "symbol" && layer.layout?.["text-field"];
      if (text && JSON.stringify(text).includes("name"))
        map.setLayoutProperty(layer.id, "text-field", ["coalesce", ["get", "name:en"], ["get", "name_en"], ["get", "name:latin"], ""]);
    }
  });

  const label = new maplibregl.Popup({ closeButton: false, closeOnClick: false, focusAfterOpen: false, offset: 38 })
    .setHTML("<strong>Building 9</strong><br>Tokyo Metropolitan University");
  new maplibregl.Marker({ color: "#d93025" }).setLngLat(office).setPopup(label).addTo(map).togglePopup();
} catch (error) {
  console.warn(error);
  useGoogleMaps();
}
