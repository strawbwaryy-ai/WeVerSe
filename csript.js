const searchInput = document.getElementById('searchInput');
const posts = document.querySelectorAll('.post');

searchInput.addEventListener('input', function () {
  const keyword = this.value.toLowerCase().trim();

  posts.forEach(post => {
    const content = (
      post.innerText + ' ' + post.dataset.search
    ).toLowerCase();

    post.style.display = content.includes(keyword)
      ? 'block'
      : 'none';
  });
});

// Tombol Like
document.querySelectorAll('.like-btn').forEach(button => {
  button.addEventListener('click', () => {
    const count = button.querySelector('.like-count');
    const liked = button.classList.toggle('liked');

    count.textContent =
      Number(count.textContent) + (liked ? 1 : -1);

    button.querySelector('span:first-child').textContent =
      liked ? '♥️' : '♡';
  });
});

// Klik kartu artist
document.querySelectorAll('.artist-card').forEach(card => {
  card.addEventListener('click', () => {
    const artist = card.dataset.name.toLowerCase();

    searchInput.value = artist;
    searchInput.dispatchEvent(new Event('input'));

    document.getElementById('feed').scrollIntoView({
      behavior: 'smooth'
    });
  });
});
