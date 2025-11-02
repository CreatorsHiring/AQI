// Create a map centered on India
const map = L.map("map").setView([22.9734, 78.6569], 5); // Center coordinates of India

// Add OpenStreetMap tiles
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 10,
  attribution: "© OpenStreetMap contributors"
}).addTo(map);

fetch("india_states.geojson")
  .then(response => response.json())
  .then(data => {
    L.geoJSON(data, {
      style: {
        color: "#004080",
        weight: 1,
        fillColor: "#80c1ff",
        fillOpacity: 0.6
      },
      onEachFeature: (feature, layer) => {
        const stateName = feature.properties.ST_NM;

        // Tooltip on hover
        layer.bindTooltip(stateName, { permanent: false, direction: "top" });

        // Click event
        layer.on("click", () => {
          window.location.href = `state.html?name=${encodeURIComponent(stateName)}`;
        });

        // Change color on hover
        layer.on("mouseover", function () {
          this.setStyle({ fillColor: "#0055ff" });
        });
        layer.on("mouseout", function () {
          this.setStyle({ fillColor: "#80c1ff" });
        });
      }
    }).addTo(map);
  });

  

const indiaMap = document.getElementById("indiaMap");
const tooltip = document.getElementById("tooltip");

indiaMap.addEventListener("load", () => {
  const svgDoc = indiaMap.contentDocument; // Access SVG DOM
  const states = svgDoc.querySelectorAll("path"); // All states in SVG

  states.forEach((state) => {
    // Use 'name' or 'id' attribute for tooltip label
    const stateName = state.getAttribute("name") || state.id || "Unknown State";

    // Show tooltip on hover
    state.style.transition = "fill 0.3s";
    state.addEventListener("mousemove", (e) => {
      tooltip.style.display = "block";
      tooltip.textContent = stateName;

      tooltip.style.left = e.pageX + 15 + "px";
      tooltip.style.top = e.pageY + 15 + "px";

      // Optional: highlight hovered state
      state.style.fill = "#0078d7";
      
    });

    // Hide tooltip on mouse leave
    state.addEventListener("mouseleave", () => {
      tooltip.style.display = "none";
      state.style.fill = "";
      state.style.opacity = "1";
    });

    // Click event: open detailed page for that state
    state.addEventListener("click", () => {
      window.location.href = `state.html?name=${encodeURIComponent(stateName)}`;
    });
  });
});

/*
document.getElementById("indiaMap").addEventListener("load", function () {
  const svgDoc = this.contentDocument;
  const states = svgDoc.querySelectorAll("path");

  states.forEach((state) => {
    const name = state.getAttribute("title") || state.getAttribute("name");
    if (!name) return;

    state.style.transition = "fill 0.3s";
    state.addEventListener("mouseover", () => {
      state.style.fill = "#00BFFF";
    });
    state.addEventListener("mouseout", () => {
      state.style.fill = "";
    });
    state.addEventListener("click", () => {
      const stateName = name.toLowerCase().replace(/\s+/g, "_");
      window.location.href = `state_${stateName}.html`;
    });
  });
});
*/