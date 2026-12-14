const MODALITIES_DATA = [
  { name: 'Golden Fit', cat: 'Aulas de Grupo', intensity: 'Moderada', duration: '45 min', desc: 'Treino intervalado em circuito de estações ao nível do treino funcional.' },
  { name: 'Crosstraining', cat: 'Aulas de Grupo', intensity: 'Alta', duration: '45 min', desc: 'Exercícios musculares e cardio de alta intensidade em circuito.' },
  { name: 'Funcional', cat: 'Aulas de Grupo', intensity: 'Moderada', duration: '30 min', desc: 'Melhora a condição física imitando movimentos naturais do dia a dia.' },
  { name: 'Cycling', cat: 'Aulas de Grupo', intensity: 'Moderada / Alta', duration: '30 ou 45 min', desc: 'Trajeto simulado de bicicleta com elevado gasto calórico e aumento de VO2.' },
  { name: 'Pump', cat: 'Aulas de Grupo', intensity: 'Moderada / Alta', duration: '45 min', desc: 'Treino localizado com barra e pesos para força, definição e tonificação.' },
  { name: 'Golden Boxe & Fight', cat: 'Aulas de Grupo', intensity: 'Moderada / Alta', duration: '45 min', desc: 'Técnicas de combate com Standing Bag e exercícios funcionais.' },
  { name: 'GAP & Booty', cat: 'Aulas de Grupo', intensity: 'Moderada / Alta', duration: '30 / 45 min', desc: 'Focado em Glúteos, Abdominais e Pernas com cargas ajustáveis.' },
  { name: 'HIIT / HIIT Cardio', cat: 'Aulas de Grupo', intensity: 'Alta', duration: '30 min', desc: 'Treino intervalado de alta intensidade para redução de gordura corporal.' },
  { name: 'Zumba / Dança', cat: 'Aulas de Grupo', intensity: 'Baixa / Moderada', duration: '45 min', desc: 'Dança fitness com benefícios cardiovasculares e tonificação total.' },
  { name: 'Activation', cat: 'Aulas de Grupo', intensity: 'Baixa / Moderada', duration: '30 min', desc: 'Treino dinâmico de baixo impacto com bandas elásticas, halteres e peso corporal para força, estabilidade e mobilidade articular.' },
  { name: 'Activation', cat: 'Aulas de Grupo', intensity: 'Baixa / Moderada', duration: '30 min', desc: 'Treino dinâmico de baixo impacto com bandas elásticas, halteres e peso corporal para força, estabilidade e mobilidade articular.' },
  { name: 'Balance', cat: 'Holísticas', intensity: 'Baixa', duration: '45 min', desc: 'Alongamentos dinâmicos baseados em Yoga, Tai-Chi e Pilates.' },
  { name: 'Mobilidade & Flow Move', cat: 'Holísticas', intensity: 'Baixa / Moderada', duration: '30 min', desc: 'Amplitude articular, flexibilidade e movimentos fluidos sem restrições.' },
  { name: 'Método DeRose', cat: 'Holísticas', intensity: 'Baixa', duration: '45 min', desc: 'SwáSthya Yôga, reeducação respiratória e técnicas psicofísicas.' },
  { name: 'Pilates & Clínico', cat: 'Holísticas', intensity: 'Baixa', duration: '45 min', desc: 'Melhora a postura, reforça o core e alivia dores articulares.' },
  { name: 'Hidroginástica', cat: 'Aquáticas', intensity: 'Baixa / Moderada', duration: '45 min', desc: 'Ginástica em meio aquático com baixo impacto articular.' },
  { name: 'Natação Infantil & Bebés', cat: 'Aquáticas', intensity: 'Ensino', duration: '45 min', desc: 'Dos 6 meses aos 8 anos: adaptação aquática, autonomia e estilos de nado.' },
  { name: 'Cardiofitness & Musculação', cat: 'Individuais', intensity: 'Personalizável', duration: 'Plano individual', desc: 'Equipamentos computorizados, pesos livres e acompanhamento PT.' }
];

const CLASSES_DATA = [
  { day: 'Segunda', time: '08:30', name: 'Hidro', category: 'Água', duration: '45 min', instructor: 'Cris Frazão (CF)' },
  { day: 'Segunda', time: '09:15', name: 'Hidro', category: 'Água', duration: '45 min', instructor: 'Cris Frazão (CF)' },
  { day: 'Segunda', time: '10:00', name: 'Pilates Clínico', category: 'Aula particular', duration: '45 min', instructor: 'Ricardo Tavares (RT)' },
  { day: 'Segunda', time: '10:30', name: 'Funcional', category: 'Resistência / Força', duration: '30 min', instructor: 'Cris Frazão (CF)' },
  { day: 'Segunda', time: '11:00', name: 'Mobility', category: 'Corpo & Mente', duration: '30 min', instructor: 'Cris Frazão (CF)' },
  { day: 'Segunda', time: '15:00', name: 'Hidro', category: 'Água', duration: '45 min', instructor: 'João Santos (JS)' },
  { day: 'Segunda', time: '18:00', name: 'Hidro', category: 'Água', duration: '45 min', instructor: 'João Santos (JS)' },
  { day: 'Segunda', time: '18:15', name: 'Golden Boxe', category: 'Cardio', duration: '45 min', instructor: 'Cris Frazão (CF)' },
  { day: 'Segunda', time: '19:15', name: 'Cycling', category: 'Cardio', duration: '45 min', instructor: 'Luís Miguel (LM)' },
  { day: 'Segunda', time: '19:15', name: 'Pilates', category: 'Corpo & Mente', duration: '45 min', instructor: 'João Santos (JS)' },
  { day: 'Segunda', time: '19:15', name: 'GAP', category: 'Resistência / Força', duration: '45 min', instructor: 'Cris Frazão (CF)' },
  { day: 'Segunda', time: '20:15', name: 'Hidro', category: 'Água', duration: '45 min', instructor: 'Luís Miguel (LM)' },
  { day: 'Terça', time: '07:30', name: 'GoldenFit', category: 'Resistência / Força', duration: '45 min', instructor: 'Cris Frazão (CF)' },
  { day: 'Terça', time: '08:30', name: 'Hidro', category: 'Água', duration: '45 min', instructor: 'IG' },
  { day: 'Terça', time: '09:15', name: 'Hidro', category: 'Água', duration: '45 min', instructor: 'IG' },
  { day: 'Terça', time: '09:30', name: 'GAP', category: 'Resistência / Força', duration: '45 min', instructor: 'Gonçalo Silva (GS)' },
  { day: 'Terça', time: '10:30', name: 'Zumba', category: 'Fun', duration: '45 min', instructor: 'Nuno Cruz (NC)' },
  { day: 'Terça', time: '17:15', name: 'Natação Infantil', category: 'Ensino', duration: '45 min', instructor: 'João Santos (JS)' },
  { day: 'Terça', time: '18:00', name: 'Booty', category: 'Resistência / Força', duration: '30 min', instructor: 'Ana Rocha (AR)' },
  { day: 'Terça', time: '18:15', name: 'Pilates Clínico', category: 'Aula particular', duration: '45 min', instructor: 'João Santos (JS)' },
  { day: 'Terça', time: '18:30', name: 'HIIT Cardio', category: 'Extreme', duration: '30 min', instructor: 'Ana Rocha (AR)' },
  { day: 'Terça', time: '19:05', name: 'Cycling', category: 'Cardio', duration: '45 min', instructor: 'Pedro Rê (PR)' },
  { day: 'Terça', time: '19:15', name: 'Pilates', category: 'Corpo & Mente', duration: '45 min', instructor: 'Ricardo Tavares (RT)' },
  { day: 'Terça', time: '19:15', name: 'Combat', category: 'Cardio', duration: '45 min', instructor: 'Ana Rocha (AR)' },
  { day: 'Terça', time: '20:15', name: 'Hidro', category: 'Água', duration: '45 min', instructor: 'Ricardo Tavares (RT)' },
  { day: 'Quarta', time: '07:30', name: 'GoldenFit', category: 'Resistência / Força', duration: '45 min', instructor: 'Cris Frazão (CF)' },
  { day: 'Quarta', time: '08:30', name: 'Hidro', category: 'Água', duration: '45 min', instructor: 'Luís Miguel (LM)' },
  { day: 'Quarta', time: '09:15', name: 'Hidro', category: 'Água', duration: '45 min', instructor: 'Filipa Costa (FC)' },
  { day: 'Quarta', time: '10:30', name: 'Cycling', category: 'Cardio', duration: '30 min', instructor: 'Filipa Costa (FC)' },
  { day: 'Quarta', time: '11:00', name: 'Mobility', category: 'Corpo & Mente', duration: '30 min', instructor: 'Filipa Costa (FC)' },
  { day: 'Quarta', time: '15:00', name: 'Hidro', category: 'Água', duration: '45 min', instructor: 'Carolina Pinto (CP)' },
  { day: 'Quarta', time: '18:00', name: 'Hidro', category: 'Água', duration: '45 min', instructor: 'João Santos (JS)' },
  { day: 'Quarta', time: '18:15', name: 'Balance', category: 'Corpo & Mente', duration: '45 min', instructor: 'Luís Miguel (LM)' },
  { day: 'Quarta', time: '18:15', name: 'Pump', category: 'Resistência / Força', duration: '45 min', instructor: 'Gonçalo Silva (GS)' },
  { day: 'Quarta', time: '19:05', name: 'Zumba', category: 'Fun', duration: '45 min', instructor: 'Nuno Cruz (NC)' },
  { day: 'Quarta', time: '19:15', name: 'Cycling', category: 'Cardio', duration: '45 min', instructor: 'Luís Miguel (LM)' },
  { day: 'Quarta', time: '19:30', name: 'DeRose', category: 'Corpo & Mente', duration: '45 min', instructor: 'Hugo Rua (HR)' },
  { day: 'Quarta', time: '20:15', name: 'Hidro', category: 'Água', duration: '45 min', instructor: 'Luís Miguel (LM)' },
  { day: 'Quinta', time: '07:30', name: 'GoldenFit', category: 'Resistência / Força', duration: '45 min', instructor: 'Carolina Pinto (CP)' },
  { day: 'Quinta', time: '08:30', name: 'Hidro', category: 'Água', duration: '45 min', instructor: 'Carolina Pinto (CP)' },
  { day: 'Quinta', time: '09:15', name: 'Hidro', category: 'Água', duration: '45 min', instructor: 'Carolina Pinto (CP)' },
  { day: 'Quinta', time: '09:30', name: 'Zumba', category: 'Fun', duration: '45 min', instructor: 'Nuno Cruz (NC)' },
  { day: 'Quinta', time: '10:00', name: 'Pilates Clínico', category: 'Aula particular', duration: '45 min', instructor: 'Ricardo Tavares (RT)' },
  { day: 'Quinta', time: '10:30', name: 'Activation', category: 'Cardio', duration: '30 min', instructor: 'KC' },
  { day: 'Quinta', time: '11:00', name: 'Flow Move', category: 'Corpo & Mente', duration: '30 min', instructor: 'KC' },
  { day: 'Quinta', time: '17:15', name: 'Natação Infantil', category: 'Ensino', duration: '45 min', instructor: 'João Santos (JS)' },
  { day: 'Quinta', time: '18:00', name: 'Total Abs', category: 'Resistência / Força', duration: '20 min', instructor: 'João Mouro (JM)' },
  { day: 'Quinta', time: '18:15', name: 'Pilates Clínico', category: 'Aula particular', duration: '45 min', instructor: 'João Santos (JS)' },
  { day: 'Quinta', time: '18:30', name: 'HIIT', category: 'Extreme', duration: '30 min', instructor: 'João Mouro (JM)' },
  { day: 'Quinta', time: '19:05', name: 'Cycling', category: 'Cardio', duration: '45 min', instructor: 'João Mouro (JM)' },
  { day: 'Quinta', time: '19:15', name: 'Pilates', category: 'Corpo & Mente', duration: '45 min', instructor: 'João Santos (JS)' },
  { day: 'Quinta', time: '19:15', name: 'Golden Fight', category: 'Cardio', duration: '45 min', instructor: 'Cris Frazão (CF)' },
  { day: 'Quinta', time: '20:15', name: 'Hidro', category: 'Água', duration: '45 min', instructor: 'Cris Frazão (CF)' },
  { day: 'Sexta', time: '08:30', name: 'Hidro', category: 'Água', duration: '45 min', instructor: 'João Mouro (JM)' },
  { day: 'Sexta', time: '09:15', name: 'Hidro', category: 'Água', duration: '45 min', instructor: 'João Mouro (JM)' },
  { day: 'Sexta', time: '10:30', name: 'Cycling', category: 'Cardio', duration: '30 min', instructor: 'João Mouro (JM)' },
  { day: 'Sexta', time: '11:00', name: 'Funcional', category: 'Resistência / Força', duration: '30 min', instructor: 'João Mouro (JM)' },
  { day: 'Sexta', time: '18:15', name: 'GAP', category: 'Resistência / Força', duration: '45 min', instructor: 'Cris Frazão (CF)' },
  { day: 'Sexta', time: '19:15', name: 'Pilates', category: 'Corpo & Mente', duration: '45 min', instructor: 'Luís Miguel (LM)' },
  { day: 'Sexta', time: '19:15', name: 'Crosstraining', category: 'Extreme', duration: '45 min', instructor: 'Cris Frazão (CF)' },
  { day: 'Sexta', time: '20:15', name: 'Hidro', category: 'Água', duration: '45 min', instructor: 'Luís Miguel (LM)' },
  { day: 'Sábado', time: '09:30', name: 'DeRose', category: 'Corpo & Mente', duration: '45 min', instructor: 'Hugo Rua (HR)' },
  { day: 'Sábado', time: '10:00', name: 'GoldenFit', category: 'Resistência / Força', duration: '45 min', instructor: 'Cris Frazão (CF)' },
  { day: 'Sábado', time: '11:00', name: 'Natação Bebés', category: 'Ensino', duration: '45 min', instructor: 'Cris Frazão (CF)' }
];

let selectedModCat = 'Todas';
let selectedDay = 'Segunda';
let selectedCat = 'Todas';

function renderModalities() {
  const el = document.getElementById('modalitiesGrid');
  if (!el) return;
  const list = MODALITIES_DATA.filter((m) => selectedModCat === 'Todas' || m.cat === selectedModCat);
  el.innerHTML = list.map((m) => {
    const isAqua = m.cat === 'Aquáticas';
    const label = isAqua ? 'PEDIR INFORMAÇÃO →' : 'EXPERIMENTAR 1 DIA GRÁTIS →';
    return `
    <article class="p2-card">
      <span class="p2-card-meta">${m.cat} · ${m.duration}</span>
      <h3>${m.name}</h3>
      <p>${m.desc}</p>
      <button class="p2-link try-btn" data-interest="${m.name}">${label}</button>
    </article>
  `;
  }).join('');
  el.querySelectorAll('.try-btn').forEach((b) => b.addEventListener('click', () => openTrialModal(b.dataset.interest)));
}

function renderSchedule() {
  const el = document.getElementById('scheduleList');
  if (!el) return;
  const list = CLASSES_DATA.filter((c) => c.day === selectedDay && (selectedCat === 'Todas' || c.category === selectedCat));
  if (!list.length) {
    el.innerHTML = `<div class="p2-card"><p>Sem aulas nesta categoria para ${selectedDay}.</p></div>`;
    return;
  }
  el.innerHTML = list.map((c) => {
    const isAqua = c.category === 'Água' || c.category === 'Ensino';
    const label = isAqua ? 'PEDIR INFORMAÇÃO →' : 'RESERVAR 1 DIA GRÁTIS →';
    return `
    <article class="p2-card">
      <span class="p2-card-meta">${c.time} · ${c.duration} · ${c.category}</span>
      <h3>${c.name}</h3>
      <p>${c.instructor}</p>
      <button class="p2-link try-btn" data-interest="${c.name} (${c.day} ${c.time})">${label}</button>
    </article>
  `;
  }).join('');
  el.querySelectorAll('.try-btn').forEach((b) => b.addEventListener('click', () => openTrialModal(b.dataset.interest)));
}

function closeMobileNav() {
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('mainNav');
  if (nav) nav.classList.remove('open');
  if (toggle) toggle.setAttribute('aria-expanded', 'false');
}

function closeTrialModal() {
  const modal = document.getElementById('trialModal');
  if (!modal) return;
  modal.hidden = true;
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}

function updateMinorOptionVisibility() {
  const select = document.getElementById('trialInterest');
  const minorCheckLabel = document.querySelector('.p2-check-minor');
  const isMinorCheck = document.getElementById('isMinorCheck');
  const minorAuthBlock = document.getElementById('minorAuthBlock');
  const guardianNameInput = document.getElementById('guardianName');
  const guardianIdInput = document.getElementById('guardianId');
  const isLaser = select && select.value === 'Depilação a Laser Díodo';

  if (minorCheckLabel) minorCheckLabel.hidden = isLaser;
  if (isLaser) {
    if (isMinorCheck) isMinorCheck.checked = false;
    if (minorAuthBlock) minorAuthBlock.hidden = true;
    if (guardianNameInput) guardianNameInput.required = false;
    if (guardianIdInput) guardianIdInput.required = false;
  }
}

function openTrialModal(interest) {
  const modal = document.getElementById('trialModal');
  const select = document.getElementById('trialInterest');
  const fb = document.getElementById('trialFeedback');
  closeMobileNav();
  if (fb) fb.innerHTML = '';
  if (interest && select) {
    if (!Array.from(select.options).some((o) => o.value === interest)) {
      const opt = document.createElement('option');
      opt.value = interest;
      opt.textContent = interest;
      select.appendChild(opt);
    }
    select.value = interest;
  }
  updateMinorOptionVisibility();
  modal.hidden = false;
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}

function buildContactLinks(name, phone, email, interest, minorInfo = '') {
  const msg = `Olá Golden Club! O meu nome é ${name} (${phone}/ ${email}) e gostaria de agendar: ${interest}.${minorInfo}`;
  const whatsappUrl = `https://wa.me/351963015748?text=${encodeURIComponent(msg)}`;
  const mailtoUrl = `mailto:geral@goldenclub.pt?subject=${encodeURIComponent('Pedido via Site: ' + interest)}&body=${encodeURIComponent(msg)}`;
  return { whatsappUrl, mailtoUrl };
}

  function buildAuthDocUrl() {
    const params = new URLSearchParams();
    const name = document.getElementById('trialName')?.value.trim();
    const phone = document.getElementById('trialPhone')?.value.trim();
    const email = document.getElementById('trialEmail')?.value.trim();
    const interest = document.getElementById('trialInterest')?.value;
    const guardian = document.getElementById('guardianName')?.value.trim();
    if (name) params.set('menor', name);
    if (interest) params.set('atividade', interest);
    if (guardian) params.set('encarregado', guardian);
    if (phone) params.set('telemovel', phone);
    if (email) params.set('email', email);
    const qs = params.toString();
    return qs ? `autorizacao-menor.html?${qs}` : 'autorizacao-menor.html';
  }

  document.addEventListener('DOMContentLoaded', () => {
    const y = document.getElementById('currentYear');
    if (y) y.textContent = new Date().getFullYear();

    const header = document.querySelector('.p2-header');
    window.addEventListener('scroll', () => header && header.classList.toggle('scrolled', window.scrollY > 20), { passive: true });

    document.querySelectorAll('.p2-brand').forEach((brand) => {
      brand.addEventListener('click', (e) => {
        e.preventDefault();
        closeMobileNav();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    const toggle = document.getElementById('navToggle');
    const nav = document.getElementById('mainNav');
    if (toggle && nav) {
      toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(isOpen));
      });
      nav.querySelectorAll('a, button').forEach((item) => {
        item.addEventListener('click', closeMobileNav);
      });
      document.addEventListener('click', (e) => {
        if (nav.classList.contains('open') && !nav.contains(e.target) && !toggle.contains(e.target)) {
          closeMobileNav();
        }
      });
    }

    document.querySelectorAll('#modalityFilters .p2-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#modalityFilters .p2-chip').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        selectedModCat = btn.dataset.modCat;
        renderModalities();
      });
    });

    document.querySelectorAll('#dayFilters .p2-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#dayFilters .p2-chip').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        selectedDay = btn.dataset.day;
        renderSchedule();
      });
    });

    document.querySelectorAll('#categoryFilters .p2-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#categoryFilters .p2-chip').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        selectedCat = btn.dataset.category;
        renderSchedule();
      });
    });

    document.querySelectorAll('.open-trial-btn').forEach((btn) => btn.addEventListener('click', () => openTrialModal(btn.dataset.interest)));
    const modal = document.getElementById('trialModal');
    const closeBtn = document.getElementById('closeModalBtn');
    if (closeBtn) closeBtn.addEventListener('click', closeTrialModal);
    if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeTrialModal(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeTrialModal();
        closeMobileNav();
      }
    });

    const isMinorCheck = document.getElementById('isMinorCheck');
    const minorAuthBlock = document.getElementById('minorAuthBlock');
    const guardianNameInput = document.getElementById('guardianName');
    const guardianIdInput = document.getElementById('guardianId');
    const openAuthDocLink = document.getElementById('openAuthDocLink');

    const interestSelect = document.getElementById('trialInterest');
    if (interestSelect) {
      interestSelect.addEventListener('change', updateMinorOptionVisibility);
    }

    if (isMinorCheck && minorAuthBlock) {
      isMinorCheck.addEventListener('change', () => {
        const isMinor = isMinorCheck.checked;
        minorAuthBlock.hidden = !isMinor;
        if (guardianNameInput) guardianNameInput.required = isMinor;
        if (guardianIdInput) guardianIdInput.required = isMinor;
      });
    }

    if (openAuthDocLink) {
      openAuthDocLink.addEventListener('click', () => {
        openAuthDocLink.href = buildAuthDocUrl();
      });
    }

    const form = document.getElementById('trialForm');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('trialName').value.trim();
        const phone = document.getElementById('trialPhone').value.trim();
        const email = document.getElementById('trialEmail').value.trim();
        const interest = document.getElementById('trialInterest').value;
        const isMinor = isMinorCheck && isMinorCheck.checked;
        const minorInfo = isMinor
          ? ` [Menor de 18 anos · Encarregado: ${guardianNameInput.value.trim()} · CC/NIF: ${guardianIdInput.value.trim()}]`
          : '';
        const { whatsappUrl, mailtoUrl } = buildContactLinks(name, phone, email, interest, minorInfo);
        const authUrl = buildAuthDocUrl();

        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        document.getElementById('trialFeedback').innerHTML = `
        <span>A abrir WhatsApp para confirmar (${interest})...</span>
        ${isMinor ? `<a href="${authUrl}" target="_blank" rel="noopener noreferrer">Abrir / Assinar Autorização de Menor →</a>` : ''}
        <a href="${mailtoUrl}">Preferir enviar por E-mail (geral@goldenclub.pt) →</a>
      `;
        form.reset();
        if (minorAuthBlock) minorAuthBlock.hidden = true;
        updateMinorOptionVisibility();
      });
    }

    renderModalities();
    renderSchedule();
    initServiceSliders();
  });

  function initServiceSliders() {
    document.querySelectorAll('.p2-service-tile').forEach((tile) => {
      const slider = tile.querySelector('.p2-tile-slider');
      if (!slider) return;
      const slides = slider.querySelectorAll('img');
      if (slides.length <= 1) return;

      let currentIndex = 0;
      let autoTimer = null;
      let isPaused = false;

      const prevBtn = document.createElement('button');
      prevBtn.type = 'button';
      prevBtn.className = 'p2-tile-nav prev';
      prevBtn.setAttribute('aria-label', 'Foto anterior');
      prevBtn.innerHTML = '&#8249;';

      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'p2-tile-nav next';
      nextBtn.setAttribute('aria-label', 'Próxima foto');
      nextBtn.innerHTML = '&#8250;';

      const dotsWrap = document.createElement('div');
      dotsWrap.className = 'p2-tile-dots';
      const dots = Array.from(slides, (_, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = `p2-tile-dot${idx === 0 ? ' active' : ''}`;
        dot.setAttribute('aria-label', `Ver foto ${idx + 1}`);
        dot.addEventListener('click', () => goTo(idx));
        dotsWrap.appendChild(dot);
        return dot;
      });

      tile.appendChild(prevBtn);
      tile.appendChild(nextBtn);
      tile.appendChild(dotsWrap);

      function updateDots(index) {
        currentIndex = index;
        dots.forEach((d, i) => d.classList.toggle('active', i === index));
      }

      function goTo(index) {
        const target = (index + slides.length) % slides.length;
        slider.scrollTo({ left: target * slider.clientWidth, behavior: 'smooth' });
        updateDots(target);
      }

      function startAuto() {
        stopAuto();
        autoTimer = setInterval(() => {
          if (!isPaused) goTo(currentIndex + 1);
        }, 4000);
      }

      function stopAuto() {
        if (autoTimer) {
          clearInterval(autoTimer);
          autoTimer = null;
        }
      }

      prevBtn.addEventListener('click', () => goTo(currentIndex - 1));
      nextBtn.addEventListener('click', () => goTo(currentIndex + 1));

      slider.addEventListener('scroll', () => {
        const width = slider.clientWidth;
        if (!width) return;
        const idx = Math.round(slider.scrollLeft / width);
        if (idx !== currentIndex && idx >= 0 && idx < slides.length) {
          updateDots(idx);
        }
      }, { passive: true });

      // Mouse drag to slide
      let isDragging = false;
      let startX = 0;
      let startScrollLeft = 0;

      slider.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'touch') return;
        isDragging = true;
        isPaused = true;
        startX = e.clientX;
        startScrollLeft = slider.scrollLeft;
        slider.classList.add('is-dragging');
        slider.setPointerCapture(e.pointerId);
      });

      slider.addEventListener('pointermove', (e) => {
        if (!isDragging) return;
        const dx = e.clientX - startX;
        slider.scrollLeft = startScrollLeft - dx;
      });

      function endDrag() {
        if (!isDragging) return;
        isDragging = false;
        slider.classList.remove('is-dragging');
        const width = slider.clientWidth;
        if (width) goTo(Math.round(slider.scrollLeft / width));
        isPaused = false;
      }

      slider.addEventListener('pointerup', endDrag);
      slider.addEventListener('pointercancel', endDrag);

      tile.addEventListener('mouseenter', () => { isPaused = true; });
      tile.addEventListener('mouseleave', () => { isPaused = false; });
      tile.addEventListener('touchstart', () => { isPaused = true; }, { passive: true });
      tile.addEventListener('touchend', () => {
        setTimeout(() => { isPaused = false; }, 3000);
      }, { passive: true });

      startAuto();
    });
  }
