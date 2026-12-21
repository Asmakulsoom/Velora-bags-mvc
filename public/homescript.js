document.addEventListener("DOMContentLoaded", function () {
  const toggleBtn = document.getElementById("toggleAddBagBtn");
  const cancelBtn = document.getElementById("cancelAddBagBtn");
  const formContainer = document.getElementById("addBagFormContainer");
  const homeBagForm = document.getElementById("homeBagForm");
  const homeBagsGrid = document.getElementById("homeBagsGrid");

  const existingHomeCards = homeBagsGrid ? homeBagsGrid.innerHTML : "";

  function toggleForm() {
    if (formContainer) formContainer.classList.toggle("hidden");
  }

  if (toggleBtn) toggleBtn.addEventListener("click", toggleForm);
  if (cancelBtn) cancelBtn.addEventListener("click", toggleForm);

  // 1. CREATE (POST): Save new bag to MongoDB
  if (homeBagForm) {
    homeBagForm.addEventListener("submit", async function (e) {
      e.preventDefault();

      const name = document.getElementById("homeBagName").value.trim();
      const price = Number(document.getElementById("homeBagPrice").value);
      const description = document.getElementById("homeBagDesc").value.trim();
      const image = document.getElementById("homeBagImage").value.trim();

      try {
        const res = await fetch("/api/bags", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            price,
            description,
            ...(image && { image }),
          }),
        });

        const data = await res.json();
        if (res.ok) {
          alert("Saved to MongoDB! Loading updated collection...");
          homeBagForm.reset();
          if (formContainer) formContainer.classList.add("hidden");
          await loadHomeBags();
        } else {
          alert("Error: " + (data.message || "Failed to save bag"));
        }
      } catch (err) {
        alert("Server connection error: " + err.message);
      }
    });
  }

  // 2. READ (GET): Load bags from MongoDB and display in Featured Collection
  window.loadHomeBags = async function () {
    if (!homeBagsGrid) return;

    const res = await fetch("/api/bags");
    const dbBags = await res.json();

    const fallbackImg = "https://unsplash.com";

    const dbCardsHTML = dbBags
      .map(
        (bag) => `
        <div class="border border-gray-200 rounded p-3 bg-white flex flex-col justify-between shadow-sm">
          <div>
            <img src="${bag.image || fallbackImg}"
                 onerror="this.src='${fallbackImg}'"
                 alt="${bag.name}"
                 class="w-full h-64 object-cover mb-3 bg-gray-100" />
            <h4 class="text-xs font-bold text-gray-900 leading-snug">${bag.name}</h4>
            <p class="text-xs text-gray-600 leading-snug mt-0.5 mb-2">${bag.description || ""}</p>
            <p class="text-sm font-bold text-gray-900">Rs. ${Number(bag.price || 0).toLocaleString()}</p>
          </div>
          <div class="flex gap-2 mt-3 pt-2 border-t border-gray-100">
            <button type="button" onclick="editHomeBag('${bag._id}', '${bag.name.replace(/'/g, "\\'")}', '${(bag.description || "").replace(/'/g, "\\'")}', ${bag.price || 0}, '${(bag.image || "").replace(/'/g, "\\'")}')"
              class="flex-1 bg-[#1b3c1e] text-white py-1.5 rounded text-[11px] font-medium hover:bg-[#142d16] transition cursor-pointer">
              Edit
            </button>
            <button type="button" onclick="deleteHomeBag('${bag._id}')"
              class="flex-1 border border-[#1b3c1e] text-[#1b3c1e] py-1.5 rounded text-[11px] font-medium hover:bg-[#1b3c1e] hover:text-white transition cursor-pointer">
              Delete
            </button>
          </div>
        </div>
      `
      )
      .join("");

    homeBagsGrid.innerHTML = dbCardsHTML + existingHomeCards;
  };

  // 3. UPDATE (PATCH): Edit Name, Description, Price, and Image
  window.editHomeBag = async function (id, oldName, oldDesc, oldPrice, oldImg) {
    const newName = prompt("Edit Bag Name:", oldName);
    if (newName === null || !newName.trim()) return;

    const newDesc = prompt("Edit Bag Description:", oldDesc);
    if (newDesc === null) return;

    const newPrice = prompt("Edit Bag Price (Rs.):", oldPrice);
    if (newPrice === null || !newPrice.trim()) return;

    const newImg = prompt("Edit Bag Image URL:", oldImg);
    if (newImg === null) return;

    await fetch(`/api/bags/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newName.trim(),
        description: newDesc.trim(),
        price: Number(newPrice),
        image: newImg.trim() || oldImg,
      }),
    });
    await loadHomeBags();
  };

  // 4. DELETE (DELETE): Remove bag from MongoDB
  window.deleteHomeBag = async function (id) {
    await fetch(`/api/bags/${id}`, { method: "DELETE" });
    await loadHomeBags();
  };

  loadHomeBags();
});
