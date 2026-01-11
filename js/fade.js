//Fade IN Animation
const faders = document.querySelectorAll('.fade');

const appearOptions = {
  threshold: 0.2, 
  rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, observer){
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('fade-in');   // muncul saat terlihat
    } else {
      entry.target.classList.remove('fade-in'); // hilang saat scroll balik
    }
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});
//Fade LEFT Animation
const fadeLeftElems = document.querySelectorAll('.fade-left');

const appearLeftOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px"
};

const appearLeftObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('show'); // class show men-trigger CSS
    }
  });
}, appearLeftOptions);

fadeLeftElems.forEach(elem => appearLeftObserver.observe(elem));
