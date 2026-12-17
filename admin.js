(() => {
  const DAY_ORDER = { Segunda: 1, Terça: 2, Quarta: 3, Quinta: 4, Sexta: 5, Sábado: 6 };

  // Horário padrão para importação inicial com 1 clique
  const DEFAULT_CLASSES_SEED = [
    { day: 'Segunda', time: '08:30', name: 'Hidro', category: 'Água', duration: '45 min', instructor: 'Cris Frazão (CF)' },
    { day: 'Segunda', time: '09:15', name: 'Hidro', category: 'Água', duration: '45 min', instructor: 'Cris Frazão (CF)' },
    { day: 'Segunda', time: '10:00', name: 'Pilates Clínico', category: 'Aula particular', duration: '45 min', instructor: 'Ricardo Tavares (RT)' },
    { day: 'Segunda', time: '10:30', name: 'Funcional', category: 'Resistência / Força', duration: '30 min', instructor: 'Cris Frazão (CF)' },
    { day: 'Segunda', time: '11:00', name: 'Mobility', category: 'Corpo & Mente', duration: '30 min', instructor: 'Cris Frazão (CF)' },
    { day: 'Segunda', time: '18:00', name: 'Total Abs', category: 'Resistência / Força', duration: '20 min', instructor: 'Luís Miguel (LM)' },
    { day: 'Segunda', time: '18:15', name: 'Zumba', category: 'Fun', duration: '45 min', instructor: 'Nuno Cruz (NC)' },
    { day: 'Segunda', time: '18:30', name: 'Crosstraining', category: 'Extreme', duration: '30 min', instructor: 'Luís Miguel (LM)' },
    { day: 'Segunda', time: '19:15', name: 'Cycling', category: 'Cardio', duration: '45 min', instructor: 'Luís Miguel (LM)' },
    { day: 'Segunda', time: '19:15', name: 'Pilates', category: 'Corpo & Mente', duration: '45 min', instructor: 'João Santos (JS)' },
    { day: 'Segunda', time: '19:15', name: 'Pump', category: 'Resistência / Força', duration: '45 min', instructor: 'Cris Frazão (CF)' },
    { day: 'Segunda', time: '20:15', name: 'Hidro', category: 'Água', duration: '45 min', instructor: 'Cris Frazão (CF)' },
    { day: 'Terça', time: '07:30', name: 'GoldenFit', category: 'Resistência / Força', duration: '45 min', instructor: 'Carolina Pinto (CP)' },
    { day: 'Terça', time: '08:30', name: 'Hidro', category: 'Água', duration: '45 min', instructor: 'Carolina Pinto (CP)' },
    { day: 'Terça', time: '09:15', name: 'Hidro', category: 'Água', duration: '45 min', instructor: 'Carolina Pinto (CP)' },
    { day: 'Terça', time: '09:30', name: 'Zumba', category: 'Fun', duration: '45 min', instructor: 'Nuno Cruz (NC)' },
    { day: 'Terça', time: '10:30', name: 'GoldenFit', category: 'Resistência / Força', duration: '45 min', instructor: 'Carolina Pinto (CP)' },
    { day: 'Terça', time: '17:15', name: 'Natação Infantil', category: 'Ensino', duration: '45 min', instructor: 'João Santos (JS)' },
    { day: 'Terça', time: '18:00', name: 'Total Abs', category: 'Resistência / Força', duration: '20 min', instructor: 'João Mouro (JM)' },
    { day: 'Terça', time: '18:15', name: 'Pilates Clínico', category: 'Aula particular', duration: '45 min', instructor: 'João Santos (JS)' },
    { day: 'Terça', time: '18:30', name: 'HIIT', category: 'Extreme', duration: '30 min', instructor: 'João Mouro (JM)' },
    { day: 'Terça', time: '19:05', name: 'Cycling', category: 'Cardio', duration: '45 min', instructor: 'Pedro Rê (PR)' },
    { day: 'Terça', time: '19:15', name: 'Pilates', category: 'Corpo & Mente', duration: '45 min', instructor: 'Ricardo Tavares (RT)' },
    { day: 'Terça', time: '19:15', name: 'GoldenBoxe', category: 'Cardio', duration: '45 min', instructor: 'Cris Frazão (CF)' },
    { day: 'Terça', time: '20:15', name: 'Hidro', category: 'Água', duration: '45 min', instructor: 'Cris Frazão (CF)' },
    { day: 'Quarta', time: '08:30', name: 'Hidro', category: 'Água', duration: '45 min', instructor: 'Cris Frazão (CF)' },
    { day: 'Quarta', time: '09:15', name: 'Hidro', category: 'Água', duration: '45 min', instructor: 'Cris Frazão (CF)' },
    { day: 'Quarta', time: '10:30', name: 'Cycling', category: 'Cardio', duration: '30 min', instructor: 'Filipa Costa (FC)' },
    { day: 'Quarta', time: '11:00', name: 'Mobility', category: 'Corpo & Mente', duration: '30 min', instructor: 'Filipa Costa (FC)' },
    { day: 'Quarta', time: '17:15', name: 'Natação Infantil', category: 'Ensino', duration: '45 min', instructor: 'João Santos (JS)' },
    { day: 'Quarta', time: '18:00', name: 'Total Abs', category: 'Resistência / Força', duration: '20 min', instructor: 'Luís Miguel (LM)' },
    { day: 'Quarta', time: '18:15', name: 'Zumba', category: 'Fun', duration: '45 min', instructor: 'Nuno Cruz (NC)' },
    { day: 'Quarta', time: '18:30', name: 'HIIT Cardio', category: 'Extreme', duration: '30 min', instructor: 'Luís Miguel (LM)' },
    { day: 'Quarta', time: '19:15', name: 'Cycling', category: 'Cardio', duration: '45 min', instructor: 'Luís Miguel (LM)' },
    { day: 'Quarta', time: '19:15', name: 'Balance', category: 'Corpo & Mente', duration: '45 min', instructor: 'João Santos (JS)' },
    { day: 'Quarta', time: '19:15', name: 'Booty', category: 'Resistência / Força', duration: '45 min', instructor: 'Carolina Pinto (CP)' },
    { day: 'Quarta', time: '20:15', name: 'Hidro', category: 'Água', duration: '45 min', instructor: 'Carolina Pinto (CP)' },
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

  const sb = window.getGoldenClubSupabase ? window.getGoldenClubSupabase() : null;

  let cachedPromos = [];
  let cachedClasses = [];
  let toastTimer = null;

  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(message, isError = false) {
    const el = $('statusToast');
    if (!el) return;
    el.textContent = message;
    el.classList.toggle('is-error', isError);
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 4500);
  }

  async function uploadMediaFile(file, folder) {
    const cleanName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const path = `${folder}/${Date.now()}-${cleanName}`;
    const { error } = await sb.storage.from('site-media').upload(path, file, { upsert: true });
    if (error) throw error;
    const { data } = sb.storage.from('site-media').getPublicUrl(path);
    return data.publicUrl;
  }

  // ---- AUTH ----
  async function updateAuthUI(session) {
    const loggedIn = Boolean(session && session.user);
    $('loginView').hidden = loggedIn;
    $('dashboardView').hidden = !loggedIn;
    $('logoutBtn').hidden = !loggedIn;
    if (loggedIn) {
      $('userEmailBadge').textContent = session.user.email || '';
      await Promise.all([loadSettings(), loadPromos(), loadClasses()]);
    }
  }

  // ---- SETTINGS (Top Banner + Schedule Map Image) ----
  async function loadSettings() {
    const { data, error } = await sb.from('site_settings').select('*');
    if (error) {
      showToast(`Erro ao carregar definições: ${error.message}`, true);
      return;
    }
    const map = {};
    (data || []).forEach((row) => { map[row.key] = row.value || {}; });

    const banner = map.promo_banner || {};
    $('bannerActive').checked = Boolean(banner.active);
    $('bannerText').value = banner.text || '';
    $('bannerCtaLabel').value = banner.cta_label || 'Saber mais →';
    $('bannerCtaInterest').value = banner.cta_interest || 'Promoção Golden Club';

    const schedImg = map.schedule_pdf_image || {};
    const imgUrl = schedImg.url || 'assets/horario-2026.jpg';
    $('currentScheduleImgLink').href = imgUrl;
    $('scheduleImageLabel').value = schedImg.label || 'Ver mapa semanal completo (imagem) →';
  }

  async function saveBanner(e) {
    e.preventDefault();
    const payload = {
      key: 'promo_banner',
      value: {
        active: $('bannerActive').checked,
        text: $('bannerText').value.trim(),
        cta_label: $('bannerCtaLabel').value.trim() || 'Saber mais →',
        cta_interest: $('bannerCtaInterest').value.trim() || 'Promoção Golden Club'
      },
      updated_at: new Date().toISOString()
    };
    const { error } = await sb.from('site_settings').upsert(payload);
    if (error) return showToast(`Erro ao guardar faixa: ${error.message}`, true);
    showToast('Faixa de promoção atualizada no site!');
  }

  async function saveScheduleImage(e) {
    e.preventDefault();
    const fileInput = $('scheduleImageFile');
    const label = $('scheduleImageLabel').value.trim() || 'Ver mapa semanal completo (imagem) →';
    let url = $('currentScheduleImgLink').getAttribute('href') || 'assets/horario-2026.jpg';

    try {
      if (fileInput.files && fileInput.files[0]) {
        showToast('A carregar imagem do mapa semanal...');
        url = await uploadMediaFile(fileInput.files[0], 'horarios');
      }
      const { error } = await sb.from('site_settings').upsert({
        key: 'schedule_pdf_image',
        value: { url, label },
        updated_at: new Date().toISOString()
      });
      if (error) throw error;
      $('currentScheduleImgLink').href = url;
      fileInput.value = '';
      showToast('Imagem do mapa semanal atualizada!');
    } catch (err) {
      showToast(`Erro ao atualizar imagem: ${err.message}`, true);
    }
  }

  // ---- PROMOTIONS ----
  async function loadPromos() {
    const { data, error } = await sb
      .from('promotions')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false });
    if (error) {
      showToast(`Erro ao carregar promoções: ${error.message}`, true);
      return;
    }
    cachedPromos = data || [];
    renderPromosList();
  }

  function renderPromosList() {
    const container = $('promosList');
    if (!cachedPromos.length) {
      container.innerHTML = '<p class="adm-muted">Ainda não existem promoções guardadas. Crie a primeira no formulário ao lado.</p>';
      return;
    }
    container.innerHTML = cachedPromos.map((p) => {
      const dates = [p.starts_at, p.ends_at].filter(Boolean).join(' → ');
      const isVideo = /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(p.image_url || '');
      const thumb = p.image_url
        ? (isVideo
          ? `<span class="adm-pill">VÍDEO</span>`
          : `<img src="${escapeHtml(p.image_url)}" alt="" class="adm-thumb" />`)
        : '';
      return `
        <div class="adm-item ${p.active ? '' : 'is-inactive'}">
          <div class="adm-item-main">
            ${thumb}
            <div>
              <div class="adm-item-title">${escapeHtml(p.title)}</div>
              <div class="adm-item-meta">
                <span class="adm-pill ${p.active ? '' : 'off'}">${p.active ? 'ATIVA' : 'INATIVA'}</span>
                ${escapeHtml(p.tag)}${dates ? ` · ${escapeHtml(dates)}` : ''}
              </div>
              <div class="adm-item-meta">${escapeHtml(p.description)}</div>
            </div>
          </div>
          <div class="adm-item-actions">
            <button type="button" class="adm-btn adm-btn-sm adm-btn-outline" data-edit-promo="${p.id}">Editar</button>
            <button type="button" class="adm-btn adm-btn-sm adm-btn-outline" data-toggle-promo="${p.id}">${p.active ? 'Desativar' : 'Ativar'}</button>
            <button type="button" class="adm-btn adm-btn-sm adm-btn-danger" data-del-promo="${p.id}">Apagar</button>
          </div>
        </div>
      `;
    }).join('');

    container.querySelectorAll('[data-edit-promo]').forEach((btn) => {
      btn.addEventListener('click', () => fillPromoForm(btn.dataset.editPromo));
    });
    container.querySelectorAll('[data-toggle-promo]').forEach((btn) => {
      btn.addEventListener('click', () => togglePromo(btn.dataset.togglePromo));
    });
    container.querySelectorAll('[data-del-promo]').forEach((btn) => {
      btn.addEventListener('click', () => deletePromo(btn.dataset.delPromo));
    });
  }

  function syncPromoActionFields() {
    const isLink = $('promoCtaAction').value === 'link';
    $('promoInterestWrap').hidden = isLink;
    $('promoUrlWrap').hidden = !isLink;
  }

  function resetPromoForm() {
    $('promoForm').reset();
    $('promoId').value = '';
    $('promoTag').value = 'CAMPANHA EM DESTAQUE';
    $('promoOrder').value = '0';
    $('promoCtaLabel').value = 'APROVEITAR PROMOÇÃO →';
    $('promoActive').checked = true;
    $('promoFormTitle').textContent = 'Nova Campanha / Promoção';
    $('cancelPromoEditBtn').hidden = true;
    syncPromoActionFields();
  }

  function fillPromoForm(id) {
    const p = cachedPromos.find((x) => x.id === id);
    if (!p) return;
    $('promoId').value = p.id;
    $('promoTag').value = p.tag || '';
    $('promoOrder').value = p.sort_order ?? 0;
    $('promoTitle').value = p.title || '';
    $('promoDesc').value = p.description || '';
    $('promoCtaLabel').value = p.cta_label || 'SABER MAIS →';
    $('promoCtaAction').value = p.cta_action || 'modal';
    $('promoCtaInterest').value = p.cta_interest || '';
    $('promoCtaUrl').value = p.cta_url || '';
    $('promoStartsAt').value = p.starts_at || '';
    $('promoEndsAt').value = p.ends_at || '';
    $('promoImageUrl').value = p.image_url || '';
    $('promoActive').checked = Boolean(p.active);
    $('promoFormTitle').textContent = 'Editar Promoção';
    $('cancelPromoEditBtn').hidden = false;
    syncPromoActionFields();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function savePromo(e) {
    e.preventDefault();
    const id = $('promoId').value;
    let imageUrl = $('promoImageUrl').value.trim();
    const fileInput = $('promoImageFile');

    try {
      if (fileInput.files && fileInput.files[0]) {
        showToast('A carregar imagem da promoção...');
        imageUrl = await uploadMediaFile(fileInput.files[0], 'promocoes');
      }

      const payload = {
        tag: $('promoTag').value.trim(),
        sort_order: parseInt($('promoOrder').value, 10) || 0,
        title: $('promoTitle').value.trim(),
        description: $('promoDesc').value.trim(),
        cta_label: $('promoCtaLabel').value.trim() || 'SABER MAIS →',
        cta_action: $('promoCtaAction').value,
        cta_interest: $('promoCtaInterest').value.trim() || $('promoTitle').value.trim(),
        cta_url: $('promoCtaUrl').value.trim(),
        starts_at: $('promoStartsAt').value || null,
        ends_at: $('promoEndsAt').value || null,
        image_url: imageUrl,
        active: $('promoActive').checked
      };

      const { error } = id
        ? await sb.from('promotions').update(payload).eq('id', id)
        : await sb.from('promotions').insert(payload);

      if (error) throw error;
      resetPromoForm();
      await loadPromos();
      showToast(id ? 'Promoção atualizada!' : 'Promoção criada com sucesso!');
    } catch (err) {
      showToast(`Erro ao guardar promoção: ${err.message}`, true);
    }
  }

  async function togglePromo(id) {
    const p = cachedPromos.find((x) => x.id === id);
    if (!p) return;
    const { error } = await sb.from('promotions').update({ active: !p.active }).eq('id', id);
    if (error) return showToast(`Erro: ${error.message}`, true);
    await loadPromos();
    showToast(p.active ? 'Promoção desativada.' : 'Promoção ativada!');
  }

  async function deletePromo(id) {
    if (!confirm('Apagar esta promoção permanentemente?')) return;
    const { error } = await sb.from('promotions').delete().eq('id', id);
    if (error) return showToast(`Erro ao apagar: ${error.message}`, true);
    await loadPromos();
    showToast('Promoção apagada.');
  }

  // ---- CLASSES (SCHEDULE) ----
  async function loadClasses() {
    const { data, error } = await sb.from('classes').select('*');
    if (error) {
      showToast(`Erro ao carregar aulas: ${error.message}`, true);
      return;
    }
    cachedClasses = (data || []).sort((a, b) => {
      const dayDiff = (DAY_ORDER[a.day] || 9) - (DAY_ORDER[b.day] || 9);
      if (dayDiff !== 0) return dayDiff;
      return String(a.time).localeCompare(String(b.time));
    });
    renderClassesList();
  }

  function renderClassesList() {
    const container = $('classesList');
    const dayFilter = $('filterClassDay').value;
    const q = $('filterClassSearch').value.trim().toLowerCase();

    const filtered = cachedClasses.filter((c) => {
      const matchDay = dayFilter === 'Todos' || c.day === dayFilter;
      const matchQuery = !q ||
        c.name.toLowerCase().includes(q) ||
        c.instructor.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q);
      return matchDay && matchQuery;
    });

    if (!filtered.length) {
      container.innerHTML = cachedClasses.length
        ? '<p class="adm-muted">Nenhuma aula encontrada com este filtro.</p>'
        : '<p class="adm-muted">A tabela de aulas está vazia. Clique em <strong>Importar horário padrão</strong> para carregar todas as aulas atuais do site num clique.</p>';
      return;
    }

    container.innerHTML = filtered.map((c) => `
      <div class="adm-item ${c.active ? '' : 'is-inactive'}">
        <div>
          <div class="adm-item-title">${escapeHtml(c.day)} · ${escapeHtml(c.time)} — ${escapeHtml(c.name)}</div>
          <div class="adm-item-meta">
            <span class="adm-pill ${c.active ? '' : 'off'}">${c.active ? 'ATIVA' : 'INATIVA'}</span>
            ${escapeHtml(c.category)} · ${escapeHtml(c.duration)} · ${escapeHtml(c.instructor)}
          </div>
        </div>
        <div class="adm-item-actions">
          <button type="button" class="adm-btn adm-btn-sm adm-btn-outline" data-edit-class="${c.id}">Editar</button>
          <button type="button" class="adm-btn adm-btn-sm adm-btn-danger" data-del-class="${c.id}">Apagar</button>
        </div>
      </div>
    `).join('');

    container.querySelectorAll('[data-edit-class]').forEach((btn) => {
      btn.addEventListener('click', () => fillClassForm(btn.dataset.editClass));
    });
    container.querySelectorAll('[data-del-class]').forEach((btn) => {
      btn.addEventListener('click', () => deleteClass(btn.dataset.delClass));
    });
  }

  function resetClassForm() {
    $('classForm').reset();
    $('classId').value = '';
    $('classDuration').value = '45 min';
    $('classActive').checked = true;
    $('classFormTitle').textContent = 'Nova Aula';
    $('cancelClassEditBtn').hidden = true;
  }

  function fillClassForm(id) {
    const c = cachedClasses.find((x) => x.id === id);
    if (!c) return;
    $('classId').value = c.id;
    $('classDay').value = c.day;
    $('classTime').value = c.time;
    $('className').value = c.name;
    $('classCategory').value = c.category;
    $('classDuration').value = c.duration;
    $('classInstructor').value = c.instructor;
    $('classActive').checked = Boolean(c.active);
    $('classFormTitle').textContent = 'Editar Aula';
    $('cancelClassEditBtn').hidden = false;
  }

  async function saveClass(e) {
    e.preventDefault();
    const id = $('classId').value;
    const payload = {
      day: $('classDay').value,
      time: $('classTime').value.slice(0, 5),
      name: $('className').value.trim(),
      category: $('classCategory').value,
      duration: $('classDuration').value.trim(),
      instructor: $('classInstructor').value.trim(),
      active: $('classActive').checked
    };
    const { error } = id
      ? await sb.from('classes').update(payload).eq('id', id)
      : await sb.from('classes').insert(payload);

    if (error) return showToast(`Erro ao guardar aula: ${error.message}`, true);
    resetClassForm();
    await loadClasses();
    showToast(id ? 'Aula atualizada!' : 'Aula adicionada ao horário!');
  }

  async function deleteClass(id) {
    if (!confirm('Apagar esta aula do horário?')) return;
    const { error } = await sb.from('classes').delete().eq('id', id);
    if (error) return showToast(`Erro ao apagar aula: ${error.message}`, true);
    await loadClasses();
    showToast('Aula removida do horário.');
  }

  async function importDefaultClasses() {
    const msg = cachedClasses.length
      ? 'Já existem aulas na base de dados. Deseja adicionar novamente o horário padrão?'
      : 'Importar todas as 63 aulas do horário atual do site para o Supabase?';
    if (!confirm(msg)) return;
    const { error } = await sb.from('classes').insert(DEFAULT_CLASSES_SEED);
    if (error) return showToast(`Erro na importação: ${error.message}`, true);
    await loadClasses();
    showToast('Horário padrão importado com sucesso!');
  }

  // ---- INIT ----
  document.addEventListener('DOMContentLoaded', async () => {
    if (!sb) {
      $('configWarning').hidden = false;
      $('loginSubmitBtn').disabled = true;
      return;
    }

    // Tabs
    document.querySelectorAll('.adm-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.adm-tab').forEach((t) => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        document.querySelectorAll('.adm-tab-panel').forEach((p) => { p.hidden = true; });
        $(`tab-${tab.dataset.tab}`).hidden = false;
      });
    });

    // Login
    $('loginForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      $('loginError').textContent = '';
      $('loginSubmitBtn').disabled = true;
      const { error } = await sb.auth.signInWithPassword({
        email: $('loginEmail').value.trim(),
        password: $('loginPassword').value
      });
      $('loginSubmitBtn').disabled = false;
      if (error) {
        $('loginError').textContent = 'Credenciais inválidas. Verifique o e-mail e a palavra-passe.';
      }
    });

    $('logoutBtn').addEventListener('click', async () => {
      await sb.auth.signOut();
    });

    // Forms & buttons
    $('bannerForm').addEventListener('submit', saveBanner);
    $('scheduleImageForm').addEventListener('submit', saveScheduleImage);
    $('promoCtaAction').addEventListener('change', syncPromoActionFields);
    $('promoForm').addEventListener('submit', savePromo);
    $('cancelPromoEditBtn').addEventListener('click', resetPromoForm);
    $('refreshPromosBtn').addEventListener('click', loadPromos);

    $('classForm').addEventListener('submit', saveClass);
    $('cancelClassEditBtn').addEventListener('click', resetClassForm);
    $('importDefaultClassesBtn').addEventListener('click', importDefaultClasses);
    $('filterClassDay').addEventListener('change', renderClassesList);
    $('filterClassSearch').addEventListener('input', renderClassesList);

    sb.auth.onAuthStateChange((_event, session) => {
      updateAuthUI(session);
    });

    const { data } = await sb.auth.getSession();
    await updateAuthUI(data.session);
  });
})();
