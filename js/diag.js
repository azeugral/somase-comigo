(() => {
  const $ = id => document.getElementById(id);
  const ZAP = '5515992434141', EMAIL = 'somasecomigo@gmail.com';

  // nav (celular)
  const nav = document.querySelector('.nav');
  const onScroll = () => nav.classList.toggle('sol', scrollY > 12);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  $('abre').addEventListener('click', () => {
    const on = $('menu').classList.toggle('on');
    $('abre').setAttribute('aria-expanded', on); $('abre').textContent = on ? 'Fechar' : 'Menu';
  });

  // conteúdo do diagnóstico original (perguntas, áreas e soluções mantidas)
  const AREAS = {
    org: 'Organização', caixa: 'Fluxo de caixa', preco: 'Precificação e lucro',
    divida: 'Dívidas e crédito', plan: 'Planejamento', sist: 'Sistemas e tributos'
  };
  const CURTO = { org: 'ORGANIZAÇÃO', caixa: 'FLUXO DE CAIXA', preco: 'PREÇO E LUCRO', divida: 'DÍVIDAS E CRÉDITO', plan: 'PLANEJAMENTO', sist: 'SISTEMAS E TRIBUTOS' };
  const Q = [
    { a: 'org', t: 'Suas contas pessoais e as da empresa são separadas?', o: ['Sim, totalmente separadas, e retiro só o pró-labore', 'Tenho contas separadas, mas às vezes misturo', 'Tenho conta PJ, mas pago muita coisa pessoal por ela', 'Não, uso tudo junto na mesma conta'] },
    { a: 'org', t: 'Como você registra as entradas e saídas do negócio?', o: ['Sistema ou planilha atualizada toda semana', 'Planilha, mas atualizo de vez em quando', 'Anoto em caderno ou olho só o extrato', 'Não registro'] },
    { a: 'caixa', t: 'Você sabe exatamente quanto sobrou no caixa no último mês?', o: ['Sim, sei o valor exato', 'Tenho uma ideia aproximada', 'Só sei se sobrou ou faltou', 'Não faço ideia'] },
    { a: 'caixa', t: 'Sua empresa tem reserva de caixa para imprevistos?', o: ['Sim, para 3 meses ou mais de despesas', 'Para cerca de 1 mês', 'Algo bem pequeno, menos de 1 mês', 'Não tenho reserva'] },
    { a: 'preco', t: 'Como você define o preço dos seus serviços ou produtos?', o: ['Com base em custos, despesas, impostos e margem desejada', 'Custo do produto ou serviço mais uma porcentagem', 'Olhando o preço da concorrência', 'No feeling, pelo que o cliente aceita pagar'] },
    { a: 'preco', t: 'Você conhece sua margem de lucro e seu ponto de equilíbrio?', o: ['Sim, acompanho os dois todo mês', 'Conheço a margem, mas não o ponto de equilíbrio', 'Tenho uma noção vaga', 'Não sei o que são ou não calculo'] },
    { a: 'divida', t: 'Como está a situação de dívidas da empresa hoje?', o: ['Sem dívidas, ou só financiamentos planejados e em dia', 'Algumas dívidas, mas todas em dia', 'Dívidas pesando no caixa, com alguns atrasos', 'Muitas dívidas e atrasos frequentes'] },
    { a: 'divida', t: 'Com que frequência você usa cheque especial, cartão ou empréstimo para pagar as contas do mês?', o: ['Nunca', 'Raramente, em meses atípicos', 'Com frequência', 'Todo mês'] },
    { a: 'plan', t: 'Você tem orçamento e metas financeiras definidos para o próximo ano?', o: ['Sim, por escrito, e acompanho todo mês', 'Tenho metas, mas não acompanho', 'Só na cabeça', 'Não tenho'] },
    { a: 'plan', t: 'Você tem um pró-labore (salário) fixo definido para si?', o: ['Sim, valor fixo e compatível com o negócio', 'Sim, mas nem sempre consigo retirar', 'Retiro quando sobra', 'Não, tiro dinheiro conforme preciso'] },
    { a: 'sist', t: 'Você sabe qual é o seu regime tributário e como a Reforma Tributária vai afetar o seu negócio?', o: ['Sim, e já estou me preparando', 'Sei meu regime, mas não entendo o impacto da Reforma', 'Deixo tudo com o contador e não acompanho', 'Não sei qual é meu regime'] },
    { a: 'sist', t: 'Quanto da sua rotina financeira é automatizada (conciliação, cobranças, relatórios)?', o: ['Quase tudo automatizado, com relatórios prontos', 'Parte automatizada', 'Quase tudo manual', 'Tudo manual, e eu mesma(o) faço quando dá tempo'] }
  ];
  const SOL = {
    org: { t: 'Diagnóstico Financeiro e Estruturação', d: 'Separamos de vez o pessoal do empresarial e montamos a base para você enxergar os números reais do negócio.', i: ['Separação PF × PJ e regras de retirada', 'Plano de contas sob medida para o seu segmento', 'Rotina simples de registro e conciliação'] },
    caixa: { t: 'Gestão Financeira Mensal (CFO terceirizado)', d: 'Eu assumo o acompanhamento do seu financeiro todo mês, para você decidir com dados e não com o saldo do banco.', i: ['Fluxo de caixa projetado e acompanhado', 'Relatórios mensais com indicadores claros', 'Construção da reserva de caixa'] },
    preco: { t: 'Precificação Estratégica e Análise de Lucro', d: 'Descobrimos quanto cada serviço realmente dá de lucro e ajustamos os preços para o negócio crescer com margem.', i: ['Custo real de cada serviço ou produto', 'Margem de contribuição e ponto de equilíbrio', 'Tabela de preços estratégica'] },
    divida: { t: 'Negociação de Dívidas e Crédito Inteligente', d: 'Organizamos o endividamento, negociamos com credores e usamos o crédito a favor do negócio, não contra ele.', i: ['Mapa completo das dívidas e custo efetivo', 'Estratégia de negociação e renegociação', 'Crédito mais barato e alinhado ao caixa'] },
    plan: { t: 'Planejamento Orçamentário e Estratégico', d: 'Transformamos seus objetivos em um orçamento anual com metas mensais e acompanhamento até o fim do ano.', i: ['Orçamento anual mês a mês', 'Pró-labore sustentável', 'Metas de faturamento e lucro com acompanhamento'] },
    sist: { t: 'Automação Financeira e Preparação Tributária', d: 'Automatizamos a rotina e preparamos o negócio para a Reforma Tributária, evitando surpresas e economizando tempo.', i: ['Ferramentas e automações para a rotina financeira', 'Revisão do regime e impactos da Reforma Tributária', 'Relatórios automáticos para decisões rápidas'] }
  };

  let idx = 0, ans = Array(Q.length).fill(null), nome = '', seg = '', zap = '', mail = '';
  const etapas = ['inicio', 'quiz', 'result'];
  const show = id => { etapas.forEach(s => $(s).hidden = s !== id); scrollTo({ top: 0, behavior: 'smooth' }); };

  // máscara do WhatsApp
  $('zap').addEventListener('input', e => {
    const d = e.target.value.replace(/\D/g, '').slice(0, 11);
    e.target.value = d.length > 6 ? `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}` : d.length > 2 ? `(${d.slice(0, 2)}) ${d.slice(2)}` : d;
  });

  $('fichaForm').addEventListener('submit', e => {
    e.preventDefault();
    nome = $('nome').value.trim(); seg = $('seg').value; zap = $('zap').value.trim(); mail = $('mail').value.trim();
    if (!nome || zap.replace(/\D/g, '').length < 10) { $('err').hidden = false; return; }
    $('err').hidden = true; idx = 0; show('quiz'); render();
  });

  const LET = ['A', 'B', 'C', 'D'];
  function render() {
    const q = Q[idx];
    $('pbar').style.transform = `scaleX(${(idx + (ans[idx] !== null ? 1 : 0)) / Q.length})`;
    $('pcount').textContent = `Pergunta ${idx + 1} de ${Q.length}`;
    $('qarea').textContent = AREAS[q.a];
    const palco = $('palco');
    palco.classList.remove('entra'); void palco.offsetWidth; palco.classList.add('entra');
    $('qtext').textContent = q.t;
    $('opts').innerHTML = '';
    q.o.forEach((txt, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'dg-op' + (ans[idx] === i ? ' sel' : '');
      b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', ans[idx] === i);
      b.innerHTML = `<b>${LET[i]}</b><span></span>`; b.querySelector('span').textContent = txt;
      b.onclick = () => {
        ans[idx] = i;
        [...$('opts').children].forEach((x, j) => { x.classList.toggle('sel', j === i); x.setAttribute('aria-checked', j === i); });
        $('next').disabled = false;
        $('pbar').style.transform = `scaleX(${(idx + 1) / Q.length})`;
        setTimeout(() => { if (idx < Q.length - 1) { idx++; render(); } else finish(); }, 320);
      };
      $('opts').appendChild(b);
    });
    $('back').style.visibility = idx === 0 ? 'hidden' : 'visible';
    $('next').disabled = ans[idx] === null;
    $('next').textContent = idx === Q.length - 1 ? 'Ver meu resultado' : 'Próxima';
  }
  $('next').onclick = () => { if (ans[idx] === null) return; if (idx < Q.length - 1) { idx++; render(); } else finish(); };
  $('back').onclick = () => { if (idx > 0) { idx--; render(); } };
  addEventListener('keydown', e => {
    if ($('quiz').hidden) return;
    const k = e.key.toUpperCase(), i = LET.indexOf(k) > -1 ? LET.indexOf(k) : ['1', '2', '3', '4'].indexOf(k);
    if (i > -1) $('opts').children[i]?.click();
  });
  $('redo').onclick = () => { ans = Array(Q.length).fill(null); idx = 0; show('inicio'); };

  function finish() {
    const nota = {};
    Object.keys(AREAS).forEach(k => {
      const qs = Q.map((q, i) => [q, i]).filter(([q]) => q.a === k);
      nota[k] = Math.round(qs.reduce((s, [, i]) => s + (3 - ans[i]), 0) / (qs.length * 3) * 100);
    });
    const total = Math.round(ans.reduce((s, a) => s + (3 - a), 0) / (Q.length * 3) * 100);
    const pn = nome.split(' ')[0];
    let lvl, title, desc, cls;
    if (total < 40) { lvl = 'Alerta vermelho'; cls = 'r'; title = `${pn}, o seu negócio está pedindo socorro financeiro`; desc = 'Hoje o dinheiro está comandando o negócio, e não o contrário. A boa notícia: com estrutura e método, dá para virar esse jogo em poucos meses.'; }
    else if (total < 70) { lvl = 'Atenção'; cls = 'a'; title = `${pn}, existe base, mas o dinheiro está escapando`; desc = 'Você já faz parte do caminho, mas há pontos cegos que custam lucro todo mês. Ajustando as áreas abaixo, o negócio ganha previsibilidade e margem.'; }
    else { lvl = 'Gestão saudável'; cls = 'v'; title = `${pn}, a sua gestão está no caminho certo`; desc = 'Agora o desafio é escalar com segurança: planejamento estratégico, indicadores e automação para crescer sem perder o controle.'; }
    $('lvl').textContent = lvl; $('lvl').className = 'sob nv-' + cls;
    $('rtitle').textContent = title; $('rdesc').textContent = desc;

    const order = Object.keys(AREAS).sort((a, b) => nota[a] - nota[b]);
    const pri = p => p < 40 ? ['Prioridade alta', 'r'] : p < 70 ? ['Prioridade média', 'a'] : ['Para evoluir', 'v'];

    // recibo da máquina de somar
    const hoje = new Date().toLocaleDateString('pt-BR');
    const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const linhas = [
      `<p class="rl rc"><span>DIAGNÓSTICO SOMASE</span></p>`,
      `<p class="rl rm"><span>${esc(nome.toUpperCase().slice(0, 26))}</span><span>${hoje}</span></p>`,
      ...Object.keys(AREAS).map(k => `<p class="rl"><span>${CURTO[k]}</span><span class="n-${pri(nota[k])[1]}">${String(nota[k]).padStart(3, ' ')}</span></p>`),
      `<p class="rl rt"></p>`,
      `<p class="rl rtot n-${cls}"><span>NOTA GERAL</span><span><b data-n="${total}">0</b>/100</span></p>`,
      `<p class="rl rnv"><span>${lvl.toUpperCase()}</span></p>`
    ];
    $('recibo').innerHTML = linhas.join('');
    $('recibo').querySelectorAll('.rl').forEach((l, i) => l.style.animationDelay = (0.2 + i * 0.13) + 's');
    const nb = $('recibo').querySelector('[data-n]');
    setTimeout(() => {
      let c = 0; const t = setInterval(() => { c = Math.min(total, c + 2); nb.textContent = c; if (c >= total) clearInterval(t); }, 16);
    }, 0.2e3 + 9 * 130);

    $('sols').innerHTML = order.map((k, i) => {
      const [p, c] = pri(nota[k]);
      return `<article class="dg-sol p-${c}"><div class="dg-sol-cab"><span class="dg-sol-p">${i + 1}º · ${p}</span><span class="dg-sol-a">${AREAS[k]} · ${nota[k]}/100</span></div>
        <h3>${SOL[k].t}</h3><p>${SOL[k].d}</p><ul>${SOL[k].i.map(x => `<li>${x}</li>`).join('')}</ul></article>`;
    }).join('');

    // mensagens prontas
    const resumo = [`Olá, Maria Angélica! Fiz o *diagnóstico financeiro* no site.`, '',
      `*Nome:* ${nome}`, `*WhatsApp:* ${zap}`, mail ? `*E-mail:* ${mail}` : null, seg ? `*Segmento:* ${seg}` : null,
      `*Nota geral:* ${total}/100 (${lvl})`, '',
      ...Object.keys(AREAS).map(k => `• ${AREAS[k]}: ${nota[k]}/100`), '',
      `*Prioridade:* ${AREAS[order[0]]}`, 'Quero conversar sobre as soluções.'].filter(l => l !== null);
    const respostas = Q.map((q, i) => `${i + 1}. ${q.t}\n   → ${q.o[ans[i]]}`).join('\n');
    $('zapbtn').href = `https://wa.me/${ZAP}?text=${encodeURIComponent(resumo.join('\n'))}`;
    $('mailbtn').href = `mailto:${EMAIL}?subject=${encodeURIComponent('Diagnóstico Financeiro - ' + nome)}&body=${encodeURIComponent(resumo.join('\n').replace(/\*/g, '') + '\n\nRESPOSTAS:\n' + respostas)}`;

    // no domínio oficial o lead continua indo para o enviar.php, como no site atual
    if (/somasecomigo\.com\.br$/.test(location.hostname)) {
      const data = { Nome: nome, WhatsApp: zap, 'E-mail': mail || '-', Segmento: seg || '-', 'Nota geral': `${total}/100 — ${lvl}`, 'Área prioritária': AREAS[order[0]] };
      Object.keys(AREAS).forEach(k => data['Nota · ' + AREAS[k]] = nota[k] + '/100');
      data['Respostas completas'] = respostas; data.Data = new Date().toLocaleString('pt-BR');
      fetch('./enviar.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }).catch(() => {});
    }
    show('result');
  }
})();
