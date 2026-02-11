const apiKey = "45a5be9e6abeb2f0b7ffa2e1e09f453b";
const moviesContainer = document.getElementById("movies");

async function loadPopular() {
  moviesContainer.innerHTML = "";

  for (let page = 1; page <= 5; page++) {
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}&language=pt-BR&page=${page}`,
    );

    const data = await response.json();
    displayMovies(data.results);
  }
}

async function fetchByGenre(genreId) {
  moviesContainer.innerHTML = "";

  for (let page = 1; page <= 5; page++) {
    const response = await fetch(
      `https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&language=pt-BR&with_genres=${genreId}&page=${page}`,
    );

    const data = await response.json();
    displayMovies(data.results);
  }
}

function displayMovies(movies) {
  movies.forEach((movie) => {
    if (!movie.poster_path) return;

    const movieCard = document.createElement("div");
    movieCard.classList.add("movie-card");

    movieCard.innerHTML = `
      <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${movie.title}">
      <div class="movie-info">
        <h3>${movie.title}</h3>
        <span>⭐ ${movie.vote_average}</span>
      </div>
    `;

    moviesContainer.appendChild(movieCard);
  });
}

/* Carrega popular ao abrir */
loadPopular();

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    backToTop.style.display = "flex";
  } else {
    backToTop.style.display = "none";
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});
