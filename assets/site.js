
(() => {
  const header = document.querySelector('#main-top-header');
  const burger = header.querySelector('#header_menu_burger');
  const menu = header.querySelector('#header_menu_cover');
  const submenuTriggers = [...menu.querySelectorAll('.header__list > .menu-item-has-children > a')];

  function setMenu(open) {
    header.classList.toggle('demo-menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
  }
  function setSubmenu(link, open) {
    link.parentElement.classList.toggle('active', open);
    link.nextElementSibling?.classList.toggle('active', open);
    link.setAttribute('aria-expanded', String(open));
  }
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') === 'false'));
  submenuTriggers.forEach(link => {
    link.setAttribute('aria-expanded', 'false');
    link.addEventListener('click', event => {
      event.preventDefault();
      const open = link.getAttribute('aria-expanded') === 'false';
      submenuTriggers.forEach(trigger => setSubmenu(trigger, open && trigger === link));
    });
  });
  document.addEventListener('click', event => {
    if (header.contains(event.target)) return;
    setMenu(false);
    submenuTriggers.forEach(link => setSubmenu(link, false));
  });

  const programTabs = [...document.querySelectorAll('[data-tabs-filter] a')];
  const programCards = [...document.querySelectorAll('#programs-blocks-wrapper [data-material-type]')];
  function selectProgram(tab) {
    const type = tab.hash.slice(1);
    programTabs.forEach(link => {
      link.parentElement.classList.toggle('active', link === tab);
      link.setAttribute('aria-current', link === tab ? 'true' : 'false');
    });
    programCards.forEach(card => {
      card.style.display = card.dataset.materialType.split(/\s+/).includes(type) ? 'block' : 'none';
    });
  }
  programTabs.forEach(tab => tab.addEventListener('click', event => {
    event.preventDefault();
    selectProgram(tab);
    history.replaceState(null, '', tab.hash);
  }));
  const initialProgram = programTabs.find(tab => tab.hash === location.hash);
  if (programTabs.length) selectProgram(initialProgram ?? programTabs[0]);

  const resourceTabs = [...document.querySelectorAll('.more-tablinks')];
  const resourcePanels = [...document.querySelectorAll('.more__block')];
  function selectResource(tab) {
    resourceTabs.forEach(button => {
      button.classList.toggle('active', button === tab);
      button.setAttribute('aria-pressed', String(button === tab));
    });
    resourcePanels.forEach(panel => {
      panel.style.display = panel.id === tab.dataset.category ? 'block' : 'none';
    });
  }
  resourceTabs.forEach(tab => tab.addEventListener('click', () => selectResource(tab)));
  if (resourceTabs.length) selectResource(resourceTabs[0]);

  document.querySelectorAll('.reviews-slider.swiper').forEach(slider => {
    const reviewBlock = slider.closest('.reviews-block');
    new Swiper(slider, {
      slidesPerView: 1,
      spaceBetween: 32,
      loop: true,
      navigation: {
        nextEl: reviewBlock.querySelector('.reviews-button-next'),
        prevEl: reviewBlock.querySelector('.reviews-button-prev')
      }
    });
  });
  document.querySelectorAll('.toggle-review').forEach(button => {
    button.addEventListener('click', () => {
      const expanded = button.getAttribute('aria-expanded') === 'true';
      button.parentElement.classList.toggle('demo-review-expanded', !expanded);
      button.setAttribute('aria-expanded', String(!expanded));
      button.textContent = expanded ? 'Show more' : 'Show less';
    });
  });

  const videoDialog = document.querySelector('#demo-video');
  const frame = videoDialog.querySelector('iframe');
  document.querySelectorAll('[popup-video]').forEach(trigger => {
    trigger.addEventListener('click', event => {
      event.preventDefault();
      frame.src = 'https://www.youtube-nocookie.com/embed/' +
        encodeURIComponent(trigger.getAttribute('popup-video')) + '?autoplay=1';
      videoDialog.showModal();
    });
  });
  videoDialog.addEventListener('close', () => frame.removeAttribute('src'));

  const scrollButton = document.querySelector('.scroll-to-top-button');
  scrollButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  function setScrollButtonVisibility() {
    scrollButton.style.display = window.scrollY > 700 ? '' : 'none';
  }
  window.addEventListener('scroll', setScrollButtonVisibility, { passive: true });
  setScrollButtonVisibility();

  const newsletter = document.querySelector('#subscribe_news_form');
  newsletter.addEventListener('submit', event => {
    event.preventDefault();
    document.querySelector('#demo-newsletter-status').hidden = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    setMenu(false);
    submenuTriggers.forEach(link => setSubmenu(link, false));
  });
})();

