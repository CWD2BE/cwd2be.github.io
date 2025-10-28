const API_URL = 'https://cwd2be.onrender.com';

document.getElementById('uploadForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const file = document.getElementById('videoFile').files[0];
  const caption = document.getElementById('caption').value;

  const formData = new FormData();
  formData.append('video', file);
  formData.append('caption', caption);

  await fetch(`${API_URL}/upload`, {
    method: 'POST',
    body: formData,
  });

  loadVideos();
});

async function loadVideos() {
  const res = await fetch(`${API_URL}/videos`);
  const videos = await res.json();
  const feed = document.getElementById('videoFeed');
  feed.innerHTML = '';
  videos.forEach(v => {
    const video = document.createElement('video');
    video.src = v.url;
    video.controls = true;
    feed.appendChild(video);
  });
}

loadVideos();
