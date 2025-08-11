
const swiper = new Swiper('.myKidsSwiper', {
  loop: true,
  spaceBetween: 20,
  slidesPerView: 1, 

  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },

  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  breakpoints: {
    640: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    768: {
      slidesPerView: 3,
      spaceBetween: 30,
    },
    1024: {
      slidesPerView: 4,
      spaceBetween: 40,
    },
  }
});
  function addToMyList(title, imgSrc) {
    let movieList = JSON.parse(localStorage.getItem("myMovieList")) || [];

    if (movieList.some(movie => movie.title === title)) {
      alert(`"${title}"Added Before!`);
      return;
    }

    movieList.push({ title, img: imgSrc });
    localStorage.setItem("myMovieList", JSON.stringify(movieList));
    alert(`"${title}" Add successfully!`);
  }