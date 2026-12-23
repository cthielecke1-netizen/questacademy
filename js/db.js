// js/db.js
// Multi-Lehrer- & Cloud-Datenbank (Lokal + automatischer Supabase-Live-Sync für Weg B!)

const STORAGE_KEY_TEACHERS = 'qa_db_teachers_v1';
const STORAGE_KEY_CLASSES  = 'qa_db_classes_v1';
const STORAGE_KEY_STUDENTS = 'qa_db_students_v1';
const TEACHER_PIN_KEY      = 'qa_teacher_pin_v1';
const ACTIVE_TEACHER_KEY   = 'qa_active_teacher_session_v1';

// FÜR WEG B (ONLINE-VERÖFFENTLICHUNG MIT SUPABASE):
// Sobald hier URL und anonKey eingetragen sind, synchronisiert die App automatisch weltweit live!
export const SUPABASE_CONFIG = {
  url: 'https://vjwyltferyaakodyijfs.supabase.co',      // z.B. 'https://xyzcompany.supabase.co'
  anonKey: 'sb_publishable_M1Nz0q5DHOLkYq6sghN2Pg_g2y2__OD'   // z.B. 'eyJhbGciOiJIUzI1NiIsInR5cCI...'
};

export function isCloudEnabled() {
  return Boolean(SUPABASE_CONFIG.url && SUPABASE_CONFIG.anonKey);
}

const ANIMALS = [
  'Fuchs', 'Adler', 'Luchs', 'Wolf', 'Falke', 'Biber', 'Otter', 'Dachs',
  'Milan', 'Puma', 'Tiger', 'Koala', 'Panda', 'Rabe', 'Gecko', 'Marder'
];

function randomCode(len = 6) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < len; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

function randomToken() {
  return randomCode(4) + '-' + randomCode(4) + '-' + randomCode(4);
}

export function createInitialProgress(defaultGrade = 7) {
  const mkSingleCampaign = () => {
    const mkWorld = (w) => ({
      gems: w === 1 ? 50 : 25,
      stars: { [`${w}-1`]: 0, [`${w}-2`]: 0, [`${w}-3`]: 0, [`${w}-4`]: 0, [`${w}-B`]: 0 },
      potions: {}, // Spiegel für V1-Kompatibilität (Hauptspeicher liegt ab V2 zentral in profile.potions)
      weapons: [],
      medals: [],
      pet: null,
      pityCount: 0,
      bossDiamondClaimed: false
    });
    return {
      schemaVersion: 3,
      currencyVersion: 2,
      rubies: 50,
      diamonds: 0,
      academyPity: 0,
      academyUnlocks: [],

      // Ankleidezimmer (Raum 5)
      equippedOutfit: 'mage',
      equippedAura: 'none',
      equippedTitle: 't_novice',
      preferredPet: 'auto',
      unlockedOutfits: ['mage', 'knight', 'astro', 'royal'],
      fifthPetUnlocked: false,
      prestigeUnlocked: false,

      // Neues 4-Slot-Inventar & zentraler Trankgürtel (V2)
      ownedGear: ['wpn_training', 'arm_novice', 'bts_leather'],
      equippedGear: {
        weapon: 'wpn_training',
        armor: 'arm_novice',
        boots: 'bts_leather',
        trinket: null
      },
      potions: {
        potion_heal: 0,
        potion_mana: 0,
        potion_shield: 0,
        potion_hourglass: 0,
        potion_scroll: 0
      },

      // Story, Tutorial, Heilige Bücher & Oberwelt-Animationen
      tutorialDone: false,
      introSeen: false,
      sacredBooks: { 1: false, 2: false, 3: false, 4: false },
      questlordDefeated: false,
      secretBossDefeated: false,
      lastHubRoom: 'library',
      overworldAnimPaths: {}, // Merkt sich bereits abgespielte SNES-Weg-Animationen (z. B. '1-1->1-2': true)

      // Tägliche Truhe & 5-aus-7-Wochenstreak
      dailyChest: {
        lastClaimDate: null,    // 'YYYY-MM-DD'
        claimedDates: [],       // Liste der letzten Datumstage (für rollierendes 7-Tage-Fenster)
        weeklyClaimedCycles: [] // Verhindert doppeltes Einlösen im selben 7-Tage-Zyklus
      },

      activeWorldId: 1,
      worldsData: { 1: mkWorld(1), 2: mkWorld(2), 3: mkWorld(3), 4: mkWorld(4) }
    };

    const g = Number(defaultGrade) === 9 ? 9 : 7;
    const campKey = `phy_${g}`;
    const p7 = mkSingleCampaign();
    const p9 = mkSingleCampaign();
    const active = g === 9 ? p9 : p7;

    return {
      ...active,
      activeGrade: g,
      activeCampaignKey: campKey,
      profiles: { 7: p7, 9: p9 },
      campaigns: { phy_7: p7, phy_9: p9 }
    };
  }

  const g = Number(defaultGrade) === 9 ? 9 : 7;
  const campKey = `phy_${g}`;
  const p7 = mkSingleCampaign();
  const p9 = mkSingleCampaign();
  const active = g === 9 ? p9 : p7;

  return {
    ...active,
    activeGrade: g,
    activeCampaignKey: campKey,
    profiles: { 7: p7, 9: p9 },
    campaigns: { phy_7: p7, phy_9: p9 }
  };
}

let cloudAlertShown = false;

async function sbRequest(path, { method = 'GET', body = null, prefer = 'return=representation' } = {}) {
  if (!isCloudEnabled()) return null;
  // Schneidet versehentliches /rest/v1 oder Schrägstriche am Ende automatisch sauber ab!
  const baseUrl = SUPABASE_CONFIG.url.trim().replace(/\/rest\/v1\/?$/, '').replace(/\/+$/, '');
  const key = SUPABASE_CONFIG.anonKey.trim();

  const headers = {
    apikey: key,
    'Content-Type': 'application/json'
  };
  // Nur klassische JWT-Keys (beginnen mit eyJ) brauchen zusätzlich den Bearer-Header!
  if (key.startsWith('eyJ')) {
    headers.Authorization = `Bearer ${key}`;
  }
  if (prefer) headers.Prefer = prefer;

  try {
    const res = await fetch(`${baseUrl}/rest/v1/${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined
    });
    if (!res.ok) {
      const errText = await res.text();
      console.error('[Cloud-DB Fehler]', res.status, errText);
      if (!cloudAlertShown) {
        cloudAlertShown = true;
        alert(`⚠️ Supabase Cloud-Fehler (${res.status}):\n${errText}\n\nBitte prüfe anonKey und Policies!`);
      }
      return null;
    }
    if (res.status === 204) return true;
    const text = await res.text();
    return text ? JSON.parse(text) : true;
  } catch (err) {
    console.error('[Cloud-DB Netzwerkfehler]', err);
    if (!cloudAlertShown) {
      cloudAlertShown = true;
      alert(`⚠️ Netzwerkfehler zu Supabase:\n${err.message}\n\nPrüfe die URL in SUPABASE_CONFIG!`);
    }
    return null;
  }
}

const mapTeacherToRow = (t) => ({
  id: t.id,
  username: t.username,
  display_name: t.displayName,
  short_code: t.shortCode || '',
  password: t.password,
  role: t.role || 'teacher',
  created_at: t.createdAt
});

const mapRowToTeacher = (r) => ({
  id: r.id,
  username: r.username,
  displayName: r.display_name,
  shortCode: r.short_code || '',
  password: r.password,
  role: r.role || 'teacher',
  createdAt: r.created_at
});

const mapClassToRow = (c) => ({
  id: c.id,
  teacher_id: c.teacherId || 'teacher_admin',
  name: c.name,
  default_grade: Number(c.defaultGrade) === 9 ? 9 : 7,
  created_at: c.createdAt
});

const mapRowToClass = (r) => ({
  id: r.id,
  teacherId: r.teacher_id || 'teacher_admin',
  name: r.name,
  defaultGrade: Number(r.default_grade) === 9 ? 9 : 7,
  createdAt: r.created_at
});

const mapStudentToRow = (s) => ({
  id: s.id,
  class_id: s.classId,
  teacher_id: s.teacherId || 'teacher_admin',
  seat_number: s.seatNumber,
  plan_name: s.planName,
  display_name: s.displayName,
  password: s.password,
  qr_token: s.qrToken,
  last_active: s.lastActive,
  progress: s.progress
});

const mapRowToStudent = (r) => ({
  id: r.id,
  classId: r.class_id,
  teacherId: r.teacher_id || 'teacher_admin',
  seatNumber: r.seat_number,
  planName: r.plan_name,
  displayName: r.display_name,
  password: r.password,
  qrToken: r.qr_token,
  lastActive: r.last_active,
  progress: r.progress || createInitialProgress()
});

// ================= LOKALER CACHE & MIGRATION =================
export function getTeacherPin() {
  return localStorage.getItem(TEACHER_PIN_KEY) || 'lehrer123';
}

export function setTeacherPin(newPin) {
  localStorage.setItem(TEACHER_PIN_KEY, newPin);
  const teachers = getTeachers();
  const admin = teachers.find(t => t.role === 'admin');
  if (admin) {
    admin.password = newPin;
    saveTeachersLocal(teachers);
    sbRequest('qa_teachers?on_conflict=id', {
      method: 'POST',
      body: mapTeacherToRow(admin),
      prefer: 'resolution=merge-duplicates,return=representation'
    });
  }
}

export function getTeachers() {
  let list = [];
  try { list = JSON.parse(localStorage.getItem(STORAGE_KEY_TEACHERS) || '[]'); } catch {}
  if (!list.some(t => t.role === 'admin')) {
    list.unshift({
      id: 'teacher_admin',
      username: 'admin',
      displayName: 'Haupt-Administrator',
      shortCode: '',
      password: getTeacherPin(),
      role: 'admin',
      createdAt: new Date().toISOString()
    });
    localStorage.setItem(STORAGE_KEY_TEACHERS, JSON.stringify(list));
  }
  return list;
}

function saveTeachersLocal(list) {
  localStorage.setItem(STORAGE_KEY_TEACHERS, JSON.stringify(list));
}

export function getAllClassesRaw() {
  const list = JSON.parse(localStorage.getItem(STORAGE_KEY_CLASSES) || '[]');
  let changed = false;
  list.forEach(c => {
    if (!c.teacherId) { c.teacherId = 'teacher_admin'; changed = true; }
    if (!c.defaultGrade) { c.defaultGrade = /^\s*9/.test(String(c.name)) ? 9 : 7; changed = true; }
  });
  if (changed) saveClassesLocal(list);
  return list;
}

function saveClassesLocal(list) {
  localStorage.setItem(STORAGE_KEY_CLASSES, JSON.stringify(list));
}

export function getStudents() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY_STUDENTS) || '[]');
}

function saveStudentsLocal(list) {
  localStorage.setItem(STORAGE_KEY_STUDENTS, JSON.stringify(list));
}

function upsertStudentInLocalCache(studentObj) {
  const list = getStudents();
  const idx = list.findIndex(s => s.id === studentObj.id);
  if (idx >= 0) list[idx] = studentObj;
  else list.push(studentObj);
  saveStudentsLocal(list);
}

// ================= AKTIVE LEHRKRAFT & MULTI-TEACHER-VERWALTUNG =================
let activeTeacherSession = null;
let adminShowAllSchools = false;

export function getActiveTeacher() {
  if (activeTeacherSession) return activeTeacherSession;
  try {
    const raw = sessionStorage.getItem(ACTIVE_TEACHER_KEY);
    if (raw) activeTeacherSession = JSON.parse(raw);
  } catch {}
  return activeTeacherSession;
}

export function setAdminShowAllSchools(flag) {
  adminShowAllSchools = Boolean(flag);
}

export function getAdminShowAllSchools() {
  return adminShowAllSchools;
}

export function logoutTeacher() {
  activeTeacherSession = null;
  sessionStorage.removeItem(ACTIVE_TEACHER_KEY);
}

export async function syncCockpitFromCloud() {
  if (!isCloudEnabled()) return false;
  const [tRows, cRows, sRows] = await Promise.all([
    sbRequest('qa_teachers?select=*'),
    sbRequest('qa_classes?select=*'),
    sbRequest('qa_students?select=*')
  ]);

  if (Array.isArray(tRows)) {
    if (tRows.length === 0) {
      // Beim allerersten Cloud-Start automatisch das lokale Admin-Konto in Supabase anlegen!
      const localTeachers = getTeachers();
      await sbRequest('qa_teachers?on_conflict=id', {
        method: 'POST',
        body: localTeachers.map(mapTeacherToRow),
        prefer: 'resolution=merge-duplicates,return=representation'
      });
    } else {
      saveTeachersLocal(tRows.map(mapRowToTeacher));
    }
  }
  if (Array.isArray(cRows)) saveClassesLocal(cRows.map(mapRowToClass));
  if (Array.isArray(sRows)) saveStudentsLocal(sRows.map(mapRowToStudent));
  return true;
}

export async function authenticateTeacher(usernameInput, passwordInput) {
  await syncCockpitFromCloud();
  const cleanUser = String(usernameInput || '').trim().toLowerCase();
  const cleanPass = String(passwordInput || '').trim();

  const teachers = getTeachers();
  const found = teachers.find(
    t => t.username.toLowerCase() === cleanUser && t.password === cleanPass
  );
  if (!found) return null;

  activeTeacherSession = found;
  sessionStorage.setItem(ACTIVE_TEACHER_KEY, JSON.stringify(found));
  return found;
}

export async function createTeacherAccount({ displayName, username, shortCode, password }) {
  const me = getActiveTeacher();
  if (!me || me.role !== 'admin') return { ok: false, msg: 'Nur der Administrator kann neue Lehrkräfte anlegen.' };

  await syncCockpitFromCloud();
  const teachers = getTeachers();
  const cleanUser = String(username || '').trim().toLowerCase().replace(/\s+/g, '');
  const cleanName = String(displayName || '').trim();
  const cleanShort = String(shortCode || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 3);
  const finalPass = String(password || '').trim() || randomCode(6);

  if (cleanUser.length < 3) return { ok: false, msg: 'Login-Kennung muss mindestens 3 Zeichen haben.' };
  if (!cleanName) return { ok: false, msg: 'Bitte Namen / Schule der Lehrkraft angeben.' };
  if (teachers.some(t => t.username.toLowerCase() === cleanUser)) {
    return { ok: false, msg: 'Diese Login-Kennung ist bereits vergeben!' };
  }

  const newTeacher = {
    id: 'tch_' + Date.now(),
    username: cleanUser,
    displayName: cleanName,
    shortCode: cleanShort || cleanUser.slice(0, 2).toUpperCase(),
    password: finalPass,
    role: 'teacher',
    createdAt: new Date().toISOString()
  };

  teachers.push(newTeacher);
  saveTeachersLocal(teachers);

  await sbRequest('qa_teachers?on_conflict=id', {
    method: 'POST',
    body: mapTeacherToRow(newTeacher),
    prefer: 'resolution=merge-duplicates,return=representation'
  });

  return { ok: true, teacher: newTeacher };
}

export async function resetColleaguePassword(teacherId) {
  const me = getActiveTeacher();
  if (!me || me.role !== 'admin') return null;

  const teachers = getTeachers();
  const idx = teachers.findIndex(t => t.id === teacherId);
  if (idx === -1) return null;

  teachers[idx].password = randomCode(6);
  saveTeachersLocal(teachers);

  await sbRequest(`qa_teachers?id=eq.${encodeURIComponent(teacherId)}`, {
    method: 'PATCH',
    body: { password: teachers[idx].password }
  });
  return teachers[idx];
}

export async function deleteTeacherAccount(teacherId) {
  const me = getActiveTeacher();
  if (!me || me.role !== 'admin' || teacherId === 'teacher_admin') return false;

  const ownClassIds = getAllClassesRaw().filter(c => c.teacherId === teacherId).map(c => c.id);
  saveTeachersLocal(getTeachers().filter(t => t.id !== teacherId));
  saveClassesLocal(getAllClassesRaw().filter(c => c.teacherId !== teacherId));
  saveStudentsLocal(getStudents().filter(s => !ownClassIds.includes(s.classId) && s.teacherId !== teacherId));

  await Promise.all([
    sbRequest(`qa_students?teacher_id=eq.${encodeURIComponent(teacherId)}`, { method: 'DELETE' }),
    sbRequest(`qa_classes?teacher_id=eq.${encodeURIComponent(teacherId)}`, { method: 'DELETE' }),
    sbRequest(`qa_teachers?id=eq.${encodeURIComponent(teacherId)}`, { method: 'DELETE' })
  ]);
  return true;
}

export async function changeActiveTeacherPassword(newPin) {
  const me = getActiveTeacher();
  const clean = String(newPin || '').trim();
  if (!me || clean.length < 4) return false;

  const teachers = getTeachers();
  const idx = teachers.findIndex(t => t.id === me.id);
  if (idx === -1) return false;

  teachers[idx].password = clean;
  saveTeachersLocal(teachers);
  if (me.role === 'admin') localStorage.setItem(TEACHER_PIN_KEY, clean);

  activeTeacherSession = teachers[idx];
  sessionStorage.setItem(ACTIVE_TEACHER_KEY, JSON.stringify(teachers[idx]));

  await sbRequest(`qa_teachers?id=eq.${encodeURIComponent(me.id)}`, {
    method: 'PATCH',
    body: { password: clean }
  });
  return true;
}

// ================= KLASSEN & SCHÜLER (PRO LEHRKRAFT GETRENNT) =================
export function getClasses() {
  const all = getAllClassesRaw();
  const me = getActiveTeacher();
  if (!me) return all;
  if (me.role === 'admin' && adminShowAllSchools) return all;
  return all.filter(c => (c.teacherId || 'teacher_admin') === me.id);
}

export function createClassWithStudents(className, studentCount, defaultGrade = null) {
  const allClasses = getAllClassesRaw();
  const students = getStudents();
  const me = getActiveTeacher() || getTeachers()[0];

  const grade = defaultGrade ? (Number(defaultGrade) === 9 ? 9 : 7) : (/^\s*9/.test(className) ? 9 : 7);
  const classId = 'cls_' + Date.now();
  let baseTag = className.replace(/[^a-zA-Z0-9]/g, '').slice(0, 4) || `K${grade}`;

  // Falls eine andere Schule/Lehrkraft schon denselben Klassentag (z.B. "72") nutzt, Kürzel anhängen!
  const tagUsedElsewhere = allClasses.some(c => {
    const existingTag = c.name.replace(/[^a-zA-Z0-9]/g, '').slice(0, 4);
    return existingTag.toLowerCase() === baseTag.toLowerCase();
  });
  if (tagUsedElsewhere && me.shortCode) {
    baseTag = `${baseTag}${me.shortCode}`;
  } else if (tagUsedElsewhere) {
    baseTag = `${baseTag}${randomCode(2)}`;
  }

  const newClass = {
    id: classId,
    teacherId: me.id,
    name: className,
    defaultGrade: grade,
    createdAt: new Date().toISOString()
  };
  allClasses.push(newClass);

  const createdStudents = [];
  for (let i = 1; i <= studentCount; i++) {
    const num = String(i).padStart(2, '0');
    const animal = ANIMALS[(i - 1) % ANIMALS.length];
    const planName = `${animal}-${baseTag}-${num}`;
    const startPassword = randomCode(6);

    const student = {
      id: `stu_${Date.now()}_${i}_${randomCode(3)}`,
      classId,
      teacherId: me.id,
      seatNumber: i,
      planName,
      displayName: planName,
      password: startPassword,
      qrToken: randomToken(),
      lastActive: null,
      progress: createInitialProgress(grade)
    };
    students.push(student);
    createdStudents.push(student);
  }

  saveClassesLocal(allClasses);
  saveStudentsLocal(students);

  // Im Hintergrund sofort in die Cloud (Supabase) synchronisieren, sobald Weg B aktiv ist
  if (isCloudEnabled()) {
    sbRequest('qa_classes?on_conflict=id', {
      method: 'POST',
      body: mapClassToRow(newClass),
      prefer: 'resolution=merge-duplicates,return=representation'
    }).then(() =>
      sbRequest('qa_students?on_conflict=id', {
        method: 'POST',
        body: createdStudents.map(mapStudentToRow),
        prefer: 'resolution=merge-duplicates,return=representation'
      })
    );
  }

  return { classId, createdStudents };
}

export function deleteClass(classId) {
  saveClassesLocal(getAllClassesRaw().filter(c => c.id !== classId));
  saveStudentsLocal(getStudents().filter(s => s.classId !== classId));

  if (isCloudEnabled()) {
    sbRequest(`qa_students?class_id=eq.${encodeURIComponent(classId)}`, { method: 'DELETE' })
      .then(() => sbRequest(`qa_classes?id=eq.${encodeURIComponent(classId)}`, { method: 'DELETE' }));
  }
}

export function getStudentsByClass(classId) {
  return getStudents()
    .filter(s => s.classId === classId)
    .sort((a, b) => (a.seatNumber || 0) - (b.seatNumber || 0));
}

// ================= SCHÜLER-LOGIN & FORTSCHRITT (LOKAL + LIVE-CLOUD) =================
export async function authenticateStudent(loginInput, passwordInput) {
  const cleanUser = String(loginInput || '').trim().toLowerCase();
  const cleanPass = String(passwordInput || '').trim();
  if (!cleanUser || !cleanPass) return null;

  if (isCloudEnabled()) {
    const rows = await sbRequest(
      `qa_students?or=(plan_name.ilike.${encodeURIComponent(cleanUser)},display_name.ilike.${encodeURIComponent(cleanUser)})&select=*`
    );
    if (Array.isArray(rows) && rows.length > 0) {
      const match = rows.map(mapRowToStudent).find(s => s.password === cleanPass);
      if (match) {
        match.lastActive = new Date().toISOString();
        upsertStudentInLocalCache(match);
        sbRequest(`qa_students?id=eq.${encodeURIComponent(match.id)}`, {
          method: 'PATCH',
          body: { last_active: match.lastActive }
        });
        return match;
      }
      return null;
    }
  }

  const students = getStudents();
  const found = students.find(s =>
    (s.planName.toLowerCase() === cleanUser || s.displayName.toLowerCase() === cleanUser) &&
    s.password === cleanPass
  );

  if (found) {
    found.lastActive = new Date().toISOString();
    saveStudentsLocal(students);
  }
  return found || null;
}

export async function authenticateByQrToken(token) {
  const cleanToken = String(token || '').trim();
  if (!cleanToken) return null;

  if (isCloudEnabled()) {
    const rows = await sbRequest(`qa_students?qr_token=eq.${encodeURIComponent(cleanToken)}&select=*`);
    if (Array.isArray(rows) && rows.length > 0) {
      const match = mapRowToStudent(rows[0]);
      match.lastActive = new Date().toISOString();
      upsertStudentInLocalCache(match);
      sbRequest(`qa_students?id=eq.${encodeURIComponent(match.id)}`, {
        method: 'PATCH',
        body: { last_active: match.lastActive }
      });
      return match;
    }
  }

  const students = getStudents();
  const found = students.find(s => s.qrToken === cleanToken);
  if (found) {
    found.lastActive = new Date().toISOString();
    saveStudentsLocal(students);
  }
  return found || null;
}

export function saveStudentProgress(studentId, progressObj) {
  const now = new Date().toISOString();
  const students = getStudents();
  const idx = students.findIndex(s => s.id === studentId);
  if (idx !== -1) {
    students[idx].progress = progressObj;
    students[idx].lastActive = now;
    saveStudentsLocal(students);
  }

  if (isCloudEnabled()) {
    sbRequest(`qa_students?id=eq.${encodeURIComponent(studentId)}`, {
      method: 'PATCH',
      body: { progress: progressObj, last_active: now }
    });
  }
}

export async function updateStudentCredentials(studentId, newDisplayName, newPassword) {
  if (isCloudEnabled()) {
    const rows = await sbRequest(`qa_students?id=eq.${encodeURIComponent(studentId)}&select=*`);
    if (Array.isArray(rows) && rows[0]) upsertStudentInLocalCache(mapRowToStudent(rows[0]));
  }

  const students = getStudents();
  const idx = students.findIndex(s => s.id === studentId);
  if (idx === -1) return { ok: false, msg: 'Schülerkonto nicht gefunden.' };

  const target = students[idx];

  if (newDisplayName) {
    const conflict = students.some(
      s => s.id !== studentId &&
      s.classId === target.classId &&
      (s.displayName.toLowerCase() === newDisplayName.toLowerCase() ||
       s.planName.toLowerCase() === newDisplayName.toLowerCase())
    );
    if (conflict) return { ok: false, msg: 'Dieser Name ist in deiner Klasse bereits vergeben!' };
    target.displayName = newDisplayName;
  }

  if (newPassword) {
    if (newPassword.length < 4) return { ok: false, msg: 'Das Passwort muss mindestens 4 Zeichen lang sein.' };
    target.password = newPassword;
  }

  saveStudentsLocal(students);

  if (isCloudEnabled()) {
    await sbRequest(`qa_students?id=eq.${encodeURIComponent(studentId)}`, {
      method: 'PATCH',
      body: { display_name: target.displayName, password: target.password }
    });
  }

  return { ok: true, student: target };
}

export function resetStudentAccess(studentId) {
  const students = getStudents();
  const idx = students.findIndex(s => s.id === studentId);
  if (idx === -1) return null;

  students[idx].password = randomCode(6);
  students[idx].qrToken = randomToken();
  saveStudentsLocal(students);

  if (isCloudEnabled()) {
    sbRequest(`qa_students?id=eq.${encodeURIComponent(studentId)}`, {
      method: 'PATCH',
      body: { password: students[idx].password, qr_token: students[idx].qrToken }
    });
  }
  return students[idx];
}

export function ensureDemoClassIfEmpty() {
  getTeachers(); // Stellt sicher, dass das Admin-Konto existiert
  if (!isCloudEnabled() && getAllClassesRaw().length === 0) {
    createClassWithStudents('7.2', 6, 7);
  }
}
