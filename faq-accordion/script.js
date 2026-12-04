const faqData = [
  {
    question: "Apa itu HTML?",
    answer:
      "HTML atau HyperText Markup Language menyediakan struktur dan makna konten pada sebuah halaman web.",
  },
  {
    question: "Apa itu CSS?",
    answer:
      "CSS atau Cascading Style Sheets mengatur tampilan HTML, termasuk tata letak, warna, jarak, dan tipografi.",
  },
  {
    question: "Apa itu JavaScript?",
    answer:
      "JavaScript adalah bahasa pemrograman yang menambahkan interaksi dan perilaku dinamis pada website.",
  },
  {
    question: "Bagaimana teknologi ini bekerja bersama?",
    answer:
      "HTML membuat struktur konten, CSS menentukan tampilannya, dan JavaScript menangani interaksi serta pembaruan dinamis.",
  },
];

const accordionContainer = document.getElementById("accordion");
const searchInput = document.getElementById("faq-search");
const toggleAllButton = document.getElementById("toggle-all");
const noResults = document.getElementById("no-results");

function generateAccordionItems(faqData) {
  faqData.forEach((item, index) => {
    const accordionItem = document.createElement("div");
    accordionItem.classList.add("accordion-item");

    const header = document.createElement("button");
    header.classList.add("accordion-header");
    header.type = "button";
    header.id = `faq-header-${index}`;
    header.setAttribute("aria-expanded", "false");
    header.setAttribute("aria-controls", `faq-content-${index}`);

    const question = document.createElement("span");
    question.textContent = item.question;

    const icon = document.createElement("span");
    icon.classList.add("accordion-icon");
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = "+";

    header.append(question, icon);

    const content = document.createElement("div");
    content.classList.add("accordion-content");
    content.id = `faq-content-${index}`;
    content.setAttribute("role", "region");
    content.setAttribute("aria-labelledby", header.id);
    content.setAttribute("aria-hidden", "true");

    const contentText = document.createElement("p");
    contentText.textContent = item.answer;

    content.appendChild(contentText);
    accordionItem.appendChild(header);
    accordionItem.appendChild(content);
    accordionContainer.appendChild(accordionItem);
  });
}

generateAccordionItems(faqData);

const accordionHeaders = document.querySelectorAll(".accordion-header");

function setItemState(header, open) {
  const accordionContent = header.nextElementSibling;
  header.classList.toggle("active", open);
  header.parentElement.classList.toggle("open", open);
  header.setAttribute("aria-expanded", String(open));
  accordionContent.setAttribute("aria-hidden", String(!open));
  accordionContent.style.maxHeight = open ? `${accordionContent.scrollHeight}px` : "0";
}

accordionHeaders.forEach((header) => {
  header.addEventListener("click", () => {
    setItemState(header, !header.classList.contains("active"));
    toggleAllButton.textContent = [...accordionHeaders].every(
      (itemHeader) => itemHeader.classList.contains("active")
    )
      ? "Tutup semua"
      : "Buka semua";
  });
});

searchInput.addEventListener("input", (event) => {
  const keyword = event.target.value.trim().toLowerCase();
  let visibleCount = 0;

  faqData.forEach((item, index) => {
    const itemElement = accordionHeaders[index].parentElement;
    const matches = `${item.question} ${item.answer}`.toLowerCase().includes(keyword);
    itemElement.hidden = !matches;
    if (matches) visibleCount += 1;
  });

  noResults.hidden = visibleCount !== 0;
});

toggleAllButton.addEventListener("click", () => {
  const visibleHeaders = [...accordionHeaders].filter(
    (header) => !header.parentElement.hidden
  );
  const shouldOpen = visibleHeaders.some(
    (header) => !header.classList.contains("active")
  );

  visibleHeaders.forEach((header) => setItemState(header, shouldOpen));
  toggleAllButton.textContent = shouldOpen ? "Tutup semua" : "Buka semua";
});
