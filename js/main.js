/**
 * *Sticy header
 */
let prevScrollPos = window.pageYOffset;
const header = document.querySelector("header");
window.addEventListener("scroll", () => {
	const currentScrollPos = window.pageYOffset;

	if ( currentScrollPos === 0) {
		header.classList.remove("blur")
	} else {
		header.classList.add("blur")
	}

	prevScrollPos = currentScrollPos;
});

/**
 * *Burger
 */
const burgerOpenBtns = document.querySelectorAll(".burger-open-js");
const burger = document.querySelector(".burger");
const burgerContent = document.querySelector(".burger__inner");

burgerOpenBtns.forEach(btn=>{
  btn.addEventListener("click", () => {
    burger.classList.add("active");
  });
})

const closeBurgers = document.querySelectorAll(".burger-close-js");
closeBurgers.forEach((elem) => {
  elem.addEventListener("click", () => {
    burger.classList.remove("active");
  });
});

burger.addEventListener("click", (event) => {
	if (!burgerContent.contains(event.target)) {
		burger.classList.remove("active");
	}
});

/**
 * *Animations common
 */
gsap.from(".hero__content h1",{
  x: '100',
  duration: 1.5,
  opacity: 0
})

// gsap.from(".header-nav a",{
//   y: '-50',
//   duration: 1,
//   stagger: 0.2,
//   opacity: 0,
//   delay:0.5
// })

const galleryItem = document.querySelectorAll(".anima-polygon-js")
galleryItem.forEach(elem=>{
  gsap.fromTo(
    elem,
    {
      clipPath: "polygon(0 0, 100% 0, 100% -70%, 0% 0)",
      ease: "power3.out",
    },
    {
      clipPath: "polygon(0 0, 200% 0, 200% 200%, 0 200%)",
      duration: 2,
      stagger: 0.2,
      scrollTrigger: {
        trigger: elem,
        start: "top 80% center",
        end: "bottom 40% center",
        scrub: 1,
      },
    }
  );
})

const baseItem = document.querySelectorAll(".base-anima-js")
baseItem.forEach(elem=>{
  gsap.from(
    elem,
    {
      opacity: 0,
      y: 50,
      duration: 1,
      scrollTrigger: {
        trigger: elem,
        start: "top 80% center",
        end: "bottom 40% center",
        scrub: 1,
      },
    }
  );
})



/**
 * *Animations for block ".career"
 */
function doAnimationCareer(){
  const tl = gsap.timeline()

  tl.fromTo(".career__icon-first",{
    x: 0
  }, {
    x: '-130',
    duration: 0.3,
    stagger: 0.1,
  })

  tl.fromTo(".career__icon-second",
    { x: 140 },
    { 
      x: 0,
      stagger: 0.1,
      duration: 2,
      ease: "elastic.out(1, 0.3)" 
    }, "<"
  )
}

setInterval(doAnimationCareer, 2000);

/**
 * *Animations for block ".gallery__item"
 */
document.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    if(window.innerWidth >= 800){
      const galleryItems = document.querySelectorAll(".gallery__item");
      
      const itemHeight = galleryItems[0].offsetHeight;
      
      galleryItems.forEach(item => {
      
        item.style.height = itemHeight + "px";
      
        item.addEventListener("mouseenter", () => {
          galleryItems.forEach(item => {
            item.classList.remove("active");
          });
          item.classList.add("active");
        });
      }); 
    }
  }, 1000); 
});