
window.addEventListener("load", () => {
    document.getElementById("loading").style.display = "none";
});

const API_KEY = "AIzaSyDQiohkQwVbmLNbH9-nIx6FwqS0BvpswAQ";
const CHANNEL_ID = "UCZVx2gH8c2L3kJcY1x1dL7w";
const MAX_RESULTS = 50; // كل الفيديوهات الممكنة
const allVideosGrid = document.getElementById("all-videos-grid");

fetch(`https://www.googleapis.com/youtube/v3/search?key=${API_KEY}&channelId=${CHANNEL_ID}&part=snippet,id&order=date&maxResults=${MAX_RESULTS}`)
    .then(response => response.json())
    .then(data => {
        data.items.forEach(item => {
            if(item.id.videoId){
                const videoUrl = `https://www.youtube.com/watch?v=${item.id.videoId}`;
                const videoCard = document.createElement("div");
                videoCard.classList.add("video-card");
                videoCard.innerHTML = `<img src="${item.snippet.thumbnails.high.url}" alt="${item.snippet.title}"><h3>${item.snippet.title}</h3>`;
                videoCard.onclick = () => window.open(videoUrl, "_blank");
                allVideosGrid.appendChild(videoCard);
            }
        });
    })
    .catch(err => console.log(err));
