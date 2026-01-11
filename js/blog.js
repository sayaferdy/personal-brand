// Ambil elemen blog list
const blogList = document.getElementById("blogList");
const searchInput = document.getElementById("searchInput");
const kategoriLinks = document.querySelectorAll(".kategori-box a");

// Ambil data dari posts.json
let postsData = [];

fetch('js/posts.json')
  .then(res => res.json())
  .then(data => {
    postsData = data;
    renderPosts(postsData);
  })
  .catch(err => console.error(err));

// Render posts ke blog grid
function renderPosts(posts) {
    blogList.innerHTML = '';
    posts.forEach(post => {
        const card = document.createElement('a');
        card.href = `post.html?id=${post.id}`;
        card.className = 'blog-card';
        card.dataset.cat = post.kategori;
        card.innerHTML = `
            <img src="${post.gambar}" alt="${post.judul}">
            <div class="blog-info">
                <h3>${post.judul}</h3>
                <p>${post.konten.replace(/<[^>]*>/g, '').slice(0, 100)}...</p>
            </div>
        `;
        blogList.appendChild(card);
    });
}

// Search bar
searchInput.addEventListener('input', () => {
    const term = searchInput.value.toLowerCase();
    const filtered = postsData.filter(post => post.judul.toLowerCase().includes(term));
    renderPosts(filtered);
});

// Filter kategori
kategoriLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const cat = link.dataset.cat;
        const filtered = postsData.filter(post => post.kategori === cat);
        renderPosts(filtered);
    });
});
