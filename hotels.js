function loadHotels() {
  const list = document.getElementById("hotel-list");
  list.innerHTML = "";

  hotels.forEach(hotel => {
    list.innerHTML += `
      <div class="card">
        <img src="${hotel.image}">
        <h3>${hotel.name}</h3>
        <p>${hotel.city}</p>
        <p>₹${hotel.price}/night</p>
        <p>⭐ ${hotel.rating}</p>
        <button onclick="viewHotel(${hotel.id})">View</button>
      </div>
    `;
  });
}

function viewHotel(id) {
  localStorage.setItem("hotelId", id);
  window.location.href = "hotel.html";
}
