/* =============================================
   AI DETECT — Main JavaScript
   ============================================= */

// ==================== DATA ====================

const SYMPTOMS = [
    // — General —
    { id: 'fever', name: 'Fever', icon: 'fa-thermometer-half' },
    { id: 'cough', name: 'Cough', icon: 'fa-head-side-cough' },
    { id: 'headache', name: 'Headache', icon: 'fa-head-side-virus' },
    { id: 'fatigue', name: 'Fatigue', icon: 'fa-bed' },
    { id: 'nausea', name: 'Nausea', icon: 'fa-disease' },
    { id: 'sore_throat', name: 'Sore Throat', icon: 'fa-comment-medical' },
    { id: 'chest_pain', name: 'Chest Pain', icon: 'fa-heartbeat' },
    { id: 'dizziness', name: 'Dizziness', icon: 'fa-dizzy' },
    // — Respiratory —
    { id: 'shortness_of_breath', name: 'Shortness of Breath', icon: 'fa-lungs' },
    { id: 'wheezing', name: 'Wheezing', icon: 'fa-wind' },
    // — Pain —
    { id: 'body_aches', name: 'Body Aches', icon: 'fa-bone' },
    { id: 'abdominal_pain', name: 'Abdominal Pain', icon: 'fa-stomach' },
    { id: 'joint_pain', name: 'Joint Pain', icon: 'fa-hands' },
    { id: 'back_pain', name: 'Back Pain', icon: 'fa-spine' },
    // — Neurological —
    { id: 'blurred_vision', name: 'Blurred Vision', icon: 'fa-eye' },
    { id: 'numbness', name: 'Numbness / Tingling', icon: 'fa-hand-paper' },
    { id: 'confusion', name: 'Confusion', icon: 'fa-brain' },
    // — Digestive —
    { id: 'vomiting', name: 'Vomiting', icon: 'fa-head-side-cough' },
    { id: 'diarrhea', name: 'Diarrhea', icon: 'fa-poop' },
    { id: 'loss_of_appetite', name: 'Loss of Appetite', icon: 'fa-utensils' },
    // — Skin / Other —
    { id: 'rash', name: 'Skin Rash', icon: 'fa-allergies' },
    { id: 'sweating', name: 'Excessive Sweating', icon: 'fa-tint' },
    { id: 'swollen_lymph', name: 'Swollen Lymph Nodes', icon: 'fa-circle-nodes' },
    { id: 'weight_loss', name: 'Unexplained Weight Loss', icon: 'fa-weight-scale' },
];

const CONDITIONS = [
    // ——— Mild / Common ———
    {
        name: 'Common Cold',
        symptoms: ['cough', 'sore_throat', 'headache', 'fatigue'],
        minMatch: 2,
        advice: 'Rest, stay hydrated, and consider over-the-counter cold medications. See a doctor if symptoms persist beyond 10 days.',
        severity: 'low',
    },
    {
        name: 'Tension Headache',
        symptoms: ['headache', 'fatigue', 'dizziness'],
        minMatch: 2,
        advice: 'Take breaks from screens, manage stress, ensure adequate sleep. Over-the-counter pain relievers can provide relief.',
        severity: 'low',
    },
    {
        name: 'Seasonal Allergies',
        symptoms: ['cough', 'sore_throat', 'headache', 'wheezing', 'rash'],
        minMatch: 2,
        advice: 'Antihistamines can help. Avoid known allergens, keep windows closed, and shower after outdoor activity. See an allergist for persistent symptoms.',
        severity: 'low',
    },
    // ——— Moderate ———
    {
        name: 'Influenza (Flu)',
        symptoms: ['fever', 'cough', 'headache', 'fatigue', 'body_aches', 'sore_throat'],
        minMatch: 3,
        advice: 'Rest and fluids are essential. Antiviral medications may help if taken within 48 hours. Seek medical attention for severe symptoms.',
        severity: 'medium',
    },
    {
        name: 'Migraine',
        symptoms: ['headache', 'nausea', 'dizziness', 'blurred_vision', 'fatigue'],
        minMatch: 2,
        advice: 'Rest in a quiet, dark room. Over-the-counter pain relievers may help. Consult a doctor for recurring migraines.',
        severity: 'medium',
    },
    {
        name: 'Food Poisoning',
        symptoms: ['nausea', 'vomiting', 'diarrhea', 'abdominal_pain', 'fever', 'fatigue'],
        minMatch: 3,
        advice: 'Stay hydrated with clear fluids. Avoid solid foods until nausea subsides. Seek medical help if symptoms are severe or last more than 3 days.',
        severity: 'medium',
    },
    {
        name: 'Viral Gastroenteritis',
        symptoms: ['nausea', 'vomiting', 'diarrhea', 'abdominal_pain', 'fever', 'fatigue'],
        minMatch: 2,
        advice: 'Rest your stomach, sip water or electrolyte drinks. Gradually reintroduce bland foods. See a doctor if unable to keep fluids down.',
        severity: 'medium',
    },
    {
        name: 'Urinary Tract Infection (UTI)',
        symptoms: ['fever', 'abdominal_pain', 'back_pain', 'fatigue', 'nausea'],
        minMatch: 3,
        advice: 'Drink plenty of water. Antibiotics are usually required. See a doctor promptly — untreated UTIs can spread to the kidneys.',
        severity: 'medium',
    },
    {
        name: 'Bronchitis',
        symptoms: ['cough', 'chest_pain', 'fatigue', 'sore_throat', 'shortness_of_breath', 'wheezing'],
        minMatch: 3,
        advice: 'Rest, drink fluids, and use a humidifier. Most cases are viral and resolve in 1–3 weeks. See a doctor if you have high fever or cough up blood.',
        severity: 'medium',
    },
    {
        name: 'Sinusitis',
        symptoms: ['headache', 'fever', 'sore_throat', 'fatigue', 'cough', 'dizziness'],
        minMatch: 3,
        advice: 'Use saline nasal rinses, steam inhalation, and decongestants. If symptoms last more than 10 days, antibiotics may be needed.',
        severity: 'medium',
    },
    {
        name: 'Anemia',
        symptoms: ['fatigue', 'dizziness', 'shortness_of_breath', 'headache', 'numbness', 'loss_of_appetite'],
        minMatch: 3,
        advice: 'Increase iron-rich foods (red meat, spinach, beans). A blood test can confirm anemia. Treatment depends on the cause — see a doctor.',
        severity: 'medium',
    },
    // ——— Serious / High Severity ———
    {
        name: 'Pneumonia',
        symptoms: ['fever', 'cough', 'chest_pain', 'shortness_of_breath', 'fatigue', 'sweating', 'body_aches'],
        minMatch: 4,
        advice: '⚠️ Pneumonia can be life-threatening. Seek medical attention immediately. Treatment typically involves antibiotics, rest, and fluids. Hospitalization may be required for severe cases.',
        severity: 'high',
    },
    {
        name: 'COVID-19',
        symptoms: ['fever', 'cough', 'shortness_of_breath', 'fatigue', 'body_aches', 'sore_throat', 'loss_of_appetite', 'headache'],
        minMatch: 4,
        advice: '⚠️ Isolate immediately and get tested. Monitor blood oxygen levels. Seek emergency care if you have difficulty breathing, persistent chest pain, or confusion.',
        severity: 'high',
    },
    {
        name: 'Tuberculosis (TB)',
        symptoms: ['cough', 'chest_pain', 'fever', 'sweating', 'fatigue', 'weight_loss', 'loss_of_appetite'],
        minMatch: 4,
        advice: '⚠️ TB is a serious bacterial infection requiring months of antibiotic treatment. Seek medical evaluation immediately. TB is contagious — avoid close contact with others until cleared.',
        severity: 'high',
    },
    {
        name: 'Meningitis',
        symptoms: ['fever', 'headache', 'confusion', 'nausea', 'vomiting', 'numbness', 'rash', 'fatigue'],
        minMatch: 4,
        advice: '⚠️ MEDICAL EMERGENCY. Meningitis can be fatal within hours. Seek emergency medical care immediately if you have severe headache with fever, stiff neck, and confusion.',
        severity: 'high',
    },
    {
        name: 'Appendicitis',
        symptoms: ['abdominal_pain', 'nausea', 'vomiting', 'fever', 'loss_of_appetite'],
        minMatch: 3,
        advice: '⚠️ Appendicitis requires emergency surgery. If you have severe pain in the lower-right abdomen with fever and nausea, go to the emergency room immediately. Do NOT take pain medication before seeing a doctor.',
        severity: 'high',
    },
    {
        name: 'Kidney Infection (Pyelonephritis)',
        symptoms: ['fever', 'back_pain', 'abdominal_pain', 'nausea', 'vomiting', 'fatigue', 'sweating'],
        minMatch: 4,
        advice: '⚠️ Kidney infections can lead to permanent damage if untreated. Strong antibiotics are required. Seek medical attention immediately, especially if you have high fever and severe flank pain.',
        severity: 'high',
    },
    {
        name: 'Heart Attack (Myocardial Infarction)',
        symptoms: ['chest_pain', 'shortness_of_breath', 'sweating', 'nausea', 'dizziness', 'numbness', 'fatigue', 'back_pain'],
        minMatch: 4,
        advice: '⚠️ CALL 911 IMMEDIATELY. Chew an aspirin if not allergic. Do not drive yourself to the hospital. Every minute matters — heart muscle dies without blood flow.',
        severity: 'high',
    },
    {
        name: 'Stroke',
        symptoms: ['headache', 'dizziness', 'confusion', 'numbness', 'blurred_vision', 'nausea'],
        minMatch: 4,
        advice: '⚠️ CALL 911 IMMEDIATELY. Remember F.A.S.T.: Face drooping, Arm weakness, Speech difficulty, Time to call emergency. Treatment within 3 hours dramatically improves outcomes.',
        severity: 'high',
    },
    {
        name: 'Deep Vein Thrombosis (DVT)',
        symptoms: ['joint_pain', 'numbness', 'sweating', 'shortness_of_breath', 'chest_pain'],
        minMatch: 3,
        advice: '⚠️ DVT can cause a life-threatening pulmonary embolism. Seek immediate medical evaluation. Do not massage the affected area. Risk increases with prolonged immobility.',
        severity: 'high',
    },
    {
        name: 'Sepsis',
        symptoms: ['fever', 'confusion', 'shortness_of_breath', 'sweating', 'dizziness', 'fatigue', 'body_aches', 'nausea'],
        minMatch: 5,
        advice: '⚠️ MEDICAL EMERGENCY. Sepsis is a life-threatening response to infection. Call 911 immediately. Requires IV antibiotics and intensive care. Mortality increases 8% for every hour of delayed treatment.',
        severity: 'high',
    },
    {
        name: 'Lymphoma',
        symptoms: ['swollen_lymph', 'fever', 'sweating', 'weight_loss', 'fatigue', 'loss_of_appetite', 'rash'],
        minMatch: 4,
        advice: '⚠️ Persistent swollen lymph nodes with unexplained weight loss and night sweats should be evaluated by an oncologist. Early detection and treatment significantly improve outcomes.',
        severity: 'high',
    },
    {
        name: 'Diabetes (Undiagnosed)',
        symptoms: ['fatigue', 'blurred_vision', 'weight_loss', 'numbness', 'sweating', 'dizziness', 'loss_of_appetite'],
        minMatch: 4,
        advice: '⚠️ These symptoms may indicate diabetes. Get a fasting blood glucose test as soon as possible. Untreated diabetes can cause nerve damage, kidney failure, blindness, and cardiovascular disease.',
        severity: 'high',
    },
    {
        name: 'Asthma Attack',
        symptoms: ['shortness_of_breath', 'wheezing', 'chest_pain', 'cough', 'dizziness'],
        minMatch: 3,
        advice: '⚠️ Use a rescue inhaler immediately if available. Sit upright and try to stay calm. If breathing does not improve within minutes, call 911. Severe asthma attacks can be fatal.',
        severity: 'high',
    },
    {
        name: 'Rheumatoid Arthritis',
        symptoms: ['joint_pain', 'fatigue', 'body_aches', 'numbness', 'swollen_lymph', 'fever'],
        minMatch: 3,
        advice: 'RA is a chronic autoimmune condition. Early treatment with disease-modifying drugs can prevent joint destruction. Consult a rheumatologist for blood tests and imaging.',
        severity: 'medium',
    },
    {
        name: 'Bacterial Infection',
        symptoms: ['fever', 'fatigue', 'sore_throat', 'headache', 'swollen_lymph', 'body_aches'],
        minMatch: 3,
        advice: 'Antibiotics may be needed. Please consult a healthcare provider for proper diagnosis and treatment.',
        severity: 'medium',
    },
    {
        name: 'Respiratory Infection',
        symptoms: ['cough', 'chest_pain', 'fever', 'sore_throat', 'fatigue', 'shortness_of_breath'],
        minMatch: 3,
        advice: 'Monitor your breathing. Use a humidifier and stay hydrated. If you experience difficulty breathing, seek immediate medical attention.',
        severity: 'medium',
    },
];

const CHATBOT_RESPONSES = {
    greetings: [
        "Hello! I'm the AI DETECT assistant. How can I help you today?",
        "Hi there! Tell me about your symptoms and I'll try to help.",
        "Welcome! I'm here to provide general health guidance. What's on your mind?",
    ],
    // — Original symptoms —
    fever: "Fever is often a sign of infection. **General advice:** Stay hydrated, rest, and monitor your temperature. If it exceeds 103°F (39.4°C) or persists for more than 3 days, consult a doctor immediately. Over-the-counter medications like acetaminophen can help reduce fever.",
    cough: "A cough can be caused by many things — from a common cold to allergies. **General advice:** Stay hydrated, use honey in warm water, and consider a humidifier. If the cough lasts more than 3 weeks, produces blood, or is accompanied by shortness of breath, seek medical attention.",
    headache: "Headaches can result from tension, dehydration, eye strain, or migraines. **General advice:** Rest in a dark room, stay hydrated, and try over-the-counter pain relief. If headaches are severe, sudden ('thunderclap'), or recurring, please see a doctor.",
    fatigue: "Persistent fatigue can be related to sleep quality, stress, diet, or underlying conditions. **General advice:** Ensure 7-9 hours of sleep, eat a balanced diet, exercise regularly, and manage stress. If fatigue persists despite lifestyle changes, consult a healthcare provider.",
    nausea: "Nausea can be caused by food issues, motion sickness, stress, or infections. **General advice:** Sip clear fluids, eat bland foods (crackers, toast), and avoid strong odors. Ginger tea may help. Seek medical attention if nausea is persistent or accompanied by severe pain.",
    sore_throat: "A sore throat is commonly caused by viral infections, but can also be bacterial (strep). **General advice:** Gargle with warm salt water, drink warm liquids, and use throat lozenges. If it persists for more than a week or is very painful, see a doctor — you may need antibiotics.",
    chest_pain: "⚠️ **Chest pain should be taken seriously.** While it can be caused by muscle strain or acid reflux, it can also signal heart issues. **If you're experiencing severe, sudden, or crushing chest pain, shortness of breath, or pain radiating to the arm or jaw — call emergency services immediately.** For mild chest discomfort, consult a doctor promptly.",
    dizziness: "Dizziness can result from dehydration, low blood sugar, inner ear issues, or blood pressure changes. **General advice:** Sit or lie down immediately, drink water, and eat something. If dizziness is frequent, severe, or accompanied by other symptoms, consult a healthcare provider.",
    // — New symptoms —
    shortness_of_breath: "⚠️ **Shortness of breath can be serious.** It may indicate asthma, pneumonia, heart failure, or a pulmonary embolism. **If it comes on suddenly, is severe, or is accompanied by chest pain — call 911 immediately.** For mild cases, sit upright, breathe slowly, and see a doctor soon.",
    wheezing: "Wheezing is a whistling sound when breathing, usually caused by narrowed airways. **Possible causes:** asthma, allergies, bronchitis, or COPD. Use a rescue inhaler if prescribed. If wheezing is new, severe, or accompanied by blue lips — seek emergency care.",
    body_aches: "Body aches often accompany infections like the flu, or may indicate overexertion, fibromyalgia, or autoimmune conditions. **General advice:** Rest, stay hydrated, use warm compresses, and take anti-inflammatory pain relievers. See a doctor if aches persist more than a week.",
    abdominal_pain: "Abdominal pain has many possible causes — from gas and indigestion to appendicitis or kidney stones. **General advice:** Note the location and type of pain. **Seek emergency care if pain is sudden, severe, or accompanied by fever, vomiting blood, or a rigid abdomen.**",
    joint_pain: "Joint pain can result from arthritis, injury, gout, or autoimmune diseases. **General advice:** Rest the joint, apply ice, and use anti-inflammatory medication. If joints are hot, swollen, or you have fever with joint pain, see a doctor — it may indicate infection.",
    back_pain: "Back pain is extremely common. Most cases resolve with rest, gentle stretching, and OTC pain medication. **See a doctor if:** pain shoots down your legs, you have numbness or weakness, or it follows an injury. **Seek emergency care if you lose bladder or bowel control.**",
    blurred_vision: "Blurred vision can be caused by eye strain, migraines, diabetes, or more serious conditions. **General advice:** Rest your eyes, check lighting, follow the 20-20-20 rule. **Seek immediate care if vision loss is sudden, in one eye, or accompanied by headache and confusion.**",
    numbness: "Numbness or tingling can result from nerve compression, poor circulation, diabetes, or stroke. **If numbness is sudden, affects one side of the body, or comes with slurred speech and confusion — call 911 immediately (possible stroke).** For mild cases, check posture and see a doctor.",
    confusion: "⚠️ **Confusion or sudden mental changes are a warning sign.** Possible causes include stroke, meningitis, sepsis, low blood sugar, or head injury. **If confusion is sudden or accompanied by fever, headache, or weakness — seek emergency medical care immediately.**",
    vomiting: "Vomiting can be caused by infections, food poisoning, migraines, or serious conditions. **General advice:** Sip small amounts of clear fluids, avoid solid food temporarily. **Seek emergency care if:** vomiting blood, unable to keep any fluids down for 12+ hours, or severe abdominal pain.",
    diarrhea: "Diarrhea is usually caused by infections, food intolerance, or medications. **General advice:** Stay hydrated with electrolyte drinks, eat the BRAT diet (bananas, rice, applesauce, toast). **See a doctor if:** it lasts more than 3 days, contains blood, or you show signs of dehydration.",
    loss_of_appetite: "Loss of appetite can result from stress, infections, medications, or serious conditions like cancer or liver disease. **General advice:** Eat small, frequent meals. If appetite loss persists more than 2 weeks with weight loss, see a doctor for evaluation.",
    rash: "Skin rashes have many causes — allergies, infections, autoimmune conditions, or medications. **General advice:** Avoid scratching, use cool compresses, and try antihistamine cream. **Seek emergency care if:** rash spreads rapidly, blisters, or comes with fever and difficulty breathing (could be anaphylaxis).",
    sweating: "Excessive sweating can be caused by infections, hormonal changes, low blood sugar, or anxiety. **Night sweats** are particularly important — persistent drenching night sweats with weight loss and fever can indicate lymphoma or TB. See a doctor if sweating is unexplained and persistent.",
    swollen_lymph: "Swollen lymph nodes usually mean your body is fighting an infection. They are found in the neck, armpits, and groin. **See a doctor if:** nodes are larger than 1 inch, hard or rubbery, persist for more than 2 weeks, or are accompanied by night sweats and weight loss.",
    weight_loss: "⚠️ **Unexplained weight loss** (losing more than 5% of body weight in 6–12 months without trying) can indicate serious conditions including cancer, diabetes, thyroid disease, or HIV. **See a doctor promptly for evaluation and blood work.**",
    // — General —
    general_health: "Here are some general health tips: Stay hydrated (8 glasses of water daily), eat a balanced diet rich in fruits and vegetables, exercise for at least 30 minutes most days, get 7-9 hours of sleep, manage stress through relaxation techniques, and schedule regular check-ups with your doctor.",
    emergency: "⚠️ **If you're experiencing a medical emergency** — such as severe chest pain, difficulty breathing, signs of stroke (face drooping, arm weakness, speech difficulty), or severe allergic reaction — **please call emergency services (911) immediately.** Do not wait for online advice in an emergency.",
    unknown: "I understand you're concerned about your health. While I can provide general information, I'd recommend describing specific symptoms so I can give more targeted guidance. You can also try our **Symptom Checker** for a more detailed analysis. Remember, always consult a healthcare professional for proper medical advice.",
};

// ==================== STATE ====================

let selectedSymptoms = new Set();
let currentUser = null;

// ==================== UTILITY ====================

function $(selector) { return document.querySelector(selector); }
function $$(selector) { return document.querySelectorAll(selector); }

function getUsers() {
    try {
        return JSON.parse(localStorage.getItem('aidetect_users') || '[]');
    } catch { return []; }
}

function saveUsers(users) {
    localStorage.setItem('aidetect_users', JSON.stringify(users));
}

function getHistory() {
    try {
        return JSON.parse(localStorage.getItem('aidetect_history') || '[]');
    } catch { return []; }
}

function saveHistory(history) {
    localStorage.setItem('aidetect_history', JSON.stringify(history));
}

function getCurrentSession() {
    try {
        return JSON.parse(sessionStorage.getItem('aidetect_session') || 'null');
    } catch { return null; }
}

function setCurrentSession(user) {
    sessionStorage.setItem('aidetect_session', JSON.stringify(user));
}

function formatDate(dateStr) {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ==================== AUTH ====================

function initAuth() {
    const session = getCurrentSession();
    if (session) {
        currentUser = session;
        showApp();
        return;
    }

    $('#authScreen').classList.remove('hidden');
    $('#mainApp').classList.add('hidden');

    $('#showRegister').addEventListener('click', (e) => {
        e.preventDefault();
        $('#loginForm').classList.remove('active');
        $('#registerForm').classList.add('active');
    });

    $('#showLogin').addEventListener('click', (e) => {
        e.preventDefault();
        $('#registerForm').classList.remove('active');
        $('#loginForm').classList.add('active');
    });

    $('#loginForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = $('#loginEmail').value.trim();
        const password = $('#loginPassword').value;
        const users = getUsers();
        const user = users.find(u => u.email === email && u.password === password);
        if (user) {
            currentUser = { name: user.name, email: user.email };
            setCurrentSession(currentUser);
            showApp();
        } else {
            shakeForm('#loginForm');
            alert('Invalid email or password.');
        }
    });

    $('#registerForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = $('#registerName').value.trim();
        const email = $('#registerEmail').value.trim();
        const password = $('#registerPassword').value;

        if (name.length < 2) { alert('Name must be at least 2 characters.'); return; }
        if (password.length < 4) { alert('Password must be at least 4 characters.'); return; }

        const users = getUsers();
        if (users.some(u => u.email === email)) {
            alert('An account with this email already exists.');
            return;
        }

        users.push({ name, email, password });
        saveUsers(users);
        currentUser = { name, email };
        setCurrentSession(currentUser);
        showApp();
    });
}

function shakeForm(selector) {
    const el = $(selector);
    el.style.animation = 'none';
    el.offsetHeight; // reflow
    el.style.animation = 'shake 0.5s ease';
}

function showApp() {
    $('#authScreen').classList.add('hidden');
    $('#mainApp').classList.remove('hidden');
    $('#navUserName').textContent = currentUser.name;
    initApp();
}

// ==================== NAVIGATION ====================

function initNavigation() {
    $$('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navigateTo(link.dataset.page);
        });
    });

    $('#navToggle').addEventListener('click', () => {
        $('#navLinks').classList.toggle('open');
    });

    $('#logoutBtn').addEventListener('click', () => {
        sessionStorage.removeItem('aidetect_session');
        currentUser = null;
        location.reload();
    });
}

function navigateTo(page) {
    // Update nav
    $$('.nav-link').forEach(l => l.classList.remove('active'));
    const activeLink = $(`.nav-link[data-page="${page}"]`);
    if (activeLink) activeLink.classList.add('active');

    // Update pages
    $$('.page').forEach(p => p.classList.remove('active'));
    const targetPage = $(`#${page}Page`);
    if (targetPage) {
        targetPage.classList.add('active');
        targetPage.style.animation = 'none';
        targetPage.offsetHeight;
        targetPage.style.animation = 'pageFadeIn 0.4s ease';
    }

    // Close mobile nav
    $('#navLinks').classList.remove('open');

    // Refresh dashboard when navigating to it
    if (page === 'dashboard') refreshDashboard();

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== SYMPTOM CHECKER ====================

function initSymptomChecker() {
    const grid = $('#symptomsGrid');
    grid.innerHTML = '';

    SYMPTOMS.forEach(symptom => {
        const card = document.createElement('div');
        card.className = 'symptom-card';
        card.dataset.symptom = symptom.id;
        card.innerHTML = `
            <div class="symptom-icon"><i class="fas ${symptom.icon}"></i></div>
            <span class="symptom-name">${escapeHtml(symptom.name)}</span>
        `;
        card.addEventListener('click', () => toggleSymptom(symptom.id, card));
        grid.appendChild(card);
    });

    $('#analyzeBtn').addEventListener('click', analyzeSymptoms);
}

function toggleSymptom(id, card) {
    if (selectedSymptoms.has(id)) {
        selectedSymptoms.delete(id);
        card.classList.remove('selected');
    } else {
        selectedSymptoms.add(id);
        card.classList.add('selected');
    }
    $('#selectedCount').textContent = selectedSymptoms.size;
    $('#analyzeBtn').disabled = selectedSymptoms.size === 0;
}

function analyzeSymptoms() {
    if (selectedSymptoms.size === 0) return;

    // Show loading
    $('#resultsPlaceholder').classList.add('hidden');
    $('#resultsContainer').classList.add('hidden');
    $('#loadingAnimation').classList.remove('hidden');

    // Simulate AI analysis delay
    setTimeout(() => {
        const results = performAnalysis([...selectedSymptoms]);
        displayResults(results);
        saveToHistory([...selectedSymptoms], results);

        $('#loadingAnimation').classList.add('hidden');
        $('#resultsContainer').classList.remove('hidden');
    }, 2000);
}

function performAnalysis(symptoms) {
    const results = [];

    CONDITIONS.forEach(condition => {
        const matched = condition.symptoms.filter(s => symptoms.includes(s));
        if (matched.length >= condition.minMatch) {
            const confidence = Math.round((matched.length / condition.symptoms.length) * 100);
            results.push({
                name: condition.name,
                matched,
                total: condition.symptoms.length,
                confidence,
                severity: condition.severity,
                advice: condition.advice,
            });
        }
    });

    // Sort by confidence descending
    results.sort((a, b) => b.confidence - a.confidence);
    return results;
}

function displayResults(results) {
    const container = $('#resultsContainer');

    if (results.length === 0) {
        container.innerHTML = `
            <div class="results-placeholder">
                <i class="fas fa-check-circle" style="color: #059669;"></i>
                <h3>No Specific Conditions Detected</h3>
                <p>Based on the selected symptoms, no specific condition was strongly indicated. If you're feeling unwell, please consult a healthcare professional.</p>
            </div>
        `;
        return;
    }

    let html = `<h3><i class="fas fa-clipboard-list"></i> Analysis Results</h3>`;

    results.forEach(result => {
        const matchedTags = result.matched
            .map(s => {
                const symptom = SYMPTOMS.find(sym => sym.id === s);
                return `<span class="matched-tag"><i class="fas fa-check-circle"></i> ${escapeHtml(symptom.name)}</span>`;
            })
            .join('');

        html += `
            <div class="result-card">
                <div class="result-card-header">
                    <span class="result-condition">${escapeHtml(result.name)}</span>
                    <span class="result-badge ${result.severity}">${result.confidence}% match</span>
                </div>
                <div class="result-matched">${matchedTags}</div>
                <div class="result-advice"><i class="fas fa-lightbulb"></i> ${escapeHtml(result.advice)}</div>
            </div>
        `;
    });

    html += `
        <div class="result-disclaimer">
            <i class="fas fa-info-circle"></i>
            <span>AI DETECT provides informational suggestions only and is not a real medical diagnosis. Always consult a healthcare professional.</span>
        </div>
    `;

    container.innerHTML = html;
}

function saveToHistory(symptoms, results) {
    const history = getHistory();
    history.unshift({
        date: new Date().toISOString(),
        symptoms,
        results: results.map(r => ({ name: r.name, confidence: r.confidence, severity: r.severity })),
    });
    // Keep last 50 entries
    if (history.length > 50) history.length = 50;
    saveHistory(history);
}

// ==================== AI CHATBOT ====================

function initChatbot() {
    $('#chatForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const input = $('#chatInput');
        const message = input.value.trim();
        if (!message) return;
        input.value = '';
        sendChatMessage(message);
    });

    $$('.suggestion-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            const msg = chip.dataset.msg;
            sendChatMessage(msg);
        });
    });
}

function sendChatMessage(message) {
    const messagesEl = $('#chatMessages');

    // User message
    appendChatMessage('user', message);

    // Hide suggestions after first message
    $('#chatSuggestions').style.display = 'none';

    // Bot typing indicator
    const typingEl = document.createElement('div');
    typingEl.className = 'chat-message bot';
    typingEl.id = 'typingIndicator';
    typingEl.innerHTML = `
        <div class="chat-avatar"><i class="fas fa-robot"></i></div>
        <div class="chat-bubble"><p>Typing...</p><span class="chat-time">AI Assistant</span></div>
    `;
    messagesEl.appendChild(typingEl);
    messagesEl.scrollTop = messagesEl.scrollHeight;

    // Generate response after a delay
    setTimeout(() => {
        const existing = $('#typingIndicator');
        if (existing) existing.remove();

        const response = generateBotResponse(message);
        appendChatMessage('bot', response);
    }, 800 + Math.random() * 1000);
}

function appendChatMessage(type, text) {
    const messagesEl = $('#chatMessages');
    const div = document.createElement('div');
    div.className = `chat-message ${type}`;

    const avatarIcon = type === 'bot' ? 'fa-robot' : 'fa-user';
    const label = type === 'bot' ? 'AI Assistant' : 'You';

    // Basic markdown-like bold handling for display
    const displayText = escapeHtml(text).replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

    div.innerHTML = `
        <div class="chat-avatar"><i class="fas ${avatarIcon}"></i></div>
        <div class="chat-bubble">
            <p>${displayText}</p>
            <span class="chat-time">${label}</span>
        </div>
    `;
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
}

function generateBotResponse(message) {
    const lower = message.toLowerCase();

    // Check for emergency keywords
    if (/emergency|can't breathe|heart attack|stroke|dying|severe pain|call 911/i.test(lower)) {
        return CHATBOT_RESPONSES.emergency;
    }

    // Check for greetings
    if (/^(hi|hello|hey|good morning|good evening|what's up)\b/i.test(lower)) {
        return CHATBOT_RESPONSES.greetings[Math.floor(Math.random() * CHATBOT_RESPONSES.greetings.length)];
    }

    // Check for general health
    if (/general health|stay healthy|health tips|how to be healthy/i.test(lower)) {
        return CHATBOT_RESPONSES.general_health;
    }

    // Check for specific symptoms
    const matched = [];
    const symptomKeywords = {
        fever: /fever|temperature|hot|burning up|chills/i,
        cough: /cough|coughing/i,
        headache: /headache|head hurt|head pain|migraine/i,
        fatigue: /fatigue|tired|exhausted|no energy|weak|lethar/i,
        nausea: /nausea|nauseous|queasy|sick to my stomach/i,
        sore_throat: /sore throat|throat hurt|throat pain|scratchy throat|strep/i,
        chest_pain: /chest pain|chest hurt|chest tight|chest pressure/i,
        dizziness: /dizz|lightheaded|faint|vertigo|spinning/i,
        shortness_of_breath: /shortness of breath|can't breathe|breathing difficulty|breathless|gasping|suffocating/i,
        wheezing: /wheez|whistling.*breath/i,
        body_aches: /body ache|muscle ache|muscle pain|body pain|sore muscles/i,
        abdominal_pain: /abdominal|stomach pain|stomach ache|belly pain|tummy/i,
        joint_pain: /joint pain|joint ache|arthritis|stiff joint|swollen joint|gout/i,
        back_pain: /back pain|backache|lower back|spine|sciatica/i,
        blurred_vision: /blur|vision|can't see|eyesight|double vision/i,
        numbness: /numb|tingl|pins and needles|loss of feeling/i,
        confusion: /confus|disoriented|can't think|foggy|mental fog|delirious/i,
        vomiting: /vomit|throw up|throwing up|puking/i,
        diarrhea: /diarrhea|loose stool|watery stool|runs/i,
        loss_of_appetite: /no appetite|loss of appetite|can't eat|not hungry|don't want to eat/i,
        rash: /rash|skin bump|hives|itchy skin|red spots|breakout/i,
        sweating: /sweat|perspir|night sweat|drenching/i,
        swollen_lymph: /swollen.*lymph|lymph node|swollen gland|lump.*neck|lump.*armpit/i,
        weight_loss: /weight loss|losing weight|lost weight|getting thin/i,
    };

    for (const [key, regex] of Object.entries(symptomKeywords)) {
        if (regex.test(lower)) {
            matched.push(key);
        }
    }

    if (matched.length > 0) {
        let response = '';
        if (matched.length === 1) {
            response = CHATBOT_RESPONSES[matched[0]];
        } else {
            response = `Based on what you've described, you seem to be experiencing **${matched.map(m => SYMPTOMS.find(s => s.id === m)?.name || m).join(', ')}**. Here's some information:\n\n`;

            matched.forEach(m => {
                const symptomName = SYMPTOMS.find(s => s.id === m)?.name || m;
                response += `**${symptomName}:** ${CHATBOT_RESPONSES[m]}\n\n`;
            });

            // Also suggest possible conditions
            const analysisResults = performAnalysis(matched);
            if (analysisResults.length > 0) {
                response += `Based on these symptoms, possible conditions include: **${analysisResults.map(r => r.name).join(', ')}**. `;
            }

            response += 'For a more detailed analysis, try our **Symptom Checker** tool. Always consult a healthcare professional for proper diagnosis.';
        }
        return response;
    }

    return CHATBOT_RESPONSES.unknown;
}

// ==================== DASHBOARD ====================

function refreshDashboard() {
    const history = getHistory();

    // Summary cards
    $('#totalChecks').textContent = history.length;

    const allSymptoms = new Set();
    const symptomCount = {};
    const allConditions = new Set();

    history.forEach(entry => {
        entry.symptoms.forEach(s => {
            allSymptoms.add(s);
            symptomCount[s] = (symptomCount[s] || 0) + 1;
        });
        entry.results.forEach(r => allConditions.add(r.name));
    });

    $('#uniqueSymptoms').textContent = allSymptoms.size;
    $('#conditionsFound').textContent = allConditions.size;
    $('#lastCheckDate').textContent = history.length > 0 ? formatDate(history[0].date) : 'N/A';

    // Chart
    if (Object.keys(symptomCount).length > 0) {
        $('#chartEmpty').classList.add('hidden');
        const barChart = $('#barChart');
        barChart.classList.remove('hidden');

        const maxCount = Math.max(...Object.values(symptomCount));
        barChart.innerHTML = '';

        SYMPTOMS.forEach(symptom => {
            const count = symptomCount[symptom.id] || 0;
            const heightPercent = maxCount > 0 ? (count / maxCount) * 100 : 0;
            const item = document.createElement('div');
            item.className = 'bar-item';
            item.innerHTML = `
                <div class="bar-fill" style="height: ${heightPercent}%" data-count="${count}"></div>
                <span class="bar-label">${escapeHtml(symptom.name)}</span>
            `;
            barChart.appendChild(item);
        });
    } else {
        $('#chartEmpty').classList.remove('hidden');
        $('#barChart').classList.add('hidden');
    }

    // History list
    const historyList = $('#historyList');
    if (history.length === 0) {
        historyList.innerHTML = `
            <div class="history-empty" id="historyEmpty">
                <i class="fas fa-inbox"></i>
                <p>No history yet. Your symptom checks will appear here.</p>
            </div>
        `;
    } else {
        historyList.innerHTML = '';
        history.forEach(entry => {
            const symptomNames = entry.symptoms
                .map(s => SYMPTOMS.find(sym => sym.id === s)?.name || s)
                .join(', ');
            const conditionNames = entry.results.length > 0
                ? entry.results.map(r => `${r.name} (${r.confidence}%)`).join(', ')
                : 'No specific conditions detected';

            const item = document.createElement('div');
            item.className = 'history-item';
            item.innerHTML = `
                <div class="history-icon"><i class="fas fa-clipboard-check"></i></div>
                <div class="history-info">
                    <div class="history-date">${escapeHtml(formatDate(entry.date))}</div>
                    <div class="history-symptoms"><i class="fas fa-thermometer-half" style="color:var(--red); margin-right:4px;"></i>${escapeHtml(symptomNames)}</div>
                    <div class="history-result"><i class="fas fa-arrow-right" style="margin-right:4px;"></i>${escapeHtml(conditionNames)}</div>
                </div>
            `;
            historyList.appendChild(item);
        });
    }

    // Clear history btn
    $('#clearHistoryBtn').onclick = () => {
        if (confirm('Are you sure you want to clear your symptom history?')) {
            saveHistory([]);
            refreshDashboard();
        }
    };
}

// ==================== INIT ====================

function initApp() {
    initNavigation();
    initSymptomChecker();
    initChatbot();
    refreshDashboard();
}

// Start
document.addEventListener('DOMContentLoaded', initAuth);
