(function () {
  'use strict';

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      var target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', window.location.pathname + window.location.search);
    });
  });
  var heroTitle = document.querySelector('.hero h1');
  var heroDescription = document.querySelector('.hero-sub');
  var introTitle = document.querySelector('.intro .section-title');
  if (heroTitle) heroTitle.innerHTML = 'Cores que renovam.<br><em>Acabamentos que transformam.</em>';
  if (heroDescription) heroDescription.textContent = 'Pintura residencial, comercial e texturas em Barueri e região, com preparo cuidadoso, execução organizada e atenção ao acabamento.';
  if (introTitle) introTitle.textContent = 'Seu ambiente muda quando cada detalhe é bem cuidado.';

  document.querySelectorAll('.service-card').forEach(function (card) {
    var title = card.querySelector('h3');
    var link = card.querySelector('.service-link');
    if (!title || !link) return;
    var message = 'Olá! Gostaria de solicitar um orçamento para ' + title.textContent.trim() + '.';
    link.href = 'https://wa.me/5511978514982?text=' + encodeURIComponent(message);
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  });

  var services = [
    ['Pintura residencial', 'Renovação de casas e apartamentos, incluindo salas, quartos, tetos, portas, muros e áreas externas.', 'residencial.webp'],
    ['Pintura comercial', 'Pintura de lojas, escritórios e salas comerciais, com execução organizada e atenção à identidade do espaço.', 'comercial.webp'],
    ['Pintura predial', 'Pintura de áreas comuns, fachadas e estruturas prediais, com preparação adequada para um acabamento uniforme.', 'predial.webp'],
    ['Fachadas e áreas externas', 'Pintura de fachadas, muros e superfícies externas com preparação adequada para maior resistência.', 'fachada.webp'],
    ['Preparação de paredes', 'Correção de imperfeições, lixamento, massa corrida, selador e preparação antes da pintura.', 'preparacao.webp'],
    ['Texturas e grafiato', 'Aplicação de efeitos e revestimentos decorativos que adicionam personalidade, proteção e acabamento diferenciado às paredes.', 'textura.webp']
  ];
  document.querySelectorAll('.service-card').forEach(function (card, index) {
    var service = services[index];
    if (!service) return;
    var title = card.querySelector('h3');
    var description = card.querySelector('p');
    var image = card.querySelector('img');
    if (title) title.textContent = service[0];
    if (description) description.textContent = service[1];
    if (image) image.src = service[2];
    var serviceLink = card.querySelector('.service-link');
    if (serviceLink) serviceLink.href = 'https://wa.me/5511978514982?text=' + encodeURIComponent('Olá! Gostaria de solicitar um orçamento para ' + service[0] + '.');
  });

  document.querySelectorAll('img').forEach(function (image) {
    image.decoding = 'async';
    if (!image.closest('.site-header, .footer')) image.loading = 'lazy';
    image.addEventListener('error', function () {
      image.classList.add('fallback');
      image.removeAttribute('src');
    }, { once: true });
  });

  document.querySelectorAll('[data-current-year]').forEach(function (element) {
    element.textContent = new Date().getFullYear();
  });
}());
