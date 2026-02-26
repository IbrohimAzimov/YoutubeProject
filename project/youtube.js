const API_KEY = "AIzaSyDG0FbNi6YUsdLJct9A4Zx498GACSJnCIw";
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const videoContainer = document.getElementById("videoContainer");

searchBtn.addEventListener("click", searchVideos);
searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") searchVideos();
});

async function searchVideos() {
  const query = searchInput.value.trim();
  if (!query) return;
  // Eski videolarni o‘chirish
  videoContainer.innerHTML = "";
  const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=10&q=${encodeURIComponent(query,)}&key=${API_KEY}`;
  try {
    const response = await fetch(url);
    const data = await response.json();
    showVideos(data.items);
  } catch (error) {
    console.error("Xato:", error);
  }
}

function showVideos(videos) {
  videoContainer.innerHTML = "";

  videos.forEach((video) => {
    const videoId = video.id.videoId;
    const title = video.snippet.title;

    const videoCard = document.createElement("div");
    videoCard.classList.add("video-card");

    videoCard.innerHTML = `<iframe 
        src="https://www.youtube.com/embed/${videoId}" 
        frameborder="0" 
        allowfullscreen>
      </iframe>
      <div class="video-info">
        <h3>${title}</h3>
      </div>`;


    videoContainer.appendChild(videoCard);
  });
}



