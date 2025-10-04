// Posts do blog
const posts = [
  {
    id: 1,
    title: "Aprendendo HTML",
    excerpt: "HTML é a estrutura básica da web, vamos aprender os fundamentos...",
    content: "<h2>Aprendendo HTML</h2><p>HTML (HyperText Markup Language) é a base de qualquer site. Ele define a estrutura e o conteúdo de uma página web.</p><p>Com HTML, você pode criar títulos, parágrafos, links, imagens e muito mais.</p>",
    image: "https://codigofacil.com.br/wp-content/uploads/2024/12/o-que-e-html-imagem-564x283.jpg"
  },
  {
    id: 2,
    title: "CSS para Estilização",
    excerpt: "CSS dá vida ao HTML, aplicando cores, layouts e responsividade...",
    content: "<h2>CSS para Estilização</h2><p>CSS (Cascading Style Sheets) é usado para estilizar páginas web.</p><p>Ele permite aplicar cores, fontes, layouts e tornar o site responsivo.</p>",
    image: "https://miro.medium.com/1*f2i47G95nVCx71KzM1iXlg.png"
  },
  {
    id: 3,
    title: "JavaScript Dinâmico",
    excerpt: "JS torna páginas interativas, controlando eventos e lógica...",
    content: "<h2>JavaScript Dinâmico</h2><p>JavaScript é a linguagem que traz interatividade para a web.</p><p>Você pode manipular o DOM, responder a eventos e até criar aplicações completas.</p>",
    image: "https://miro.medium.com/1*Cvx4O-FbkJiyR94CIAd1PA.jpeg"
  }
];

// Verificar página
const isIndex = document.getElementById("post-container");
const isArticle = document.getElementById("article-content");

// Renderizar posts na home
if (isIndex) {
  const container = document.getElementById("post-container");
  posts.forEach(post => {
    container.innerHTML += `
      <div class="col-md-4 mb-4">
        <div class="card h-100 shadow-sm">
          <img src="${post.image}" class="card-img-top" alt="${post.title}">
          <div class="card-body">
            <h5 class="card-title">${post.title}</h5>
            <p class="card-text">${post.excerpt}</p>
            <a href="article.html?id=${post.id}" class="btn btn-primary">Ler mais</a>
          </div>
        </div>
      </div>
    `;
  });
}

// Renderizar artigo individual
if (isArticle) {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get("id"));
  const article = posts.find(p => p.id === id);

  if (article) {
    document.getElementById("article-content").innerHTML = `
      <h1 class="mb-4">${article.title}</h1>
      <img src="${article.image}" class="img-fluid mb-4 rounded" alt="${article.title}">
      <div>${article.content}</div>
    `;
  } else {
    document.getElementById("article-content").innerHTML = `<p>Artigo não encontrado.</p>`;
  }
}
