const navLinks= document.querySelectorAll(".nav-menu .nav-link");
const menuOpenButton = document.querySelector("#menu-open-button");
const menuCloseButton = document.querySelector("#menu-close-button");

menuOpenButton.addEventListener("click", () => {
    //Toggle mobile menu visibility
    document.body.classList.toggle("show-mobile-menu")//
})

//Close menu when the close button is clicked
menuCloseButton.addEventListener("click", () => menuOpenButton.click()); //

//Close menu when the nav link is clicked
navLinks.forEach(link => {
  link.addEventListener("click", () => menuOpenButton.click());
})

//Initialize Swiper
const swiper = new Swiper('.slider-wrapper', {
  loop: true, //let the slider wrap around continuously from the last slide to the first slide and vice versa instead of stopping at the last slide
  grabCursor: true, //Cursor changes to a hand when hovering over the slider
  spaceBetween: 25, //Adds a 25px space between each testimonial slide

  // If we need pagination
  pagination: { //Pagination is the dots that indicate which slide is currently being viewed
    el: '.swiper-pagination', //Specifies the element that will contain the pagination dots
    clickable: true, //Allows visitors to click a dot to jump directly to that slide instead of having to click the next or previous arrows
    dynamicBullets: true, //Shrinks outer dots so active/nearby dots stand out more;makes it easier to see which slide is currently being viewed
  },

  // Navigation arrows
  navigation: { //Navigation arrows are the left and right arrows that allow visitors to navigate through the slides
    nextEl: '.swiper-button-next', //Specifies the element that will be used as the "next" button for the slider
    prevEl: '.swiper-button-prev', //Specifies the element that will be used as the "previous" button for the slider
  },

  //Responsive breakpoints
  breakpoints: { //Allows us to specify different settings for different screen sizes
    0: {
        slidesPerView: 1 //Specifies that only one testimonial slide should be visible at a time on screens smaller than 768px
    },
    768: {
        slidesPerView: 2 //Specifies that two testimonial slides should be visible at a time on screens larger than 768px
    },
    1024: {
        slidesPerView: 3 //Specifies that three testimonial slides should be visible at a time on screens larger than 1024px
    },
  }
});
