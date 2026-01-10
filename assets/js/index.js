// ^ Write your JavaScript code here
let allSections = document.querySelectorAll('section');
let allLinks = document.querySelectorAll('nav a');
let lightDarkBtn = document.getElementById('theme-toggle-button');
let htmlElement = document.querySelector('html');
let settingsSidebar = document.getElementById('settings-sidebar');
let settingsBtn = document.getElementById('settings-toggle');
let fontBtns = Array.from(document.querySelectorAll('.font-option'));
let navTabsBtns = Array.from(document.querySelectorAll('#portfolio-filters button'));
let portfolioItems = Array.from(document.querySelectorAll('#portfolio-grid .portfolio-item'));
let testimonialsCarousel = document.getElementById('testimonials-carousel');
let testimonialCard = document.querySelector('.testimonial-card');
let nextBtn = document.getElementById('next-testimonial');
let prevBtn = document.getElementById('prev-testimonial');
let carouselIndicator = Array.from(document.querySelectorAll('.carousel-indicator'));
let themeBtns = Array.from(document.querySelectorAll('#theme-colors-grid .btn-color'));
let closeSettingsBtn = document.getElementById('close-settings');
let resetSettingsBtn = document.getElementById('reset-settings');
let upBtn = document.getElementById('scroll-to-top');
let mobileMenuBtn = document.querySelector('.mobile-menu-btn');
let navLinks = document.querySelector('.nav-links');
//set initial theme based on local storage
if (localStorage.getItem('mode')) {
   if (localStorage.getItem('mode') === 'dark') {
      htmlElement.classList.add('dark');
   } else {
      htmlElement.classList.remove('dark');
   }
} else {
   localStorage.setItem('mode', 'dark');
}
//set initial font based on local storage
if (localStorage.getItem('font')) {
   changeFont(localStorage.getItem('font'));
   fontBtns.forEach(btn => {
      if (btn.getAttribute('data-font') === localStorage.getItem('font')) {
         btn.classList.add('active');
      }
   });
} else {
   document.body.classList.add(`font-tajawal`);
}

//scroll to section and set active link
window.addEventListener('scroll', () => {
   scrollToSection();
   if (window.scrollY > 300) {
      upBtn.classList.remove("opacity-0", "invisible");
      upBtn.classList.add("opacity-100", "visible");
   } else {
      upBtn.classList.add("opacity-0", "invisible");
      upBtn.classList.remove("opacity-100", "visible");
   }
});
upBtn.addEventListener("click", () => {
   window.scrollTo({
      top: 0,
      behavior: "smooth"
   });
});
function scrollToSection() {
   let currentSection;
   for (let i = 0; i < allSections.length; i++) {
      if (this.scrollY >= allSections[i].offsetTop - 50) {
         currentSection = allSections[i].getAttribute('id');
      }
   }
   for (let i = 0; i < allLinks.length; i++) {
      if (allLinks[i].getAttribute('href') == `#${currentSection}`) {
         allLinks[i].classList.add('active');
      } else {
         allLinks[i].classList.remove('active');
      }

   }
}
scrollToSection();

//light and dark mode toggle
lightDarkBtn.addEventListener('click', () => {
   htmlElement.classList.toggle("dark");

   if (localStorage.getItem('mode') === 'dark') {
      localStorage.setItem('mode', 'light');
   } else {
      localStorage.setItem('mode', 'dark');
   }
});

//settings sidebar toggle
settingsBtn.addEventListener('click', () => {
   settingsSidebar.classList.toggle('translate-x-full');
   settingsBtn.classList.toggle('trans-settings-btn');
});
closeSettingsBtn.addEventListener('click', () => {
   settingsSidebar.classList.add('translate-x-full');
   settingsBtn.classList.remove('trans-settings-btn');
});
resetSettingsBtn.addEventListener('click', () => {
   changeFont("tajawal");
   themecolor('themePurple');
   updateThemeButtons('themePurple');
   fontBtns.forEach(btn => {
      btn.classList.remove('active');
   });
   fontBtns[1].classList.add('active');
});
//font change
fontBtns.forEach(btn => {
   btn.addEventListener('click', () => {
      fontBtns.forEach(btn => {
         btn.classList.remove('active');
      });
      btn.classList.add('active');
      fontName = btn.getAttribute('data-font');
      changeFont(fontName);
   });
});
function changeFont(fontName) {
   document.body.classList.remove('font-alexandria', 'font-cairo', 'font-tajawal');
   document.body.classList.add(`font-${fontName}`);
   localStorage.setItem('font', fontName);
}

themeBtns.forEach((btn) => {
   btn.addEventListener("click", (e) => {
      updateThemeButtons(e.target.id);
      themecolor(btn.id)
   });
});
function updateThemeButtons(id) {
   themeBtns.forEach((btn) => {
      btn.classList.remove("ring-2", "ring-primary", "ring-offset-2", "ring-offset-white", "dark:ring-offset-slate-900");
      if (btn.id === id) {
         btn.classList.add("ring-2", "ring-primary", "ring-offset-2", "ring-offset-white", "dark:ring-offset-slate-900");
      }
   });
}
if (localStorage.getItem('themeColor')) {
   themecolor(localStorage.getItem('themeColor'))
}
function themecolor(theme) {
   localStorage.setItem('themeColor', theme);
   if (theme === "themeBlue") {
      document.documentElement.style.setProperty("--color-primary", "#3b82f6");
      document.documentElement.style.setProperty("--color-secondary", "#06b6d4");
      document.documentElement.style.setProperty("--color-accent", "#22d3ee");
   } else if (theme === "themePurple") {
      document.documentElement.style.setProperty("--color-primary", "#6366f1");
      document.documentElement.style.setProperty("--color-secondary", "#8b5cf6");
      document.documentElement.style.setProperty("--color-accent", "#a855f7");
   } else if (theme === "themeRed") {
      document.documentElement.style.setProperty("--color-primary", "#ef4444");
      document.documentElement.style.setProperty("--color-secondary", "#f43f5e");
      document.documentElement.style.setProperty("--color-accent", "#fb7185");
   } else if (theme === "themePink") {
      document.documentElement.style.setProperty("--color-primary", "#ec4899");
      document.documentElement.style.setProperty("--color-secondary", "#f97316");
      document.documentElement.style.setProperty("--color-accent", "#fb923c");
   } else if (theme === "themeGreen") {
      document.documentElement.style.setProperty("--color-primary", "#10b981");
      document.documentElement.style.setProperty("--color-secondary", "#059669");
      document.documentElement.style.setProperty("--color-accent", "#34d399");
   } else if (theme === "themeOrange") {
      document.documentElement.style.setProperty("--color-primary", "#f59e0b");
      document.documentElement.style.setProperty("--color-secondary", "#ea580c");
      document.documentElement.style.setProperty("--color-accent", "#fbbf24");
   }
}

//portfolio filtering
navTabsBtns.forEach(button => {
   button.addEventListener('click', () => {
      navTabsBtns.forEach(btn => {
         btn.classList.remove('active', 'bg-linear-to-r', 'from-primary', 'to-secondary', 'text-white', 'shadow-lg', 'shadow-primary/50');
         btn.classList.add('bg-white', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300', 'border', 'border-slate-300', 'dark:border-slate-700');
      });
      button.classList.add('active', 'bg-linear-to-r', 'from-primary', 'to-secondary', 'text-white', 'shadow-lg', 'shadow-primary/50');
      button.classList.remove('bg-white', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300', 'border', 'border-slate-300', 'dark:border-slate-700');
      let category = button.getAttribute('data-filter');
      portfolioItems.forEach(item => {
         item.style.transition = 'all 0.3s';
         item.style.opacity = '0';
         item.style.transform = 'scale(0.8)';
         setTimeout(() => {
            item.style.display = 'none';
         }, 400);
         setTimeout(() => {
            if (item.getAttribute('data-category') === category || category === 'all') {
               item.style.display = 'block';
               setTimeout(() => {
                  item.style.transition = 'all 0.3s';
                  item.style.opacity = '1';
                  item.style.transform = 'scale(1)';
               }, 100);
            }
         }, 400);
      });
   });
});


//testimonials carousel
let CardWidth = testimonialCard.offsetWidth;
let index = 0;
function update(step) {
   index += step;
   if (index > 3) {
      index = 0;
   } else if (index < 0) {
      index = 3;
   }
   testimonialsCarousel.style.transform = `translateX(${CardWidth * index}px)`;
   updateIndicators();
}
nextBtn.addEventListener('click', () => {
   update(1);
});

prevBtn.addEventListener('click', () => {
   update(-1);
});
window.addEventListener('keydown', e => {
   if (e.key === "ArrowLeft") {
      update(1);
   } else if (e.key === "ArrowRight") {
      update(-1);
   }
});
carouselIndicator.forEach((indicator, i) => {
   indicator.addEventListener('click', () => {
      index = i;
      update(0);

   });
});
function updateIndicators() {
   carouselIndicator.forEach((indicator, i) => {
      indicator.classList.remove('active', 'bg-accent', 'scale-125');
      indicator.classList.add('bg-slate-400', 'dark:bg-slate-600');

      if (i === index) {
         indicator.classList.add('active', 'bg-accent', 'scale-125');
         indicator.classList.remove('bg-slate-400', 'dark:bg-slate-600');
      }
   });
}


mobileMenuBtn.addEventListener('click', () => {
   navLinks.classList.toggle('active');
});




