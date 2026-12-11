(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const ZAP = '5515992434141';

  // nav
  const nav = $('.nav');
  const onScroll = () => nav.classList.toggle('sol', scrollY > 12);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const abre = $('#abre'), menu = $('#menu');
  abre.addEventListener('click', () => {
    const on = menu.classList.toggle('on');
    abre.setAttribute('aria-expanded', on); abre.textContent = on ? 'Fechar' : 'Menu';
  });
  $$('#menu a').forEach(a => a.addEventListener('click', () => { menu.classList.remove('on'); abre.setAttribute('aria-expanded', false); abre.textContent = 'Menu'; }));

  // fita da máquina de somar: imprime linha a linha (~1,6 s), segura, rasga e reimprime (ciclo ~6 s)
  const fita = $('.fita'), linhas = $$('.fita .l');
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  linhas.forEach((l, i) => l.style.animationDelay = (0.25 + i * 0.16) + 's');
  if (reduz) fita.classList.add('on');
  else {
    const ciclo = () => {
      fita.classList.remove('sai'); fita.classList.remove('on'); void fita.offsetWidth; fita.classList.add('on');
      setTimeout(() => fita.classList.add('sai'), 5200);
    };
    ciclo(); setInterval(ciclo, 5800);
    document.addEventListener('visibilitychange', () => { fita.style.animationPlayState = document.hidden ? 'paused' : 'running'; });
  }

  // entrada ao rolar: centro da tela primeiro
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const r = e.target.getBoundingClientRect();
    const d = Math.abs((r.left + r.width / 2) - innerWidth / 2) / innerWidth;
    e.target.style.transitionDelay = (d * 0.35).toFixed(2) + 's';
    e.target.classList.add('vis'); io.unobserve(e.target);
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('.rev').forEach(el => io.observe(el));

  // filtros de serviços
  $$('.filtros button').forEach(b => b.addEventListener('click', () => {
    $$('.filtros button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); });
    const f = b.dataset.f;
    $$('.serv').forEach(s => s.classList.toggle('fora', f !== 'todos' && s.dataset.t !== f));
  }));

  // "quero este serviço" preenche o formulário
  $$('.quero').forEach(a => a.addEventListener('click', () => { $('#servico').value = a.dataset.s; }));

  // formulário -> WhatsApp
  const form = $('#form');
  form.addEventListener('submit', ev => {
    ev.preventDefault();
    const f = new FormData(form), nome = (f.get('nome') || '').trim(), erro = $('.erro', form);
    if (!nome) { erro.hidden = false; form.nome.focus(); return; }
    erro.hidden = true;
    const l = [`Olá, Maria Angélica! Sou *${nome}* e quero agendar uma conversa de diagnóstico.`];
    if (f.get('empresa').trim()) l.push(`*Empresa:* ${f.get('empresa').trim()}`);
    l.push(`*O que mais pesa:* ${f.get('dor')}`);
    l.push(`*Serviço de interesse:* ${f.get('servico')}`);
    l.push(`*Faturamento mensal:* ${f.get('fat')}`);
    l.push(`*Atendimento:* ${f.get('local')}`);
    if (f.get('msg').trim()) l.push(`*Momento da empresa:* ${f.get('msg').trim()}`);
    l.push('', '(pedido enviado pelo site)');
    window.open(`https://wa.me/${ZAP}?text=${encodeURIComponent(l.join('\n'))}`, '_blank', 'noopener');
  });
})();
