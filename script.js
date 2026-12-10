// Dynamic year
    document.getElementById("year").textContent = new Date().getFullYear();

    // Mobile nav toggle
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    // Project inspection modal
    const projectData = {
      event: {
        kicker: "01 · ACADEMIC WEB PROJECT",
        title: "Student Event Management Platform",
        summary: "Built as a student project to organize campus announcements and event sign-ups in a single clean interface.",
        highlights: [
          "Structured clear card layouts for upcoming school events and schedules",
          "Focused on readability, quick scanning, and mobile responsiveness",
          "Practiced component organization using React and Vite"
        ]
      },
      water: {
        kicker: "02 · UI / SYSTEM WIREFRAME",
        title: "Water Refilling Order & Delivery Log",
        summary: "Designed screens and user flows to help track refill orders and delivery progress more systematically.",
        highlights: [
          "Mapped out order entry, status updates, and delivery log views",
          "Prioritized clear labels and minimal steps for everyday operators",
          "Strengthened practical UI hierarchy and workflow planning"
        ]
      },
      pizza: {
        kicker: "03 · LOW-FI PROTOTYPE",
        title: "Pizza Ordering Interface Concept",
        summary: "Created a low-fidelity interface concept exploring how customers browse items and place an order smoothly.",
        highlights: [
          "Grouped menu categories and customization options cleanly",
          "Highlighted primary call-to-action buttons without visual noise",
          "Tested basic user journey from selection to order summary"
        ]
      }
    };

    const modal = document.getElementById("projectModal");
    const modalKicker = document.getElementById("modalKicker");
    const modalTitle = document.getElementById("modalTitle");
    const modalSummary = document.getElementById("modalSummary");
    const modalHighlights = document.getElementById("modalHighlights");
    const modalClose = document.getElementById("modalClose");
    const modalDone = document.getElementById("modalDone");

    document.querySelectorAll(".inspect-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-project");
        const item = projectData[key];
        if (!item) return;

        modalKicker.textContent = item.kicker;
        modalTitle.textContent = item.title;
        modalSummary.textContent = item.summary;
        modalHighlights.innerHTML = item.highlights.map((h) => `<li>${h}</li>`).join("");
        modal.classList.add("open");
      });
    });

    function closeModal() {
      modal.classList.remove("open");
    }

    modalClose.addEventListener("click", closeModal);
    modalDone.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) {
        closeModal();
      }
    });
  
