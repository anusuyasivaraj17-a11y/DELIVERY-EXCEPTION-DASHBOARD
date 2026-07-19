// script.js

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("exception-form");
  const tableBody = document.querySelector("#exceptionsTable tbody");
  const filterType = document.getElementById("filterType");
  const filterStatus = document.getElementById("filterStatus");
  const searchInput = document.getElementById("searchInput");

  // 👉 Add Issue (Form Submit)
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const deliveryId = document.getElementById("deliveryId").value.trim();
    const customerName = document.getElementById("customerName").value.trim();
    const issueType = document.getElementById("issueType").value;
    const priority = document.querySelector("input[name='priority']:checked").value;
    const notes = document.getElementById("notes").value.trim();
    const timestamp = new Date().toLocaleString();

    if (!deliveryId || !customerName || !issueType || !priority) {
      alert("Please fill all required fields!");
      return;
    }

    const row = document.createElement("tr");
    if (priority === "High") row.classList.add("high-priority");

    row.innerHTML = `
      <td>${deliveryId}</td>
      <td>${customerName}</td>
      <td>${issueType}</td>
      <td>${priority}</td>
      <td class="status">Open</td>
      <td>${timestamp}</td>
      <td>
        <button class="resolve">Resolve</button>
        <button class="delete">Delete</button>
        ${notes ? `<span class="notes" title="${notes}">📝</span>` : ""}
      </td>
    `;
    tableBody.appendChild(row);
    updateCounters();
    form.reset();
  });

  // 👉 Resolve/Delete Actions
  tableBody.addEventListener("click", (e) => {
    if (e.target.classList.contains("resolve")) {
      const row = e.target.closest("tr");
      row.querySelector(".status").textContent = "Resolved";
      row.classList.add("resolved");
      e.target.disabled = true;
      updateCounters();
    }
    if (e.target.classList.contains("delete")) {
      if (confirm("Delete this issue?")) {
        e.target.closest("tr").remove();
        updateCounters();
      }
    }
  });

  // 👉 Filters
  function applyFilters() {
    const typeValue = filterType.value;
    const statusValue = filterStatus.value;
    Array.from(tableBody.rows).forEach(row => {
      const issueType = row.cells[2].textContent;
      const status = row.cells[4].textContent;
      const matchesType = (typeValue === "all" || issueType === typeValue);
      const matchesStatus = (statusValue === "all" || status === statusValue);
      row.style.display = (matchesType && matchesStatus) ? "" : "none";
    });
  }
  filterType.addEventListener("change", applyFilters);
  filterStatus.addEventListener("change", applyFilters);

  // 👉 Search Bar
  searchInput.addEventListener("keyup", () => {
    const query = searchInput.value.toLowerCase();
    Array.from(tableBody.rows).forEach(row => {
      const deliveryId = row.cells[0].textContent.toLowerCase();
      const customerName = row.cells[1].textContent.toLowerCase();
      row.style.display = (deliveryId.includes(query) || customerName.includes(query)) ? "" : "none";
    });
  });

  // 👉 Counters + Status Bar
  function updateCounters() {
    const rows = tableBody.querySelectorAll("tr");
    let total = rows.length, open = 0, resolved = 0;
    rows.forEach(row => {
      const status = row.querySelector(".status").textContent;
      if (status === "Open") open++;
      if (status === "Resolved") resolved++;
    });
    document.getElementById("totalCount").textContent = total;
    document.getElementById("openCount").textContent = open;
    document.getElementById("resolvedCount").textContent = resolved;

    const openPercent = total ? (open / total) * 100 : 0;
    const resolvedPercent = total ? (resolved / total) * 100 : 0;
    document.getElementById("openBar").style.width = openPercent + "%";
    document.getElementById("resolvedBar").style.width = resolvedPercent + "%";
  }
});
   