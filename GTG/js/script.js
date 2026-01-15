

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initGallery();
    initAccordion();
    initProductOptions();
});

/**
 * Mobile Menu Toggle
 */
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMobile = document.getElementById('navMobile');

    if (hamburger && navMobile) {
        hamburger.addEventListener('click', () => {
            const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';

            hamburger.setAttribute('aria-expanded', !isExpanded);
            navMobile.classList.toggle('active');

            // Toggle hamburger icon animation class if needed (optional)
            hamburger.classList.toggle('open');
        });
    }
}

/**
 * Product Image Gallery
 */
const mainImage = document.getElementById('currentImage');
const wrapper = document.getElementById('mainImageWrapper');
const thumbs = document.querySelectorAll('.thumb img');

let images = [...new Set([...thumbs].map(img => img.src))];
let currentIndex = 0;

/* -------------------------
   CREATE ARROWS
-------------------------- */
const prevBtn = document.createElement('button');
prevBtn.className = 'gallery-arrow left';
prevBtn.innerHTML = '&#10094;';

const nextBtn = document.createElement('button');
nextBtn.className = 'gallery-arrow right';
nextBtn.innerHTML = '&#10095;';

wrapper.append(prevBtn, nextBtn);

/* -------------------------
   CREATE DOTS
-------------------------- */
const dotsWrap = document.createElement('div');
dotsWrap.className = 'gallery-dots';

images.forEach((_, i) => {
  const dot = document.createElement('span');
  dot.className = 'gallery-dot';
  dot.onclick = () => updateGallery(i);
  dotsWrap.appendChild(dot);
});

wrapper.appendChild(dotsWrap);

/* -------------------------
   UPDATE GALLERY
-------------------------- */
function updateGallery(index) {
  if (index < 0) index = images.length - 1;
  if (index >= images.length) index = 0;

  mainImage.style.opacity = '0';

  setTimeout(() => {
    mainImage.src = images[index];
    mainImage.style.opacity = '1';
  }, 200);

  currentIndex = index;

  // update dots
  document.querySelectorAll('.gallery-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });

  // update thumbs
  document.querySelectorAll('.thumb').forEach((thumb, i) => {
    thumb.classList.toggle('active', thumbs[i].src === images[index]);
  });
}

/* -------------------------
   ARROW EVENTS
-------------------------- */
prevBtn.onclick = () => updateGallery(currentIndex - 1);
nextBtn.onclick = () => updateGallery(currentIndex + 1);

/* -------------------------
   THUMB CLICK SUPPORT
-------------------------- */
thumbs.forEach((img, index) => {
  img.parentElement.onclick = () => updateGallery(index);
});

/* INIT */
updateGallery(0);

// window.changeImage = function (src) {
//     const mainImage = document.getElementById('currentImage');
//     if (mainImage) {
//         // Simple fade effect
//         mainImage.style.opacity = '0';
//         setTimeout(() => {
//             mainImage.src = src;
//             mainImage.style.opacity = '1';
//         }, 200);
//     }

//     const thumbnails = document.querySelectorAll('.thumb');
//     thumbnails.forEach(thumb => {
//         const thumbImg = thumb.querySelector('img');
//         thumb.classList.remove('active');
//         if (thumbImg && thumbImg.src === src) { // weak check
//             thumb.classList.add('active');
//         }
//     });
// };

// Alternative: Add event listeners to thumbnails dynamically if we wanted to remove inline onclick
function initGallery() {
    const thumbnails = document.querySelectorAll('.thumb');
    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', function () {
            // Remove active class from all
            thumbnails.forEach(t => t.classList.remove('active'));
            // Add to clicked
            this.classList.add('active');
        });
    });
}

/**
 * Accordion (Collection Section)
 */
function initAccordion() {
    const headers = document.querySelectorAll('.accordion-header');

    headers.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const isOpen = item.classList.contains('open');

            document.querySelectorAll('.accordion-item').forEach(i => {
                i.classList.remove('open');
                i.querySelector('.accordion-header').setAttribute('aria-expanded', 'false');
                const icon = i.querySelector('.icon');
                if (icon) icon.textContent = '+';
            });

            if (!isOpen) {
                item.classList.add('open');
                header.setAttribute('aria-expanded', 'true');
                const icon = header.querySelector('.icon');
                if (icon) icon.textContent = '-';
            }
        });
    });
}


/**
 * Product Options (Subscription & Fragrance)
 */
function initProductOptions() {
    const subHeaders = document.querySelectorAll('.sub-header');

    subHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const subItem = header.parentElement;
            if (subItem.classList.contains('active')) return;

            document.querySelectorAll('.sub-item').forEach(item => {
                item.classList.remove('active');
            });

            subItem.classList.add('active');

            const radio = header.querySelector('input[type="radio"]');
            if (radio) radio.checked = true;
        });
    });

    // 2. Fragrance Selection (Cards)
    const fragCards = document.querySelectorAll('.fragrance-card');

    fragCards.forEach(card => {
        card.addEventListener('click', (e) => {
            const grid = card.closest('.fragrance-grid');
            grid.querySelectorAll('.fragrance-card').forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            const radio = card.querySelector('input[type="radio"]');
            if (radio) radio.checked = true;
        });
    });
}

/**
 * Scroll Animations
 */
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
            observer.unobserve(entry.target); // Only animate once
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.animate');
    animatedElements.forEach(el => observer.observe(el));
});
