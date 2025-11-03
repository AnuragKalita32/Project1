// script.js (map + load JSON + clustering)
const map = L.map('monasteryMap').setView([27.5, 88.5], 8);

// OpenStreetMap layer
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Create a marker cluster group
const markers = L.markerClusterGroup();

// Utility to create popup HTML for a monastery entry
function createPopupHTML(m) {
  const desc = m.description ? `<p>${m.description}</p>` : '';
  const link = m.link ? `<p><a href="${m.link}" target="_blank">More info</a></p>` : '';
  return `<strong>${m.name}</strong><br>${m.location_text || ''}${desc}${link}`;
}

// Load monasteries.json (assumes located next to index.html or served)
fetch('monasteries.json')
  .then(res => {
    if (!res.ok) throw new Error('monasteries.json not found — make sure to host it.');
    return res.json();
  })
  .then(data => {
    data.forEach(m => {
      if (!m.lat || !m.lng) return; // skip if missing coords
      const marker = L.marker([m.lat, m.lng]);
      marker.bindPopup(createPopupHTML(m));
      markers.addLayer(marker);
    });
    map.addLayer(markers);
    // Fit map to markers bounds (safe check)
    if (markers.getLayers().length) {
      map.fitBounds(markers.getBounds(), { padding: [50, 50] });
    }
  })
  .catch(err => {
    console.error('Error loading monasteries.json', err);
  });
// Manuscript Modal Logic
var modal = document.getElementById("archiveModal");
var modalImg = document.getElementById("modalImg");
var captionText = document.getElementById("modalCaption");
var span = document.getElementsByClassName("close")[0];

document.querySelectorAll(".archive-card").forEach(card => {
  card.addEventListener("click", () => {
    modal.style.display = "block";
    modalImg.src = card.querySelector("img").src;
    captionText.innerHTML = "<b>" + card.querySelector("h4").innerText + "</b><br>" +
                            card.querySelector("p").innerText;
  });
});

span.onclick = function() {
  modal.style.display = "none";
}

// Search + Filter Logic
const searchBar = document.getElementById("searchBar");
const filterType = document.getElementById("filterType");

function filterArchives() {
  let searchText = searchBar.value.toLowerCase();
  let filterValue = filterType.value;

  document.querySelectorAll(".archive-card").forEach(card => {
    let title = card.querySelector("h4").innerText.toLowerCase();
    let type = card.getAttribute("data-type");

    if ((title.includes(searchText)) &&
        (filterValue === "all" || filterValue === type)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

searchBar.addEventListener("input", filterArchives);
filterType.addEventListener("change", filterArchives);
// Single Window Cultural Calendar Slideshow
const slides = document.querySelectorAll(".calendar-slideshow .slide");
const captions = [
  { title: "Losar Festival", desc: "2nd March 2025 – Rumtek Monastery" },
  { title: "Losar Festival", desc: "2nd March 2025 – Rumtek Monastery" },
  { title: "Saga Dawa", desc: "22nd May 2025 – Tashiding Monastery" },
  { title: "Saga Dawa", desc: "22nd May 2025 – Tashiding Monastery" },
  { title: "Pang Lhabsol", desc: "15th September 2025 – Various Monasteries" },
  { title: "Pang Lhabsol", desc: "15th September 2025 – Various Monasteries" }
];

let slideIndex = 0;
const slideCaption = document.getElementById("slideCaption");

function showSlide() {
  slides.forEach(s => s.classList.remove("active"));
  slides[slideIndex].classList.add("active");

  slideCaption.innerHTML = `<h3>${captions[slideIndex].title}</h3>
                            <p>${captions[slideIndex].desc}</p>`;

  slideIndex = (slideIndex + 1) % slides.length;
}

// Start slideshow
showSlide();
setInterval(showSlide, 3000); 

