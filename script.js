function toggleFolder(folderId) {
  const folder = document.getElementById(folderId);
  folder.classList.toggle("hidden");
}

function showImages(year) {
  const gallery = document.getElementById("gallery");
  gallery.innerHTML = ""; // Clear old images

  const photos = {
    "2024": [
      { src: "images/img1.png", date: "17.02.2024" },
      { src: "images/img2.png", date: "23.05.2024" },
      { src: "images/img3.png", date: "01.06.2024" },
      { src: "images/img4.png", date: "07.11.2024" },
      { src: "images/img5.png", date: "07.11.2024" }
    ]
  };

  if (photos[year]) {
    photos[year].forEach(photo => {
      const div = document.createElement("div");
      div.innerHTML = `
        <img src="${photo.src}" alt="${photo.date}">
        <p>${photo.date}</p>
      `;
      gallery.appendChild(div);
    });
  } else {
    gallery.innerHTML = `<h2>No photos available for ${year}</h2>`;
  }
}
