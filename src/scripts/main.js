// Optional JavaScript for interactive features
// This file is included in the development and build output

console.log('Shopify Liquid Test - Ready!');

// Example: Add interactivity if needed
document.addEventListener('DOMContentLoaded', () => {
  // Your interactive code here


	// Function to update the product quantity
	document.addEventListener("click", (e) => {
		const incBtn = e.target.closest("[data-qty-increase]");
		const decBtn = e.target.closest("[data-qty-decrease]");
		if (!incBtn && !decBtn) return;

		const wrapper = e.target.closest("section, article, .product, [data-product-card]");
		const input = wrapper.querySelector("[data-qty-input]");
		if (!input) return;

		const current = parseInt(input.value, 10) || 1;

		if (incBtn) input.value = current + 1;
		if (decBtn) input.value = Math.max(1, current - 1);
	});


	// Function to control the image slider
	document.addEventListener("click", (e) => {
		const dot = e.target.closest("[data-carousel-dot]");
		if (!dot) return;

		const card = dot.closest("[data-product-card]");
		if (!card) return;

		const track = card.querySelector("[data-carousel-track]");
		const dotsWrap = card.querySelector("[data-carousel-dots]");
		if (!track || !dotsWrap) return;

		const index = Number(dot.dataset.index || 0);

		// Move to next image
		track.style.transform = `translateX(-${index * 100}%)`;

		// Update dot aria-current
		const dots = dotsWrap.querySelectorAll("[data-carousel-dot]");
		dots.forEach((d, i) => {
			d.setAttribute("aria-current", i === index ? "true" : "false");
		});
	});


});
