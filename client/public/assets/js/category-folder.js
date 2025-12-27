function togglePanel() {
	const sidePanel = document.getElementById("after-grid-text-sidePanel");
	const overlay = document.getElementById("after-grid-text-overlay");
	const isOpen = sidePanel.classList.contains("open");
	sidePanel.classList.toggle("open", !isOpen);
	overlay.classList.toggle("visible", !isOpen);
}

function closePanel() {
	document.getElementById("after-grid-text-sidePanel").classList.remove("open");
	document
		.getElementById("after-grid-text-overlay")
		.classList.remove("visible");
}

function nextImage(element) {
	const images = element.querySelectorAll("#propertiesGrid img");
	const totalImages = images.length;
	let currentIndex = [...images].findIndex(
		(img) => img.style.display !== "none"
	);

	images[currentIndex].style.display = "none";
	currentIndex = (currentIndex + 1) % totalImages;
	images[currentIndex].style.display = "block";
}
// Handle search input and update URL query parameter
function handleCategorySearch() {
	const searchInput = document.getElementById("categorySearch").value.trim();
	const url = new URL(window.location.href);
	if (searchInput) {
		url.searchParams.set("q", searchInput);
	} else {
		url.searchParams.delete("q");
	}
	window.history.replaceState({}, "", url);

	filterProperties(searchInput);
}

function filterProperties(searchQuery = "") {
	const propertyCards = document.querySelectorAll(".new-property-card");
	const noResultsCard = document.querySelector(".no-results-card");
	let visibleCount = 0;

	propertyCards.forEach((card) => {
		const title = card.getAttribute("data-title")?.toLowerCase() || "";
		const rera = card.getAttribute("data-rera")?.toLowerCase() || "";
		const location = card.getAttribute("data-location")?.toLowerCase() || "";
		const type = card.getAttribute("data-type")?.toLowerCase() || "";
		const typeDetail =
			card.getAttribute("data-typedetail")?.toLowerCase() || "";

		const combinedData = `${title} ${rera} ${location} ${type} ${typeDetail}`;

		if (combinedData.includes(searchQuery.toLowerCase())) {
			card.style.display = "grid";
			visibleCount++;
		} else {
			card.style.display = "none";
		}
	});

	// Show/hide no results card
	if (noResultsCard) {
		noResultsCard.style.display = visibleCount === 0 ? "block" : "none";
	}
}
// Reset search input and display all properties
function resetSearch() {
	const searchInput = document.getElementById("categorySearch");
	searchInput.value = "";
	const url = new URL(window.location.href);
	url.searchParams.delete("q");
	window.history.replaceState({}, "", url);

	filterProperties(); // Reset filtering
}

// Auto-filter properties on page load based on the URL
document.addEventListener("DOMContentLoaded", () => {
	const urlParams = new URLSearchParams(window.location.search);
	const searchQuery = urlParams.get("q") || "";
	document.getElementById("categorySearch").value = searchQuery;
	filterProperties(searchQuery);

	// Call resetSearch on window load
	if (!searchQuery) {
		resetSearch();
	}
});

// Ensure resetSearch runs on window load
window.onload = () => {
	resetSearch();
};
