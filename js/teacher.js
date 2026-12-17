// js/teacher.js
import { preloadAllAssets, spriteImg } from './sprites.js';

import {
  getClasses,
  getTeachers,
  getActiveTeacher,
  getAdminShowAllSchools,
  setAdminShowAllSchools,
  createTeacherAccount,
  resetColleaguePassword,
  deleteTeacherAccount,
  syncCockpitFromCloud,
  isCloudEnabled,
  createClassWithStudents,
  deleteClass,
  getStudentsByClass,
  resetStudentAccess
} from './db.js';

let selectedClassId = null;
let selectedGradeView = 'auto'; // '7' | '9' | 'both' | 'auto'

function buildQrLoginUrl(qrToken) {
  const url = new URL(window.location.href);
  url.search = `?qr=${encodeURIComponent(qrToken)}`;
  return url.toString();
}

// Liest zuverlässig das Teil-Profil für Klasse 7 oder Klasse 9 aus (auch für ältere Spielstände!)
function getStudentGradeProfile(student, grade, classDefaultGrade = 7) {
  const g = Number(grade) === 9 ? 9 : 7;
  const prog = student?.progress;
  if (!prog) return null;

  if (prog.profiles && prog.profiles[g]) {
    return prog.profiles[g];
  }

  // Abwärtskompatibilität für Spielstände vor dem Dual-Update:
  const inferredLegacyGrade = /-9/.test(String(student.planName)) ? 9 : (classDefaultGrade || 7);
  return g === inferredLegacyGrade ? prog : null;
}

function calcWorldPct(gradeProfile, worldId) {
  const starsObj = gradeProfile?.worldsData?.[worldId]?.stars || {};
  const earned = Object.values(starsObj).reduce((a, b) => a + (Number(b) || 0), 0);
  return Math.round((earned / 25) * 100);
}

function calcTotalStars(gradeProfile) {
  if (!gradeProfile) return 0;
  return [1, 2, 3, 4].reduce((sum, wId) => {
    const starsObj = gradeProfile?.worldsData?.[wId]?.stars || {};
    return sum + Object.values(starsObj).reduce((a, b) => a + (Number(b) || 0), 0);
  }, 0);
}

function calcGradeSummary(student, grade, classDefaultGrade = 7) {
  const prof = getStudentGradeProfile(student, grade, classDefaultGrade);
  const w1 = calcWorldPct(prof, 1);
  const w2 = calcWorldPct(prof, 2);
  const w3 = calcWorldPct(prof, 3);
  const w4 = calcWorldPct(prof, 4);
  const totalPct = Math.round((w1 + w2 + w3 + w4) / 4);
  const totalStars = calcTotalStars(prof);

  const hasNewGems = [1, 2, 3, 4].some(w => typeof prof?.worldsData?.[w]?.gems === 'number');
  const g1 = hasNewGems ? (prof?.worldsData?.[1]?.gems ?? 0) : (prof?.rubies ?? 50);
  const g2 = hasNewGems ? (prof?.worldsData?.[2]?.gems ?? 0) : 25;
  const g3 = hasNewGems ? (prof?.worldsData?.[3]?.gems ?? 0) : 25;
  const g4 = hasNewGems ? (prof?.worldsData?.[4]?.gems ?? 0) : 25;
  const diamonds = typeof prof?.diamonds === 'number' ? prof.diamonds : totalStars;

  return { w1, w2, w3, w4, totalPct, totalStars, g1, g2, g3, g4, diamonds };
}

function calcRankLabel(totalPct) {
  if (totalPct >= 100) return '👑 100% Großmeister';
  if (totalPct >= 75) return 'Rang 4 • Hüter';
  if (totalPct >= 40) return 'Rang 3 • Forscher';
  if (totalPct >= 15) return 'Rang 2 • Entdecker';
  return 'Rang 1 • Neuling';
}

function ensureCockpitUpgrades(openModalFn) {
  // 1. Jahrgangs-Dropdown (Klasse 7 / Klasse 9) in die "Neue Klasse anlegen"-Box einfügen
  const nameInput = document.getElementById('input-class-name');
  if (nameInput && !document.getElementById('input-class-grade')) {
    const gridBox = nameInput.closest('.grid');
    if (gridBox) {
      gridBox.classList.remove('sm:grid-cols-3');
      gridBox.classList.add('sm:grid-cols-4');
      const gradeWrap = document.createElement('div');
      gradeWrap.innerHTML = `
        <label class="block text-xs text-slate-400 mb-1">Start-Jahrgang</label>
        <select id="input-class-grade" class="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500">
          <option value="7">🎓 Klasse 7 (Thermik & Kräfte)</option>
          <option value="9">⚡ Klasse 9 (Bewegung & E-Mag.)</option>
        </select>
      `;
      nameInput.parentElement.insertAdjacentElement('afterend', gradeWrap);

      // Automatisch auf Klasse 9 umschalten, sobald man "9..." eintippt!
      nameInput.addEventListener('input', () => {
        const sel = document.getElementById('input-class-grade');
        if (!sel) return;
        if (/^\s*9/.test(nameInput.value)) sel.value = '9';
        else if (/^\s*7/.test(nameInput.value)) sel.value = '7';
      });
    }
  }

  // 2. Oben im Cockpit: Lehrer-Info, "Lehrkräfte verwalten" (nur Admin) & Cloud-Refresh-Button ergänzen
  const playBtn = document.getElementById('btn-start-teacher-play');
  if (playBtn && playBtn.parentElement && !document.getElementById('btn-manage-teachers')) {
    const manageBtn = document.createElement('button');
    manageBtn.id = 'btn-manage-teachers';
    manageBtn.type = 'button';
    manageBtn.className = 'hidden bg-indigo-600 hover:bg-indigo-500 text-white px-3.5 py-2 rounded-xl text-xs font-extrabold shadow';
    manageBtn.textContent = '👥 Lehrkräfte-Zugänge';
    manageBtn.onclick = () => openTeacherAccountsModal(openModalFn);
    playBtn.parentElement.insertBefore(manageBtn, playBtn);

    const syncBtn = document.createElement('button');
    syncBtn.id = 'btn-sync-cockpit';
    syncBtn.type = 'button';
    syncBtn.className = 'bg-slate-800 hover:bg-slate-700 text-emerald-300 px-3 py-2 rounded-xl text-xs border border-emerald-500/40 font-bold';
    syncBtn.textContent = '🔄 Aktualisieren';
    syncBtn.title = 'Neueste Schüler-Fortschritte laden';
    syncBtn.onclick = async () => {
      syncBtn.textContent = '⏳ Lädt...';
      await syncCockpitFromCloud();
      syncBtn.textContent = '🔄 Aktualisieren';
      renderTeacherDashboard(openModalFn);
    };
    playBtn.parentElement.insertBefore(syncBtn, playBtn);
  }

  // 3. Jahrgangs-Umschalter (Klasse 7 | Klasse 9 | Beide) über der Schülertabelle einfügen
  const avgEl = document.getElementById('teacher-class-avg');
  if (avgEl && avgEl.parentElement && !document.getElementById('teacher-grade-switcher')) {
    const sw = document.createElement('div');
    sw.id = 'teacher-grade-switcher';
    sw.className = 'flex flex-wrap items-center gap-1.5 mt-2';
    avgEl.parentElement.appendChild(sw);
  }
}

export function initTeacherDashboard(openModalFn) {
  ensureCockpitUpgrades(openModalFn);

  const btnCreate = document.getElementById('btn-create-class');
  btnCreate.onclick = () => {
    const nameInput = document.getElementById('input-class-name');
    const countInput = document.getElementById('input-class-count');
    const gradeSelect = document.getElementById('input-class-grade');

    const name = nameInput.value.trim();
    const count = Math.min(60, Math.max(1, Number(countInput.value) || 25));
    const grade = Number(gradeSelect?.value) === 9 ? 9 : 7;

    if (!name) return alert('Bitte gib einen Klassennamen ein (z. B. 7.2 oder 9.3).');

    const res = createClassWithStudents(name, count, grade);
    selectedClassId = res.classId;
    selectedGradeView = String(grade);
    nameInput.value = '';
    renderTeacherDashboard(openModalFn);
  };

  document.getElementById('btn-print-class-pdf').onclick = () => {
    if (!selectedClassId) return;
    openPrintableQrSheet(selectedClassId);
  };

  document.getElementById('btn-delete-class').onclick = () => {
    if (!selectedClassId) return;
    const cls = getClasses().find(c => c.id === selectedClassId);
    if (confirm(`Möchtest du die Klasse "${cls?.name}" inklusive aller Schülerstände wirklich löschen?`)) {
      deleteClass(selectedClassId);
      selectedClassId = getClasses()[0]?.id || null;
      renderTeacherDashboard(openModalFn);
    }
  };
}

export async function renderTeacherDashboard(openModalFn) {
  await preloadAllAssets();
  ensureCockpitUpgrades(openModalFn);

  const me = getActiveTeacher();
  const isAdmin = me?.role === 'admin';

  // Cockpit-Überschrift mit angemeldetem Lehrernamen + Cloud-/Lokal-Status
  const headerH2 = document.querySelector('#screen-teacher h2');
  if (headerH2) {
    const modeBadge = isCloudEnabled() ? '🌐 Cloud-Sync aktiv' : '💻 Lokaler Modus';
    headerH2.textContent = `👨‍🏫 Lehrer-Cockpit • ${me ? me.displayName : 'Lehrkraft'} (${modeBadge})`;
  }

  const manageBtn = document.getElementById('btn-manage-teachers');
  if (manageBtn) manageBtn.classList.toggle('hidden', !isAdmin);

  const classes = getClasses();
  if (!classes.some(c => c.id === selectedClassId)) {
    selectedClassId = classes[0]?.id || null;
  }

  const allTeachers = getTeachers();

  // 1. Klassen-Tabs rendern
  const tabs = document.getElementById('teacher-class-tabs');
  tabs.innerHTML = '';

  if (classes.length === 0) {
    tabs.innerHTML = `<div class="text-xs text-slate-400 bg-slate-800/80 border border-slate-700 px-4 py-3 rounded-xl">
      Noch keine eigene Klasse angelegt. Nutze das Formular oben, um deine erste Klasse (z. B. 7.2 oder 9.3) zu erstellen!
    </div>`;
  }

  classes.forEach(cls => {
    const count = getStudentsByClass(cls.id).length;
    const active = cls.id === selectedClassId;
    const owner = allTeachers.find(t => t.id === cls.teacherId);
    const ownerSuffix = (isAdmin && getAdminShowAllSchools() && owner) ? ` • ${owner.displayName}` : '';
    const gradeTag = Number(cls.defaultGrade) === 9 ? 'Kl.9' : 'Kl.7';

    const btn = document.createElement('button');
    btn.className = `px-4 py-2 rounded-xl font-bold text-sm border transition ${
      active
        ? 'bg-emerald-600 border-emerald-400 text-white shadow'
        : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500'
    }`;
    btn.textContent = `Klasse ${cls.name} [${gradeTag}] (${count})${ownerSuffix}`;
    btn.onclick = () => {
      selectedClassId = cls.id;
      selectedGradeView = String(cls.defaultGrade || 7);
      renderTeacherDashboard(openModalFn);
    };
    tabs.appendChild(btn);
  });

  const detailBox = document.getElementById('teacher-class-detail');
  if (!selectedClassId || classes.length === 0) {
    detailBox.classList.add('hidden');
    return;
  }
  detailBox.classList.remove('hidden');

  const activeClass = classes.find(c => c.id === selectedClassId);
  const classDefaultGrade = Number(activeClass.defaultGrade) === 9 ? 9 : 7;
  const viewMode = selectedGradeView === 'auto' ? String(classDefaultGrade) : selectedGradeView;
  const students = getStudentsByClass(selectedClassId);

  document.getElementById('teacher-active-class-title').textContent =
    `Klasse ${activeClass.name} • ${students.length} Schülerkonten`;

  // Jahrgangs-Umschalter-Buttons rendern
  const switcher = document.getElementById('teacher-grade-switcher');
  if (switcher) {
    const modes = [
      { id: '7',    label: '🎓 Fortschritt Klasse 7' },
      { id: '9',    label: '⚡ Fortschritt Klasse 9' },
      { id: 'both', label: '📊 Beide Jahrgänge (7 & 9)' }
    ];
    switcher.innerHTML = modes.map(m => `
      <button data-grade-view="${m.id}" class="px-3 py-1 rounded-lg text-xs font-extrabold border transition ${
        viewMode === m.id
          ? 'bg-amber-500 text-slate-950 border-amber-300 shadow'
          : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-slate-500'
      }">${m.label}</button>
    `).join('');

    switcher.querySelectorAll('[data-grade-view]').forEach(b => {
      b.onclick = () => {
        selectedGradeView = b.dataset.gradeView;
        renderTeacherDashboard(openModalFn);
      };
    });
  }

  // Klassen-Durchschnitt für Kl. 7 & Kl. 9 berechnen
  const avg7 = students.length
    ? Math.round(students.reduce((acc, s) => acc + calcGradeSummary(s, 7, classDefaultGrade).totalPct, 0) / students.length)
    : 0;
  const avg9 = students.length
    ? Math.round(students.reduce((acc, s) => acc + calcGradeSummary(s, 9, classDefaultGrade).totalPct, 0) / students.length)
    : 0;

  document.getElementById('teacher-class-avg').textContent =
    viewMode === 'both'
      ? `Klassen-Schnitt: Kl. 7: ${avg7}% • Kl. 9: ${avg9}%`
      : viewMode === '9'
      ? `Klassen-Schnitt (Jahrgang 9 – Bewegung & E-Mag.): ${avg9}%`
      : `Klassen-Schnitt (Jahrgang 7 – Thermik & Kräfte): ${avg7}%`;

  // 2. Schüler-Tabelle rendern
  const tbody = document.getElementById('teacher-students-tbody');
  tbody.innerHTML = '';

  students.forEach(stu => {
    const s7 = calcGradeSummary(stu, 7, classDefaultGrade);
    const s9 = calcGradeSummary(stu, 9, classDefaultGrade);
    const cur = viewMode === '9' ? s9 : s7;
    const rank = calcRankLabel(cur.totalPct);
    const nameChanged = stu.displayName !== stu.planName;

    const gemStrip = (s) => `
      <span class="inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px]">
        <span class="inline-flex items-center gap-0.5 text-emerald-300" title="Welt 1: Smaragde">${spriteImg('icon_gem_1', '🟢', 'w-3.5 h-3.5 inline-block')}${s.g1}</span>
        <span class="inline-flex items-center gap-0.5 text-rose-300" title="Welt 2: Rubine">${spriteImg('icon_gem_2', '🔴', 'w-3.5 h-3.5 inline-block')}${s.g2}</span>
        <span class="inline-flex items-center gap-0.5 text-sky-300" title="Welt 3: Saphire">${spriteImg('icon_gem_3', '🔵', 'w-3.5 h-3.5 inline-block')}${s.g3}</span>
        <span class="inline-flex items-center gap-0.5 text-amber-300" title="Welt 4: Topase">${spriteImg('icon_gem_4', '🟡', 'w-3.5 h-3.5 inline-block')}${s.g4}</span>
        <span class="inline-flex items-center gap-0.5 text-slate-100 font-bold" title="Akademie-Diamanten">${spriteImg('icon_diamond', '💎', 'w-3.5 h-3.5 inline-block')}${s.diamonds}</span>
      </span>
    `;

    const rankCellHtml = viewMode === 'both'
      ? `<div class="font-semibold text-emerald-300">Kl. 7: ⭐ ${s7.totalStars}/100</div>
        <div>${gemStrip(s7)}</div>
        <div class="font-semibold text-cyan-300 mt-1">Kl. 9: ⭐ ${s9.totalStars}/100</div>
        <div>${gemStrip(s9)}</div>`
      : `<div class="font-semibold text-amber-400">${rank} (Kl. ${viewMode}) • ⭐ ${cur.totalStars}/100</div>
        <div class="mt-0.5">${gemStrip(cur)}</div>`;

    const progressCellHtml = viewMode === 'both'
      ? `<div class="space-y-1.5">
           <div class="flex items-center gap-2">
             <span class="text-[10px] font-bold text-emerald-300 w-9">Kl. 7:</span>
             <div class="w-24 bg-slate-950 h-2 rounded-full overflow-hidden">
               <div class="bg-emerald-400 h-full" style="width:${s7.totalPct}%"></div>
             </div>
             <span class="font-extrabold text-emerald-400">${s7.totalPct}%</span>
           </div>
           <div class="flex items-center gap-2">
             <span class="text-[10px] font-bold text-cyan-300 w-9">Kl. 9:</span>
             <div class="w-24 bg-slate-950 h-2 rounded-full overflow-hidden">
               <div class="bg-cyan-400 h-full" style="width:${s9.totalPct}%"></div>
             </div>
             <span class="font-extrabold text-cyan-300">${s9.totalPct}%</span>
           </div>
         </div>`
      : `<div class="flex items-center gap-2 mb-1">
           <div class="w-24 bg-slate-950 h-2 rounded-full overflow-hidden">
             <div class="${viewMode === '9' ? 'bg-cyan-400' : 'bg-emerald-400'} h-full" style="width:${cur.totalPct}%"></div>
           </div>
           <span class="font-extrabold ${viewMode === '9' ? 'text-cyan-300' : 'text-emerald-400'}">${cur.totalPct}%</span>
         </div>
         <div class="text-[11px] text-slate-400">
           L1: ${cur.w1}% • L2: ${cur.w2}% • L3: ${cur.w3}% • L4: ${cur.w4}%
         </div>`;

    const tr = document.createElement('tr');
    tr.className = 'hover:bg-slate-900/40 transition';
    tr.innerHTML = `
      <td class="py-3 pr-3">
        <div class="font-bold text-white">${stu.planName}</div>
        <div class="text-xs ${nameChanged ? 'text-indigo-300 font-semibold' : 'text-slate-500'}">
          ${nameChanged ? `Spitzname: ${stu.displayName}` : 'Noch Plan-Name aktiv'}
        </div>
      </td>
      <td class="py-3 pr-3 font-mono text-xs text-amber-300">${stu.password}</td>
      <td class="py-3 pr-3 text-xs">${rankCellHtml}</td>
      <td class="py-3 pr-3 text-xs">${progressCellHtml}</td>
      <td class="py-3 text-right space-x-1.5 whitespace-nowrap">
        <button data-qr-stu="${stu.id}" class="text-xs bg-slate-700 hover:bg-slate-600 px-2.5 py-1.5 rounded-lg font-semibold" title="Aktuellen QR-Code zeigen">
          📱 QR
        </button>
        <button data-reset-stu="${stu.id}" class="text-xs bg-rose-900/60 hover:bg-rose-800 border border-rose-500/40 text-rose-200 px-2.5 py-1.5 rounded-lg font-semibold">
          🔑 Reset & QR
        </button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  tbody.querySelectorAll('[data-qr-stu]').forEach(btn => {
    btn.onclick = () => {
      const stu = students.find(s => s.id === btn.dataset.qrStu);
      if (stu) showSingleStudentQrModal(stu, openModalFn, false);
    };
  });

  tbody.querySelectorAll('[data-reset-stu]').forEach(btn => {
    btn.onclick = () => {
      const stu = students.find(s => s.id === btn.dataset.resetStu);
      if (!stu) return;
      if (!confirm(`Neues Passwort und neuen QR-Code für "${stu.planName}" (${stu.displayName}) erzeugen?`)) return;
      const updated = resetStudentAccess(stu.id);
      renderTeacherDashboard(openModalFn);
      showSingleStudentQrModal(updated, openModalFn, true);
    };
  });
}

// ================= ADMIN-MODAL: LEHRKRÄFTE-ZUGÄNGE ANLEGEN & TEILEN =================
function openTeacherAccountsModal(openModalFn, feedbackHtml = '') {
  const teachers = getTeachers();
  const showAll = getAdminShowAllSchools();
  const appUrl = window.location.origin + window.location.pathname;

  const listHtml = teachers.map(t => {
    const isAdmin = t.role === 'admin';
    return `
      <div class="bg-slate-900/90 border ${isAdmin ? 'border-amber-400/50' : 'border-slate-700'} p-3 rounded-xl space-y-2">
        <div class="flex items-center justify-between gap-2">
          <div>
            <div class="font-bold text-xs sm:text-sm text-white">
              ${t.displayName} ${t.shortCode ? `<span class="text-[10px] bg-slate-800 px-1.5 py-0.5 rounded text-slate-300">[${t.shortCode}]</span>` : ''}
            </div>
            <div class="text-[11px] text-slate-400">
              Login: <b class="text-indigo-300 font-mono">${t.username}</b> • Passwort: <b class="text-amber-300 font-mono">${t.password}</b>
            </div>
          </div>
          <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full ${isAdmin ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/20 text-emerald-300'}">
            ${isAdmin ? '👑 Admin' : '👨‍🏫 Lehrkraft'}
          </span>
        </div>
        ${!isAdmin ? `
          <div class="flex flex-wrap gap-1.5 pt-1 border-t border-slate-800">
            <button data-copy-tch="${t.id}" class="text-[11px] bg-indigo-600/80 hover:bg-indigo-500 text-white px-2.5 py-1 rounded-lg font-bold">
              📋 Einladung kopieren
            </button>
            <button data-reset-tch="${t.id}" class="text-[11px] bg-slate-700 hover:bg-slate-600 text-amber-200 px-2.5 py-1 rounded-lg font-semibold">
              🔑 Neues Passwort
            </button>
            <button data-del-tch="${t.id}" class="text-[11px] bg-rose-950/80 hover:bg-rose-900 text-rose-300 border border-rose-500/30 px-2.5 py-1 rounded-lg font-semibold ml-auto">
              🗑️ Löschen
            </button>
          </div>
        ` : ''}
      </div>
    `;
  }).join('');

  openModalFn(
    '👥 Lehrkräfte-Verwaltung (Multi-Schul-Zugang)',
    `<div class="space-y-4 max-h-[75vh] overflow-y-auto pr-1">
       ${feedbackHtml}

       <div class="bg-slate-900/80 border border-indigo-500/40 p-3.5 rounded-xl space-y-2.5">
         <div class="font-bold text-xs uppercase tracking-wider text-indigo-300">➕ Neue Lehrkraft einladen</div>
         <input id="new-tch-name" type="text" placeholder="Name / Schule (z. B. Herr Müller • Goethe-Gym.)" class="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white" />
         <div class="grid grid-cols-3 gap-2">
           <input id="new-tch-user" type="text" placeholder="Login (z.B. mueller)" class="bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-2 text-xs text-white" />
           <input id="new-tch-short" type="text" maxlength="3" placeholder="Kürzel (HM)" class="bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-2 text-xs text-white uppercase" />
           <input id="new-tch-pass" type="text" placeholder="Passwort (leer=auto)" class="bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-2 text-xs text-white" />
         </div>
         <button id="btn-add-colleague" class="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold py-2 rounded-xl text-xs">
           ✨ Lehrer-Zugang erstellen
         </button>
       </div>

       <label class="flex items-center justify-between bg-slate-900/70 border border-slate-700 px-3 py-2 rounded-xl text-xs cursor-pointer">
         <span>👁️ Admin-Übersicht: Auch Klassen anderer Lehrkräfte einblenden</span>
         <input id="chk-admin-all-schools" type="checkbox" ${showAll ? 'checked' : ''} class="accent-amber-400 w-4 h-4" />
       </label>

       <div class="space-y-2">${listHtml}</div>
     </div>`
  );

  document.getElementById('chk-admin-all-schools').onchange = (e) => {
    setAdminShowAllSchools(e.target.checked);
    renderTeacherDashboard(openModalFn);
  };

  document.getElementById('btn-add-colleague').onclick = async () => {
    const res = await createTeacherAccount({
      displayName: document.getElementById('new-tch-name').value,
      username: document.getElementById('new-tch-user').value,
      shortCode: document.getElementById('new-tch-short').value,
      password: document.getElementById('new-tch-pass').value
    });
    if (!res.ok) {
      return openTeacherAccountsModal(
        openModalFn,
        `<div class="bg-rose-950/80 border border-rose-500/50 text-rose-300 text-xs p-2.5 rounded-xl font-bold">❌ ${res.msg}</div>`
      );
    }
    openTeacherAccountsModal(
      openModalFn,
      `<div class="bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 text-xs p-2.5 rounded-xl font-bold">
         ✅ Zugang für "${res.teacher.displayName}" angelegt! Klicke unten auf "📋 Einladung kopieren".
       </div>`
    );
  };

  document.querySelectorAll('[data-copy-tch]').forEach(btn => {
    btn.onclick = () => {
      const t = teachers.find(x => x.id === btn.dataset.copyTch);
      if (!t) return;
      const inviteText =
        `Hallo! Hier ist dein Lehrer-Zugang für QuestAcademy (Physik-Lernspiel Kl. 7 & 9):\n` +
        `🔗 Link: ${appUrl}\n` +
        `👨‍🏫 Klicke unten auf "Lehrer-Cockpit öffnen"\n` +
        `👤 Login-Kennung: ${t.username}\n` +
        `🔑 Start-Passwort: ${t.password}\n` +
        `(Du kannst dein Passwort oben rechts im Cockpit jederzeit ändern und dort eigene Klassen + QR-Bögen anlegen!)`;
      navigator.clipboard?.writeText(inviteText);
      btn.textContent = '✓ Kopiert!';
      setTimeout(() => { btn.textContent = '📋 Einladung kopieren'; }, 1800);
    };
  });

  document.querySelectorAll('[data-reset-tch]').forEach(btn => {
    btn.onclick = async () => {
      const t = teachers.find(x => x.id === btn.dataset.resetTch);
      if (!t || !confirm(`Neues Start-Passwort für "${t.displayName}" erzeugen?`)) return;
      const updated = await resetColleaguePassword(t.id);
      openTeacherAccountsModal(
        openModalFn,
        `<div class="bg-amber-950/80 border border-amber-500/50 text-amber-200 text-xs p-2.5 rounded-xl font-bold">
           🔑 Neues Passwort für ${updated.username}: <span class="font-mono">${updated.password}</span>
         </div>`
      );
    };
  });

  document.querySelectorAll('[data-del-tch]').forEach(btn => {
    btn.onclick = async () => {
      const t = teachers.find(x => x.id === btn.dataset.delTch);
      if (!t || !confirm(`Lehrkraft "${t.displayName}" samt deren Klassen wirklich löschen?`)) return;
      await deleteTeacherAccount(t.id);
      renderTeacherDashboard(openModalFn);
      openTeacherAccountsModal(openModalFn);
    };
  });
}

function showSingleStudentQrModal(student, openModalFn, wasReset) {
  const loginUrl = buildQrLoginUrl(student.qrToken);
  openModalFn(
    wasReset ? `🔑 Zugangsdaten zurückgesetzt` : `📱 Schüler-Zugangskarte`,
    `<div class="text-center space-y-3">
       ${wasReset ? `<div class="bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 text-xs p-2 rounded-xl font-bold">Neues Passwort & neuer QR-Code wurden gespeichert!</div>` : ''}
       <div class="bg-white text-slate-900 p-4 rounded-2xl inline-block shadow-lg">
         <div id="single-qr-box" class="flex justify-center"></div>
       </div>
       <div class="bg-slate-900 border border-slate-700 p-3 rounded-xl text-left text-xs space-y-1">
         <div><span class="text-slate-400">Plan-Name:</span> <b class="text-white">${student.planName}</b></div>
         <div><span class="text-slate-400">Aktueller Name:</span> <b class="text-indigo-300">${student.displayName}</b></div>
         <div><span class="text-slate-400">Zugangscode / Passwort:</span> <b class="font-mono text-amber-300 text-sm">${student.password}</b></div>
       </div>
       <a href="${loginUrl}" class="block w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2.5 rounded-xl text-xs">
         🚀 Direkt als "${student.displayName}" testen (QR-Login simulieren)
       </a>
     </div>`
  );

  const qrContainer = document.getElementById('single-qr-box');
  if (window.QRCode && qrContainer) {
    new window.QRCode(qrContainer, {
      text: loginUrl,
      width: 160,
      height: 160,
      colorDark: '#0f172a',
      colorLight: '#ffffff'
    });
  }
}

function openPrintableQrSheet(classId) {
  const cls = getClasses().find(c => c.id === classId);
  const students = getStudentsByClass(classId);
  if (!cls || !students.length) return;

  const printWin = window.open('', '_blank');
  if (!printWin) {
    alert('Bitte erlaube Pop-ups für diese Seite, damit sich der PDF-Druckbogen öffnen kann.');
    return;
  }

  const cardsData = students.map(s => ({
    planName: s.planName,
    displayName: s.displayName,
    password: s.password,
    url: buildQrLoginUrl(s.qrToken)
  }));

  printWin.document.write(`
    <!DOCTYPE html>
    <html lang="de">
    <head>
      <meta charset="UTF-8" />
      <title>Zugangskarten Klasse ${cls.name} – QuestAcademy</title>
      <script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"><\/script>
      <style>
        * { box-sizing: border-box; font-family: system-ui, -apple-system, sans-serif; }
        body { margin: 0; padding: 16px; background: #f1f5f9; color: #0f172a; }
        .no-print {
          max-width: 900px; margin: 0 auto 16px auto; background: #1e293b; color: white;
          padding: 12px 18px; border-radius: 12px; display: flex; justify-content: space-between; align-items: center;
        }
        .no-print button {
          background: #10b981; color: #052e16; border: none; padding: 10px 18px;
          border-radius: 8px; font-weight: 800; cursor: pointer; font-size: 14px;
        }
        .sheet-header { max-width: 900px; margin: 0 auto 12px auto; font-size: 14px; font-weight: bold; }
        .grid {
          max-width: 900px; margin: 0 auto;
          display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px;
        }
        .card {
          background: white; border: 1.5px dashed #64748b; border-radius: 10px;
          padding: 10px 12px; display: flex; align-items: center; gap: 12px;
          page-break-inside: avoid; break-inside: avoid;
        }
        .qr-box { width: 88px; height: 88px; flex-shrink: 0; }
        .info h4 { margin: 0 0 4px 0; font-size: 14px; }
        .info p { margin: 2px 0; font-size: 12px; color: #334155; }
        .code { font-family: monospace; font-size: 14px; font-weight: 800; background: #f1f5f9; padding: 2px 6px; border-radius: 4px; }
        @media print {
          body { background: white; padding: 0; }
          .no-print { display: none !important; }
        }
      </style>
    </head>
    <body>
      <div class="no-print">
        <div>
          <strong>📄 Klasse ${cls.name} (${students.length} Schülerkarten • Jahrgang ${cls.defaultGrade || 7})</strong><br/>
          <span style="font-size:12px;color:#cbd5e1;">Wähle im Druckdialog "Als PDF sichern" oder drucke den Bogen direkt zum Ausschneiden aus.</span>
        </div>
        <button onclick="window.print()">🖨️ Jetzt drucken / Als PDF speichern</button>
      </div>
      <div class="sheet-header">QuestAcademy Physik – Zugangs- & QR-Karten • Klasse ${cls.name}</div>
      <div class="grid" id="cards-grid"></div>

      <script>
        const cards = ${JSON.stringify(cardsData)};
        const grid = document.getElementById('cards-grid');
        cards.forEach((c, idx) => {
          const el = document.createElement('div');
          el.className = 'card';
          el.innerHTML = \`
            <div class="qr-box" id="qr-\${idx}"></div>
            <div class="info">
              <h4>🏰 QuestAcademy • Klasse ${cls.name}</h4>
              <p>Plan-Name: <strong>\${c.planName}</strong></p>
              <p>Zugangscode: <span class="code">\${c.password}</span></p>
              <p style="font-size:10px;color:#64748b;margin-top:4px;">QR-Code scannen oder mit Name & Code anmelden. Name & Passwort sind im Spiel änderbar.</p>
            </div>
          \`;
          grid.appendChild(el);
          new QRCode(document.getElementById('qr-' + idx), {
            text: c.url,
            width: 88,
            height: 88,
            colorDark: '#0f172a',
            colorLight: '#ffffff'
          });
        });
      <\/script>
    </body>
    </html>
  `);
  printWin.document.close();
}