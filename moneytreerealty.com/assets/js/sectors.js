// faq toggle logic

document.addEventListener("DOMContentLoaded", function () {
	const faqs = document.querySelectorAll(".faq");

	faqs.forEach((faq) => {
		faq.addEventListener("click", function () {
			const answer = faq.querySelector(".answer");
			const arrow = faq.querySelector(".arrow");

			if (answer.style.display === "block") {
				answer.style.display = "none";
				arrow.classList.remove("expanded");
				arrow.classList.add("collapsed");
			} else {
				answer.style.display = "block";
				arrow.classList.remove("collapsed");
				arrow.classList.add("expanded");
			}
		});
	});
});

$(document).ready(function () {
	$("#contactFormComponent1").on("submit", function (e) {
		e.preventDefault(); // Prevent default form submission

		const formData = $(this).serialize(); // Serialize form data
		const $submitButton = $(this).find('button[type="submit"]'); // Find the submit button
		const originalText = $submitButton.text(); // Store the original button text

		// Change button text to "Submitting" and disable it
		$submitButton.text("Submitting").prop("disabled", true);

		// Dynamically construct the URL from the root
		const baseURL = window.location.origin + "/"; // Adjust '/Mtcodelive/' based on your root folder
		const url = baseURL + "/request-callback-form-process.php";

		$.ajax({
			url: url, // Use dynamically constructed URL
			type: "POST",
			data: formData,
			success: function (response) {
				console.log("Success Response:", response);

				// Clear the form fields
				$("#contactFormComponent1")[0].reset();

				// Show the success message
				$("#successMessage").fadeIn();

				// Hide the success message after 5 seconds
				setTimeout(() => {
					$("#successMessage").fadeOut();
				}, 5000);
			},
			error: function (xhr) {
				console.error("Error Response:", xhr.statusText);
				alert("An error occurred. Please try again.");
			},
			complete: function () {
				// Revert button text and enable it after request completes (success or error)
				$submitButton.text(originalText).prop("disabled", false);
			},
		});
	});
});

document.addEventListener("DOMContentLoaded", function () {
	new Swiper(".property-swiper-container", {
		slidesPerView: 1,

		loop: true,
		navigation: {
			nextEl: ".property-carousel-next",
			prevEl: ".property-carousel-prev",
		},
		autoplay: {
			delay: 4000,
			disableOnInteraction: false,
		},
	});
});
document.addEventListener("DOMContentLoaded", function () {
	new Swiper(".celeb-homes-swiper-container", {
		slidesPerView: 1,

		loop: true,
		navigation: {
			nextEl: ".celeb-homes-carousel-next",
			prevEl: ".celeb-homes-carousel-prev",
		},
		autoplay: {
			delay: 4000,
			disableOnInteraction: false,
		},
	});
});

document.getElementById("toggleButton").addEventListener("click", function () {
	var contentDiv = document.querySelector(".tableOfContent .content");
	contentDiv.classList.toggle("open");
});
