/* Navbar */
const links = document.querySelectorAll('#slider .nav-link');
const blob = document.getElementById('blob');

// Move the red blob behind the active link
function moveBlob() {
    const active = document.querySelector('#slider .active');
    if (!active) return;
    const item = active.parentElement;
    blob.style.left = (item.offsetLeft + 4) + 'px';
    blob.style.width = item.offsetWidth + 'px';
}

links.forEach(link => link.addEventListener('click', () => {
    links.forEach(l => l.classList.toggle('active', l === link));
    moveBlob();
    // close the mobile menu
    bootstrap.Collapse.getInstance(document.getElementById('menu'))?.hide();
}));

window.addEventListener('load', moveBlob);
window.addEventListener('resize', moveBlob);
document.body.addEventListener('activate.bs.scrollspy', moveBlob); // follow scrolling


/* Typing effect */
const typed = document.getElementById('typed');
const roles = ['Machine Learning & AI Student.', 'Dog Trainer.', 'UX/UI Design Enjoyer.'];
let role = 0, len = 0, step = 1;

function type() {
    len += step;
    typed.textContent = roles[role].slice(0, len);
    let wait = step > 0 ? 100 : 50;
    if (len === roles[role].length) { step = -1; wait = 1500; }
    if (len === 0) { step = 1; role = (role + 1) % roles.length; }
    setTimeout(type, wait);
}
type();


/* Fade content in on scroll */
const watcher = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
}));

document.querySelectorAll('.topics:not(#home) .container').forEach(box => {
    box.classList.add('reveal');
    watcher.observe(box);
});


/* Arrow buttons */
const arrow = document.getElementById('scrollArrow');
const topBtn = document.getElementById('topBtn');
const atBottom = () => window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5;
const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

// Down arrow: jump to the next section, or back up from the bottom
arrow.addEventListener('click', () => {
    if (atBottom()) {
        scrollToTop();
        return;
    }
    const next = [...document.querySelectorAll('main .topics')]
        .find(section => section.getBoundingClientRect().top > 80);
    if (next) next.scrollIntoView({ behavior: 'smooth' });
    else window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
});

topBtn.addEventListener('click', scrollToTop);

// Update both buttons while scrolling
window.addEventListener('scroll', () => {
    const bottom = atBottom();
    arrow.querySelector('i').className = bottom ? 'bi bi-chevron-up' : 'bi bi-chevron-down';
    arrow.setAttribute('aria-label', bottom ? 'Back to top' : 'Next section');
    topBtn.hidden = window.scrollY < 300;
});