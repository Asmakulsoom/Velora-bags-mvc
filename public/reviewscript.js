const reviewForm = document.getElementById("reviewForm");
const reviewsGrid = document.getElementById("reviewsGrid");

// Save original static cards so MongoDB reviews appear right before them
const staticCardsHTML = reviewsGrid ? reviewsGrid.innerHTML : "";

// 1. CREATE (POST): Submit review to MongoDB
if (reviewForm) {
  reviewForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const name = document.getElementById("reviewerName").value;
    const email = document.getElementById("reviewerEmail").value;
    const rating = Number(document.getElementById("reviewRating").value);
    const imageInput = document.getElementById("reviewImage");
    const image = imageInput ? imageInput.value.trim() : "";
    const comment = document.getElementById("reviewComment").value;

    const response = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        rating,
        comment,
        ...(image && { image }),
      }),
    });

    if (response.ok) {
      alert("Thank you! Your review has been saved to MongoDB.");
      reviewForm.reset();
      loadReviews();
    }
  });
}

// 2. READ (GET): Load MongoDB reviews with Edit & Delete buttons
async function loadReviews() {
  if (!reviewsGrid) return;

  const res = await fetch("/api/reviews");
  const dbReviews = await res.json();

  const dbCardsHTML = dbReviews
    .map((rev) => {
      const stars = "★".repeat(rev.rating) + "☆".repeat(5 - rev.rating);
      return `
        <div class="border border-gray-200 rounded-lg p-4 shadow-sm bg-white flex flex-col justify-between">
          <div>
            <div class="w-full h-52 bg-gray-50 rounded mb-4 flex items-center justify-center overflow-hidden p-2">
              <img src="${rev.image || "https://unsplash.com"}"
                   alt="Customer Bag" class="max-h-full max-w-full object-contain" />
            </div>
            <div class="text-amber-400 text-sm mb-1">${stars}</div>
            <h4 class="font-bold text-sm text-gray-900">${rev.name}</h4>
            <p class="text-xs text-gray-600 flex items-center gap-1 mt-0.5 mb-3">
              <span class="w-3.5 h-3.5 bg-black text-white rounded-full text-[9px] inline-flex items-center justify-center">✓</span>
              Verified purchase
            </p>
            <p class="text-xs text-gray-700 leading-relaxed mb-4">${rev.comment}</p>
          </div>
          <div class="flex gap-2 pt-2 border-t border-gray-100">
            <button onclick="editReview('${rev._id}', '${rev.comment.replace(/'/g, "\\'")}')"
              class="flex-1 bg-black text-white py-1.5 rounded text-[11px] font-medium hover:bg-gray-800 transition">
              Edit Review
            </button>
            <button onclick="deleteReview('${rev._id}')"
              class="flex-1 border border-gray-300 text-gray-700 py-1.5 rounded text-[11px] font-medium hover:bg-gray-100 transition">
              Delete
            </button>
          </div>
        </div>
      `;
    })
    .join("");

  reviewsGrid.innerHTML = dbCardsHTML + staticCardsHTML;
}

// 3. UPDATE (PATCH): Edit review comment
async function editReview(id, oldComment) {
  const newComment = prompt("Edit your review comment:", oldComment);
  if (newComment === null || !newComment.trim()) return;

  await fetch(`/api/reviews/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ comment: newComment.trim() }),
  });
  loadReviews();
}

// 4. DELETE (DELETE): Delete review
async function deleteReview(id) {
  await fetch(`/api/reviews/${id}`, { method: "DELETE" });
  loadReviews();
}

// Load MongoDB reviews on page open
loadReviews();
