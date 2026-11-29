(() => {
  'use strict';

  const STORAGE_KEY = 'wafra-budget-v1';
  const PROFILE_STORAGE_KEY = 'wafra-profile-name-v1';
  const USAGE_CONSENT_STORAGE_KEY = 'wafra-usage-consent-v1';
  const ANONYMOUS_TOKEN_STORAGE_KEY = 'wafra-anonymous-usage-token-v1';
  const INCOME_SETUP_STORAGE_KEY = 'wafra-income-setup-v1';
  const SUPABASE_URL = 'https://nwgwxsewlzsksxtmezpe.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_MUWahSrR_MRDMVf1cbgYbA_6Dn1nk14';
  const OWNER_EMAIL = 'Abdulazizkfupm25@gmail.com';
  const MAX_PROFILE_NAME_LENGTH = 40;
  const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  const COLORS = ['#62a58b', '#78b9cf', '#efab77', '#a49bdd', '#e48e7d', '#7daa60'];
  const PERSONAS = {
    student: { label: 'طالب أو طالبة', tip: 'للجامعة، خل مبلغًا صغيرًا للمراجع والمشاريع؛ مصروفها غالبًا يجي فجأة.' },
    expat: { label: 'مغترب أو مغتربة', tip: 'إذا تحول مبلغ لأهلك كل شهر، أضفه كالتزام ثابت عشان ما يختلط بمصروفك اليومي.' },
    tight: { label: 'ميزانية محدودة', tip: 'جرّب تقسيم المتاح إلى أسابيع. إذا خلص ظرف أسبوع، خفف من بند مرن قبل ما تمس الاحتياجات.' }
  };
  const ICONS = {
    home: '<rect x="3.5" y="3.5" width="8" height="8" rx="2"/><rect x="14.5" y="3.5" width="6" height="6" rx="2"/><rect x="14.5" y="12.5" width="6" height="8" rx="2"/><rect x="3.5" y="14.5" width="8" height="6" rx="2"/>',
    wallet: '<path d="M4 6.5h13a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7.5A2 2 0 0 1 5 5h11"/><path d="M15 11h5v5h-5a2.5 2.5 0 0 1 0-5Z"/><path d="M16 13.5h.01"/>',
    receipt: '<path d="M6 3.5h12v17l-3-1.8-3 1.8-3-1.8-3 1.8v-17Z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M7.5 3.5v3M16.5 3.5v3M3.5 9h17M8 13h.01M12 13h.01M16 13h.01M8 16.5h.01M12 16.5h.01"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8" fill="currentColor" stroke="none"/>',
    settings: '<path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"/><path d="m19.3 13.5 1.2.9-1.5 2.6-1.4-.6a7.6 7.6 0 0 1-1.7 1l-.2 1.5h-3l-.2-1.5a7.6 7.6 0 0 1-1.7-1l-1.4.6-1.5-2.6 1.2-.9a7.4 7.4 0 0 1 0-2l-1.2-.9 1.5-2.6 1.4.6a7.6 7.6 0 0 1 1.7-1l.2-1.5h3l.2 1.5a7.6 7.6 0 0 1 1.7 1l1.4-.6 1.5 2.6-1.2.9a7.4 7.4 0 0 1 0 2Z"/>',
    lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3M12 14v2"/>',
    spark: '<path d="m12 3 1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3Z"/><path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    chevron: '<path d="m7 10 5 5 5-5"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    arrowUp: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    arrowDown: '<path d="M12 5v14m6-6-6 6-6-6"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    bag: '<path d="M5 8h14l1 12H4L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2M8 12v.01M16 12v.01"/>',
    car: '<path d="m5 11 1.4-4h11.2l1.4 4M4 11h16v7H4zM6.5 18v2M17.5 18v2M7 14h.01M17 14h.01"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z"/><path d="M4 17a2.5 2.5 0 0 1 2.5-2.5H20M8 7h7"/>',
    heart: '<path d="M20.4 5.6a5.1 5.1 0 0 0-7.2 0L12 6.8l-1.2-1.2a5.1 5.1 0 0 0-7.2 7.2l1.2 1.2L12 21l7.2-7 1.2-1.2a5.1 5.1 0 0 0 0-7.2Z"/>',
    coffee: '<path d="M5 9h12v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V9ZM17 11h1.5a2 2 0 0 1 0 4H17M8 5v2M12 5v2M16 5v2"/>',
    homeBill: '<path d="m3 10 9-7 9 7M5 9v11h14V9M9 20v-6h6v6"/>',
    phone: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 17.5h2"/>',
    wifi: '<path d="M3 9a14 14 0 0 1 18 0M6.5 12.5a9 9 0 0 1 11 0M10 16a3.5 3.5 0 0 1 4 0M12 20h.01"/>',
    gift: '<rect x="3" y="9" width="18" height="12" rx="2"/><path d="M12 9v12M3 13h18M12 9H7.5a2.5 2.5 0 1 1 2.5-2.5V9ZM12 9h4.5A2.5 2.5 0 1 0 14 6.5V9Z"/>',
    search: '<circle cx="10.8" cy="10.8" r="6.3"/><path d="m16 16 4 4"/>',
    download: '<path d="M12 3v12m-5-5 5 5 5-5M4 18v3h16v-3"/>',
    edit: '<path d="m14 5 5 5M4 20l4-.8L19 8a2.1 2.1 0 0 0-3-3L5 16l-1 4Z"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 14h10l1-14M9 7V4h6v3"/>',
    calendarCheck: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M7.5 3.5v3M16.5 3.5v3M3.5 9h17m-11 5 2 2 4-4"/>',
    wallet2: '<path d="M4 7h15a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h13"/><path d="M15 12h6v4h-6a2 2 0 0 1 0-4Z"/>',
    sparkle: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3ZM19 16l.6 1.7 1.7.6-1.7.6L19 20.6l-.6-1.7-1.7-.6 1.7-.6L19 16Z"/>',
    arrowLeft: '<path d="M19 12H5m6-6-6 6 6 6"/>',
    arrowRight: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    chart: '<path d="M4 19V5M4 19h17"/><path d="m7 15 4-4 3 3 6-7"/><path d="M18 7h2v2"/>',
    upload: '<path d="M12 16V4m-5 5 5-5 5 5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',
    file: '<path d="M6 3.5h8l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 20V3.5Z"/><path d="M14 3.5V8h4M9 12h6M9 16h6"/>',
    shield: '<path d="M12 3 19 6v5c0 4.8-3 8-7 10-4-2-7-5.2-7-10V6l7-3Z"/><path d="m9 12 2 2 4-4"/>',
    coin: '<circle cx="12" cy="12" r="9"/><path d="M15.5 9.5c-.7-1-1.8-1.5-3.4-1.5-1.8 0-3 .8-3 2s1.1 1.8 3 2.1 3 .9 3 2.2-1.2 2.2-3.2 2.2c-1.5 0-2.8-.5-3.6-1.6M12 6v12"/>'
  };

  const DEFAULT_CATEGORIES = [
    { id: 'food', name: 'مقاضي وأكل', color: COLORS[0], icon: 'bag' },
    { id: 'transport', name: 'مواصلات', color: COLORS[1], icon: 'car' },
    { id: 'study', name: 'الدراسة', color: COLORS[2], icon: 'book' },
    { id: 'personal', name: 'شخصي', color: COLORS[3], icon: 'heart' },
    { id: 'fun', name: 'طلعات وترفيه', color: COLORS[4], icon: 'coffee' }
  ];

  const fmt = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });
  const fmtDate = new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn', { day: 'numeric', month: 'short' });
  const fmtMonth = new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn', { month: 'long', year: 'numeric' });
  const now = new Date();
  const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const uid = () => (globalThis.crypto?.randomUUID?.() || `wf-${Date.now()}-${Math.random().toString(16).slice(2)}`);
  const icon = (name, cls = '') => `<svg class="${cls}" aria-hidden="true" viewBox="0 0 24 24">${ICONS[name] || ICONS.spark}</svg>`;
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
  const normalizeProfileName = (value) => [...String(value ?? '').trim()].slice(0, MAX_PROFILE_NAME_LENGTH).join('');
  function loadProfileName() {
    try { return localStorage.getItem(PROFILE_STORAGE_KEY); }
    catch { return null; }
  }
  const money = (value) => `${fmt.format(Number(value) || 0)} <small>ر.س</small>`;
  const rawMoney = (value) => fmt.format(Number(value) || 0);
  const monthName = (month = currentMonth) => {
    const [year, mon] = month.split('-').map(Number);
    return fmtMonth.format(new Date(year, mon - 1, 1));
  };
  const dateKey = (day, month = currentMonth) => `${month}-${String(day).padStart(2, '0')}`;
  const parseDate = (value) => {
    const [y, m, d] = value.split('-').map(Number);
    return new Date(y, m - 1, d, 12, 0, 0);
  };
  const formatDate = (value) => {
    if (!value) return '—';
    return fmtDate.format(parseDate(value));
  };

  function billTypeFromIcon(glyph) {
    return ({ homeBill: 'سكن', wifi: 'إنترنت', phone: 'جوال', gift: 'تحويل شهري', calendar: 'اشتراك' })[glyph] || 'التزام آخر';
  }

  function billIconForType(type) {
    const value = String(type || '');
    if (/(سكن|إيجار|ايجار)/i.test(value)) return 'homeBill';
    if (/(إنترنت|انترنت|شبكة)/i.test(value)) return 'wifi';
    if (/(جوال|هاتف)/i.test(value)) return 'phone';
    if (/(تحويل|حوالة)/i.test(value)) return 'gift';
    return 'calendar';
  }

  function makeEmptyState(previous = {}) {
    return {
      month: currentMonth,
      profile: previous.profile || 'student',
      plannedIncome: 0,
      savingsTarget: 0,
      categories: DEFAULT_CATEGORIES.map((item) => ({ ...item, limit: 0 })),
      bills: [],
      goals: [],
      transactions: []
    };
  }

  function safeLoad() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return makeEmptyState();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.transactions) || !Array.isArray(parsed.categories)) return makeEmptyState();
      if (parsed.demo === true) {
        const cleanState = makeEmptyState(parsed);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cleanState));
        return cleanState;
      }
      const { demo: _demo, ...storedState } = parsed;
      return {
        ...makeEmptyState(),
        ...storedState,
        month: currentMonth,
        categories: storedState.categories.map((category, index) => ({
          ...DEFAULT_CATEGORIES.find((item) => item.id === category.id),
          ...category,
          limit: Number(category.limit || 0),
          color: category.color || COLORS[index % COLORS.length]
        })),
        bills: Array.isArray(storedState.bills) ? storedState.bills.map((bill) => ({
          ...bill,
          type: bill.type || billTypeFromIcon(bill.icon),
          paidMonths: Array.isArray(bill.paidMonths) ? bill.paidMonths : (bill.paid && storedState.month ? [storedState.month] : [])
        })) : [],
        goals: Array.isArray(storedState.goals) ? storedState.goals : [],
        transactions: storedState.transactions
      };
    } catch {
      return makeEmptyState();
    }
  }

  function hasSavedPlannedIncome() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      return Number.isFinite(parsed?.plannedIncome) && parsed.plannedIncome >= 0;
    } catch {
      return false;
    }
  }

  function readStoredFlag(key) {
    try { return localStorage.getItem(key) === 'true'; }
    catch { return false; }
  }

  function loadIncomeSetupRecorded() {
    try {
      const saved = localStorage.getItem(INCOME_SETUP_STORAGE_KEY);
      if (saved !== null) return saved === 'true';
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      const hadSavedIncome = Number.isFinite(parsed?.plannedIncome) && parsed.plannedIncome > 0;
      if (hadSavedIncome) localStorage.setItem(INCOME_SETUP_STORAGE_KEY, 'true');
      return hadSavedIncome;
    } catch {
      return false;
    }
  }

  let state = safeLoad();
  const savedProfileName = loadProfileName();
  let profileName = normalizeProfileName(savedProfileName);
  let incomeSetupComplete = hasSavedPlannedIncome();
  let incomeSetupRecorded = loadIncomeSetupRecorded();
  let analyticsConsent = readStoredFlag(USAGE_CONSENT_STORAGE_KEY);
  let profilePromptSkippedThisSession = false;
  let currentView = 'overview';
  let ledgerFilter = 'all';
  let ledgerSearch = '';
  let pendingStatement = null;
  let bankAnalysis = null;
  let statementError = '';
  let toastTimeout;
  let ownerClient = null;
  let usageClient = null;
  let authUser = null;
  let ownerMetrics = null;
  let ownerMetricsLoading = false;
  let ownerMetricsError = '';
  let ownerLoginMessage = '';

  function isOwner() {
    return String(authUser?.email || '').trim().toLowerCase() === OWNER_EMAIL.toLowerCase();
  }

  function createAnonymousUuid() {
    if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
    if (!globalThis.crypto?.getRandomValues) throw new Error('Secure random numbers are unavailable.');
    const bytes = globalThis.crypto.getRandomValues(new Uint8Array(16));
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = [...bytes].map((byte) => byte.toString(16).padStart(2, '0')).join('');
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
  }

  function getAnonymousUsageToken() {
    let token = localStorage.getItem(ANONYMOUS_TOKEN_STORAGE_KEY);
    if (!token) {
      token = createAnonymousUuid();
      localStorage.setItem(ANONYMOUS_TOKEN_STORAGE_KEY, token);
    }
    return token;
  }

  async function trackUsageEvent(eventType) {
    if (!analyticsConsent || !usageClient) return;
    try {
      const token = getAnonymousUsageToken();
      const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(token));
      if (!analyticsConsent) return;
      const anonymousToken = [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
      const { error } = await usageClient.from('usage_events').upsert(
        { anonymous_token: anonymousToken, event_type: eventType },
        { onConflict: 'anonymous_token,event_type', ignoreDuplicates: true }
      );
      if (error) console.warn('تعذر تسجيل حدث استخدام إجمالي.', error.message);
    } catch (error) {
      console.warn('تعذر تسجيل حدث استخدام إجمالي.', error?.message || 'Unknown error');
    }
  }

  function markIncomeSetupRecorded() {
    incomeSetupRecorded = true;
    try { localStorage.setItem(INCOME_SETUP_STORAGE_KEY, 'true'); }
    catch { console.warn('تعذر حفظ حالة إعداد الدخل على هذا الجهاز.'); }
  }

  function setAnalyticsConsent(enabled) {
    try {
      localStorage.setItem(USAGE_CONSENT_STORAGE_KEY, String(enabled));
      analyticsConsent = enabled;
      render();
      showToast(enabled ? 'تم تفعيل مشاركة إحصاءات الاستخدام المجهولة.' : 'تم إيقاف مشاركة إحصاءات الاستخدام.');
    } catch {
      showToast('تعذر حفظ تفضيل الخصوصية على هذا الجهاز.');
      render();
    }
  }

  function ownerLoginMarkup() {
    const setupMessage = ownerLoginMessage
      ? `<p class="owner-status" role="status">${esc(ownerLoginMessage)}</p>`
      : '<p class="owner-status">الدخول مخصص لمالك التطبيق. تسجيل الدخول لا يتيح عرض البيانات إلا للحساب المعتمد في قاعدة البيانات.</p>';
    return `<section class="owner-page"><div class="page-header"><div><p class="eyebrow">مساحة خاصة</p><h1>دخول المالك</h1><p class="page-subtitle">لوحة الاستخدام خاصة ولا تظهر في قائمة الزوار.</p></div></div><article class="settings-card owner-auth-card"><h2>تسجيل الدخول</h2><p>استخدم بريد المالك المعتمد للدخول برابط آمن أو بكلمة المرور إذا كانت مفعّلة.</p>${setupMessage}<form data-form="owner-login-magic" class="owner-auth-form"><label class="control-label" for="ownerMagicEmail">البريد الإلكتروني</label><input class="text-control" id="ownerMagicEmail" name="email" type="email" autocomplete="email" value="${esc(OWNER_EMAIL)}" required><button class="button button-primary" type="submit">إرسال رابط الدخول</button></form><form data-form="owner-login-password" class="owner-auth-form"><label class="control-label" for="ownerPassword">كلمة المرور</label><input class="text-control" id="ownerPassword" name="password" type="password" autocomplete="current-password" required><button class="button button-ghost" type="submit">دخول بكلمة المرور</button></form></article></section>`;
  }

  function renderOwnerDashboard() {
    if (!isOwner()) return ownerLoginMarkup();
    if (!ownerClient) {
      return `<section class="owner-page"><div class="page-header"><div><p class="eyebrow">مساحة خاصة</p><h1>إحصاءات الاستخدام</h1></div></div><article class="settings-card"><p class="owner-status">تعذر تحميل مكتبة الدخول. تأكد من الاتصال ثم أعد تحميل الصفحة.</p></article></section>`;
    }
    if (!ownerMetrics && !ownerMetricsLoading && !ownerMetricsError) loadOwnerMetrics();
    const metrics = ownerMetrics;
    const metricCards = metrics
      ? [
          ['ملفات الأسماء المحفوظة', metrics.named_profiles],
          ['إعدادات الدخل المسجلة', metrics.income_setups],
          ['مستخدمون مجهّلون', metrics.unique_users],
          ['خلال آخر 24 ساعة', metrics.daily_users],
          ['خلال آخر 7 أيام', metrics.weekly_users],
          ['خلال آخر 30 يومًا', metrics.monthly_users]
        ].map(([label, value]) => `<article class="stat-card"><span class="stat-label">${label}</span><div class="stat-value" dir="ltr">${Number(value || 0).toLocaleString('en-US')}</div></article>`).join('')
      : '';
    const status = ownerMetricsError
      ? `<p class="owner-status" role="status">${esc(ownerMetricsError)}</p>`
      : ownerMetricsLoading ? '<p class="owner-status" role="status">جارٍ تحميل الإحصاءات المجمّعة…</p>' : '';
    return `<section class="owner-page"><div class="page-header"><div><p class="eyebrow">مساحة خاصة</p><h1>إحصاءات الاستخدام</h1><p class="page-subtitle">أرقام مجمّعة فقط؛ لا تُعرض أسماء أو مبالغ أو عمليات أو معرّفات.</p></div><div class="header-actions"><button class="button button-ghost" data-action="owner-refresh">تحديث</button><button class="button button-ghost" data-action="owner-logout">تسجيل الخروج</button></div></div>${status}${metrics ? `<section class="owner-metrics">${metricCards}</section><p class="owner-status">تُحتسب الأجهزة بمُعرّف عشوائي مجزّأ، ويُحتسب كل جهاز مرة واحدة لكل نوع حدث.</p>` : ''}</section>`;
  }

  async function loadOwnerMetrics() {
    if (!ownerClient || !isOwner() || ownerMetricsLoading) return;
    ownerMetricsLoading = true;
    render();
    try {
      const { data, error } = await ownerClient.rpc('get_usage_metrics');
      if (error) throw error;
      ownerMetrics = Array.isArray(data) ? data[0] : data;
      if (!ownerMetrics) throw new Error('Empty aggregate response.');
      ownerMetricsError = '';
    } catch (error) {
      ownerMetricsError = 'تعذر تحميل الإحصاءات. تأكد من تنفيذ ترحيل قاعدة البيانات وإعداد صلاحيات المالك في Supabase.';
      console.warn('تعذر تحميل إحصاءات المالك.', error?.message || 'Unknown error');
    } finally {
      ownerMetricsLoading = false;
      render();
    }
  }

  function initializeSupabase() {
    if (!window.supabase?.createClient) return;
    ownerClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
    });
    usageClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
    });
    ownerClient.auth.onAuthStateChange((_event, session) => {
      queueMicrotask(() => {
        authUser = session?.user || null;
        ownerMetrics = null;
        ownerMetricsError = '';
        if (isOwner()) {
          currentView = 'owner';
          ownerLoginMessage = '';
        } else if (currentView === 'owner' && authUser) {
          ownerLoginMessage = 'هذا الحساب غير مصرح له بعرض لوحة الاستخدام.';
        }
        render();
      });
    });
    ownerClient.auth.getSession().then(({ data, error }) => {
      if (error) throw error;
      authUser = data.session?.user || null;
      if (window.location.hash === '#owner') currentView = 'owner';
      render();
    }).catch((error) => {
      console.warn('تعذر التحقق من جلسة المالك.', error?.message || 'Unknown error');
    });
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch {
      showToast('تعذر الحفظ على هذا الجهاز، جرّب مساحة تخزين متاحة.');
      return false;
    }
  }

  function editProfileName() {
    const body = `<form data-form="profile"><div class="form-field full"><label class="control-label" for="profileNameInput">الاسم الذي تحب أن يظهر</label><input class="text-control" id="profileNameInput" name="name" maxlength="${MAX_PROFILE_NAME_LENGTH}" value="${esc(profileName)}" placeholder="اكتب اسمك أو لقبك"><span class="hint-text">اختياري، ويُحفظ على هذا الجهاز فقط. اتركه فارغًا لإزالة الاسم.</span></div><div class="form-actions"><button class="button button-primary" type="submit">حفظ الاسم</button><button class="button button-ghost" type="button" data-close-modal>إلغاء</button></div></form>`;
    openModal(modalFrame(profileName ? 'تعديل الاسم الظاهر' : 'إضافة اسمك', 'ستظهر لك تحية باسمك في لوحة التحكم.', body));
  }

  function openIncomeModal(onboarding = false) {
    const formType = onboarding ? 'income-onboarding' : 'income';
    const title = onboarding ? 'كم دخلك الشهري؟' : 'تعديل الدخل الشهري';
    const subtitle = onboarding
      ? 'اكتب المبلغ المتوقع، ونحفظه مباشرة على هذا الجهاز. تقدر تعدله لاحقًا.'
      : 'حدّث المبلغ المتوقع متى ما احتجت.';
    const body = `<form data-form="${formType}"><div class="form-field full">${amountField('الدخل الشهري المتوقع', 'plannedIncome', onboarding ? '' : state.plannedIncome, !onboarding)}<span class="hint-text">مثال: مكافأة الجامعة أو الراتب أو دعم ثابت. تقدر تتخطى أو تكتب 0.</span></div><div class="form-actions"><button class="button button-primary" type="submit">${onboarding ? 'حفظ الدخل' : 'حفظ التعديل'}</button>${onboarding ? '<button class="button button-ghost" type="button" data-action="skip-income">تخطي الآن</button>' : '<button class="button button-ghost" type="button" data-close-modal>إلغاء</button>'}</div></form>`;
    openModal(modalFrame(title, subtitle, body));
  }

  function monthTransactions() {
    return state.transactions.filter((item) => item.date?.startsWith(state.month));
  }
  function sumType(type) {
    return monthTransactions().filter((item) => item.type === type).reduce((sum, item) => sum + Number(item.amount || 0), 0);
  }
  function billTotal() { return state.bills.reduce((sum, bill) => sum + Number(bill.amount || 0), 0); }
  function categorySpent(categoryId) {
    return monthTransactions().filter((item) => item.type === 'expense' && item.category === categoryId).reduce((sum, item) => sum + Number(item.amount || 0), 0);
  }
  function goalSaved(goal) {
    const extra = state.transactions.filter((item) => item.type === 'saving' && item.goalId === goal.id).reduce((sum, item) => sum + Number(item.amount || 0), 0);
    return Number(goal.baseSaved || 0) + extra;
  }
  function billPaid(bill) { return Array.isArray(bill.paidMonths) ? bill.paidMonths.includes(state.month) : Boolean(bill.paid); }
  function categoryLimitTotal() { return state.categories.reduce((sum, item) => sum + Number(item.limit || 0), 0); }
  function stats() {
    const planned = Number(state.plannedIncome || 0);
    const actual = sumType('income');
    const income = Math.max(planned, actual);
    const expenses = sumType('expense');
    const savings = sumType('saving');
    const bills = billTotal();
    const remaining = income - expenses - bills - savings;
    const monthly = state.month.split('-').map(Number);
    const todayMonth = `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`;
    const daysInMonth = new Date(monthly[0], monthly[1], 0).getDate();
    const daysLeft = state.month === todayMonth ? Math.max(1, daysInMonth - new Date().getDate() + 1) : daysInMonth;
    const committed = expenses + bills + Number(state.savingsTarget || 0);
    const distributed = income ? Math.min(100, Math.round((committed / income) * 100)) : 0;
    return { income, actualIncome: actual, expenses, savings, bills, remaining, daysLeft, daily: remaining > 0 ? remaining / daysLeft : 0, distributed, plannedVariable: Math.max(0, income - bills - Number(state.savingsTarget || 0)), categoryBudget: categoryLimitTotal() };
  }

  const pageCopy = {
    overview: ['نظرة عامة', 'خذ فكرة واضحة عن دخلك، مصروفاتك، واللي باقي لك هذا الشهر.'],
    budget: ['خطة الشهر', 'وزّع دخلك على احتياجاتك والتزاماتك، وعدّل الخطة وقت ما تحتاج.'],
    transactions: ['سجل العمليات', 'كل دخل ومصروف وادخار في مكان واحد، عشان تعرف فلوسك وين تروح.'],
    analysis: ['التحليل الشهري', 'ملخص واضح لدخلك وصرفك وادخارك، مع اقتراحات تشرح أرقامها خطوة بخطوة.'],
    bills: ['الالتزامات', 'رتّب المبالغ المتكررة ومواعيدها قبل ما تبدأ تصرف من المتبقي.'],
    goals: ['أهداف الادخار', 'خل للادخار سببًا وموعدًا واضحين، وتابع تقدمك خطوة بخطوة.'],
    settings: ['الإعدادات والبيانات', 'خصص الخطة على وضعك، واحتفظ بنسخة من بياناتك متى احتجت.']
  };

  function pageHeader() {
    const [title, subtitle] = pageCopy[currentView];
    const heading = currentView === 'overview' ? `أهلًا ${profileName ? esc(profileName) : 'بك'}` : title;
    const profileAction = currentView === 'overview'
      ? `<div class="profile-prompt"><span>${icon('lock')}${profileName ? 'اسمك محفوظ على هذا الجهاز فقط.' : 'أضف اسمك لتظهر لك تحية شخصية. اسمك يبقى على هذا الجهاز فقط.'}</span><button class="button button-soft button-small" data-action="edit-profile">${profileName ? 'تعديل الاسم' : 'أضف اسمك'}</button></div>`
      : '';
    const incomeAction = currentView === 'overview'
      ? `<div class="profile-prompt"><span>${icon('wallet')}الدخل الشهري المتوقع: ${money(state.plannedIncome)}</span><button class="button button-soft button-small" data-action="edit-income">تعديل الدخل</button></div>`
      : '';
    return `<div class="page-header"><div><p class="eyebrow">مساحة أهدأ لفلوسك</p><h1>${heading}</h1><p class="page-subtitle">${subtitle}</p>${profileAction}${incomeAction}</div><div class="header-actions"><span class="month-pill">${icon('calendar')} ${esc(monthName())}</span><button class="button button-primary" data-action="add-transaction">${icon('plus')} إضافة عملية</button></div></div>`;
  }

  function render() {
    document.getElementById('todayLabel').textContent = `خطة ${monthName()}`;
    document.querySelector('.profile-chip .profile-name').textContent = profileName || 'أضف اسمك';
    document.querySelector('.profile-chip .avatar').textContent = profileName ? [...profileName][0] : 'و';
    const main = document.getElementById('mainContent');
    const renderers = { overview: renderOverview, budget: renderBudget, transactions: renderTransactions, analysis: renderAnalysis, bills: renderBills, goals: renderGoals, settings: renderSettings };
    main.innerHTML = currentView === 'owner'
      ? renderOwnerDashboard()
      : `${pageHeader()}${(renderers[currentView] || renderOverview)()}`;
    renderOwnerNavigation();
    document.querySelectorAll('[data-nav]').forEach((element) => element.classList.toggle('active', element.dataset.nav === currentView));
    renderMobileNav();
  }

  function renderOwnerNavigation() {
    const sideNav = document.getElementById('sideNav');
    let ownerLink = sideNav.querySelector('[data-nav="owner"]');
    if (isOwner() && !ownerLink) {
      ownerLink = document.createElement('button');
      ownerLink.className = 'nav-link';
      ownerLink.dataset.nav = 'owner';
      ownerLink.innerHTML = `<span class="nav-icon">${icon('chart')}</span><span>إحصاءات المالك</span>`;
      sideNav.appendChild(ownerLink);
    } else if (!isOwner() && ownerLink) {
      ownerLink.remove();
    }
  }

  function renderMobileNav() {
    const nav = document.getElementById('mobileNav');
    const pages = [
      ['overview', 'نظرة عامة', 'home'],
      ['budget', 'خطة الشهر', 'wallet'],
      ['transactions', 'العمليات', 'receipt'],
      ['analysis', 'التحليل', 'chart'],
      ['bills', 'الالتزامات', 'calendar'],
      ['goals', 'الادخار', 'target']
    ];
    if (isOwner()) pages.push(['owner', 'إحصاءات المالك', 'chart']);
    nav.innerHTML = pages.map(([id, title, glyph]) => `<button class="nav-link ${currentView === id ? 'active' : ''}" data-nav="${id}"><span class="nav-icon">${icon(glyph)}</span><span>${title}</span></button>`).join('');
  }

  function billDueText(bill) {
    if (billPaid(bill)) return 'مسدّد لهذا الشهر';
    const [year, mon] = state.month.split('-').map(Number);
    const day = Math.min(Number(bill.dueDay || 1), new Date(year, mon, 0).getDate());
    const due = new Date(year, mon - 1, day, 12);
    const today = new Date();
    today.setHours(12, 0, 0, 0);
    if (state.month === currentMonth && due < today) {
      const delay = Math.max(1, Math.round((today - due) / 86400000));
      return `متأخر ${rawMoney(delay)} يوم`;
    }
    return `موعده ${formatDate(dateKey(day, state.month))}`;
  }

  function renderOverview() {
    const s = stats();
    const positive = s.remaining >= 0;
    const savingsRate = s.income ? Math.min(100, Math.round((s.savings / s.income) * 100)) : 0;
    const heroText = s.income
      ? `من دخل شهري متوقع <strong>${money(s.income)}</strong>، وبعد المصروفات والالتزامات والادخار المسجل.`
      : 'أضف دخلك والتزاماتك عشان تتضح لك المساحة المتاحة لباقي الشهر.';
    const categories = [...state.categories].sort((a, b) => categorySpent(b.id) - categorySpent(a.id));
    const recent = monthTransactions().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
    const nextBills = [...state.bills].filter((bill) => !billPaid(bill)).sort((a, b) => a.dueDay - b.dueDay).slice(0, 3);
    const incomeFoot = s.actualIncome >= s.income ? 'هذا مجموع الدخل المسجل في السجل.' : `${money(s.actualIncome)} مسجل حتى الآن من الدخل المخطط.`;
    return `
      ${!profileName && !profilePromptSkippedThisSession ? `<section class="profile-onboarding panel" aria-labelledby="profileOnboardingTitle"><div class="profile-onboarding-copy"><p class="eyebrow">نبدأ باسمك</p><h2 id="profileOnboardingTitle">وش تحب نناديك؟</h2><p>اكتب اسمك أو لقبك عشان تظهر لك تحية شخصية. يُحفظ على هذا الجهاز فقط.</p></div><form data-form="profile-onboarding" class="profile-onboarding-form"><label class="control-label" for="onboardingProfileName">الاسم أو اللقب</label><input class="text-control" id="onboardingProfileName" name="name" maxlength="${MAX_PROFILE_NAME_LENGTH}" placeholder="اكتب اسمك" autocomplete="given-name" required><div class="profile-onboarding-actions"><button class="button button-primary" type="submit">حفظ الاسم</button><button class="button button-ghost" type="button" data-action="skip-profile-onboarding">تخطي الآن</button></div></form></section>` : ''}
      <section class="hero-card" aria-label="المبلغ المتاح">
        <div class="hero-copy">
          <div class="hero-label">${icon('sparkle')} المتبقي المتاح هذا الشهر</div>
          <h2>${positive ? 'تقدر ترتب باقي الشهر على راحتك' : 'خلنا نراجع الخطة مع بعض'}</h2>
          <div class="hero-amount" dir="ltr"><strong>${rawMoney(Math.abs(s.remaining))}</strong><span>ر.س</span></div>
          <p class="hero-foot">${positive ? heroText : `تجاوز الصرف والالتزامات المسجلة دخلك بمبلغ <strong>${money(Math.abs(s.remaining))}</strong>.`}</p>
          <span class="hero-status">${icon(positive ? 'check' : 'sparkle')}${positive ? (s.income ? 'ميزانيتك ضمن المتاح' : 'أضف دخلك الشهري') : 'راجع خطة الشهر'}</span>
        </div>
        <div class="hero-side">
          <div class="hero-ring" style="--ring-progress:${s.distributed}%"><div class="hero-ring-inner"><strong>${s.distributed}%</strong><span>من الدخل موزّع</span></div></div>
          <div class="hero-summary">
            <div class="hero-summary-item"><span>الالتزامات</span><strong>${money(s.bills)}</strong></div>
            <div class="hero-summary-item"><span>هدف الادخار</span><strong>${money(state.savingsTarget)}</strong></div>
          </div>
        </div>
      </section>

      <section class="stat-grid" aria-label="ملخص الميزانية">
        ${statCard('الدخل المتوقع', s.income, 'wallet2', 'green', incomeFoot, 'positive')}
        ${statCard('الصرف المسجل', s.expenses, 'receipt', 'orange', `${rawMoney(s.expenses)} ر.س من مصروفاتك المسجلة`)}
        ${statCard('الالتزامات الشهرية', s.bills, 'calendarCheck', 'blue', `${state.bills.filter((bill) => !billPaid(bill)).length} بنود بانتظار السداد`)}
        ${statCard('الادخار المسجل', s.savings, 'target', 'purple', `${money(state.savingsTarget)} هدفك الشهري`, s.savings >= state.savingsTarget && state.savingsTarget ? 'positive' : '')}
      </section>

      <div class="small-callout" role="note"><span>${icon('gift')}</span><div><strong>معلومة عن الصدقة</strong><p>الصدقة باب للخير والبركة؛ خصص لها مبلغًا يناسبك ضمن خطتك، فالعطاء المنتظم يترك أثرًا طيبًا.</p></div></div>

      <section class="content-grid">
        <div class="stack">
          <article class="panel">
            <div class="panel-head"><div><h2>حركة المصروفات</h2><p>صرفك اليومي خلال الأيام الأخيرة</p></div><span class="stat-icon tone-green">${icon('receipt')}</span></div>
            ${renderChart()}
          </article>
          <article class="panel">
            <div class="panel-head"><div><h2>آخر العمليات</h2><p>تحديث سريع على دخلك وصرفك</p></div><button class="panel-action" data-nav="transactions">عرض السجل ${icon('arrowLeft')}</button></div>
            ${recent.length ? `<div class="transaction-list">${recent.map((item) => transactionMarkup(item)).join('')}</div>` : emptyState('ما سجلت أي عملية', 'أضف أول دخل أو مصروف، وابدأ بتكوين صورة واضحة.', 'receipt', 'add-transaction', 'إضافة عملية')}
          </article>
        </div>
        <div class="stack">
          <article class="panel">
            <div class="panel-head"><div><h2>وين راح صرفك؟</h2><p>مقارنة المصروف بحدود خطتك</p></div><button class="panel-action" data-nav="budget">كل البنود ${icon('arrowLeft')}</button></div>
            ${categories.length ? `<div class="category-list">${categories.map(categoryRow).join('')}</div>` : emptyState('ابدأ بتقسيم خطتك', 'حدّد مبلغًا لكل بند يناسب دخلك.', 'wallet', 'edit-plan', 'تعديل الخطة')}
          </article>
          <article class="panel">
            <div class="panel-head"><div><h2>التزامات قادمة</h2><p>المبالغ الثابتة لهذا الشهر</p></div><button class="panel-action" data-nav="bills">إدارة الالتزامات ${icon('arrowLeft')}</button></div>
            ${nextBills.length ? `<div class="bill-list">${nextBills.map((bill) => billMarkup(bill, false)).join('')}</div>` : emptyState('كل التزاماتك محدّثة', 'أضف أي مبلغ متكرر مثل السكن أو الإنترنت.', 'calendarCheck', 'add-bill', 'إضافة التزام')}
          </article>
        </div>
      </section>`;
  }

  function statCard(label, value, glyph, tone, foot, mood = '') {
    return `<article class="stat-card"><div class="stat-top"><span class="stat-label">${label}</span><span class="stat-icon tone-${tone}">${icon(glyph)}</span></div><div class="stat-value">${rawMoney(value)}<small>ر.س</small></div><div class="stat-foot ${mood}">${mood === 'positive' ? icon('check') : ''}${foot}</div></article>`;
  }

  function renderChart() {
    const [year, month] = state.month.split('-').map(Number);
    const daysInMonth = new Date(year, month, 0).getDate();
    const today = state.month === currentMonth ? new Date().getDate() : daysInMonth;
    const end = Math.max(1, Math.min(today, daysInMonth));
    const start = Math.max(1, end - 6);
    const values = [];
    for (let day = start; day <= end; day += 1) {
      const date = dateKey(day, state.month);
      const amount = monthTransactions().filter((item) => item.type === 'expense' && item.date === date).reduce((sum, item) => sum + Number(item.amount || 0), 0);
      values.push({ day, amount });
    }
    const max = Math.max(1, ...values.map((item) => item.amount));
    const bars = values.map((item, index) => {
      const h = item.amount ? Math.max(4, (item.amount / max) * 91) : 3;
      const date = formatDate(dateKey(item.day, state.month));
      return `<button class="chart-bar-group" type="button" data-chart-bar aria-pressed="false" style="--bar-height:${h.toFixed(1)}px" aria-label="مصروفات ${esc(date)}: ${rawMoney(item.amount)} ريال سعودي"><span class="chart-tooltip" aria-hidden="true"><span>${esc(date)}</span><strong>${rawMoney(item.amount)} ر.س</strong></span><span class="chart-bar ${index === values.length - 1 ? 'active' : ''}" aria-hidden="true"></span><span class="chart-day" aria-hidden="true">${item.day}</span></button>`;
    }).join('');
    const expenseTotal = values.reduce((sum, item) => sum + item.amount, 0);
    return `<div class="chart-summary"><strong>${rawMoney(expenseTotal)} ر.س</strong><span>خلال ${values.length} أيام</span></div><div class="chart-bars" style="grid-template-columns:repeat(${values.length}, minmax(0, 1fr))" role="group" aria-label="مخطط المصروفات خلال الأيام الأخيرة">${bars}</div><div class="chart-legend"><span class="legend-dot"></span><span>المصروفات اليومية</span><span>•</span><span>الأرقام بالأيام</span></div>`;
  }

  function categoryRow(category) {
    const spent = categorySpent(category.id);
    const limit = Number(category.limit || 0);
    const percent = limit ? Math.min(100, Math.round((spent / limit) * 100)) : 0;
    const remaining = limit - spent;
    const foot = limit ? (remaining >= 0 ? `باقي ${money(remaining)}` : `<span class="over-budget">تجاوز ${money(Math.abs(remaining))}</span>`) : 'ما حددت حدًا شهريًا';
    return `<div class="category-row"><div class="category-top"><span class="category-title"><i class="category-color" style="--category-color:${esc(category.color)}"></i>${esc(category.name)}</span><span class="category-amount">${money(spent)} <small>${limit ? `من ${money(limit)}` : ''}</small></span></div><div class="progress-track"><div class="progress-fill" style="--progress:${percent}%;--category-color:${esc(category.color)}"></div></div><div class="category-foot"><span>${foot}</span><span>${limit ? `${percent}%` : ''}</span></div></div>`;
  }

  function transactionMarkup(item, tools = false) {
    const kind = item.type === 'income' ? 'income' : item.type === 'saving' ? 'saving' : 'expense';
    const label = kind === 'income' ? 'دخل' : kind === 'saving' ? 'ادخار' : state.categories.find((category) => category.id === item.category)?.name || 'مصروف';
    const glyph = kind === 'income' ? 'arrowDown' : kind === 'saving' ? 'target' : state.categories.find((category) => category.id === item.category)?.icon || 'bag';
    const tone = kind === 'income' ? '#328064' : kind === 'saving' ? '#776bb3' : state.categories.find((category) => category.id === item.category)?.color || COLORS[0];
    const bg = kind === 'income' ? '#e8f5ed' : kind === 'saving' ? '#f0edfb' : `${tone}19`;
    const sign = kind === 'income' ? '+' : kind === 'saving' ? '−' : '−';
    const goal = kind === 'saving' && item.goalId ? state.goals.find((entry) => entry.id === item.goalId)?.name : null;
    const toolsHtml = tools ? `<div class="transaction-tools"><button class="button-icon" data-edit-transaction="${esc(item.id)}" aria-label="تعديل ${esc(item.title)}" title="تعديل">${icon('edit')}</button><button class="button-icon" data-delete-transaction="${esc(item.id)}" aria-label="حذف ${esc(item.title)}" title="حذف">${icon('trash')}</button></div>` : '';
    return `<div class="transaction-row" style="--row-tone:${esc(tone)};--row-bg:${esc(bg)}"><span class="transaction-icon">${icon(glyph)}</span><div class="transaction-main"><strong>${esc(item.title)}</strong><span>${esc(label)}${goal ? ` · ${esc(goal)}` : ''}${tools ? '' : ` · ${formatDate(item.date)}`}</span></div><span class="transaction-amount ${kind}" dir="ltr">${sign}${money(item.amount)}</span>${toolsHtml}</div>`;
  }

  function ledgerRowMarkup(item) {
    const kind = item.type === 'income' ? 'income' : item.type === 'saving' ? 'saving' : 'expense';
    const category = kind === 'expense'
      ? state.categories.find((entry) => entry.id === item.category)?.name || 'مصروف'
      : kind === 'saving'
        ? state.goals.find((goal) => goal.id === item.goalId)?.name || 'ادخار عام'
        : item.category || 'دخل';
    const glyph = kind === 'income' ? 'arrowDown' : kind === 'saving' ? 'target' : state.categories.find((entry) => entry.id === item.category)?.icon || 'bag';
    const sign = kind === 'income' ? '+' : '−';
    return `<div class="ledger-row"><div class="ledger-operation"><span class="transaction-icon">${icon(glyph)}</span><div class="transaction-main"><strong>${esc(item.title)}</strong><span>${esc(category)}</span></div></div><span class="ledger-date" dir="ltr">${formatDate(item.date)}</span><span class="ledger-type">${kind === 'income' ? 'دخل' : kind === 'saving' ? 'تحويل للادخار' : 'مصروف'}</span><span class="transaction-amount ${kind}" dir="ltr">${sign}${money(item.amount)}</span><div class="transaction-tools"><button class="button-icon" data-edit-transaction="${esc(item.id)}" aria-label="تعديل ${esc(item.title)}" title="تعديل">${icon('edit')}</button><button class="button-icon" data-delete-transaction="${esc(item.id)}" aria-label="حذف ${esc(item.title)}" title="حذف">${icon('trash')}</button></div></div>`;
  }

  function billMarkup(bill, withTools = true) {
    const paid = billPaid(bill);
    const type = bill.type || billTypeFromIcon(bill.icon);
    return `<div class="bill-row"><span class="bill-icon">${icon(bill.icon || 'calendar')}</span><div class="bill-main"><strong>${esc(bill.name)}</strong><span>${esc(type)} · ${billDueText(bill)}</span></div><div class="bill-tail"><span class="bill-amount" dir="ltr">${money(bill.amount)}</span><span class="bill-status ${paid ? 'paid' : ''}">${paid ? 'مدفوع' : 'مستحق'}</span>${withTools ? `<div class="transaction-tools bill-tools"><button class="bill-toggle" data-toggle-bill="${esc(bill.id)}">${paid ? 'إلغاء السداد' : 'تحديد كمدفوع'}</button><button class="button-icon" data-edit-bill="${esc(bill.id)}" aria-label="تعديل ${esc(bill.name)}" title="تعديل">${icon('edit')}</button><button class="button-icon" data-delete-bill="${esc(bill.id)}" aria-label="حذف ${esc(bill.name)}" title="حذف">${icon('trash')}</button></div>` : ''}</div></div>`;
  }

  function emptyState(title, text, glyph, action, label) {
    return `<div class="empty-state"><span class="empty-art">${icon(glyph)}</span><strong>${title}</strong><p>${text}</p>${action ? `<button class="button button-soft button-small" data-action="${action}" style="margin-top:12px">${label}</button>` : ''}</div>`;
  }

  function renderBudget() {
    const s = stats();
    const assigned = categoryLimitTotal();
    const buffer = s.plannedVariable - assigned;
    const overshoot = assigned > s.plannedVariable;
    return `
      <section class="view-intro"><div><h2>كل ريال له وجهة، وخطتك تظل مرنة</h2><p>ابدأ بالدخل المتوقع، احجز الالتزامات والادخار، وبعدها وزّع الباقي على مصروفاتك.</p></div><span class="intro-icon">${icon('wallet2')}</span></section>
      <section class="budget-summary">
        ${budgetKpi('الدخل الشهري المخطط', state.plannedIncome, 'المبلغ اللي تتوقعه خلال الشهر', true)}
        ${budgetKpi('التزاماتك', s.bills, `${state.bills.length} بنود متكررة`)}
        ${budgetKpi('هدف الادخار', state.savingsTarget, 'المبلغ اللي تبي تحجزه')}
        ${budgetKpi('ميزانية المصروفات', assigned, overshoot ? `تجاوزت المتاح المخطط بـ ${money(Math.abs(buffer))}` : `احتياطي مرن ${money(buffer)}`)}
      </section>
      <section class="content-grid equal">
        <article class="panel budget-panel">
          <div class="panel-head"><div><h2>حدود الصرف الشهرية</h2><p>أضف أو عدّل التصنيفات وحدودها</p></div><div class="header-actions"><button class="button button-ghost button-small" data-action="add-category">${icon('plus')} تصنيف جديد</button><button class="button button-ghost button-small" data-action="edit-plan">${icon('edit')} تعديل الخطة</button></div></div>
          ${state.categories.length ? `<div class="budget-list">${state.categories.map((category) => {
            const spent = categorySpent(category.id); const limit = Number(category.limit || 0); const remain = limit - spent; const pct = limit ? Math.min(100, Math.round(spent / limit * 100)) : 0;
            return `<div class="budget-item"><div class="budget-title"><i class="category-color" style="--category-color:${esc(category.color)}"></i><div><strong>${esc(category.name)}</strong><span>حد شهري ${money(limit)}</span></div><div class="budget-category-tools"><button class="button-icon" data-edit-category="${esc(category.id)}" aria-label="تعديل تصنيف ${esc(category.name)}">${icon('edit')}</button><button class="button-icon" data-delete-category="${esc(category.id)}" aria-label="حذف تصنيف ${esc(category.name)}">${icon('trash')}</button></div></div><div class="budget-progress"><div class="budget-progress-line"><span>المصروف</span><strong>${money(spent)}</strong></div><div class="progress-track"><div class="progress-fill" style="--progress:${pct}%;--category-color:${esc(category.color)}"></div></div><div class="budget-progress-line"><span>${pct}% من الحد</span><span>${limit ? '' : 'أضف مبلغًا للحد'}</span></div></div><div class="budget-remain ${remain < 0 ? 'over' : ''}"><strong>${money(Math.abs(remain))}</strong>${remain < 0 ? 'زيادة عن الحد' : 'متبقي'}</div></div>`;
          }).join('')}</div>` : emptyState('ما عندك بنود صرف', 'أضف حدودًا للبنود من تعديل الخطة.', 'wallet', 'edit-plan', 'تعديل الخطة')}
          <div class="small-callout" style="margin-top:17px"><span>${icon('spark')}</span><div><strong>${overshoot ? 'توزيعك أعلى من المتاح' : 'عندك مساحة احتياطية'}</strong><p>${overshoot ? `خفف الحدود بمجموع ${money(Math.abs(buffer))} أو عدّل الدخل المتوقع والادخار.` : `${money(buffer)} غير موزعة على البنود. اتركها للطوارئ أو أضفها لبند مهم.`}</p></div></div>
        </article>
        <div class="stack">
          <article class="panel">
            <div class="panel-head"><div><h2>تقسيمة خطتك</h2><p>من الدخل الشهري المتوقع</p></div></div>
            ${renderSplit(s, assigned, buffer)}
          </article>
          <article class="panel">
            <div class="panel-head"><div><h2>طريقة بسيطة للتوزيع</h2><p>عدّلها على ظروفك، ما فيه تقسيمة تناسب الجميع</p></div></div>
            <ul class="helper-list"><li>${icon('check')}ابدأ بالالتزامات اللي ما تقدر تتجاوزها، مثل السكن والفواتير.</li><li>${icon('check')}خل لكل هدف ادخار مبلغًا واقعيًا، حتى لو كان صغيرًا.</li><li>${icon('check')}قسّم مصروفك المرن على الأسابيع عشان تعرف متى تهدّي.</li><li>${icon('check')}إذا زاد دخلك أو تغيّر ظرفك، حدّث الخطة بدل ما تلوم نفسك.</li></ul>
          </article>
        </div>
      </section>`;
  }

  function budgetKpi(title, value, note, action = false) {
    return `<div class="budget-kpi"><span>${title}</span><strong>${rawMoney(value)} <small>ر.س</small></strong><span style="margin-top:3px;font-weight:500">${note}</span>${action ? '<button class="button button-soft button-small" data-action="edit-income">تعديل الدخل</button>' : ''}</div>`;
  }

  function renderSplit(s, assigned, buffer) {
    const items = [
      { label: 'الالتزامات', amount: s.bills, color: '#efab77' },
      { label: 'الادخار', amount: state.savingsTarget, color: '#a49bdd' },
      { label: 'المصروفات', amount: assigned, color: '#62a58b' },
      { label: 'احتياطي مرن', amount: Math.max(0, buffer), color: '#c8ed79' }
    ];
    const base = Math.max(s.income, items.reduce((sum, item) => sum + item.amount, 0), 1);
    return `<div class="split-card"><div><div class="split-bar" aria-label="توزيع الدخل">${items.map((item) => `<span class="split-segment" style="--segment-width:${Math.max(0, Math.min(100, item.amount / base * 100))}%;--segment-color:${item.color}" title="${item.label}: ${rawMoney(item.amount)} ر.س"></span>`).join('')}</div><div class="split-legend">${items.map((item) => `<span><i style="--segment-color:${item.color}"></i>${item.label}</span>`).join('')}</div></div><div class="split-total"><span>إجمالي الدخل</span><strong>${rawMoney(s.income)} ر.س</strong></div></div>`;
  }

  function renderTransactions() {
    const all = monthTransactions().sort((a, b) => b.date.localeCompare(a.date));
    const filtered = all.filter((item) => {
      const typeMatch = ledgerFilter === 'all' || item.type === ledgerFilter;
      const category = item.type === 'expense' ? state.categories.find((entry) => entry.id === item.category)?.name : item.type === 'saving' ? 'ادخار' : 'دخل';
      const text = `${item.title} ${category || ''}`.toLowerCase();
      return typeMatch && text.includes(ledgerSearch.toLowerCase());
    });
    const buttons = [['all', 'الكل'], ['expense', 'مصروفات'], ['income', 'دخل'], ['saving', 'ادخار']];
    const sum = all.reduce((total, item) => total + (item.type === 'income' ? item.amount : -item.amount), 0);
    return `<section class="section-strip"><span>صافي الحركة المسجلة خلال الشهر</span><strong dir="ltr">${sum < 0 ? '−' : '+'}${money(Math.abs(sum))}</strong></section>
      <section class="panel"><div class="panel-head"><div><h2>كل العمليات</h2><p>${rawMoney(all.length)} عملية في ${esc(monthName())}</p></div><div class="data-actions"><button class="button button-ghost button-small" data-action="export-csv">${icon('download')} تنزيل كشف</button><button class="button button-ghost button-small" data-action="export-backup">${icon('download')} تنزيل نسخة كاملة</button></div></div>
        <div class="filters"><div class="search-field">${icon('search')}<input id="ledgerSearch" type="search" placeholder="ابحث عن عملية" value="${esc(ledgerSearch)}" aria-label="ابحث في العمليات"></div>${buttons.map(([id, label]) => `<button class="filter-pill ${ledgerFilter === id ? 'active' : ''}" data-filter="${id}">${label}</button>`).join('')}</div>
        ${filtered.length ? `<div class="ledger-head"><span>العملية</span><span>التاريخ</span><span>النوع</span><span>المبلغ</span><span aria-hidden="true"></span></div><div>${filtered.map(ledgerRowMarkup).join('')}</div>` : emptyState(ledgerSearch ? 'ما لقينا نتيجة' : 'ما فيه عمليات بهذا النوع', ledgerSearch ? 'جرّب كلمة ثانية أو امسح البحث.' : 'أضف عملية أو غيّر نوع العرض.', 'receipt', ledgerSearch ? '' : 'add-transaction', 'إضافة عملية')}
      </section>`;
  }

  function renderBills() {
    const total = billTotal();
    const paid = state.bills.filter(billPaid).reduce((sum, bill) => sum + Number(bill.amount || 0), 0);
    const pending = total - paid;
    const upcoming = state.bills.filter((bill) => !billPaid(bill)).sort((a, b) => a.dueDay - b.dueDay);
    return `<section class="view-intro"><div><h2>خل الالتزامات معروفة قبل موعدها</h2><p>سجّل السكن والفواتير والاشتراكات والتحويلات المتكررة. كل بند هنا محسوب ضمن المتاح.</p></div><span class="intro-icon">${icon('calendarCheck')}</span></section>
      <section class="budget-summary">${budgetKpi('إجمالي الالتزامات', total, 'محجوزة من الدخل المتوقع')}${budgetKpi('تم سداده', paid, 'علّم الفاتورة بعد سدادها')}${budgetKpi('بانتظار السداد', pending, `${upcoming.length} بنود مستحقة`) }${budgetKpi('عدد الالتزامات', state.bills.length, 'تقدر تضيف أو تعدّل أي بند')}</section>
      <section class="panel"><div class="panel-head"><div><h2>التزاماتك الشهرية</h2><p>تظهر المبالغ ضمن خطتك حتى لو ما حان موعدها</p></div><button class="button button-primary button-small" data-action="add-bill">${icon('plus')} إضافة التزام</button></div>
        ${state.bills.length ? `<div class="bill-list">${[...state.bills].sort((a,b)=>a.dueDay-b.dueDay).map((bill)=>billMarkup(bill,true)).join('')}</div>` : emptyState('أضف أول التزام', 'مثل الإيجار أو الجوال أو اشتراك أو تحويل شهري.', 'calendar', 'add-bill', 'إضافة التزام')}
      </section>`;
  }

  function renderGoals() {
    const total = state.goals.reduce((sum, goal) => sum + goalSaved(goal), 0);
    const targets = state.goals.reduce((sum, goal) => sum + Number(goal.target || 0), 0);
    return `<section class="view-intro"><div><h2>الادخار يصير أسهل لما تعرف ليه تجمع</h2><p>قسّم مدخراتك على أهداف واضحة، وسجّل كل تحويل عشان تشوف تقدمك.</p></div><span class="intro-icon">${icon('target')}</span></section>
      <section class="budget-summary">${budgetKpi('مدخرات الأهداف', total, `${state.goals.length} أهداف`)}${budgetKpi('قيمة الأهداف', targets, 'إجمالي المبالغ المستهدفة')}${budgetKpi('تحويلات هذا الشهر', stats().savings, `${money(state.savingsTarget)} هدفك الشهري`)}${budgetKpi('متبقي للوصول', Math.max(0, targets - total), 'لكل أهدافك')}</section>
      <section class="panel"><div class="panel-head"><div><h2>أهدافك</h2><p>البداية الصغيرة أفضل من انتظار المبلغ المثالي</p></div><button class="button button-primary button-small" data-action="add-goal">${icon('plus')} هدف جديد</button></div>
        ${state.goals.length ? `<div class="goal-grid">${state.goals.map(goalMarkup).join('')}</div>` : emptyState('حدد هدفًا تحب توصله', 'صندوق طوارئ أو رسوم دراسة أو رحلة أو أي شيء يهمك.', 'target', 'add-goal', 'إضافة هدف')}
      </section>`;
  }

  function goalMarkup(goal) {
    const saved = goalSaved(goal);
    const target = Number(goal.target || 0);
    const pct = target ? Math.min(100, Math.round(saved / target * 100)) : 0;
    return `<article class="goal-card"><div class="goal-top"><div class="goal-heading"><span class="goal-icon">${icon(goal.icon || 'target')}</span><div><strong>${esc(goal.name)}</strong><span>هدف ادخار</span></div></div><div class="goal-tools"><span class="goal-percent">${pct}%</span><button class="button-icon" data-edit-goal="${esc(goal.id)}" aria-label="تعديل ${esc(goal.name)}">${icon('edit')}</button><button class="button-icon" data-delete-goal="${esc(goal.id)}" aria-label="حذف ${esc(goal.name)}">${icon('trash')}</button></div></div><div class="goal-progress"><div class="goal-money"><strong>${money(saved)}</strong><span>من ${money(target)}</span></div><div class="progress-track"><div class="progress-fill" style="--progress:${pct}%;--category-color:${esc(goal.color || COLORS[0])}"></div></div></div><div class="goal-actions"><p>${saved >= target && target ? 'وصلت لهدفك، مبروك!' : `باقي ${money(Math.max(0,target-saved))}`}</p><button data-save-goal="${esc(goal.id)}">${icon('plus')} أضف ادخارًا</button></div></article>`;
  }

  function renderSettings() {
    const actual = sumType('income');
    return `<section class="settings-grid">
      <article class="settings-card"><h2>ملخص خطتك</h2><p>نظرة سريعة على الأرقام الأساسية قبل البدء في الشهر.</p><div class="settings-row"><div><strong>الدخل المخطط</strong><span>${money(actual)} مسجل في العمليات</span></div><strong dir="ltr">${money(state.plannedIncome)}</strong></div><div class="settings-row"><div><strong>هدف الادخار الشهري</strong><span>الحجز النقدي الذي خططت له</span></div><strong dir="ltr">${money(state.savingsTarget)}</strong></div><div class="settings-row"><div><strong>التصنيفات المتاحة</strong><span>تقدر تعدلها أو تضيف تصنيفات جديدة</span></div><strong dir="ltr">${state.categories.length}</strong></div><button class="button button-soft button-small" data-action="edit-plan">${icon('edit')} تعديل الخطة الشهرية</button></article>
      <article class="settings-card"><h2>نصائح مفيدة</h2><p>قواعد بسيطة تساعدك تحافظ على ميزانيتك.</p><ul class="helper-list"><li>${icon('spark')}ادخر أولًا، ثم اصرف الباقي وفقًا لخطتك.</li><li>${icon('check')}كل مبلغ غير مخطط له هو فرصة طوارئ، مو دعوة للصرف.</li><li>${icon('check')}راجع مصروفاتك أسبوعيًا ولا تنتظر نهاية الشهر.</li><li>${icon('check')}إذا كررت العملية، حضّر لها الالتزام أو بندًا ثابتًا.</li><li>${icon('check')}هدف الادخار يكون صغيرًا وواضحًا أولًا، ثم يكبر مع الاستقرار.</li></ul></article>
      <article class="settings-card"><h2>خصوصية الاستخدام</h2><p>اختياري بالكامل. عند الموافقة نرسل حدثين إجماليين فقط: حفظ الاسم لأول مرة وإعداد الدخل لأول مرة. لا نرسل الاسم أو المبالغ أو العمليات، ولا نرسل بيانات قبل موافقتك.</p><label class="usage-consent"><input id="usageConsent" type="checkbox" ${analyticsConsent ? 'checked' : ''}><span>أوافق على مشاركة إحصاءات استخدام مجهولة</span></label><p class="usage-consent-note">يُحفظ معرّف عشوائي على جهازك، ويُرسل مجزّأ لمنع تكرار العد فقط.</p></article>
    </section>`;
  }

  function analysisCard(glyph, title, message, calculation, tone = 'green') {
    return `<article class="insight-card"><span class="insight-icon tone-${tone}">${icon(glyph)}</span><div class="insight-copy"><h3>${title}</h3><p>${message}</p><div class="calc-proof" dir="ltr">${calculation}</div></div></article>`;
  }

  function monthlyInsights() {
    const s = stats();
    const items = [];
    const ratio = s.income ? s.bills / s.income * 100 : 0;
    if (s.income && s.bills > 0) {
      const [headline, detail] = ratio >= 35
        ? ['التزاماتك تأخذ حصة كبيرة', `الالتزامات تمثل ${ratio.toFixed(1)}% من الدخل المحسوب. راجع البنود المتكررة وشوف إذا فيه مبلغ قابل للتخفيض أو الإلغاء.`]
        : ['الالتزامات ضمن الخطة', `حُجز ${money(s.bills)} للالتزامات، أي ${ratio.toFixed(1)}% من الدخل المحسوب. أبقها منفصلة عن مصروفك اليومي.`];
      items.push(analysisCard('calendarCheck', headline, detail, `${rawMoney(s.bills)} ÷ ${rawMoney(s.income)} × 100 = ${ratio.toFixed(1)}% · حد التنبيه = 35%`, ratio >= 35 ? 'orange' : 'blue'));
    } else if (!s.income) {
      items.push(analysisCard('wallet2', 'أدخل دخلك أولًا', 'ما فيه دخل مسجل أو مخطط، لذلك ما نقدر نحسب نسبة الالتزامات أو المبلغ المتاح بدقة.', 'الدخل = 0 ر.س', 'orange'));
    }

    const gap = Math.max(0, Number(state.savingsTarget || 0) - s.savings);
    if (state.savingsTarget > 0) {
      const daily = gap / s.daysLeft;
      items.push(analysisCard(gap ? 'target' : 'check', gap ? 'باقي جزء من هدف الادخار' : 'وصلت لهدف الادخار لهذا الشهر', gap ? `سجلت ${money(s.savings)} من هدف ${money(state.savingsTarget)}. إذا كان مناسبًا لك، تحتاج تحجز قرابة ${money(daily)} لكل يوم متبقٍ.` : `سجلت ${money(s.savings)}، وهو يساوي هدفك الشهري أو يتجاوزه.`, gap ? `${rawMoney(state.savingsTarget)} − ${rawMoney(s.savings)} = ${rawMoney(gap)} ر.س · ${rawMoney(gap)} ÷ ${s.daysLeft} = ${rawMoney(daily)} ر.س/يوم` : `${rawMoney(s.savings)} ÷ ${rawMoney(state.savingsTarget)} × 100 = ${((s.savings / state.savingsTarget) * 100).toFixed(1)}%`, gap ? 'purple' : 'green'));
    }

    const top = [...state.categories].map((category) => ({ ...category, spent: categorySpent(category.id) })).filter((category) => category.spent > 0).sort((a, b) => b.spent - a.spent)[0];
    if (top && s.expenses > 0) {
      const share = top.spent / s.expenses * 100;
      const scenario = top.spent * .05;
      items.push(analysisCard('chart', `أعلى بند صرف: ${esc(top.name)}`, `يمثل ${share.toFixed(1)}% من مصروفاتك المسجلة. مراجعة هذا البند أولًا تعطيك صورة أسرع عن فرص التوفير.`, `${rawMoney(top.spent)} ÷ ${rawMoney(s.expenses)} × 100 = ${share.toFixed(1)}% · خفض افتراضي 5% = ${rawMoney(scenario)} ر.س`, 'orange'));
    }

    if (state.profile === 'student') {
      const study = state.categories.find((category) => category.id === 'study');
      const spent = study ? categorySpent(study.id) : 0;
      const limit = Number(study?.limit || 0);
      if (limit > 0 && spent > 0) {
        const share = spent / limit * 100;
        const rest = Math.max(0, limit - spent);
        items.push(analysisCard('book', 'اقتراح للميزانية الدراسية', share >= 75 ? `استخدمت ${share.toFixed(1)}% من حد الدراسة. خلّ المراجع والمشتريات غير العاجلة ضمن المتبقي قبل نهاية الشهر.` : `باقي ${money(rest)} من حد الدراسة. وجود مبلغ مستقل للمراجع يقلل مفاجآت وقت الاختبارات.`, `${rawMoney(spent)} ÷ ${rawMoney(limit)} × 100 = ${share.toFixed(1)}% · حد التنبيه = 75% · المتبقي ${rawMoney(rest)} ر.س`, 'blue'));
      } else {
        items.push(analysisCard('book', 'اقتراح للطالب', 'إذا عندك كتب أو رسوم قادمة، أضفها لبند الدراسة أو كالتزام بموعده حتى تدخل في حساب المتاح.', 'المصروف الدراسي المسجل = 0 ر.س', 'blue'));
      }
    } else if (state.profile === 'expat') {
      const remittance = state.bills.filter((bill) => /(تحويل|حوال|أهل|اسرة|أسرة|family|remit)/i.test(bill.name)).reduce((sum, bill) => sum + Number(bill.amount || 0), 0);
      if (remittance > 0 && s.income > 0) {
        const share = remittance / s.income * 100;
        items.push(analysisCard('arrowLeft', 'اقتراح للمغترب', `التحويلات المسماة في التزاماتك تبلغ ${money(remittance)}. احتفظ بها كبند ثابت حتى ما تختلط بالمصروف اليومي.`, `${rawMoney(remittance)} ÷ ${rawMoney(s.income)} × 100 = ${share.toFixed(1)}% من الدخل`, 'purple'));
      } else {
        items.push(analysisCard('arrowLeft', 'اقتراح للمغترب', 'إذا تحول مبلغًا للأهل أو لجهة خارجية بانتظام، أضفه باسم واضح ضمن الالتزامات حتى يظهر أثره في المبلغ المتاح.', 'لا يوجد التزام باسم حوالة أو تحويل مسجل', 'purple'));
      }
    } else {
      const weeks = Math.max(1, Math.ceil(s.daysLeft / 7));
      const weekly = Math.max(0, s.remaining) / weeks;
      items.push(analysisCard(s.remaining >= 0 ? 'wallet2' : 'spark', s.remaining >= 0 ? 'قسّم المتاح على الأسابيع' : 'راجع المصروفات المرنة', s.remaining >= 0 ? `المتاح بعد العمليات المسجلة ${money(s.remaining)}. تقسيمه على ${weeks} أسبوع${weeks > 1 ? ' تقريبًا' : ''} يساعدك تتابع الصرف.` : `المصروفات والالتزامات تتجاوز الدخل المحسوب بـ ${money(Math.abs(s.remaining))}. ابدأ بمراجعة الالتزامات والمصروفات الأعلى.`, s.remaining >= 0 ? `${rawMoney(s.remaining)} ÷ ${weeks} = ${rawMoney(weekly)} ر.س/أسبوع` : `${rawMoney(s.income)} − ${rawMoney(s.expenses)} − ${rawMoney(s.bills)} − ${rawMoney(s.savings)} = −${rawMoney(Math.abs(s.remaining))} ر.س`, s.remaining >= 0 ? 'green' : 'orange'));
    }
    return items;
  }

  function renderAnalysis() {
    const s = stats();
    const savingPercent = s.income ? s.savings / s.income * 100 : 0;
    const bankPanel = bankAnalysis ? renderBankAnalysis() : pendingStatement ? renderStatementMapping() : '';
    const warning = statementError ? `<div class="statement-error" role="status">${icon('spark')}<span>${esc(statementError)}</span></div>` : '';
    const noData = !s.income && !s.expenses && !s.bills && !s.savings;
    return `<section class="view-intro analysis-intro"><div><h2>افهم أرقامك قبل ما تقرر</h2><p>نحسب النسب من بياناتك المسجلة، ونوضح تحت كل اقتراح الأرقام والمعادلة اللي اعتمدنا عليها.</p></div><span class="intro-icon">${icon('chart')}</span></section>
      <section class="analysis-upload panel"><div class="upload-illustration">${icon('upload')}</div><div class="upload-copy"><h2>حلّل كشف حسابك</h2><p>ارفع كشفًا بصيغة CSV أو Excel أو OFX أو QFX أو QIF. قراءة الملف تتم داخل متصفحك ولا يُرسل إلى خادم.</p><span class="upload-caption">PDF غير مدعوم حاليًا؛ صدّر الكشف بصيغة CSV أو Excel. التصنيف اقتراح آلي وقد لا يكون دقيقًا 100%.</span></div><input id="statementFile" type="file" accept=".csv,.tsv,.txt,.xlsx,.ofx,.qfx,.qif,.pdf,text/csv,text/plain,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/pdf" hidden><button class="button button-primary" data-action="upload-statement">${icon('upload')} اختيار كشف</button></section>
      ${warning}${bankPanel}
      <section class="analysis-section-head"><div><p class="eyebrow">${esc(monthName())}</p><h2>ملخص ميزانيتك</h2><p>مبني على العمليات والالتزامات التي أضفتها في وِفرة.</p></div><button class="panel-action" data-action="add-transaction">${icon('plus')} سجّل عملية</button></section>
      ${noData ? `<div class="small-callout analysis-empty"><span>${icon('spark')}</span><div><strong>أضف بياناتك عشان يبدأ التحليل</strong><p>سجّل دخلك ومصروفاتك والتزاماتك، أو ارفع كشف الحساب أعلاه. لن نخمن أرقامًا غير موجودة.</p></div></div>` : `<section class="analysis-stat-grid">${analysisStat('الدخل المحسوب', s.income, s.actualIncome >= s.income ? 'من الدخل المسجل' : `مخطط ${rawMoney(s.income)} ر.س · مسجل ${rawMoney(s.actualIncome)} ر.س`)}${analysisStat('المصروفات', s.expenses, `${monthTransactions().filter((item)=>item.type==='expense').length} عمليات مصروف`)}${analysisStat('الالتزامات', s.bills, `${state.bills.length} بنود شهرية`)}${analysisStat('الادخار', s.savings, `${savingPercent.toFixed(1)}% من الدخل`)}${analysisStat('المتاح بعد المسجل', s.remaining, 'بعد المصروفات والالتزامات والادخار')}</section>`}
      <section class="content-grid analysis-content-grid"><div class="panel"><div class="panel-head"><div><h2>اقتراحات تناسبك</h2><p>كل اقتراح مرتبط مباشرة بأرقام خطتك.</p></div><span class="persona-label">${esc(PERSONAS[state.profile]?.label || PERSONAS.student.label)}</span></div><div class="insight-list">${monthlyInsights().join('')}</div></div>
      <div class="stack"><article class="panel"><div class="panel-head"><div><h2>نقاط مفيدة هذا الشهر</h2><p>مؤشرات عملية تساعدك تقرر أين تركّز.</p></div><span class="stat-icon tone-green">${icon('spark')}</span></div><div class="formula-list"><div><strong>أعلى تصنيف صرف</strong><p>${(() => { const top = state.categories.map((category) => ({ name: category.name, spent: categorySpent(category.id) })).sort((a, b) => b.spent - a.spent)[0]; return top && top.spent ? `${esc(top.name)} هو أعلى تصنيف مسجل حاليًا.` : 'لا توجد مصروفات مسجلة تصنفها هذه المؤشرات بعد.'; })()}</p></div><div><strong>الادخار المتحقق</strong><p>${savingPercent > 0 ? `حققت ${savingPercent.toFixed(1)}% من دخلك كادخار هذا الشهر.` : 'لم تسجل ادخارًا هذا الشهر؛ ابدأ بمبلغ صغير يمكنك الالتزام به.'}</p></div><div><strong>المتاح بعد الالتزامات</strong><p>${s.remaining >= 0 ? `تبقى لك ${money(s.remaining)} بعد المصروفات والادخار والالتزامات.` : `الخصومات والالتزامات تجاوزت دخلك بـ ${money(Math.abs(s.remaining))}.`}</p></div></div></article><article class="privacy-banner"><span>${icon('shield')}</span><div><strong>ملف كشف الحساب يبقى على جهازك</strong><p>ما نخزن الملف الخام. تصنيفات الكشف اقتراحية وقد لا تكون دقيقة 100%.</p></div></article></div></section>`;
  }

  function analysisStat(label, value, note) {
    return `<article class="analysis-stat"><span>${label}</span><strong dir="ltr">${value < 0 ? '−' : ''}${rawMoney(Math.abs(value))}<small>ر.س</small></strong><p>${note}</p></article>`;
  }

  function columnOptions(headers, selected, optional = false) {
    const blank = optional ? 'بدون تحديد' : 'اختر العمود';
    return `<option value="-1" ${Number(selected) < 0 ? 'selected' : ''}>${blank}</option>${headers.map((name, index) => `<option value="${index}" ${Number(selected) === index ? 'selected' : ''}>${esc(name || `عمود ${index + 1}`)}</option>`).join('')}`;
  }

  function mappingField(label, name, selected, optional = false) {
    return `<div class="form-field"><label class="control-label" for="${name}">${label}</label><select class="select-control" id="${name}" name="${name}">${columnOptions(pendingStatement.headers, selected, optional)}</select></div>`;
  }

  function mappingMarkup() {
    if (!pendingStatement || pendingStatement.kind !== 'table') return '';
    const map = pendingStatement.mapping;
    const columns = pendingStatement.headers;
    return `<article class="panel statement-map-panel"><div class="panel-head"><div><h2>تأكيد أعمدة الكشف</h2><p>اختر العمود الصحيح لكل معلومة؛ بعض البنوك تستخدم أسماء مختلفة.</p></div><span class="stat-icon tone-blue">${icon('file')}</span></div>
      <div class="file-chip">${icon('file')}<span>${esc(pendingStatement.filename)}</span><small>${rawMoney(pendingStatement.dataRows.length)} صف</small></div>
      <div class="form-grid mapping-grid">${mappingField('عمود تاريخ العملية', 'mapDate', map.date)}${mappingField('عمود وصف أو تفاصيل العملية', 'mapDescription', map.description)}${mappingField('عمود المبلغ المدين / المسحوب', 'mapDebit', map.debit, true)}${mappingField('عمود المبلغ الدائن / المودع', 'mapCredit', map.credit, true)}${mappingField('عمود المبلغ — إن لم يوجد عمودا مدين ودائن', 'mapAmount', map.amount, true)}
        <div class="form-field"><label class="control-label" for="dateOrder">ترتيب التاريخ</label><select id="dateOrder" name="dateOrder" class="select-control"><option value="dmy" ${map.dateOrder==='dmy'?'selected':''}>يوم / شهر / سنة</option><option value="mdy" ${map.dateOrder==='mdy'?'selected':''}>شهر / يوم / سنة</option></select><span class="hint-text">اختره إذا كان التاريخ مثل 05/06/2026؛ الافتراضي يوم / شهر.</span></div>
      </div><div class="statement-preview"><span>${icon('shield')}</span><p>سنقرأ التاريخ والوصف والمبلغ ونوع العملية فقط. لا نعرض رقم الحساب أو بقية أعمدة الكشف.</p></div><div class="form-actions"><button class="button button-primary" data-action="analyze-statement">${icon('chart')} حلّل الكشف</button><button class="button button-ghost" data-action="remove-statement">إزالة الملف</button></div>
      <p class="privacy-caption">${icon('lock')} لا نحفظ الملف نفسه ولا نرسله خارج جهازك.</p></article>`;
  }

  function renderStatementMapping() { return mappingMarkup(); }

  function statementInsights(report) {
    const out = [];
    const days = Math.max(1, report.days || 1);
    const daily = report.debits / days;
    if (report.credits || report.debits) {
      const net = report.credits - report.debits;
      out.push(analysisCard(net >= 0 ? 'check' : 'spark', net >= 0 ? 'التدفق الصافي موجب في هذا الكشف' : 'المصروفات أعلى من الدخل في هذا الكشف', `هذا الفرق يخص الفترة من ${formatDate(report.start)} إلى ${formatDate(report.end)} فقط.`, `${rawMoney(report.credits)} − ${rawMoney(report.debits)} = ${net < 0 ? '−' : ''}${rawMoney(Math.abs(net))} ر.س`, net >= 0 ? 'green' : 'orange'));
    }
    if (report.categoryTotals.length) {
      const top = report.categoryTotals[0];
      const percent = report.debits ? top.amount / report.debits * 100 : 0;
      out.push(analysisCard('chart', `أعلى تصنيف تقريبي: ${esc(top.name)}`, `يمثل ${percent.toFixed(1)}% من الخصومات. التصنيف استنتجناه من وصف العملية، فتأكد منه قبل اعتماد الأرقام.`, `${rawMoney(top.amount)} ÷ ${rawMoney(report.debits)} × 100 = ${percent.toFixed(1)}%`, 'blue'));
    }
    const transfers = report.transactions.filter((tx) => tx.type === 'expense' && /(تحويل|حوال|أهل|اسرة|أسرة|family|remit|transfer)/i.test(tx.title)).reduce((sum, tx) => sum + tx.amount, 0);
    if (state.profile === 'expat') {
      out.push(transfers > 0
        ? analysisCard('arrowLeft', 'تحويلات محتملة في الكشف', `وجدنا وصفًا يشبه التحويلات بمجموع ${money(transfers)}. تحقق من العمليات المطابقة لأنها قد تشمل تحويلات أخرى.`, `${rawMoney(transfers)} ÷ ${rawMoney(report.debits)} × 100 = ${report.debits ? (transfers / report.debits * 100).toFixed(1) : '0.0'}% من الخصومات`, 'purple')
        : analysisCard('arrowLeft', 'راجع الحوالات في أوصاف العمليات', 'لم نتعرف على تحويلات من النص تلقائيًا. ابحث عن التحويلات المتكررة وأضفها كالتزام إذا كانت شهرية.', 'العمليات المطابقة لكلمات التحويل = 0', 'purple'));
    } else if (state.profile === 'student') {
      const study = report.categoryTotals.find((item) => item.id === 'study')?.amount || 0;
      out.push(study
        ? analysisCard('book', 'مصروفات الدراسة في الكشف', `قدّرنا مصروف الدراسة بـ ${money(study)} من أوصاف الكتب والجامعة والدورات. راجع التصنيف قبل إضافتها للسجل.`, `${rawMoney(study)} ÷ ${rawMoney(report.debits)} × 100 = ${report.debits ? (study / report.debits * 100).toFixed(1) : '0.0'}% من الخصومات`, 'blue')
        : analysisCard('book', 'راجع رسوم الدراسة والكتب', 'ما ظهر وصف واضح لمشتريات دراسية في الكشف. قد تكون مسجلة باسم متجر أو جهة دفع عامة.', 'عمليات صُنّفت للدراسة تلقائيًا = 0', 'blue'));
    } else {
      const weeks = Math.max(1, Math.ceil(days / 7));
      out.push(analysisCard('wallet2', 'متوسط صرفك في هذه الفترة', `لو استمر نفس المتوسط، فهذا تقدير أسبوعي للمقارنة فقط، مو توقع مؤكد للمستقبل.`, `${rawMoney(report.debits)} ÷ ${days} يوم × 7 = ${rawMoney(daily * 7)} ر.س/أسبوع · ${weeks} أسابيع`, 'green'));
    }
    if (report.repeaters.length) {
      const top = report.repeaters[0];
      out.push(analysisCard('calendarCheck', 'عملية تكررت في الكشف', `ظهر وصف «${esc(top.title)}» ${rawMoney(top.count)} مرات بمجموع ${money(top.amount)}. راجعها إذا كانت دفعة شهرية أو اشتراكًا قابلًا للإلغاء.`, `${rawMoney(top.amount)} ÷ ${rawMoney(top.count)} = ${rawMoney(top.amount / top.count)} ر.س لكل مرة`, 'orange'));
    }
    return out;
  }

  function renderBankAnalysis() {
    const report = bankAnalysis;
    if (!report) return '';
    const inMonth = report.transactions.filter((item) => item.date.startsWith(state.month)).length;
    const importedMessage = report.imported ? `تمت إضافة ${rawMoney(report.importedCount)} عملية من هذا الشهر للسجل.` : inMonth ? `يمكنك إضافة عمليات ${monthName()} فقط للسجل؛ ويظل تحليل الملف شاملًا للفترة كلها.` : `ما فيه عمليات في ${monthName()} لإضافتها للسجل؛ التحليل يشمل فترة الملف كلها.`;
    const categories = report.categoryTotals.length ? `<div class="statement-category-list">${report.categoryTotals.slice(0, 5).map((item) => `<div class="statement-category-row"><span><i class="category-color" style="--category-color:${esc(item.color)}"></i>${esc(item.name)}</span><strong dir="ltr">${rawMoney(item.amount)} <small>ر.س</small></strong><em dir="ltr">${report.debits ? (item.amount / report.debits * 100).toFixed(1) : '0.0'}%</em></div>`).join('')}</div>` : `<p class="muted-paragraph">لم نتمكن من تصنيف أوصاف الخصومات تلقائيًا؛ راجع ملخص الدخل والخصومات أعلاه.</p>`;
    const preview = report.transactions.slice(0, 6).map((item) => `<div class="transaction-row"><span class="transaction-icon">${icon(item.type === 'income' ? 'arrowDown' : 'bag')}</span><div class="transaction-main"><strong>${esc(item.title)}</strong><span>${item.type === 'income' ? 'دخل' : 'خصم'} · ${formatDate(item.date)} · ${esc(state.categories.find((category)=>category.id===item.category)?.name || 'مصروف')}</span></div><span class="transaction-amount ${item.type === 'income'?'income':''}" dir="ltr">${item.type==='income'?'+':'−'}${money(item.amount)}</span></div>`).join('');
    const mapping = pendingStatement?.kind === 'table' ? mappingMarkup() : '';
    return `${mapping}<section class="bank-report panel"><div class="panel-head"><div><h2>نتيجة تحليل الكشف</h2><p>${esc(report.filename)} · من ${formatDate(report.start)} إلى ${formatDate(report.end)} · ${rawMoney(report.transactions.length)} عملية مقروءة</p></div><button class="button-icon" data-action="remove-statement" aria-label="إزالة الكشف">${icon('close')}</button></div>
      <section class="analysis-stat-grid bank-stat-grid">${analysisStat('إجمالي الدخل', report.credits, 'عمليات إيداع أو دخل')}${analysisStat('إجمالي الخصومات', report.debits, 'عمليات سحب أو صرف')}${analysisStat('الصافي', report.credits - report.debits, 'الدخل ناقص الخصومات')}${analysisStat('متوسط الخصم اليومي', report.debits / Math.max(1, report.days), `${rawMoney(report.days)} يومًا في فترة الكشف`)}</section>
      <div class="content-grid equal bank-content"><article class="panel inner-panel"><div class="panel-head"><div><h2>أين تركزت الخصومات؟</h2><p>تصنيف تقريبي من وصف العملية فقط</p></div></div>${categories}</article><article class="panel inner-panel"><div class="panel-head"><div><h2>اقتراحات من الكشف</h2><p>كل نسبة مرتبطة بمعادلتها</p></div></div><div class="insight-list">${statementInsights(report).join('')}</div></article></div>
      <div class="panel-head statement-transactions-head"><div><h2>عينة من العمليات المقروءة</h2><p>${rawMoney(report.transactions.length - preview.length)} عمليات أخرى في الكشف</p></div></div><div class="transaction-list statement-transactions">${preview}</div>
      <div class="statement-import-actions"><div>${icon('shield')}<span>${esc(importedMessage)} ${report.skipped ? `تعذر قراءة ${rawMoney(report.skipped)} صفوف بسبب تاريخ أو مبلغ غير واضح.` : ''}</span></div><button class="button ${report.imported?'button-soft':'button-primary'}" data-action="import-statement" ${report.imported || !inMonth ? 'disabled' : ''}>${report.imported ? icon('check')+' تمت الإضافة' : `${icon('plus')} أضف ${rawMoney(inMonth)} عملية من هذا الشهر`}</button></div>
      <p class="privacy-caption">${icon('lock')} لا نرفع كشفك أو نحفظ نسخة منه على خادم. بياناته المقروءة تبقى مؤقتًا في الصفحة؛ والعمليات التي تضيفها تُحفظ محليًا.</p></section>`;
  }

  function latinDigits(value) {
    return String(value ?? '').replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit))).replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)));
  }

  function parseAmount(value) {
    let text = latinDigits(String(value ?? '').trim()).replace(/[\u00a0\u202f\s]/g, '');
    if (!text) return NaN;
    const negative = /^\(.*\)$/.test(text) || /[−-]/.test(text);
    text = text.replace(/[()]/g, '').replace(/[−-]/g, '').replace(/[^0-9.,]/g, '');
    if (!text) return NaN;
    const lastComma = text.lastIndexOf(',');
    const lastDot = text.lastIndexOf('.');
    if (lastComma >= 0 && lastDot >= 0) {
      const decimal = lastComma > lastDot ? ',' : '.';
      const thousand = decimal === ',' ? '.' : ',';
      text = text.replaceAll(thousand, '');
      const at = text.lastIndexOf(decimal);
      text = text.slice(0, at).replaceAll(decimal, '') + '.' + text.slice(at + 1);
    } else if (lastComma >= 0) {
      const tail = text.length - lastComma - 1;
      text = tail > 0 && tail <= 2 ? text.slice(0, lastComma).replaceAll(',', '') + '.' + text.slice(lastComma + 1) : text.replaceAll(',', '');
    } else if (lastDot >= 0) {
      const tail = text.length - lastDot - 1;
      if (tail === 3) text = text.replaceAll('.', '');
      else { const at = text.lastIndexOf('.'); text = text.slice(0, at).replaceAll('.', '') + '.' + text.slice(at + 1); }
    }
    const amount = Number(text);
    if (!Number.isFinite(amount)) return NaN;
    return negative ? -Math.abs(amount) : amount;
  }

  function parseStatementDate(value, dateOrder = 'dmy') {
    const text = latinDigits(String(value ?? '').trim());
    if (!text) return '';
    const excelSerial = Number(text);
    if (/^\d{4,6}(?:\.\d+)?$/.test(text) && excelSerial > 20000 && excelSerial < 90000) {
      const date = new Date(Date.UTC(1899, 11, 30) + Math.floor(excelSerial) * 86400000);
      return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}-${String(date.getUTCDate()).padStart(2, '0')}`;
    }
    let match = text.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/);
    if (match) return validDate(match[1], match[2], match[3]);
    match = text.match(/^(\d{4})(\d{2})(\d{2})/);
    if (match) return validDate(match[1], match[2], match[3]);
    match = text.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})/);
    if (match) {
      const a = Number(match[1]); const b = Number(match[2]); let year = Number(match[3]);
      if (year < 100) year += year < 70 ? 2000 : 1900;
      const day = a > 12 ? a : b > 12 ? b : dateOrder === 'mdy' ? b : a;
      const month = a > 12 ? b : b > 12 ? a : dateOrder === 'mdy' ? a : b;
      return validDate(year, month, day);
    }
    const parsed = new Date(text);
    if (!Number.isNaN(parsed.getTime())) return `${parsed.getFullYear()}-${String(parsed.getMonth() + 1).padStart(2, '0')}-${String(parsed.getDate()).padStart(2, '0')}`;
    return '';
  }

  function validDate(year, month, day) {
    const y = Number(year); const m = Number(month); const d = Number(day);
    const date = new Date(y, m - 1, d, 12);
    return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d ? `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}` : '';
  }

  function guessCategory(title) {
    const value = String(title || '').toLowerCase();
    const customMatch = state.categories.find((category) => category.name && value.includes(category.name.toLowerCase()));
    if (customMatch) return customMatch.id;
    const rules = [
      ['food', /(grocery|grocer|supermarket|market|restaurant|cafe|coffee|food|donut|dunkin|tamimi|danube|mada|مطعم|بقال|تموين|مقاضي|سوبرماركت|كوفي|قهوة|مخبز|حلويات|دونات|تميمي|الدانوب|كارفور)/i],
      ['transport', /(uber|careem|taxi|fuel|petrol|gas station|transport|parking|بنزين|وقود|محطة|أوبر|كريم|تاكسي|مواقف|نقل)/i],
      ['study', /(university|college|tuition|book|stationery|course|education|جامعة|كلية|رسوم|كتاب|مراجع|قرطاسية|دورة|تعليم|اختبار)/i],
      ['fun', /(cinema|movie|theatre|entertainment|game|streaming|apple music|spotify|سينما|ترفيه|ألعاب|منصة)/i],
      ['personal', /(pharmacy|clinic|hospital|medical|clothing|beauty|salon|treatment|علاج|pharmacy|صيدلية|عيادة|مستشفى|دواء|ملابس|عناية|صالون|طبيب)/i]
    ];
    return rules.find(([, pattern]) => pattern.test(value))?.[0] || state.categories.find((category) => category.id === 'personal')?.id || state.categories[0]?.id || '';
  }

  function parseTypeText(value) {
    const text = String(value ?? '').toLowerCase().trim();
    if (!text) return null;
    if (/(credit|deposit|salary|payroll|refund|income|cr\b|دائن|إيداع|ايداع|راتب|مكافأة|دخل|استرداد)/i.test(text)) return 'income';
    if (/(debit|withdraw|purchase|payment|transfer out|dr\b|مدين|خصم|سحب|شراء|دفع|صادر)/i.test(text)) return 'expense';
    return null;
  }

  function detectHeaderIndex(rows) {
    const patterns = /(date|posted|value date|description|details|memo|payee|amount|debit|credit|تاريخ|وصف|بيان|تفاصيل|مبلغ|مدين|دائن|خصم|إيداع)/i;
    let best = 0; let bestScore = 0;
    rows.slice(0, 12).forEach((row, index) => {
      const score = row.filter((cell) => patterns.test(String(cell))).length;
      if (score > bestScore) { bestScore = score; best = index; }
    });
    return best;
  }

  function findHeader(headers, expression) { return headers.findIndex((header) => expression.test(String(header || '').trim())); }

  function initialMapping(headers) {
    return {
      date: findHeader(headers, /(^|\b)(date|transaction date|posting date|posted date|value date)(\b|$)|تاريخ العملية|تاريخ العملية|تاريخ/i),
      description: findHeader(headers, /transaction description|description|details|memo|payee|merchant|particulars|narrative|تفاصيل العملية|وصف العملية|البيان|الوصف|تفاصيل|المستفيد|العملية/i),
      amount: findHeader(headers, /(^|\b)(amount|transaction amount|value|total)(\b|$)|المبلغ|قيمة العملية|المبلغ المحاسب/i),
      debit: findHeader(headers, /debit|withdrawal|withdrawn|debit amount|المبلغ المدين|عمود المدين|مدين|خصم|سحب/i),
      credit: findHeader(headers, /credit|deposit|deposited|credit amount|المبلغ الدائن|عمود الدائن|دائن|إيداع|ايداع/i),
      type: findHeader(headers, /transaction type|type|dr\s*\/\s*cr|نوع العملية|نوع الحركة/i),
      positiveFlow: '', dateOrder: 'dmy'
    };
  }

  function parseDelimited(text) {
    const source = String(text || '').replace(/^\uFEFF/, '');
    const firstLine = source.split(/\r?\n/, 1)[0] || '';
    const delimiters = [',', ';', '\t', '|'];
    const delimiter = delimiters.map((candidate) => {
      let count = 0; let quoted = false;
      for (let i = 0; i < firstLine.length; i += 1) {
        if (firstLine[i] === '"' && firstLine[i + 1] === '"' && quoted) i += 1;
        else if (firstLine[i] === '"') quoted = !quoted;
        else if (!quoted && firstLine[i] === candidate) count += 1;
      }
      return { candidate, count };
    }).sort((a, b) => b.count - a.count)[0]?.candidate || ',';
    const rows = []; let row = []; let cell = ''; let quoted = false;
    for (let i = 0; i < source.length; i += 1) {
      const char = source[i];
      if (char === '"' && quoted && source[i + 1] === '"') { cell += '"'; i += 1; }
      else if (char === '"') quoted = !quoted;
      else if (!quoted && char === delimiter) { row.push(cell.trim()); cell = ''; }
      else if (!quoted && (char === '\n' || char === '\r')) {
        if (char === '\r' && source[i + 1] === '\n') i += 1;
        row.push(cell.trim());
        if (row.some((part) => part !== '')) rows.push(row);
        row = []; cell = '';
      } else cell += char;
    }
    row.push(cell.trim());
    if (row.some((part) => part !== '')) rows.push(row);
    return rows;
  }

  function mappedRows(pending, map = pending.mapping) {
    const transactions = []; let skipped = 0;
    const hasSeparate = map.debit >= 0 || map.credit >= 0;
    const hasSignedAmounts = map.amount >= 0 && pending.dataRows.some((row) => (parseAmount(row[map.amount]) || 0) < 0);
    for (const row of pending.dataRows) {
      const date = parseStatementDate(row[map.date], map.dateOrder);
      const title = String(row[map.description] ?? '').trim();
      if (!date || !title) { skipped += 1; continue; }
      let entries = [];
      if (hasSeparate) {
        const debit = map.debit >= 0 ? Math.abs(parseAmount(row[map.debit]) || 0) : 0;
        const credit = map.credit >= 0 ? Math.abs(parseAmount(row[map.credit]) || 0) : 0;
        if (debit) entries.push({ amount: debit, type: 'expense' });
        if (credit) entries.push({ amount: credit, type: 'income' });
      }
      if (!entries.length && map.amount >= 0) {
        const amount = parseAmount(row[map.amount]);
        if (Number.isFinite(amount) && amount !== 0) {
          const detected = map.type >= 0 ? parseTypeText(row[map.type]) : null;
          const type = detected || (amount < 0 ? 'expense' : hasSignedAmounts ? 'income' : map.positiveFlow || 'expense');
          entries.push({ amount: Math.abs(amount), type });
        }
      }
      if (!entries.length) { skipped += 1; continue; }
      entries.forEach((entry) => transactions.push({ id: uid(), title, amount: entry.amount, type: entry.type, category: entry.type === 'expense' ? guessCategory(title) : 'دخل', date }));
    }
    return { transactions, skipped };
  }

  function buildStatementReport(filename, transactions, skipped = 0) {
    const rows = [...transactions].sort((a, b) => a.date.localeCompare(b.date));
    const credits = rows.filter((item) => item.type === 'income').reduce((sum, item) => sum + item.amount, 0);
    const debits = rows.filter((item) => item.type === 'expense').reduce((sum, item) => sum + item.amount, 0);
    const groups = new Map();
    rows.filter((item) => item.type === 'expense').forEach((item) => {
      const key = item.title.toLowerCase().replace(/\d+/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
      const existing = groups.get(key) || { title: item.title, count: 0, amount: 0 };
      existing.count += 1; existing.amount += item.amount; groups.set(key, existing);
    });
    const categoryMap = new Map();
    rows.filter((item) => item.type === 'expense').forEach((item) => {
      const category = state.categories.find((entry) => entry.id === item.category) || state.categories.find((entry) => entry.id === 'personal');
      const current = categoryMap.get(category.id) || { id: category.id, name: category.name, color: category.color, amount: 0 };
      current.amount += item.amount; categoryMap.set(category.id, current);
    });
    const start = rows[0]?.date || currentMonth + '-01';
    const end = rows[rows.length - 1]?.date || start;
    const days = Math.max(1, Math.floor((parseDate(end) - parseDate(start)) / 86400000) + 1);
    return {
      filename, transactions: rows, credits, debits, skipped, start, end, days,
      categoryTotals: [...categoryMap.values()].sort((a, b) => b.amount - a.amount),
      repeaters: [...groups.values()].filter((group) => group.count >= 2).sort((a, b) => b.amount - a.amount),
      imported: false, importedCount: 0
    };
  }

  function parseOfx(text) {
    const transactions = []; let skipped = 0;
    const blocks = String(text).match(/<STMTTRN>[\s\S]*?(?:<\/STMTTRN>|(?=<STMTTRN>|<\/BANKTRANLIST>))/gi) || [];
    const get = (block, tag) => block.match(new RegExp(`<${tag}>([^<\\r\\n]*)`, 'i'))?.[1]?.trim() || '';
    blocks.forEach((block) => {
      const date = parseStatementDate(get(block, 'DTPOSTED'));
      const amount = parseAmount(get(block, 'TRNAMT'));
      const title = get(block, 'NAME') || get(block, 'MEMO') || get(block, 'TRNTYPE') || 'عملية بنكية';
      if (!date || !Number.isFinite(amount) || amount === 0) { skipped += 1; return; }
      const explicit = parseTypeText(get(block, 'TRNTYPE'));
      const type = explicit || (amount < 0 ? 'expense' : 'income');
      transactions.push({ id: uid(), title: cleanBankText(title), amount: Math.abs(amount), type, category: type === 'expense' ? guessCategory(title) : 'دخل', date });
    });
    return { transactions, skipped };
  }

  function parseQif(text) {
    const transactions = []; let skipped = 0; let record = {};
    const consume = () => {
      if (!record.T) { record = {}; return; }
      const date = parseStatementDate(record.D);
      const signedAmount = parseAmount(record.T);
      const title = cleanBankText(record.P || record.M || 'عملية بنكية');
      if (!date || !Number.isFinite(signedAmount) || signedAmount === 0) skipped += 1;
      else {
        const explicit = parseTypeText(record.L);
        const type = explicit || (signedAmount < 0 ? 'expense' : 'income');
        transactions.push({ id: uid(), title, amount: Math.abs(signedAmount), type, category: type === 'expense' ? guessCategory(title) : 'دخل', date });
      }
      record = {};
    };
    String(text).split(/\r?\n/).forEach((line) => {
      if (line === '^') { consume(); return; }
      const key = line[0];
      if (['D', 'T', 'P', 'M', 'L'].includes(key)) record[key] = line.slice(1).trim();
    });
    consume();
    return { transactions, skipped };
  }

  function cleanBankText(value) {
    return String(value || '').replace(/&amp;/gi, '&').replace(/&lt;/gi, '<').replace(/&gt;/gi, '>').replace(/&quot;/gi, '"').replace(/&#39;|&apos;/gi, "'").replace(/\s+/g, ' ').trim();
  }

  async function unzipTextEntries(file) {
    const buffer = await file.arrayBuffer();
    const bytes = new Uint8Array(buffer); const view = new DataView(buffer);
    let end = -1;
    for (let pos = bytes.length - 22; pos >= Math.max(0, bytes.length - 65557); pos -= 1) {
      if (view.getUint32(pos, true) === 0x06054b50) { end = pos; break; }
    }
    if (end < 0) throw new Error('ملف Excel غير مكتمل أو غير صالح.');
    const total = view.getUint16(end + 10, true);
    let cursor = view.getUint32(end + 16, true);
    const entries = new Map(); const decoder = new TextDecoder('utf-8');
    for (let index = 0; index < total; index += 1) {
      if (view.getUint32(cursor, true) !== 0x02014b50) break;
      const method = view.getUint16(cursor + 10, true);
      const compressedSize = view.getUint32(cursor + 20, true);
      const nameLength = view.getUint16(cursor + 28, true);
      const extraLength = view.getUint16(cursor + 30, true);
      const commentLength = view.getUint16(cursor + 32, true);
      const localOffset = view.getUint32(cursor + 42, true);
      const name = decoder.decode(bytes.slice(cursor + 46, cursor + 46 + nameLength));
      cursor += 46 + nameLength + extraLength + commentLength;
      if (!name.endsWith('.xml') && !name.endsWith('.rels')) continue;
      if (view.getUint32(localOffset, true) !== 0x04034b50) continue;
      const localNameLength = view.getUint16(localOffset + 26, true);
      const localExtraLength = view.getUint16(localOffset + 28, true);
      const start = localOffset + 30 + localNameLength + localExtraLength;
      const compressed = bytes.slice(start, start + compressedSize);
      let content;
      if (method === 0) content = compressed;
      else if (method === 8 && typeof DecompressionStream !== 'undefined') {
        const stream = new Blob([compressed]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
        content = new Uint8Array(await new Response(stream).arrayBuffer());
      } else throw new Error('تعذر فك ضغط ملف Excel في هذا المتصفح. صدّره بصيغة CSV وجرب مرة ثانية.');
      entries.set(name, decoder.decode(content));
    }
    return entries;
  }

  async function decodeStatementText(file) {
    const bytes = new Uint8Array(await file.arrayBuffer());
    if (bytes[0] === 0xff && bytes[1] === 0xfe) return new TextDecoder('utf-16le').decode(bytes.slice(2));
    if (bytes[0] === 0xfe && bytes[1] === 0xff) return new TextDecoder('utf-16be').decode(bytes.slice(2));
    try { return new TextDecoder('utf-8', { fatal: true }).decode(bytes); }
    catch {
      try { return new TextDecoder('windows-1256').decode(bytes); }
      catch { return new TextDecoder('utf-8').decode(bytes); }
    }
  }

  function columnNumber(reference) {
    const letters = String(reference || '').match(/^[A-Z]+/i)?.[0]?.toUpperCase() || 'A';
    return [...letters].reduce((total, letter) => total * 26 + letter.charCodeAt(0) - 64, 0) - 1;
  }

  async function parseXlsx(file) {
    const entries = await unzipTextEntries(file);
    const parser = new DOMParser();
    const sharedXml = entries.get('xl/sharedStrings.xml');
    const shared = sharedXml ? [...parser.parseFromString(sharedXml, 'application/xml').getElementsByTagName('si')].map((item) => [...item.getElementsByTagName('t')].map((node) => node.textContent || '').join('')) : [];
    const workbook = entries.get('xl/workbook.xml');
    const relations = entries.get('xl/_rels/workbook.xml.rels');
    let sheetPath = 'xl/worksheets/sheet1.xml';
    if (workbook && relations) {
      const sheet = parser.parseFromString(workbook, 'application/xml').getElementsByTagName('sheet')[0];
      const relId = sheet?.getAttribute('r:id');
      const rel = [...parser.parseFromString(relations, 'application/xml').getElementsByTagName('Relationship')].find((item) => item.getAttribute('Id') === relId);
      const target = rel?.getAttribute('Target');
      if (target) {
        const parts = (target.startsWith('/') ? target.slice(1) : `xl/${target}`).split('/'); const clean = [];
        parts.forEach((part) => { if (part === '..') clean.pop(); else if (part !== '.') clean.push(part); });
        sheetPath = clean.join('/');
      }
    }
    const sheetXml = entries.get(sheetPath);
    if (!sheetXml) throw new Error('ما لقينا ورقة بيانات داخل ملف Excel.');
    const doc = parser.parseFromString(sheetXml, 'application/xml');
    const rows = [...doc.getElementsByTagName('row')].map((row) => {
      const cells = [];
      [...row.getElementsByTagName('c')].forEach((cell) => {
        const index = columnNumber(cell.getAttribute('r'));
        const type = cell.getAttribute('t');
        const valueNode = cell.getElementsByTagName('v')[0];
        const value = type === 'inlineStr'
          ? [...cell.getElementsByTagName('t')].map((node) => node.textContent || '').join('')
          : valueNode?.textContent || '';
        cells[index] = type === 's' ? (shared[Number(value)] ?? value) : value;
      });
      return cells.map((cell) => cell ?? '');
    }).filter((row) => row.some((cell) => String(cell).trim() !== ''));
    return rows;
  }

  function autoAnalyzeTable(pending) {
    const map = pending.mapping;
    if (map.date < 0 || map.description < 0 || (map.amount < 0 && map.debit < 0 && map.credit < 0)) return null;
    const signed = map.amount >= 0 && pending.dataRows.some((row) => /(^\s*[−-]|\(|[−-]\s*$)/.test(String(row[map.amount] || '')));
    const hasType = map.type >= 0 && pending.dataRows.some((row) => parseTypeText(row[map.type]));
    const hasSplit = map.debit >= 0 && map.credit >= 0;
    if (!signed && !hasType && !hasSplit) return null;
    const result = mappedRows(pending);
    return result.transactions.length ? buildStatementReport(pending.filename, result.transactions, result.skipped) : null;
  }

  async function uploadStatement(file) {
    pendingStatement = null; bankAnalysis = null; statementError = '';
    const extension = file.name.split('.').pop().toLowerCase();
    if (file.size > 10 * 1024 * 1024) throw new Error('حجم الملف أكبر من 10 ميجابايت. نزّل فترة أقصر أو صدّره بصيغة أخف.');
    if (extension === 'pdf' || file.type === 'application/pdf') throw new Error('ملفات PDF لا تُعالج في هذه النسخة. نزّل كشفك بصيغة CSV أو Excel من تطبيق البنك ليبقى التحليل على جهازك.');
    if (!['csv', 'tsv', 'txt', 'xlsx', 'ofx', 'qfx', 'qif'].includes(extension)) throw new Error('صيغة الملف غير مدعومة. استخدم CSV أو Excel أو OFX أو QFX أو QIF.');
    if (extension === 'ofx' || extension === 'qfx') {
      const result = parseOfx(await decodeStatementText(file));
      if (!result.transactions.length) throw new Error('ما لقينا عمليات واضحة في الملف. تأكد أنه كشف OFX أو QFX صحيح.');
      pendingStatement = { filename: file.name, kind: 'normalized' };
      bankAnalysis = buildStatementReport(file.name, result.transactions, result.skipped);
    } else if (extension === 'qif') {
      const result = parseQif(await decodeStatementText(file));
      if (!result.transactions.length) throw new Error('ما لقينا عمليات واضحة في الملف. تأكد أنه كشف QIF صحيح.');
      pendingStatement = { filename: file.name, kind: 'normalized' };
      bankAnalysis = buildStatementReport(file.name, result.transactions, result.skipped);
    } else {
      const rows = extension === 'xlsx' ? await parseXlsx(file) : parseDelimited(await decodeStatementText(file));
      if (!rows.length || rows.length < 2) throw new Error('الملف ما يحتوي صفوفًا كافية للتحليل.');
      const headerIndex = detectHeaderIndex(rows);
      const headers = rows[headerIndex].map((value, index) => String(value || `عمود ${index + 1}`).trim());
      const dataRows = rows.slice(headerIndex + 1).filter((row) => row.some((cell) => String(cell ?? '').trim() !== ''));
      if (!headers.length || !dataRows.length) throw new Error('ما قدرنا نحدد صف العناوين والعمليات في الملف.');
      pendingStatement = { filename: file.name, kind: 'table', headers, dataRows, mapping: initialMapping(headers) };
      bankAnalysis = autoAnalyzeTable(pendingStatement);
    }
    render();
    if (bankAnalysis) showToast(`حللنا ${rawMoney(bankAnalysis.transactions.length)} عملية من الكشف.`);
  }

  function readMappingForm() {
    if (!pendingStatement || pendingStatement.kind !== 'table') return;
    const get = (name) => Number(document.getElementById(name)?.value ?? -1);
    pendingStatement.mapping = {
      date: get('mapDate'), description: get('mapDescription'), amount: get('mapAmount'),
      debit: get('mapDebit'), credit: get('mapCredit'), type: -1,
      positiveFlow: 'expense', dateOrder: document.getElementById('dateOrder')?.value || 'dmy'
    };
  }

  function analyzeMappedStatement() {
    readMappingForm();
    const map = pendingStatement?.mapping;
    if (!map || map.date < 0 || map.description < 0 || (map.amount < 0 && map.debit < 0 && map.credit < 0)) {
      statementError = 'اختر التاريخ والوصف والمبلغ، أو عمودي المدين والدائن، ثم حلّل الكشف.';
      render(); return;
    }
    const signed = map.amount >= 0 && pendingStatement.dataRows.some((row) => /(^\s*[−-]|\(|[−-]\s*$)/.test(String(row[map.amount] || '')));
    const split = map.debit >= 0 || map.credit >= 0;
    const typed = map.type >= 0 && pendingStatement.dataRows.some((row) => parseTypeText(row[map.type]));
    if (map.amount >= 0 && !signed && !split && !typed && !map.positiveFlow) {
      statementError = 'اختر معنى المبلغ الموجب حتى نفرّق بين الدخل والمصروف بشكل صحيح.';
      render(); return;
    }
    const result = mappedRows(pendingStatement);
    if (!result.transactions.length) {
      statementError = 'ما قدرنا نقرأ عمليات من الأعمدة المختارة. راجع التاريخ والمبلغ والوصف.';
      render(); return;
    }
    statementError = '';
    bankAnalysis = buildStatementReport(pendingStatement.filename, result.transactions, result.skipped);
    render();
    showToast(`حللنا ${rawMoney(bankAnalysis.transactions.length)} عملية من الكشف.`);
  }

  function importStatementToLedger() {
    if (!bankAnalysis) return;
    const candidates = bankAnalysis.transactions.filter((item) => item.date.startsWith(state.month));
    const signatures = new Set(state.transactions.map((item) => `${item.date}|${item.type}|${Number(item.amount).toFixed(2)}|${item.title.toLowerCase().trim()}`));
    let added = 0;
    candidates.forEach((item) => {
      const signature = `${item.date}|${item.type}|${Number(item.amount).toFixed(2)}|${item.title.toLowerCase().trim()}`;
      if (signatures.has(signature)) return;
      signatures.add(signature);
      state.transactions.push({ id: uid(), title: item.title, amount: item.amount, type: item.type, category: item.type === 'expense' ? item.category : item.category || 'دخل', date: item.date, source: 'bank_statement' });
      added += 1;
    });
    saveState();
    bankAnalysis.imported = true; bankAnalysis.importedCount = added;
    render();
    showToast(added ? `أضفنا ${rawMoney(added)} عملية لسجلك.` : 'ما فيه عمليات جديدة لهذا الشهر؛ قد تكون مضافة من قبل.');
  }

  function showToast(message) {
    const region = document.getElementById('toastRegion');
    region.innerHTML = `<div class="toast">${icon('check')}${esc(message)}</div>`;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => { region.innerHTML = ''; }, 3200);
  }

  function setView(view) {
    if (view === 'owner') {
      if (!isOwner()) return;
      currentView = view;
      render();
      document.getElementById('mainContent').focus({ preventScroll: true });
      return;
    }
    if (!pageCopy[view]) return;
    currentView = view;
    render();
    document.getElementById('mainContent').focus({ preventScroll: true });
  }

  function skipProfileOnboarding() {
    profilePromptSkippedThisSession = true;
    render();
    if (!incomeSetupComplete) openIncomeModal(true);
  }

  async function handleOwnerAuth(form) {
    if (!ownerClient) {
      ownerLoginMessage = 'لم يتم تحميل خدمة الدخول. تحقق من الاتصال وإعدادات الموقع ثم أعد المحاولة.';
      render();
      return;
    }
    const values = new FormData(form);
    const email = String(values.get('email') || '').trim().toLowerCase();
    if (form.dataset.form === 'owner-login-magic' && email !== OWNER_EMAIL.toLowerCase()) {
      ownerLoginMessage = 'استخدم بريد المالك المعتمد للدخول.';
      render();
      return;
    }
    ownerLoginMessage = 'جارٍ التحقق من طلب الدخول…';
    render();
    try {
      const result = form.dataset.form === 'owner-login-magic'
        ? await ownerClient.auth.signInWithOtp({
            email,
            options: {
              emailRedirectTo: `${window.location.origin}${window.location.pathname}${window.location.search}`,
              shouldCreateUser: false
            }
          })
        : await ownerClient.auth.signInWithPassword({
            email: OWNER_EMAIL,
            password: String(values.get('password') || '')
          });
      if (result.error) throw result.error;
      ownerLoginMessage = form.dataset.form === 'owner-login-magic'
        ? 'إذا كان البريد مفعّلًا في Supabase، سيصلك رابط تسجيل الدخول.'
        : 'تم إرسال طلب الدخول. جارٍ التحقق من صلاحية الحساب…';
    } catch (error) {
      ownerLoginMessage = 'تعذر تسجيل الدخول. تحقق من إعدادات Supabase وبيانات الدخول.';
      console.warn('تعذر تسجيل دخول المالك.', error?.message || 'Unknown error');
    }
    render();
  }

  async function logoutOwner() {
    if (!ownerClient) return;
    const { error } = await ownerClient.auth.signOut();
    if (error) {
      showToast('تعذر تسجيل الخروج. حاول مرة أخرى.');
      console.warn('تعذر تسجيل خروج المالك.', error.message);
      return;
    }
    authUser = null;
    ownerMetrics = null;
    currentView = 'overview';
    render();
  }

  function modalFrame(title, subtitle, body, wide = false) {
    return `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle" ${wide ? 'data-wide="true"' : ''}><div class="modal-head"><div><h2 id="modalTitle">${title}</h2><p>${subtitle}</p></div><button class="modal-close" data-close-modal aria-label="إغلاق">${icon('close')}</button></div>${body}</div>`;
  }

  function openModal(html) {
    const root = document.getElementById('modalRoot');
    root.innerHTML = `<div class="modal-root-inner">${html}</div>`;
    root.querySelector('.modal')?.querySelector('input,select,button')?.focus({ preventScroll: true });
    root.addEventListener('click', backdropClose, { once: true });
  }

  function backdropClose(event) {
    if (event.target.classList.contains('modal-root-inner')) closeModal();
  }

  function closeModal() {
    const root = document.getElementById('modalRoot');
    if (!incomeSetupComplete && root.querySelector('form[data-form="income-onboarding"]')) {
      state.plannedIncome = 0;
      incomeSetupComplete = true;
      saveState();
    }
    root.innerHTML = '';
  }

  function amountField(label, name, value = '', required = true) {
    return `<div class="form-field"><label class="control-label" for="${name}">${label}</label><div class="money-input-wrap"><input class="text-control" id="${name}" name="${name}" inputmode="decimal" type="number" min="0" step="1" value="${value === '' ? '' : esc(value)}" placeholder="0" ${required ? 'required' : ''}><span>ر.س</span></div></div>`;
  }

  function dateInput(value = dateKey(new Date().getDate(), state.month)) {
    const [year, month] = state.month.split('-').map(Number);
    const days = new Date(year, month, 0).getDate();
    const maxDate = state.month === currentMonth ? dateKey(new Date().getDate(), state.month) : `${state.month}-${String(days).padStart(2, '0')}`;
    return `<div class="form-field"><label class="control-label" for="txDate">التاريخ</label><input class="text-control" id="txDate" name="date" type="date" min="${state.month}-01" max="${maxDate}" value="${esc(value)}" required></div>`;
  }

  function openTransactionModal(existing = null, preset = {}) {
    const item = existing || {};
    const type = item.type || preset.type || 'expense';
    const categoryOptions = type === 'expense'
      ? state.categories.map((category) => `<option value="${esc(category.id)}" ${item.category === category.id ? 'selected' : ''}>${esc(category.name)}</option>`).join('')
      : type === 'income'
        ? ['مكافأة أو راتب', 'عمل إضافي', 'استرداد مبلغ', 'دخل آخر'].map((value) => `<option ${item.category === value ? 'selected' : ''}>${value}</option>`).join('')
        : `<option value="">ادخار عام</option>${state.goals.map((goal) => `<option value="${esc(goal.id)}" ${(item.goalId || preset.goalId) === goal.id ? 'selected' : ''}>${esc(goal.name)}</option>`).join('')}`;
    const categoryLabel = type === 'expense' ? 'بند الصرف' : type === 'income' ? 'مصدر الدخل' : 'هدف الادخار';
    const typeOptions = [['expense', 'مصروف'], ['income', 'دخل'], ['saving', 'ادخار']].map(([id, text]) => `<label class="choice"><input type="radio" name="type" value="${id}" ${type === id ? 'checked' : ''}><span>${text}</span></label>`).join('');
    const body = `<form id="transactionForm" data-form="transaction"><input type="hidden" name="id" value="${esc(item.id || '')}"><div class="form-field full" style="margin-bottom:14px"><span class="control-label">نوع العملية</span><div class="choice-row">${typeOptions}</div></div><div class="form-grid"><div class="form-field"><label class="control-label" for="txTitle">اسم العملية</label><input class="text-control" id="txTitle" name="title" maxlength="70" value="${esc(item.title || preset.title || '')}" placeholder="مثال: مقاضي الأسبوع" required></div>${amountField('المبلغ', 'txAmount', item.amount ?? preset.amount ?? '')}<div class="form-field"><label class="control-label" for="txCategory">${categoryLabel}</label><select class="select-control" id="txCategory" name="category">${categoryOptions}</select></div>${dateInput(item.date || dateKey(new Date().getDate()))}<div class="form-field full"><span class="hint-text">لو كان هذا التزامًا متكررًا، أضفه من صفحة الالتزامات عشان ما ينحسب مرتين.</span></div><div class="form-field full form-actions"><button class="button button-primary" type="submit">${item.id ? 'حفظ التعديلات' : 'حفظ العملية'}</button><button class="button button-ghost" type="button" data-close-modal>إلغاء</button></div></div></form>`;
    openModal(modalFrame(item.id ? 'تعديل العملية' : 'إضافة عملية', 'سجّلها الآن، وعدّلها متى احتجت.', body));
  }

  function refreshTransactionType() {
    const form = document.getElementById('transactionForm');
    if (!form) return;
    const type = form.querySelector('[name="type"]:checked')?.value || 'expense';
    const select = form.querySelector('#txCategory');
    const label = form.querySelector('label[for="txCategory"]');
    const previous = select?.value;
    let options;
    if (type === 'expense') {
      label.textContent = 'بند الصرف';
      options = state.categories.map((category) => `<option value="${esc(category.id)}">${esc(category.name)}</option>`).join('');
    } else if (type === 'income') {
      label.textContent = 'مصدر الدخل';
      options = ['مكافأة أو راتب', 'عمل إضافي', 'استرداد مبلغ', 'دخل آخر'].map((value) => `<option>${value}</option>`).join('');
    } else {
      label.textContent = 'هدف الادخار';
      options = `<option value="">ادخار عام</option>${state.goals.map((goal) => `<option value="${esc(goal.id)}">${esc(goal.name)}</option>`).join('')}`;
    }
    select.innerHTML = options;
    if ([...select.options].some((option) => option.value === previous)) select.value = previous;
  }

  function openPlanModal() {
    const categoryInputs = state.categories.map((category) => `<div class="form-field"><label class="control-label" for="limit-${esc(category.id)}">حد ${esc(category.name)}</label><div class="money-input-wrap"><input class="text-control" id="limit-${esc(category.id)}" name="limit-${esc(category.id)}" inputmode="numeric" type="number" min="0" step="1" value="${esc(category.limit)}" required><span>ر.س</span></div></div>`).join('');
    const body = `<form data-form="plan"><div class="form-grid"><div class="form-field">${amountField('الدخل الشهري المتوقع', 'plannedIncome', state.plannedIncome)}<span class="hint-text">مثال: مكافأة الجامعة أو الراتب أو دعم ثابت.</span></div><div class="form-field">${amountField('هدف الادخار الشهري', 'savingsTarget', state.savingsTarget)}<span class="hint-text">ابدأ بمبلغ تقدر تلتزم فيه، حتى لو كان قليلًا.</span></div>${categoryInputs}<div class="form-field full"><div class="small-callout"><span>${icon('spark')}</span><div><strong>توزيع مرن</strong><p>إذا تجاوز مجموع الحدود المتاح بعد الالتزامات والادخار، ستظهر لك قيمة الفرق حتى تعدّلها.</p></div></div></div><div class="form-field full form-actions"><button class="button button-primary" type="submit">حفظ الخطة</button><button class="button button-ghost" type="button" data-close-modal>إلغاء</button></div></div></form>`;
    openModal(modalFrame('تعديل خطة الشهر', 'حدّث دخلك المتوقع والادخار وحدود الصرف.', body, true));
  }

  function openBillModal(existing = null) {
    const bill = existing || {};
    const type = bill.type || billTypeFromIcon(bill.icon);
    const body = `<form data-form="bill"><input type="hidden" name="id" value="${esc(bill.id || '')}"><div class="form-grid"><div class="form-field"><label class="control-label" for="billName">اسم الالتزام</label><input class="text-control" id="billName" name="name" maxlength="50" value="${esc(bill.name || '')}" placeholder="مثال: فاتورة الجوال" required></div>${amountField('المبلغ الشهري', 'billAmount', bill.amount ?? '')}<div class="form-field"><label class="control-label" for="billType">نوع الالتزام</label><input class="text-control" id="billType" name="type" maxlength="40" value="${esc(type)}" placeholder="مثال: سكن، إنترنت، علاج" required><span class="hint-text">اكتب نوع الالتزام بالطريقة التي تناسبك.</span></div><div class="form-field"><label class="control-label" for="billDay">يوم الاستحقاق من الشهر</label><input class="text-control" id="billDay" name="dueDay" type="number" min="1" max="31" step="1" value="${esc(bill.dueDay || '')}" placeholder="1" required><span class="hint-text">اكتب رقم اليوم من 1 إلى 31.</span></div><div class="form-field full"><span class="hint-text">المبلغ الشهري يُحجز من ميزانيتك حتى لو علّمت الفاتورة بأنها مدفوعة.</span></div><div class="form-field full form-actions"><button class="button button-primary" type="submit">${bill.id ? 'حفظ التعديلات' : 'إضافة الالتزام'}</button><button class="button button-ghost" type="button" data-close-modal>إلغاء</button></div></div></form>`;
    openModal(modalFrame(bill.id ? 'تعديل الالتزام' : 'إضافة التزام', 'سكن، فواتير، اشتراك، أو أي مبلغ يتكرر.', body));
  }

  function openGoalModal(existing = null) {
    const goal = existing || {};
    const body = `<form data-form="goal"><input type="hidden" name="id" value="${esc(goal.id || '')}"><div class="form-grid"><div class="form-field full"><label class="control-label" for="goalName">اسم الهدف</label><input class="text-control" id="goalName" name="name" maxlength="50" value="${esc(goal.name || '')}" placeholder="مثال: صندوق طوارئ" required></div>${amountField('المبلغ المستهدف', 'goalTarget', goal.target ?? '')}<div class="form-field">${amountField('المبلغ المدخر حاليًا', 'baseSaved', goal.baseSaved ?? 0, false)}<span class="hint-text">إذا بدأت تجمع قبل استخدام الموقع، اكتبه هنا.</span></div><div class="form-field full form-actions"><button class="button button-primary" type="submit">${goal.id ? 'حفظ التعديلات' : 'إنشاء الهدف'}</button><button class="button button-ghost" type="button" data-close-modal>إلغاء</button></div></div></form>`;
    openModal(modalFrame(goal.id ? 'تعديل هدف الادخار' : 'هدف ادخار جديد', 'خل الاسم والمبلغ واضحين عشان تتابع تقدمك.', body));
  }

  function openCategoryModal(existing = null) {
    const category = existing || {};
    const body = `<form data-form="category"><input type="hidden" name="id" value="${esc(category.id || '')}"><div class="form-grid"><div class="form-field"><label class="control-label" for="categoryName">اسم التصنيف</label><input class="text-control" id="categoryName" name="name" maxlength="40" value="${esc(category.name || '')}" placeholder="مثال: علاج أو سفر" required></div>${amountField('الحد الشهري', 'categoryLimit', category.limit ?? 0)}<div class="form-field full form-actions"><button class="button button-primary" type="submit">${category.id ? 'حفظ التصنيف' : 'إضافة التصنيف'}</button><button class="button button-ghost" type="button" data-close-modal>إلغاء</button></div></div></form>`;
    openModal(modalFrame(category.id ? 'تعديل التصنيف' : 'تصنيف صرف جديد', 'يمكنك تغير اسمه وحده بأي وقت.', body));
  }

  function confirmDelete(message, onConfirm) {
    const body = `<div class="small-callout" style="margin-bottom:17px"><span>${icon('spark')}</span><div><strong>تأكيد الحذف</strong><p>${esc(message)}</p></div></div><div class="form-actions"><button class="button button-danger" data-confirm-delete>حذف</button><button class="button button-ghost" data-close-modal>إلغاء</button></div>`;
    openModal(modalFrame('حذف العنصر؟', 'تقدر تضيفه مرة ثانية إذا احتجت.', body));
    document.querySelector('[data-confirm-delete]').addEventListener('click', () => { onConfirm(); closeModal(); });
  }

  function downloadFile(name, content, type) {
    const blob = new Blob([content], { type });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = name;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }

  function csvCell(value) { return `"${String(value ?? '').replaceAll('"', '""')}"`; }

  function exportTransactions() {
    const headers = ['التاريخ', 'النوع', 'الاسم', 'البند', 'المبلغ', 'العملة'];
    const rows = monthTransactions().sort((a,b) => a.date.localeCompare(b.date)).map((item) => {
      const type = item.type === 'income' ? 'دخل' : item.type === 'saving' ? 'ادخار' : 'مصروف';
      const category = item.type === 'expense' ? state.categories.find((entry) => entry.id === item.category)?.name : item.type === 'saving' ? state.goals.find((goal) => goal.id === item.goalId)?.name || 'ادخار عام' : item.category;
      return [item.date, type, item.title, category || '', Math.round(item.amount), 'SAR'].map(csvCell).join(',');
    });
    downloadFile(`wafra-transactions-${state.month}.csv`, `\uFEFF${headers.map(csvCell).join(',')}\r\n${rows.join('\r\n')}`, 'text/csv;charset=utf-8');
    showToast('جهزت لك كشف العمليات للتنزيل.');
  }

  function exportBackup() {
    downloadFile(`wafra-backup-${state.month}.json`, JSON.stringify(state, null, 2), 'application/json;charset=utf-8');
    showToast('جهزت لك نسخة كاملة من بياناتك.');
  }

  function handleSubmit(form) {
    const values = new FormData(form);
    const number = (name) => Math.max(0, Number(values.get(name) || 0));
    if (form.dataset.form === 'profile' || form.dataset.form === 'profile-onboarding') {
      const nextName = normalizeProfileName(values.get('name'));
      const firstSavedName = !profileName && Boolean(nextName);
      if (!nextName && form.dataset.form === 'profile-onboarding') {
        showToast('اكتب اسمًا أو اختر التخطي للمتابعة.');
        return;
      }
      try {
        if (nextName) localStorage.setItem(PROFILE_STORAGE_KEY, nextName);
        else localStorage.removeItem(PROFILE_STORAGE_KEY);
      } catch {
        showToast('تعذر حفظ الاسم على هذا الجهاز.');
        return;
      }
      profileName = nextName;
      closeModal();
      render();
      if (firstSavedName) void trackUsageEvent('profile_saved');
      if (form.dataset.form === 'profile-onboarding' && !incomeSetupComplete) openIncomeModal(true);
      showToast(profileName ? 'تم حفظ الاسم الظاهر.' : 'تمت إزالة الاسم الظاهر.');
    } else if (form.dataset.form === 'income-onboarding') {
      const firstIncomeSetup = !incomeSetupRecorded;
      state.plannedIncome = number('plannedIncome');
      incomeSetupComplete = true;
      const saved = saveState();
      if (saved) {
        markIncomeSetupRecorded();
        if (firstIncomeSetup) void trackUsageEvent('income_setup');
      }
      closeModal(); render();
      showToast('تم حفظ دخلك الشهري على هذا الجهاز.');
    } else if (form.dataset.form === 'income') {
      const firstIncomeSetup = !incomeSetupRecorded;
      state.plannedIncome = number('plannedIncome');
      incomeSetupComplete = true;
      const saved = saveState();
      if (saved) {
        markIncomeSetupRecorded();
        if (firstIncomeSetup) void trackUsageEvent('income_setup');
      }
      closeModal(); render();
      showToast('تم تحديث الدخل الشهري.');
    } else if (form.dataset.form === 'transaction') {
      const id = values.get('id');
      const type = values.get('type');
      const prior = id ? state.transactions.find((item) => item.id === id) : null;
      const transaction = {
        id: id || uid(),
        title: String(values.get('title') || '').trim(),
        amount: number('txAmount'),
        type,
        date: String(values.get('date') || dateKey(new Date().getDate())),
        category: String(values.get('category') || '')
      };
      if (type === 'saving') transaction.goalId = transaction.category || null;
      if (prior) Object.assign(prior, transaction);
      else state.transactions.push(transaction);
      saveState(); closeModal(); render(); showToast(prior ? 'تم تحديث العملية.' : 'تم حفظ العملية.');
    } else if (form.dataset.form === 'plan') {
      const firstIncomeSetup = !incomeSetupRecorded;
      state.plannedIncome = number('plannedIncome');
      state.savingsTarget = number('savingsTarget');
      state.categories.forEach((category) => { category.limit = number(`limit-${category.id}`); });
      const saved = saveState();
      if (saved) {
        incomeSetupComplete = true;
        markIncomeSetupRecorded();
        if (firstIncomeSetup) void trackUsageEvent('income_setup');
      }
      closeModal(); render(); showToast('تم تحديث خطة الشهر.');
    } else if (form.dataset.form === 'bill') {
      const id = String(values.get('id') || '');
      const type = String(values.get('type') || '').trim();
      const existing = state.bills.find((item) => item.id === id);
      const bill = {
        id: id || uid(), name: String(values.get('name') || '').trim(), type, amount: number('billAmount'),
        dueDay: Math.min(31, Math.max(1, number('dueDay'))), icon: billIconForType(type), paidMonths: existing?.paidMonths || []
      };
      const existingIndex = state.bills.findIndex((item) => item.id === id);
      if (existingIndex >= 0) state.bills[existingIndex] = bill; else state.bills.push(bill);
      saveState(); closeModal(); render(); showToast(id ? 'تم تحديث الالتزام.' : 'تمت إضافة الالتزام.');
    } else if (form.dataset.form === 'goal') {
      const id = String(values.get('id') || '');
      const goal = { id: id || uid(), name: String(values.get('name') || '').trim(), target: number('goalTarget'), baseSaved: number('baseSaved'), icon: 'target', color: id ? (state.goals.find((item) => item.id === id)?.color || COLORS[state.goals.length % COLORS.length]) : COLORS[state.goals.length % COLORS.length] };
      const index = state.goals.findIndex((item) => item.id === id);
      if (index >= 0) state.goals[index] = goal; else state.goals.push(goal);
      saveState(); closeModal(); render(); showToast(id ? 'تم تحديث هدف الادخار.' : 'تم إنشاء هدفك الجديد.');
    } else if (form.dataset.form === 'category') {
      const id = String(values.get('id') || '');
      const name = String(values.get('name') || '').trim();
      const limit = number('categoryLimit');
      const existing = state.categories.find((item) => item.id === id);
      if (existing) Object.assign(existing, { name, limit });
      else state.categories.push({ id: `custom-${uid()}`, name, limit, color: COLORS[state.categories.length % COLORS.length], icon: 'bag' });
      saveState(); closeModal(); render(); showToast(id ? 'تم تحديث التصنيف.' : 'تمت إضافة التصنيف.');
    }
  }

  document.addEventListener('click', (event) => {
    const chartBar = event.target.closest('[data-chart-bar]');
    if (chartBar) {
      const selected = chartBar.getAttribute('aria-pressed') === 'true';
      document.querySelectorAll('[data-chart-bar]').forEach((bar) => bar.setAttribute('aria-pressed', 'false'));
      chartBar.setAttribute('aria-pressed', String(!selected));
      return;
    }
    const nav = event.target.closest('[data-nav]');
    if (nav) { event.preventDefault(); setView(nav.dataset.nav); return; }
    const close = event.target.closest('[data-close-modal]');
    if (close) { closeModal(); return; }
    const action = event.target.closest('[data-action]')?.dataset.action;
    if (action === 'owner-logout') { void logoutOwner(); return; }
    if (action === 'owner-refresh') { ownerMetrics = null; ownerMetricsError = ''; void loadOwnerMetrics(); return; }
    if (action === 'skip-profile-onboarding') { skipProfileOnboarding(); return; }
    if (action === 'edit-profile') { editProfileName(); return; }
    if (action === 'edit-income') { openIncomeModal(); return; }
    if (action === 'skip-income') { closeModal(); showToast('تقدر تضيف دخلك الشهري من لوحة التحكم لاحقًا.'); return; }
    if (action === 'add-transaction') { openTransactionModal(); return; }
    if (action === 'upload-statement') { document.getElementById('statementFile')?.click(); return; }
    if (action === 'analyze-statement') { analyzeMappedStatement(); return; }
    if (action === 'import-statement') { importStatementToLedger(); return; }
    if (action === 'remove-statement') { pendingStatement = null; bankAnalysis = null; statementError = ''; render(); showToast('تمت إزالة الكشف من التحليل.'); return; }
    if (action === 'edit-plan') { openPlanModal(); return; }
    if (action === 'add-bill') { openBillModal(); return; }
    if (action === 'add-goal') { openGoalModal(); return; }
    if (action === 'add-category') { openCategoryModal(); return; }
    if (action === 'export-csv') { exportTransactions(); return; }
    if (action === 'export-backup') { exportBackup(); return; }
    if (action === 'clear-data') {
      const msg = state.transactions.length || state.bills.length ? 'سيتم حذف الخطة والعمليات والالتزامات المحفوظة في هذا المتصفح.' : 'سيتم إنشاء خطة فارغة على هذا الجهاز.';
      const body = `<div class="small-callout" style="margin-bottom:17px"><span>${icon('trash')}</span><div><strong>المسح نهائي لهذه البيانات</strong><p>${msg}</p></div></div><div class="form-actions"><button class="button button-danger" data-confirm-clear>مسح والبدء من جديد</button><button class="button button-ghost" data-close-modal>إلغاء</button></div>`;
      openModal(modalFrame('تبدأ ببياناتك؟', 'حمّل نسخة قبل المسح إذا تبي تحتفظ بعملياتك.', body));
      document.querySelector('[data-confirm-clear]').addEventListener('click', () => { state = makeEmptyState(state); saveState(); currentView = 'overview'; closeModal(); render(); showToast('تم مسح البيانات. أضف دخلك وابدأ خطتك.'); });
      return;
    }
    const filter = event.target.closest('[data-filter]');
    if (filter) { ledgerFilter = filter.dataset.filter; render(); return; }
    const editTransaction = event.target.closest('[data-edit-transaction]');
    if (editTransaction) { const tx = state.transactions.find((item) => item.id === editTransaction.dataset.editTransaction); if (tx) openTransactionModal(tx); return; }
    const deleteTransaction = event.target.closest('[data-delete-transaction]');
    if (deleteTransaction) {
      const id = deleteTransaction.dataset.deleteTransaction;
      confirmDelete('سيتم حذف العملية من السجل وتحديث أرقام خطتك.', () => { state.transactions = state.transactions.filter((item) => item.id !== id); saveState(); render(); showToast('تم حذف العملية.'); }); return;
    }
    const toggleBill = event.target.closest('[data-toggle-bill]');
    if (toggleBill) { const bill = state.bills.find((item) => item.id === toggleBill.dataset.toggleBill); if (bill) { const months = Array.isArray(bill.paidMonths) ? bill.paidMonths : []; bill.paidMonths = billPaid(bill) ? months.filter((month) => month !== state.month) : [...new Set([...months, state.month])]; saveState(); render(); showToast(billPaid(bill) ? 'تم تحديد الالتزام بأنه مدفوع.' : 'أعدنا الالتزام إلى قائمة المستحقات.'); } return; }
    const editBill = event.target.closest('[data-edit-bill]');
    if (editBill) { const bill = state.bills.find((item) => item.id === editBill.dataset.editBill); if (bill) openBillModal(bill); return; }
    const deleteBill = event.target.closest('[data-delete-bill]');
    if (deleteBill) {
      const id = deleteBill.dataset.deleteBill;
      confirmDelete('سيُحذف الالتزام من خطتك، ولن يُخصم مبلغه من المتاح بعدها.', () => { state.bills = state.bills.filter((item) => item.id !== id); saveState(); render(); showToast('تم حذف الالتزام.'); }); return;
    }
    const editCategory = event.target.closest('[data-edit-category]');
    if (editCategory) { const category = state.categories.find((item) => item.id === editCategory.dataset.editCategory); if (category) openCategoryModal(category); return; }
    const deleteCategory = event.target.closest('[data-delete-category]');
    if (deleteCategory) {
      const id = deleteCategory.dataset.deleteCategory;
      if (state.categories.length <= 1) { showToast('لا يمكن حذف آخر تصنيف؛ أضف تصنيفًا آخر أولًا.'); return; }
      const category = state.categories.find((item) => item.id === id);
      confirmDelete(`سيتم حذف تصنيف «${category?.name || ''}» وإرجاع عملياته إلى تصنيف شخصي.`, () => {
        const fallback = state.categories.find((item) => item.id !== id && item.id === 'personal') || state.categories.find((item) => item.id !== id);
        state.transactions.forEach((item) => { if (item.type === 'expense' && item.category === id) item.category = fallback?.id || ''; });
        state.categories = state.categories.filter((item) => item.id !== id);
        saveState(); render(); showToast('تم حذف التصنيف.');
      }); return;
    }
    const editGoal = event.target.closest('[data-edit-goal]');
    if (editGoal) { const goal = state.goals.find((item) => item.id === editGoal.dataset.editGoal); if (goal) openGoalModal(goal); return; }
    const deleteGoal = event.target.closest('[data-delete-goal]');
    if (deleteGoal) {
      const id = deleteGoal.dataset.deleteGoal;
      confirmDelete('سيتم حذف الهدف والمدخرات المرتبطة به من صفحة الادخار. لن نحذف العمليات القديمة من السجل.', () => {
        state.goals = state.goals.filter((item) => item.id !== id);
        state.transactions.filter((item) => item.goalId === id).forEach((item) => { item.goalId = null; item.category = 'ادخار عام'; });
        saveState(); render(); showToast('تم حذف الهدف.');
      }); return;
    }
    const saveGoal = event.target.closest('[data-save-goal]');
    if (saveGoal) { const goal = state.goals.find((item) => item.id === saveGoal.dataset.saveGoal); if (goal) openTransactionModal(null, { type: 'saving', goalId: goal.id, title: `تحويل إلى ${goal.name}` }); return; }
  });

  document.addEventListener('submit', (event) => {
    const form = event.target.closest('form[data-form]');
    if (!form) return;
    event.preventDefault();
    if (!form.reportValidity()) return;
    if (form.dataset.form === 'owner-login-magic' || form.dataset.form === 'owner-login-password') {
      void handleOwnerAuth(form);
      return;
    }
    handleSubmit(form);
  });

  document.addEventListener('change', (event) => {
    if (event.target.id === 'usageConsent') { setAnalyticsConsent(event.target.checked); return; }
    if (event.target.matches('#profileSelect')) { state.profile = event.target.value; saveState(); render(); showToast('تم تحديث التلميحات حسب وضعك.'); }
    if (event.target.matches('#transactionForm [name="type"]')) refreshTransactionType();
    if (event.target.id === 'statementFile') {
      const file = event.target.files?.[0];
      event.target.value = '';
      if (file) uploadStatement(file).catch((error) => { statementError = error?.message || 'تعذر قراءة الملف.'; pendingStatement = null; bankAnalysis = null; render(); });
    }
  });

  document.addEventListener('input', (event) => {
    if (event.target.id === 'ledgerSearch') {
      const position = event.target.selectionStart;
      ledgerSearch = event.target.value;
      const card = document.querySelector('.panel');
      const scroll = window.scrollY;
      render();
      const next = document.getElementById('ledgerSearch');
      if (next) { next.focus({ preventScroll: true }); next.setSelectionRange(position, position); }
      window.scrollTo({ top: scroll, behavior: 'instant' });
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && document.getElementById('modalRoot').innerHTML) closeModal();
  });

  function hydrateIcons() {
    document.querySelectorAll('[data-icon]').forEach((node) => {
      const name = node.dataset.icon;
      node.innerHTML = icon(name);
    });
  }

  hydrateIcons();
  if (window.location.hash === '#owner') currentView = 'owner';
  initializeSupabase();
  render();
  if (!incomeSetupComplete && currentView !== 'owner' && (profileName || profilePromptSkippedThisSession)) openIncomeModal(true);
})();
