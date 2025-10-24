window.addEventListener("load", () => {
    document.getElementById("loading").style.display = "none";

    fetch('videos.json')
        .then(response => response.json())
        .then(videos => {
            const grid = document.getElementById('all-videos-grid');
            videos.forEach(video => {
                const card = document.createElement('div');
                card.classList.add('video-card');
                card.innerHTML = `<img src="${video.thumbnail}" alt="${video.title}"><h3>${video.title}</h3>`;
                card.onclick = () => window.open(video.url, "_blank");
                grid.appendChild(card);
            });
        });
});