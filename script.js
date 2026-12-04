document.addEventListener("click", (event) => {
	const toggle = event.target.closest(
		'[data-menu-toggle], .menu-toggle, #menu-toggle'
	);

	if (!toggle) return;

	const targetSelector =
		toggle.getAttribute("aria-controls") ||
		toggle.dataset.target ||
		"#menu";
	const menu = document.querySelector(targetSelector);

	if (!menu) return;

	const isOpen = toggle.getAttribute("aria-expanded") !== "true";
	toggle.setAttribute("aria-expanded", String(isOpen));
	menu.classList.toggle("is-open", isOpen);
	menu.setAttribute("aria-hidden", String(!isOpen));
});

document.addEventListener("keydown", (event) => {
	if (event.key !== "Escape") return;

	const toggle = document.querySelector(
		'[data-menu-toggle][aria-expanded="true"], .menu-toggle[aria-expanded="true"], #menu-toggle[aria-expanded="true"]'
	);

	if (!toggle) return;

	const targetSelector =
		toggle.getAttribute("aria-controls") ||
		toggle.dataset.target ||
		"#menu";
	const menu = document.querySelector(targetSelector);

	toggle.setAttribute("aria-expanded", "false");
	if (menu) {
		menu.classList.remove("is-open");
		menu.setAttribute("aria-hidden", "true");
	}
});

function filterProjects(category) {
	document.querySelectorAll(".project").forEach((project) => {
		const matches = category === "all" || project.dataset.category === category;
		project.hidden = !matches;
	});
}

function initializeContactForm() {
	let form = document.querySelector("#contact-form, [data-contact-form]");

	if (!form) {
		const section = document.createElement("section");
		section.id = "contact";

		const heading = document.createElement("h2");
		heading.textContent = "Contactez-nous";
		section.append(heading);

		form = document.createElement("form");
		form.id = "contact-form";
		form.noValidate = false;

		[
			{ name: "name", label: "Nom", type: "text", required: true },
			{ name: "email", label: "Adresse e-mail", type: "email", required: true },
		].forEach(({ name, label, type, required }) => {
			const fieldLabel = document.createElement("label");
			fieldLabel.htmlFor = `contact-${name}`;
			fieldLabel.textContent = label;

			const input = document.createElement("input");
			input.id = `contact-${name}`;
			input.name = name;
			input.type = type;
			input.required = required;
			form.append(fieldLabel, input);
		});

		const messageLabel = document.createElement("label");
		messageLabel.htmlFor = "contact-message";
		messageLabel.textContent = "Message";

		const message = document.createElement("textarea");
		message.id = "contact-message";
		message.name = "message";
		message.required = true;
		message.rows = 5;
		form.append(messageLabel, message);

		const submit = document.createElement("button");
		submit.type = "submit";
		submit.textContent = "Envoyer";
		form.append(submit);
		section.append(form);
		(document.querySelector("main") || document.body).append(section);
	}

	let feedback = form.querySelector("[data-contact-feedback]");
	if (!feedback) {
		feedback = document.createElement("p");
		feedback.dataset.contactFeedback = "";
		feedback.setAttribute("role", "status");
		feedback.setAttribute("aria-live", "polite");
		form.append(feedback);
	}

	form.addEventListener("submit", (event) => {
		event.preventDefault();
		if (!form.reportValidity()) return;

		feedback.textContent =
			"Merci ! Votre message est prêt. L’envoi nécessite la configuration d’un service de traitement.";
	});
}

if (document.readyState === "loading") {
	document.addEventListener("DOMContentLoaded", initializeContactForm, { once: true });
} else {
	initializeContactForm();
}
