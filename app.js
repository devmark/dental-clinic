/* Dentiva Dental Clinic Portal - Core Engine */

// Global App State
const Dentiva = {
  state: {
    user: null, // current user object
    currentPage: 'auth', // 'auth' | 'patient-dashboard' | 'doctor-dashboard'
    currentTab: 'overview', // patient: 'overview', 'appointments', 'records', 'blogs'
                            // doctor: 'overview', 'appointments', 'patients', 'blogs', 'calendar'
    selectedPatientId: null, // patient EMR details view
    activeModal: null, // null | 'book-appointment' | 'add-record' | 'write-blog' | 'view-record' | 'calendar-day-details'
    calendarSelectedDay: null, // Date object
    notificationTrayOpen: false,
    mobileSidebarOpen: false,
    theme: 'light',
    toastTimeout: null,
    
    // Form Inputs Cache (to persist data during re-renders or mock file upload)
    forms: {
      bookAppointment: { date: '', time: '', reason: '', notes: '' },
      addRecord: { diagnosis: '', treatment: '', prescription: '', notes: '', attachments: [] },
      writeBlog: { title: '', summary: '', content: '' }
    },
    patientSearchQuery: '',
    patientFilterStatus: 'all' // 'all', 'pending', 'approved'
  },

  // Initial Seeding Data
  seedData: {
    users: [
      {
        id: "usr_doc_1",
        email: "doctor@dentiva.com",
        password: "doctor123",
        role: "doctor",
        name: "Dr. Labanya",
        phone: "+91 98765 43210",
        avatar: "LA",
        specialty: "Lead Orthodontist & Oral Surgeon",
        license: "DDS-2026-001"
      },
      {
        id: "usr_pat_1",
        email: "subhajit@patient.com",
        password: "patient123",
        role: "patient",
        name: "Subhajit Dey",
        phone: "+91 98300 12345",
        avatar: "SD",
        dob: "1996-05-12",
        gender: "Male"
      },
      {
        id: "usr_pat_2",
        email: "mark@patient.com",
        password: "patient123",
        role: "patient",
        name: "Mark Smith",
        phone: "+1 (555) 015-8855",
        avatar: "MS",
        dob: "1990-03-30",
        gender: "Male"
      },
      {
        id: "usr_pat_3",
        email: "souvik@patient.com",
        password: "patient123",
        role: "patient",
        name: "Souvik Roy",
        phone: "+91 94330 98765",
        avatar: "SR",
        dob: "1997-12-05",
        gender: "Male"
      }
    ],
    appointments: [
      {
        id: "apt_1",
        patientId: "usr_pat_1",
        patientName: "Subhajit Dey",
        patientPhone: "+91 98300 12345",
        doctorId: "usr_doc_1",
        doctorName: "Dr. Labanya",
        dateTime: "2026-05-15T10:00",
        status: "approved",
        reason: "Regular Dental Checkup",
        notes: "General scaling and polishing needed."
      },
      {
        id: "apt_2",
        patientId: "usr_pat_2",
        patientName: "Mark Smith",
        patientPhone: "+1 (555) 015-8855",
        doctorId: "usr_doc_1",
        doctorName: "Dr. Labanya",
        dateTime: "2026-05-30T14:00",
        status: "approved",
        reason: "Root Canal Follow-up",
        notes: "Evaluate dental post and finalize crown prep."
      },
      {
        id: "apt_3",
        patientId: "usr_pat_3",
        patientName: "Souvik Roy",
        patientPhone: "+91 94330 98765",
        doctorId: "usr_doc_1",
        doctorName: "Dr. Labanya",
        dateTime: "2026-05-29T09:30",
        status: "pending",
        reason: "Wisdom Tooth Pain Consultation",
        notes: "Severe throbbing in lower-right wisdom tooth quadrant."
      }
    ],
    records: [
      {
        id: "rec_1",
        patientId: "usr_pat_1",
        date: "2026-05-15",
        diagnosis: "Mild Dental Caries & Dental Calculus",
        treatment: "Prophylaxis (Deep Scaling) & Composite Resin Filling",
        prescription: "Chlorhexidine Gluconate 0.12% Oral Rinse\n- Rinse 15ml twice daily (morning & night) after brushing for 7 days.\n\nIbuprofen 400mg tablets\n- Take 1 tablet every 6 hours as needed for post-treatment soreness (Max 4/day).",
        notes: "Deep pocket scaling on molar teeth. Caries excavated on tooth #14 and composite filling placed. Patient advised to floss daily and switch to a soft-bristled toothbrush.",
        doctorName: "Dr. Labanya",
        attachments: [
          {
            name: "Initial_Panoramic_Xray.jpg",
            dataUrl: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='250' viewBox='0 0 400 250' style='background:%230f172a;color:%2338bdf8;'><rect width='400' height='250' fill='%230f172a'/><path d='M80 80 Q100 150 120 80 T160 80' stroke='%2338bdf8' stroke-width='4' fill='none'/><path d='M220 80 Q240 150 260 80 T300 80' stroke='%2338bdf8' stroke-width='4' fill='none'/><path d='M80 180 Q100 110 120 180 T160 180' stroke='%2338bdf8' stroke-width='4' fill='none'/><path d='M220 180 Q240 110 260 180 T300 180' stroke='%2338bdf8' stroke-width='4' fill='none'/><line x1='50' y1='125' x2='350' y2='125' stroke='%23334155' stroke-dasharray='5'/><text x='150' y='40' fill='%2364748b' font-family='sans-serif' font-size='12' font-weight='bold'>DENTIVA EMR - UPPER MANDIBLE</text><text x='150' y='225' fill='%2364748b' font-family='sans-serif' font-size='12' font-weight='bold'>PANORAMIC DENTAL X-RAY</text></svg>"
          }
        ]
      }
    ],
    blogs: [
      {
        id: "blg_1",
        title: "The Importance of Flossing: More Than Just Food Removal",
        summary: "Why flossing daily is critical for preventing aggressive gum disease and protecting your overall cardiovascular health.",
        content: "Many of us believe that flossing is simply a tool to remove food particles stuck between teeth. However, flossing plays a much deeper role in your oral hygiene regimen. Flossing reaches the plaque and harmful bacterial colonies that live beneath the gumline, which standard toothbrushes cannot touch.<br><br>If plaque is allowed to accumulate beneath the gums, it hardens into calculus (tartar) and leads to **Gingivitis**—characterized by bleeding gums and chronic inflammation. Left untreated, it evolves into **Periodontitis**, which leads to bone loss and tooth mobility. Research has also shown that chronic oral bacteria can enter the bloodstream and trigger inflammation in cardiovascular arteries, increasing heart disease risk. Make sure to floss at least once a day before going to bed!",
        authorName: "Dr. Labanya",
        authorRole: "DDS, Lead Orthodontist",
        date: "2026-05-20",
        readTime: "3 min read"
      },
      {
        id: "blg_2",
        title: "Demystifying Root Canals: What to Truly Expect",
        summary: "Shattering the myths surrounding root canal therapy and why it is actually a virtually painless, tooth-saving procedure.",
        content: "The phrase 'root canal' has unfortunately become synonymous with dental discomfort. In modern dentistry, however, this perception is completely outdated. A root canal (endodontic treatment) is actually a highly sophisticated, virtually painless procedure designed specifically to **relieve** severe tooth pain and save your natural tooth from extraction.<br><br>When the dental pulp (containing nerves and blood vessels) becomes infected due to deep decay or trauma, it triggers excruciating throbbing pain. During a root canal, the doctor applies local anesthesia to completely numb the area, opens the tooth crown, cleans out the infected pulp cavity, sterilizes the canals, and seals them with a biocompatible material (gutta-percha). A crown is later placed to restore structural integrity. Don't fear the procedure—embrace it as the best way to save your tooth!",
        authorName: "Dr. Labanya",
        authorRole: "DDS, Lead Orthodontist",
        date: "2026-05-25",
        readTime: "4 min read"
      }
    ]
  },

  // LocalStorage Database Interactions
  db: {
    get: (table) => {
      try {
        const data = localStorage.getItem(`dentiva_${table}`);
        return data ? JSON.parse(data) : [];
      } catch (e) {
        console.error("Db read error", e);
        return [];
      }
    },
    set: (table, data) => {
      try {
        localStorage.setItem(`dentiva_${table}`, JSON.stringify(data));
      } catch (e) {
        console.error("Db write error", e);
      }
    },
    init: () => {
      // Self-healing reseed check (clears old seed data if Sarah Evans is found)
      const existingUsers = localStorage.getItem('dentiva_users');
      if (existingUsers && existingUsers.includes('Sarah Evans')) {
        localStorage.clear();
        sessionStorage.clear();
      }

      // Check if DB tables exist; if not, seed them
      ['users', 'appointments', 'records', 'blogs'].forEach(table => {
        if (!localStorage.getItem(`dentiva_${table}`)) {
          Dentiva.db.set(table, Dentiva.seedData[table]);
        }
      });
      
      // Load user session if any
      const sessionUser = localStorage.getItem('dentiva_session_user');
      if (sessionUser) {
        Dentiva.state.user = JSON.parse(sessionUser);
        Dentiva.state.currentPage = Dentiva.state.user.role === 'doctor' ? 'doctor-dashboard' : 'patient-dashboard';
      }
      
      // Load theme
      const savedTheme = localStorage.getItem('dentiva_theme') || 'light';
      Dentiva.state.theme = savedTheme;
      document.documentElement.setAttribute('data-theme', savedTheme);
    }
  },

  // Core Actions & Workflows
  actions: {
    login: (email, password) => {
      const users = Dentiva.db.get('users');
      const foundUser = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
      
      if (foundUser) {
        Dentiva.state.user = foundUser;
        Dentiva.state.currentPage = foundUser.role === 'doctor' ? 'doctor-dashboard' : 'patient-dashboard';
        Dentiva.state.currentTab = 'overview';
        localStorage.setItem('dentiva_session_user', JSON.stringify(foundUser));
        
        // Add welcome notification
        Dentiva.actions.addNotification(
          foundUser.id,
          `Welcome back, ${foundUser.name}! You are now securely logged into your portal.`,
          'appointment'
        );
        
        Dentiva.actions.toast(`Successfully logged in as ${foundUser.name}`, 'success');
        Dentiva.render();
      } else {
        Dentiva.actions.toast("Invalid email or password. Please try again.", "danger");
      }
    },

    signup: (name, email, phone, role, password) => {
      const users = Dentiva.db.get('users');
      if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
        Dentiva.actions.toast("An account with this email already exists.", "danger");
        return;
      }

      const newUser = {
        id: `usr_${role}_${Date.now()}`,
        email,
        password,
        role,
        name,
        phone,
        avatar: name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2),
        ...(role === 'patient' ? { dob: '1995-01-01', gender: 'Male' } : { specialty: 'General Dentist', license: 'DDS-GEN-999' })
      };

      users.push(newUser);
      Dentiva.db.set('users', users);

      // Log in newly created user instantly
      Dentiva.state.user = newUser;
      Dentiva.state.currentPage = role === 'doctor' ? 'doctor-dashboard' : 'patient-dashboard';
      Dentiva.state.currentTab = 'overview';
      localStorage.setItem('dentiva_session_user', JSON.stringify(newUser));
      
      Dentiva.actions.addNotification(
        newUser.id,
        `Welcome to Dentiva, ${newUser.name}! Your professional dental dashboard is ready.`,
        'appointment'
      );

      Dentiva.actions.toast("Account created successfully!", "success");
      Dentiva.render();
    },

    logout: () => {
      localStorage.removeItem('dentiva_session_user');
      Dentiva.state.user = null;
      Dentiva.state.currentPage = 'auth';
      Dentiva.actions.toast("Logged out successfully.", "success");
      Dentiva.render();
    },

    toggleTheme: () => {
      const newTheme = Dentiva.state.theme === 'light' ? 'dark' : 'light';
      Dentiva.state.theme = newTheme;
      localStorage.setItem('dentiva_theme', newTheme);
      document.documentElement.setAttribute('data-theme', newTheme);
      Dentiva.actions.toast(`Switched to ${newTheme} mode`, 'success');
      Dentiva.render();
    },

    bookAppointment: (date, time, reason, notes) => {
      if (!date || !time || !reason) {
        Dentiva.actions.toast("Please fill in the date, time slot, and reason.", "warning");
        return;
      }

      // Check double-booking
      const appointments = Dentiva.db.get('appointments');
      const targetDateTime = `${date}T${time}`;
      
      const isDoubleBooked = appointments.some(apt => 
        apt.dateTime === targetDateTime && 
        apt.status === 'approved'
      );

      if (isDoubleBooked) {
        Dentiva.actions.toast("This slot is already approved for another patient. Please select another slot.", "danger");
        return;
      }

      const newApt = {
        id: `apt_${Date.now()}`,
        patientId: Dentiva.state.user.id,
        patientName: Dentiva.state.user.name,
        patientPhone: Dentiva.state.user.phone,
        doctorId: "usr_doc_1", // Default clinic lead
        doctorName: "Dr. Labanya",
        dateTime: targetDateTime,
        status: "pending",
        reason,
        notes
      };

      appointments.push(newApt);
      Dentiva.db.set('appointments', appointments);

      // Notification to patient
      Dentiva.actions.addNotification(
        Dentiva.state.user.id,
        `Your appointment booking for ${date} at ${time} is pending review.`,
        'appointment'
      );

      // Notification to Doctor
      Dentiva.actions.addNotification(
        "usr_doc_1",
        `New appointment request received from ${Dentiva.state.user.name} for ${date}.`,
        'appointment'
      );

      // Trigger Confetti effect for delightful UX!
      if (typeof confetti === 'function') {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      }

      // Reset form cache
      Dentiva.state.forms.bookAppointment = { date: '', time: '', reason: '', notes: '' };
      Dentiva.state.activeModal = null;
      Dentiva.actions.toast("Appointment requested successfully!", "success");
      Dentiva.render();
    },

    updateAppointmentStatus: (id, status) => {
      const appointments = Dentiva.db.get('appointments');
      const aptIndex = appointments.findIndex(a => a.id === id);
      
      if (aptIndex !== -1) {
        const apt = appointments[aptIndex];
        apt.status = status;
        Dentiva.db.set('appointments', appointments);

        // Alert patient
        const statusText = status === 'approved' ? 'Approved' : 'Rejected';
        Dentiva.actions.addNotification(
          apt.patientId,
          `Dr. Labanya has ${statusText.toLowerCase()} your appointment request for ${apt.dateTime.replace('T', ' ')}.`,
          'appointment'
        );

        Dentiva.actions.toast(`Appointment successfully ${statusText.toLowerCase()}`, status === 'approved' ? 'success' : 'danger');
        Dentiva.render();
      }
    },

    addMedicalRecord: (patientId, diagnosis, treatment, prescription, notes, attachments) => {
      if (!diagnosis || !treatment || !prescription) {
        Dentiva.actions.toast("Please complete the diagnosis, treatment, and prescription fields.", "warning");
        return;
      }

      const records = Dentiva.db.get('records');
      const newRecord = {
        id: `rec_${Date.now()}`,
        patientId,
        date: new Date().toISOString().split('T')[0],
        diagnosis,
        treatment,
        prescription,
        notes,
        doctorName: Dentiva.state.user.name,
        attachments: attachments || []
      };

      records.push(newRecord);
      Dentiva.db.set('records', records);

      // Notify Patient
      Dentiva.actions.addNotification(
        patientId,
        `A new medical record & prescription has been added to your EMR chart by Dr. Labanya.`,
        'record'
      );

      // Reset form cache
      Dentiva.state.forms.addRecord = { diagnosis: '', treatment: '', prescription: '', notes: '', attachments: [] };
      Dentiva.state.activeModal = null;
      
      Dentiva.actions.toast("Medical record published to patient EMR", "success");
      Dentiva.render();
    },

    addBlogPost: (title, summary, content) => {
      if (!title || !summary || !content) {
        Dentiva.actions.toast("Please fill in all blog post fields.", "warning");
        return;
      }

      const blogs = Dentiva.db.get('blogs');
      const newPost = {
        id: `blg_${Date.now()}`,
        title,
        summary,
        content,
        authorName: Dentiva.state.user.name,
        authorRole: "DDS, Lead Orthodontist",
        date: new Date().toISOString().split('T')[0],
        readTime: `${Math.ceil(content.split(' ').length / 200)} min read`
      };

      blogs.unshift(newPost); // Add at beginning
      Dentiva.db.set('blogs', blogs);

      // Notify all patients
      const users = Dentiva.db.get('users');
      users.forEach(u => {
        if (u.role === 'patient') {
          Dentiva.actions.addNotification(
            u.id,
            `Dr. Labanya published a new article: "${title}". Read it in your blog view.`,
            'record'
          );
        }
      });

      // Reset form cache
      Dentiva.state.forms.writeBlog = { title: '', summary: '', content: '' };
      Dentiva.state.activeModal = null;
      Dentiva.actions.toast("Dental article published successfully!", "success");
      
      Dentiva.state.currentTab = 'blogs';
      Dentiva.render();
    },

    addNotification: (userId, message, type) => {
      const stored = localStorage.getItem('dentiva_notifications');
      const notifs = stored ? JSON.parse(stored) : [];
      
      notifs.unshift({
        id: `not_${Date.now()}`,
        userId,
        message,
        type, // 'appointment' | 'record'
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' ' + new Date().toLocaleDateString(),
        unread: true
      });

      localStorage.setItem('dentiva_notifications', JSON.stringify(notifs));
    },

    getNotifications: (userId) => {
      const stored = localStorage.getItem('dentiva_notifications');
      const notifs = stored ? JSON.parse(stored) : [];
      return notifs.filter(n => n.userId === userId);
    },

    markNotificationsRead: (userId) => {
      const stored = localStorage.getItem('dentiva_notifications');
      if (stored) {
        const notifs = JSON.parse(stored);
        notifs.forEach(n => {
          if (n.userId === userId) n.unread = false;
        });
        localStorage.setItem('dentiva_notifications', JSON.stringify(notifs));
      }
    },

    toast: (message, type = 'success') => {
      // Clear active toast if exists
      const existing = document.querySelector('.toast-container');
      if (existing) existing.remove();

      const container = document.createElement('div');
      container.className = 'toast-container';
      
      const icon = type === 'success' ? 'check-circle' : type === 'danger' ? 'alert-triangle' : 'info';
      
      container.innerHTML = `
        <div class="toast ${type}">
          <i data-lucide="${icon}" class="toast-icon"></i>
          <span>${message}</span>
        </div>
      `;

      document.body.appendChild(container);
      if (window.lucide) window.lucide.createIcons();

      // Clear after 3.5s
      clearTimeout(Dentiva.state.toastTimeout);
      Dentiva.state.toastTimeout = setTimeout(() => {
        container.remove();
      }, 3500);
    },

    // Generates a fully printable prescription layout and launches print sheet
    printPrescription: (recordId) => {
      const records = Dentiva.db.get('records');
      const record = records.find(r => r.id === recordId);
      if (!record) return;

      const users = Dentiva.db.get('users');
      const patient = users.find(u => u.id === record.patientId);
      
      const printTemplate = document.getElementById('prescription-print-template');
      
      // format prescription
      const rxTableRows = record.prescription.split('\n').filter(line => line.trim() !== '').map(line => {
        if (line.startsWith('-')) {
          return `<tr><td style="padding-left: 20px; font-style: italic; color: #555;">${line}</td></tr>`;
        }
        return `<tr><td style="font-weight: bold; border-top: 1px solid #eee; padding-top: 10px;">${line}</td></tr>`;
      }).join('');

      printTemplate.innerHTML = `
        <div class="print-header">
          <div class="print-clinic-logo">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="color: %232563eb;"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 15v-5m0-4h.01"></svg>
            <span>DENTIVA</span>
          </div>
          <div class="print-clinic-details">
            <strong>Dentiva Dental Orthodontics</strong><br>
            104 Medical Plaza Drive, Suite B<br>
            Phone: +1 (555) 010-9900 | Support@dentiva.com<br>
            License #: CLIN-99824-OH
          </div>
        </div>

        <div style="text-align: center; margin-bottom: 20px;">
          <h2 style="font-size: 16pt; text-transform: uppercase; letter-spacing: 1px;">Official Medical Prescription</h2>
        </div>

        <div class="print-meta-grid">
          <div class="print-meta-item">
            <span class="print-meta-label">Patient Name</span><br>
            <strong>${patient ? patient.name : 'Unknown Patient'}</strong>
          </div>
          <div class="print-meta-item">
            <span class="print-meta-label">Date of Issue</span><br>
            <strong>${record.date}</strong>
          </div>
          <div class="print-meta-item">
            <span class="print-meta-label">Age / Gender</span><br>
            <strong>${patient && patient.dob ? Math.floor((new Date() - new Date(patient.dob)) / 31557600000) : 'N/A'} / ${patient ? patient.gender : 'N/A'}</strong>
          </div>
          <div class="print-meta-item">
            <span class="print-meta-label">Doctor Charge</span><br>
            <strong>${record.doctorName} (DDS License ${Dentiva.state.user.license || 'DDS-2019-982'})</strong>
          </div>
        </div>

        <div class="print-prescription-section">
          <div class="print-rx-symbol">Rx</div>
          <table class="print-table">
            <thead>
              <tr>
                <th style="text-align: left;">Medication & Instructions</th>
              </tr>
            </thead>
            <tbody>
              ${rxTableRows}
            </tbody>
          </table>
        </div>

        <div class="print-notes-section">
          <div class="print-notes-title">Clinical Notes & Diagnostics</div>
          <p><strong>Diagnosis:</strong> ${record.diagnosis}</p>
          <p><strong>Treatment Rendered:</strong> ${record.treatment}</p>
          <p style="margin-top: 10px; color: #444;"><strong>Notes:</strong> ${record.notes || 'None'}</p>
        </div>

        <div class="print-footer">
          <div>
            <em>This prescription is electronically signed and secured by Dentiva EHR.</em>
          </div>
          <div class="print-signature-block">
            <div style="font-family: 'Courier New', monospace; font-size: 10pt; color: #555;">[E-SIGNED VIA PORTAL]</div>
            <strong>${record.doctorName}</strong><br>
            Prescribing Orthodontist
          </div>
        </div>
      `;

      // Launch native print interface
      window.print();
    }
  },

  // HTML Template Render Engine
  render: () => {
    const root = document.getElementById('app');
    if (!root) return;

    if (Dentiva.state.currentPage === 'auth') {
      root.innerHTML = Dentiva.templates.auth();
    } else if (Dentiva.state.currentPage === 'patient-dashboard') {
      root.innerHTML = Dentiva.templates.patientDashboard();
    } else if (Dentiva.state.currentPage === 'doctor-dashboard') {
      root.innerHTML = Dentiva.templates.doctorDashboard();
    }

    // Bind event listeners and icons
    Dentiva.bindEvents();
    if (window.lucide) window.lucide.createIcons();
  },

  // Event Listeners Binder
  bindEvents: () => {
    // 1. Auth Page Events
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('auth-email').value;
        const password = document.getElementById('auth-password').value;
        Dentiva.actions.login(email, password);
      });
    }

    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
      signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('signup-name').value;
        const email = document.getElementById('signup-email').value;
        const phone = document.getElementById('signup-phone').value;
        const password = document.getElementById('signup-password').value;
        const role = signupForm.dataset.role || 'patient';
        
        Dentiva.actions.signup(name, email, phone, role, password);
      });
    }

    // Auth Switch Roles in Signup
    const roleBtns = document.querySelectorAll('.auth-form-card .tab-btn');
    roleBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        roleBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const role = btn.dataset.role;
        
        const sf = document.getElementById('signup-form');
        if (sf) sf.dataset.role = role;
        
        // Dynamic labels based on selected role
        const titleLabel = document.getElementById('auth-action-label');
        if (titleLabel) titleLabel.textContent = role === 'doctor' ? 'Doctor Portal Registration' : 'Patient Portal Registration';
      });
    });

    // Quick Credentials Prefills
    const quickDoctorBtn = document.getElementById('quick-login-doctor');
    if (quickDoctorBtn) {
      quickDoctorBtn.addEventListener('click', () => {
        const emailInput = document.getElementById('auth-email');
        const passInput = document.getElementById('auth-password');
        if (emailInput && passInput) {
          emailInput.value = "doctor@dentiva.com";
          passInput.value = "doctor123";
          Dentiva.actions.login("doctor@dentiva.com", "doctor123");
        }
      });
    }

    const quickPat1Btn = document.getElementById('quick-login-subhajit');
    if (quickPat1Btn) {
      quickPat1Btn.addEventListener('click', () => {
        const emailInput = document.getElementById('auth-email');
        const passInput = document.getElementById('auth-password');
        if (emailInput && passInput) {
          emailInput.value = "subhajit@patient.com";
          passInput.value = "patient123";
          Dentiva.actions.login("subhajit@patient.com", "patient123");
        }
      });
    }

    const quickPat2Btn = document.getElementById('quick-login-mark');
    if (quickPat2Btn) {
      quickPat2Btn.addEventListener('click', () => {
        const emailInput = document.getElementById('auth-email');
        const passInput = document.getElementById('auth-password');
        if (emailInput && passInput) {
          emailInput.value = "mark@patient.com";
          passInput.value = "patient123";
          Dentiva.actions.login("mark@patient.com", "patient123");
        }
      });
    }

    const quickPat3Btn = document.getElementById('quick-login-souvik');
    if (quickPat3Btn) {
      quickPat3Btn.addEventListener('click', () => {
        const emailInput = document.getElementById('auth-email');
        const passInput = document.getElementById('auth-password');
        if (emailInput && passInput) {
          emailInput.value = "souvik@patient.com";
          passInput.value = "patient123";
          Dentiva.actions.login("souvik@patient.com", "patient123");
        }
      });
    }

    // Toggle between Login & Signup states in UI
    const signupToggle = document.getElementById('toggle-to-signup');
    if (signupToggle) {
      signupToggle.addEventListener('click', (e) => {
        e.preventDefault();
        const loginCard = document.getElementById('login-card-wrapper');
        const signupCard = document.getElementById('signup-card-wrapper');
        if (loginCard && signupCard) {
          loginCard.style.display = 'none';
          signupCard.style.display = 'block';
        }
      });
    }

    const loginToggle = document.getElementById('toggle-to-login');
    if (loginToggle) {
      loginToggle.addEventListener('click', (e) => {
        e.preventDefault();
        const loginCard = document.getElementById('login-card-wrapper');
        const signupCard = document.getElementById('signup-card-wrapper');
        if (loginCard && signupCard) {
          loginCard.style.display = 'block';
          signupCard.style.display = 'none';
        }
      });
    }

    // 2. Shared Layout Events
    // Logout
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) logoutBtn.addEventListener('click', Dentiva.actions.logout);

    // Theme Switch
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) themeBtn.addEventListener('click', Dentiva.actions.toggleTheme);

    // Mobile Sidebar Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-toggle');
    if (mobileMenuBtn) {
      mobileMenuBtn.addEventListener('click', () => {
        const sidebar = document.querySelector('.sidebar');
        if (sidebar) {
          sidebar.classList.toggle('mobile-open');
          Dentiva.state.mobileSidebarOpen = sidebar.classList.contains('mobile-open');
        }
      });
    }

    // Notification dropdown toggle
    const notifBtn = document.getElementById('notif-bell-btn');
    const notifDropdown = document.getElementById('notif-dropdown-tray');
    if (notifBtn && notifDropdown) {
      notifBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        notifDropdown.classList.toggle('active');
        Dentiva.state.notificationTrayOpen = notifDropdown.classList.contains('active');
        if (Dentiva.state.notificationTrayOpen) {
          Dentiva.actions.markNotificationsRead(Dentiva.state.user.id);
          // refresh unread counts
          const badge = document.querySelector('.nav-icon-badge');
          if (badge) badge.remove();
        }
      });
    }

    document.addEventListener('click', (e) => {
      const tray = document.getElementById('notif-dropdown-tray');
      if (tray && tray.classList.contains('active') && !tray.contains(e.target) && e.target !== document.getElementById('notif-bell-btn')) {
        tray.classList.remove('active');
        Dentiva.state.notificationTrayOpen = false;
      }
    });

    // Dashboard Sidebar Navigation Links
    const sidebarLinks = document.querySelectorAll('.sidebar-link[data-tab]');
    sidebarLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const tab = link.dataset.tab;
        Dentiva.state.currentTab = tab;
        Dentiva.state.selectedPatientId = null; // reset patient view
        Dentiva.state.mobileSidebarOpen = false;
        Dentiva.render();
      });
    });

    // 3. Modals Close Helper
    const modalCloses = document.querySelectorAll('[data-close-modal]');
    modalCloses.forEach(btn => {
      btn.addEventListener('click', () => {
        Dentiva.state.activeModal = null;
        Dentiva.render();
      });
    });

    // 4. Patient Dashboard View Actions
    // Open Booking Modal
    const openBookBtn = document.getElementById('btn-open-book-modal');
    if (openBookBtn) {
      openBookBtn.addEventListener('click', () => {
        Dentiva.state.activeModal = 'book-appointment';
        Dentiva.render();
      });
    }

    // Booking Slots Selecting
    const slotOptions = document.querySelectorAll('.slot-option');
    slotOptions.forEach(opt => {
      opt.addEventListener('click', () => {
        slotOptions.forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        Dentiva.state.forms.bookAppointment.time = opt.dataset.time;
      });
    });

    // Persist book form changes
    const bookDate = document.getElementById('book-date');
    if (bookDate) {
      bookDate.addEventListener('change', () => {
        Dentiva.state.forms.bookAppointment.date = bookDate.value;
      });
    }
    const bookReason = document.getElementById('book-reason');
    if (bookReason) {
      bookReason.addEventListener('change', () => {
        Dentiva.state.forms.bookAppointment.reason = bookReason.value;
      });
    }
    const bookNotes = document.getElementById('book-notes');
    if (bookNotes) {
      bookNotes.addEventListener('input', () => {
        Dentiva.state.forms.bookAppointment.notes = bookNotes.value;
      });
    }

    // Submit Booking Form
    const bookForm = document.getElementById('book-appointment-form');
    if (bookForm) {
      bookForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const cache = Dentiva.state.forms.bookAppointment;
        Dentiva.actions.bookAppointment(cache.date, cache.time, cache.reason, cache.notes);
      });
    }

    // Prescription Print Download clicks
    const printBtns = document.querySelectorAll('[data-print-prescription-id]');
    printBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        Dentiva.actions.printPrescription(btn.dataset.printPrescriptionId);
      });
    });

    // Read Blog click (Patient/Doctor dashboard modal)
    const blogCards = document.querySelectorAll('.blog-card[data-blog-id]');
    blogCards.forEach(card => {
      card.addEventListener('click', () => {
        Dentiva.state.activeModal = 'view-blog';
        Dentiva.state.selectedBlogId = card.dataset.blogId;
        Dentiva.render();
      });
    });

    // 5. Doctor Dashboard View Actions
    // Approve/Reject appointments
    const approveBtns = document.querySelectorAll('[data-approve-apt]');
    approveBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        Dentiva.actions.updateAppointmentStatus(btn.dataset.approveApt, 'approved');
      });
    });

    const rejectBtns = document.querySelectorAll('[data-reject-apt]');
    rejectBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        Dentiva.actions.updateAppointmentStatus(btn.dataset.rejectApt, 'rejected');
      });
    });

    // Patient click inside database list
    const patientRows = document.querySelectorAll('.custom-table tr[data-patient-id]');
    patientRows.forEach(row => {
      row.addEventListener('click', () => {
        Dentiva.state.selectedPatientId = row.dataset.patientId;
        Dentiva.state.currentTab = 'patients'; // Switch tabs just in case
        Dentiva.render();
      });
    });

    // Back to Patients list
    const backToPatients = document.getElementById('btn-back-patients');
    if (backToPatients) {
      backToPatients.addEventListener('click', () => {
        Dentiva.state.selectedPatientId = null;
        Dentiva.render();
      });
    }

    // Patient List Search
    const searchInput = document.getElementById('patient-search-input');
    if (searchInput) {
      searchInput.value = Dentiva.state.patientSearchQuery;
      searchInput.addEventListener('input', () => {
        Dentiva.state.patientSearchQuery = searchInput.value;
        // inline replacement instead of full render to keep focus on input
        const tableBody = document.querySelector('#patients-table-body');
        if (tableBody) {
          const patients = Dentiva.db.get('users').filter(u => u.role === 'patient');
          const filtered = patients.filter(p => 
            p.name.toLowerCase().includes(Dentiva.state.patientSearchQuery.toLowerCase()) ||
            p.email.toLowerCase().includes(Dentiva.state.patientSearchQuery.toLowerCase()) ||
            p.phone.includes(Dentiva.state.patientSearchQuery)
          );
          
          if (filtered.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--text-muted);">No patients found matching your search.</td></tr>`;
          } else {
            tableBody.innerHTML = filtered.map(pat => `
              <tr data-patient-id="${pat.id}" style="cursor: pointer;">
                <td>
                  <div style="display: flex; align-items: center; gap: 10px;">
                    <div class="user-avatar" style="width: 32px; height: 32px; font-size: 0.85rem;">${pat.avatar}</div>
                    <strong>${pat.name}</strong>
                  </div>
                </td>
                <td>${pat.dob}</td>
                <td>${pat.gender}</td>
                <td>${pat.phone}</td>
                <td>${pat.email}</td>
              </tr>
            `).join('');
            
            // Re-bind rows
            const newRows = tableBody.querySelectorAll('tr[data-patient-id]');
            newRows.forEach(row => {
              row.addEventListener('click', () => {
                Dentiva.state.selectedPatientId = row.dataset.patientId;
                Dentiva.render();
              });
            });
          }
        }
      });
    }

    // EMR Action Add Record Modal Triggers
    const openRecordModalBtn = document.getElementById('btn-open-record-modal');
    if (openRecordModalBtn) {
      openRecordModalBtn.addEventListener('click', () => {
        Dentiva.state.activeModal = 'add-record';
        Dentiva.render();
      });
    }

    // Add Record Form caching
    const diagInput = document.getElementById('record-diagnosis');
    if (diagInput) {
      diagInput.addEventListener('input', () => {
        Dentiva.state.forms.addRecord.diagnosis = diagInput.value;
      });
    }
    const treatmentInput = document.getElementById('record-treatment');
    if (treatmentInput) {
      treatmentInput.addEventListener('input', () => {
        Dentiva.state.forms.addRecord.treatment = treatmentInput.value;
      });
    }
    const rxInput = document.getElementById('record-prescription');
    if (rxInput) {
      rxInput.addEventListener('input', () => {
        Dentiva.state.forms.addRecord.prescription = rxInput.value;
      });
    }
    const notesInput = document.getElementById('record-notes');
    if (notesInput) {
      notesInput.addEventListener('input', () => {
        Dentiva.state.forms.addRecord.notes = notesInput.value;
      });
    }

    // File/X-ray Uploader listener (Data URL base64 helper!)
    const fileZone = document.getElementById('file-upload-zone-trigger');
    const fileInput = document.getElementById('real-file-input');
    if (fileZone && fileInput) {
      fileZone.addEventListener('click', () => fileInput.click());
      
      fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (event) => {
            // Save attachment details in state cache
            Dentiva.state.forms.addRecord.attachments.push({
              name: file.name,
              dataUrl: event.target.result // Base64 encoding
            });
            Dentiva.actions.toast(`File "${file.name}" uploaded successfully`, "success");
            Dentiva.render();
          };
          reader.readAsDataURL(file);
        }
      });
    }

    // Submit new EMR record
    const recordForm = document.getElementById('add-record-form');
    if (recordForm) {
      recordForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const cache = Dentiva.state.forms.addRecord;
        const patientId = recordForm.dataset.patientId;
        
        Dentiva.actions.addMedicalRecord(
          patientId,
          cache.diagnosis,
          cache.treatment,
          cache.prescription,
          cache.notes,
          cache.attachments
        );
      });
    }

    // Blog composing caching
    const blogTitleInput = document.getElementById('blog-title');
    if (blogTitleInput) {
      blogTitleInput.addEventListener('input', () => {
        Dentiva.state.forms.writeBlog.title = blogTitleInput.value;
      });
    }
    const blogSummaryInput = document.getElementById('blog-summary');
    if (blogSummaryInput) {
      blogSummaryInput.addEventListener('input', () => {
        Dentiva.state.forms.writeBlog.summary = blogSummaryInput.value;
      });
    }
    const blogContentInput = document.getElementById('blog-content');
    if (blogContentInput) {
      blogContentInput.addEventListener('input', () => {
        Dentiva.state.forms.writeBlog.content = blogContentInput.value;
      });
    }

    // Open blog write composer (Doctor overview/blogs panel)
    const openBlogBtn = document.getElementById('btn-open-blog-modal');
    if (openBlogBtn) {
      openBlogBtn.addEventListener('click', () => {
        Dentiva.state.activeModal = 'write-blog';
        Dentiva.render();
      });
    }

    // Submit new blog post
    const blogForm = document.getElementById('write-blog-form');
    if (blogForm) {
      blogForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const cache = Dentiva.state.forms.writeBlog;
        Dentiva.actions.addBlogPost(cache.title, cache.summary, cache.content);
      });
    }

    // Interactive Calendar Day Clicks
    const dayCells = document.querySelectorAll('.calendar-day-cell:not(.other-month)');
    dayCells.forEach(cell => {
      cell.addEventListener('click', () => {
        const dateStr = cell.dataset.date;
        Dentiva.state.activeModal = 'calendar-day-details';
        Dentiva.state.calendarSelectedDay = dateStr;
        Dentiva.render();
      });
    });

    // Calendar navigation clicks
    const prevMonthBtn = document.getElementById('calendar-prev-month');
    const nextMonthBtn = document.getElementById('calendar-next-month');
    if (prevMonthBtn && nextMonthBtn) {
      // Setup current viewed date
      if (!Dentiva.state.calendarDate) Dentiva.state.calendarDate = new Date();
      
      prevMonthBtn.addEventListener('click', () => {
        Dentiva.state.calendarDate.setMonth(Dentiva.state.calendarDate.getMonth() - 1);
        Dentiva.render();
      });

      nextMonthBtn.addEventListener('click', () => {
        Dentiva.state.calendarDate.setMonth(Dentiva.state.calendarDate.getMonth() + 1);
        Dentiva.render();
      });
    }
  }
};

// HTML Layout Templates
Dentiva.templates = {
  // Shared Navigation Sidebar Component
  sidebar: (activeTab, role) => {
    const isDoc = role === 'doctor';
    const menuItems = isDoc ? [
      { id: 'overview', icon: 'grid', label: 'Doctor Overview' },
      { id: 'appointments', icon: 'calendar', label: 'Appointments' },
      { id: 'patients', icon: 'users', label: 'Patient EMRs' },
      { id: 'calendar', icon: 'activity', label: 'Clinic Calendar' },
      { id: 'blogs', icon: 'file-text', label: 'Dental Blog Editor' }
    ] : [
      { id: 'overview', icon: 'grid', label: 'Patient Overview' },
      { id: 'appointments', icon: 'calendar', label: 'My Appointments' },
      { id: 'records', icon: 'heart', label: 'Medical History' },
      { id: 'blogs', icon: 'file-text', label: 'Dental Health Blog' }
    ];

    const linksHtml = menuItems.map(item => `
      <a href="#" class="sidebar-link ${activeTab === item.id ? 'active' : ''}" data-tab="${item.id}">
        <i data-lucide="${item.icon}"></i>
        <span>${item.label}</span>
      </a>
    `).join('');

    return `
      <aside class="sidebar ${Dentiva.state.mobileSidebarOpen ? 'mobile-open' : ''}">
        <div>
          <div class="sidebar-logo">
            <div class="logo-icon">
              <i data-lucide="shield-check"></i>
            </div>
            <div class="logo-text">DENTIVA</div>
            <button id="mobile-sidebar-close" class="nav-icon-btn" style="display: none; margin-left: auto; width:32px; height:32px; border-radius:50%; border:none; background:var(--bg-surface-hover);">
              <i data-lucide="x" style="width: 16px; height: 16px;"></i>
            </button>
          </div>
          <nav class="sidebar-menu">
            ${linksHtml}
          </nav>
        </div>
        <div class="sidebar-footer">
          <div class="user-profile-badge">
            <div class="user-avatar">${Dentiva.state.user.avatar}</div>
            <div class="user-info">
              <span class="user-name">${Dentiva.state.user.name}</span>
              <span class="user-role">${Dentiva.state.user.role}</span>
            </div>
          </div>
          <button id="logout-btn" class="sidebar-link" style="color: var(--danger); width: 100%; border: none;">
            <i data-lucide="log-out"></i>
            <span>Secure Log Out</span>
          </button>
        </div>
      </aside>
    `;
  },

  // Shared Header/Navbar Component
  navbar: () => {
    const unreadCount = Dentiva.actions.getNotifications(Dentiva.state.user.id).filter(n => n.unread).length;
    const badgeHtml = unreadCount > 0 ? `<div class="nav-icon-badge">${unreadCount}</div>` : '';
    const themeIcon = Dentiva.state.theme === 'light' ? 'moon' : 'sun';

    return `
      <header class="navbar">
        <button id="mobile-menu-toggle" class="menu-toggle-btn">
          <i data-lucide="menu"></i>
        </button>
        
        <div class="navbar-actions">
          <button id="theme-toggle-btn" class="nav-icon-btn theme-switch-btn" title="Toggle Light/Dark Theme">
            <i data-lucide="${themeIcon}"></i>
          </button>
          
          <div style="position: relative;">
            <button id="notif-bell-btn" class="nav-icon-btn" title="Notifications Center">
              <i data-lucide="bell"></i>
              ${badgeHtml}
            </button>
            ${Dentiva.templates.notificationTray()}
          </div>
        </div>
      </header>
    `;
  },

  // Shared Notifications Panel
  notificationTray: () => {
    const notifs = Dentiva.actions.getNotifications(Dentiva.state.user.id);
    const trayHtml = notifs.length === 0 
      ? `<div class="notif-empty">No notifications yet.</div>`
      : notifs.map(n => `
          <div class="notif-item ${n.unread ? 'unread' : ''}">
            <div class="notif-icon ${n.type}">
              <i data-lucide="${n.type === 'appointment' ? 'calendar' : 'heart'}"></i>
            </div>
            <div>
              <p>${n.message}</p>
              <span class="notif-time">${n.time}</span>
            </div>
          </div>
        `).join('');

    return `
      <div id="notif-dropdown-tray" class="notification-dropdown">
        <div class="notif-header">
          <h4>Notifications Center</h4>
          <span style="font-size: 0.75rem; color: var(--primary); font-weight: 700;">Secure Network</span>
        </div>
        <div class="notif-list">
          ${trayHtml}
        </div>
      </div>
    `;
  },

  // Interactive Modals Layout Container
  modalContainer: () => {
    if (!Dentiva.state.activeModal) return '';

    let title = '';
    let body = '';
    let footer = '';

    if (Dentiva.state.activeModal === 'book-appointment') {
      title = 'Book Dental Consultation';
      body = `
        <form id="book-appointment-form">
          <div class="form-group">
            <label class="form-label">Select Consult Date</label>
            <div class="form-input-wrapper">
              <i data-lucide="calendar" class="form-icon"></i>
              <input type="date" id="book-date" class="form-input" min="${new Date().toISOString().split('T')[0]}" value="${Dentiva.state.forms.bookAppointment.date}" required>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Available Time Slot</label>
            <div class="slots-grid">
              ${['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'].map(t => {
                const isSel = Dentiva.state.forms.bookAppointment.time === t;
                return `<div class="slot-option ${isSel ? 'selected' : ''}" data-time="${t}">${t}</div>`;
              }).join('')}
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Primary Symptom / Reason</label>
            <select id="book-reason" class="form-input" style="padding-left: 16px;" required>
              <option value="" disabled ${!Dentiva.state.forms.bookAppointment.reason ? 'selected' : ''}>-- Select Service --</option>
              <option value="Regular Dental Checkup" ${Dentiva.state.forms.bookAppointment.reason === 'Regular Dental Checkup' ? 'selected' : ''}>Regular Dental Checkup</option>
              <option value="Deep Scaling & Polishing" ${Dentiva.state.forms.bookAppointment.reason === 'Deep Scaling & Polishing' ? 'selected' : ''}>Deep Scaling & Polishing</option>
              <option value="Cavity Extraction / Filling" ${Dentiva.state.forms.bookAppointment.reason === 'Cavity Extraction / Filling' ? 'selected' : ''}>Cavity Extraction / Filling</option>
              <option value="Root Canal Therapy" ${Dentiva.state.forms.bookAppointment.reason === 'Root Canal Therapy' ? 'selected' : ''}>Root Canal Therapy</option>
              <option value="Wisdom Tooth Pain Consultation" ${Dentiva.state.forms.bookAppointment.reason === 'Wisdom Tooth Pain Consultation' ? 'selected' : ''}>Wisdom Tooth Pain Consultation</option>
              <option value="Teeth Whitening" ${Dentiva.state.forms.bookAppointment.reason === 'Teeth Whitening' ? 'selected' : ''}>Teeth Whitening</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Patient Notes (Optional)</label>
            <textarea id="book-notes" class="form-input" style="padding-left: 16px; min-height: 80px;" placeholder="Add details e.g., pain scale, historical treatments...">${Dentiva.state.forms.bookAppointment.notes}</textarea>
          </div>
          
          <button type="submit" class="btn-primary" style="margin-top: 15px;">
            <i data-lucide="check"></i> Confirm Reservation Request
          </button>
        </form>
      `;
    } else if (Dentiva.state.activeModal === 'add-record') {
      const patient = Dentiva.db.get('users').find(u => u.id === Dentiva.state.selectedPatientId);
      title = `Add Clinical Record: ${patient ? patient.name : 'Patient EMR'}`;
      
      const fileUploadedHtml = Dentiva.state.forms.addRecord.attachments.map(att => `
        <div class="preview-attachment-box">
          <span style="font-weight: 600; overflow:hidden; text-overflow:ellipsis; max-width: 300px;">${att.name}</span>
          <span style="color: var(--success); font-size: 0.75rem; font-weight:700;"><i data-lucide="check-circle" style="vertical-align: middle; width:14px;"></i> Ready</span>
        </div>
      `).join('');

      body = `
        <form id="add-record-form" data-patient-id="${Dentiva.state.selectedPatientId}">
          <div class="form-group">
            <label class="form-label">Clinical Diagnosis</label>
            <input type="text" id="record-diagnosis" class="form-input" style="padding-left: 16px;" placeholder="e.g. Tooth #14 Deep Dental Caries" value="${Dentiva.state.forms.addRecord.diagnosis}" required>
          </div>

          <div class="form-group">
            <label class="form-label">Treatment Rendered</label>
            <input type="text" id="record-treatment" class="form-input" style="padding-left: 16px;" placeholder="e.g. Excavated decay and placed Composite Resin" value="${Dentiva.state.forms.addRecord.treatment}" required>
          </div>

          <div class="form-group">
            <label class="form-label">Prescription (Rx Instructions)</label>
            <textarea id="record-prescription" class="form-input" style="padding-left: 16px; min-height: 120px; font-family: monospace;" placeholder="Format:\nMedication Name 500mg\n- 1 tablet 3 times a day for 7 days" required>${Dentiva.state.forms.addRecord.prescription}</textarea>
          </div>

          <div class="form-group">
            <label class="form-label">Additional Doctor Clinical Notes</label>
            <textarea id="record-notes" class="form-input" style="padding-left: 16px; min-height: 70px;" placeholder="e.g. Patient advised to floss regularly. Schedule crown followup in 2 weeks...">${Dentiva.state.forms.addRecord.notes}</textarea>
          </div>

          <div class="form-group">
            <label class="form-label">Attach Lab Reports / Dental X-Rays</label>
            <input type="file" id="real-file-input" style="display: none;" accept="image/*,application/pdf">
            <div class="file-upload-zone" id="file-upload-zone-trigger">
              <i data-lucide="cloud-upload" class="upload-icon"></i>
              <p>Drag and drop or <span>Browse Files</span> to upload report</p>
              <p style="font-size: 0.7rem; color: var(--text-muted); margin-top: 4px;">Supported: PNG, JPG, PDF (stored securely in EMR)</p>
            </div>
            ${fileUploadedHtml}
          </div>

          <button type="submit" class="btn-primary" style="margin-top: 20px;">
            <i data-lucide="folder-plus"></i> Save to Electronic Health Record
          </button>
        </form>
      `;
    } else if (Dentiva.state.activeModal === 'write-blog') {
      title = 'Compose Dental Health Article';
      body = `
        <form id="write-blog-form">
          <div class="form-group">
            <label class="form-label">Article Title</label>
            <input type="text" id="blog-title" class="form-input" style="padding-left: 16px;" placeholder="e.g. Why Fluoride Prevents Cavities: The Chemistry" value="${Dentiva.state.forms.writeBlog.title}" required>
          </div>

          <div class="form-group">
            <label class="form-label">Brief Summary (SEO Meta description)</label>
            <input type="text" id="blog-summary" class="form-input" style="padding-left: 16px;" placeholder="A compelling 1-sentence synopsis of the article..." value="${Dentiva.state.forms.writeBlog.summary}" required>
          </div>

          <div class="form-group">
            <label class="form-label">Article Content (HTML supported)</label>
            <textarea id="blog-content" class="form-input" style="padding-left: 16px; min-height: 200px; line-height: 1.6;" placeholder="Type article content here. Use paragraphs and HTML tags for styling..." required>${Dentiva.state.forms.writeBlog.content}</textarea>
          </div>

          <button type="submit" class="btn-primary" style="margin-top: 15px;">
            <i data-lucide="globe"></i> Publish Article Globally
          </button>
        </form>
      `;
    } else if (Dentiva.state.activeModal === 'view-blog') {
      const blogs = Dentiva.db.get('blogs');
      const blog = blogs.find(b => b.id === Dentiva.state.selectedBlogId);
      if (blog) {
        title = blog.title;
        body = `
          <div style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 20px; font-weight:600;">
            Published by ${blog.authorName} (${blog.authorRole}) &bull; ${blog.date} &bull; ${blog.readTime}
          </div>
          <div style="line-height: 1.7; font-size: 0.95rem; color: var(--text-main);">
            ${blog.content}
          </div>
        `;
      }
    } else if (Dentiva.state.activeModal === 'calendar-day-details') {
      const dateStr = Dentiva.state.calendarSelectedDay;
      const appointments = Dentiva.db.get('appointments');
      const dayApts = appointments.filter(a => a.dateTime.startsWith(dateStr));
      
      title = `Appointments for ${new Date(dateStr).toLocaleDateString([], { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}`;
      
      const aptsHtml = dayApts.length === 0 
        ? `<div style="text-align: center; color: var(--text-muted); padding: 20px;">No appointments scheduled on this date.</div>`
        : dayApts.map(apt => `
            <div style="background: var(--bg-app); border:1px solid var(--border); padding: 16px; border-radius: var(--radius-md); margin-bottom: 12px; display: flex; justify-content: space-between; align-items: center;">
              <div>
                <strong style="display: block; font-size: 1rem;">${apt.patientName}</strong>
                <span style="font-size: 0.8rem; color: var(--text-muted); font-weight:600;">Time: ${apt.dateTime.split('T')[1]} &bull; Phone: ${apt.patientPhone || 'N/A'}</span>
                <p style="margin-top: 6px; font-size: 0.85rem;"><strong>Reason:</strong> ${apt.reason}</p>
                ${apt.notes ? `<p style="font-size: 0.8rem; font-style: italic; color: var(--text-muted);">"${apt.notes}"</p>` : ''}
              </div>
              <div>
                <span class="badge ${apt.status}">${apt.status}</span>
              </div>
            </div>
          `).join('');

      body = `<div style="max-height: 400px; overflow-y: auto;">${aptsHtml}</div>`;
    }

    return `
      <div class="modal-overlay active">
        <div class="modal-card">
          <div class="modal-header">
            <h3 class="modal-title">${title}</h3>
            <button class="modal-close-btn" data-close-modal>
              <i data-lucide="x"></i>
            </button>
          </div>
          <div class="modal-body">
            ${body}
          </div>
        </div>
      </div>
    `;
  },

  // Auth Screen Template (Split layout)
  auth: () => {
    return `
      <div class="auth-wrapper">
        <div class="auth-banner">
          <div class="logo-header" style="color: white;">
            <div class="logo-icon" style="background: white; color: var(--primary);">
              <i data-lucide="shield-check"></i>
            </div>
            <div class="logo-text" style="background: none; -webkit-text-fill-color: initial; color: white;">Dentiva</div>
          </div>
          <div class="auth-banner-content">
            <h1>Advanced Clinic Portal Architecture</h1>
            <p>Access your electronic medical charts, review pending consultations, download signed digital prescriptions, and browse advanced dental health intelligence articles.</p>
          </div>
          <div style="font-size: 0.85rem; opacity: 0.8; font-weight: 600;">
            Secure Medical Portal &bull; HIPAA Compliant SSL Environment &bull; Designed By Subhajit
          </div>
        </div>

        <div class="auth-form-side">
          <!-- 1. LOGIN CARD -->
          <div class="auth-form-card" id="login-card-wrapper">
            <div class="logo-header">
              <div class="logo-icon">
                <i data-lucide="shield-check"></i>
              </div>
              <div class="logo-text">DENTIVA CLINIC</div>
            </div>
            <h2 class="auth-title">Welcome Back</h2>
            <p class="auth-subtitle">Please enter your secure credentials to load EMR records.</p>
            
            <form id="login-form">
              <div class="form-group">
                <label class="form-label" for="auth-email">Clinical Email</label>
                <div class="form-input-wrapper">
                  <i data-lucide="mail" class="form-icon"></i>
                  <input type="email" id="auth-email" class="form-input" placeholder="e.g., doctor@dentiva.com" required>
                </div>
              </div>

              <div class="form-group">
                <label class="form-label" for="auth-password">Security Password</label>
                <div class="form-input-wrapper">
                  <i data-lucide="lock" class="form-icon"></i>
                  <input type="password" id="auth-password" class="form-input" placeholder="••••••••" required>
                </div>
              </div>

              <button type="submit" class="btn-primary">
                <i data-lucide="unlock"></i> Sign In to Dashboard
              </button>
            </form>

            <div class="auth-footer">
              Don't have an account? <a href="#" id="toggle-to-signup">Request access</a>
            </div>

            <!-- Quick Access Credentials for testing -->
            <div class="quick-creds">
              <div class="quick-creds-title">
                <i data-lucide="bolt" style="width: 14px; height:14px;"></i> Sandbox Quick Credentials
              </div>
              <div class="quick-creds-grid" style="display: flex; flex-direction: column; gap: 8px;">
                <button class="quick-btn" id="quick-login-doctor" style="display: flex; flex-direction: row; justify-content: space-between; align-items: center; width: 100%;">
                  <span class="quick-role">Dr. Labanya (Doctor)</span>
                  <span class="quick-email">doctor@dentiva.com</span>
                </button>
                <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px;">
                  <button class="quick-btn" id="quick-login-subhajit" style="text-align: center;">
                    <span class="quick-role">Subhajit</span>
                    <span class="quick-email" style="font-size: 0.65rem;">subhajit@...</span>
                  </button>
                  <button class="quick-btn" id="quick-login-mark" style="text-align: center;">
                    <span class="quick-role">Mark</span>
                    <span class="quick-email" style="font-size: 0.65rem;">mark@...</span>
                  </button>
                  <button class="quick-btn" id="quick-login-souvik" style="text-align: center;">
                    <span class="quick-role">Souvik</span>
                    <span class="quick-email" style="font-size: 0.65rem;">souvik@...</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- 2. SIGNUP CARD (Hidden by default) -->
          <div class="auth-form-card" id="signup-card-wrapper" style="display: none;">
            <div class="logo-header">
              <div class="logo-icon">
                <i data-lucide="shield-check"></i>
              </div>
              <div class="logo-text">DENTIVA</div>
            </div>
            <h2 class="auth-title" id="auth-action-label">Patient Portal Registration</h2>
            <p class="auth-subtitle">Fill in information below to initialize clinic credentials.</p>

            <div class="tab-switch">
              <div class="tab-btn active" data-role="patient">Patient Role</div>
              <div class="tab-btn" data-role="doctor">Doctor Role</div>
            </div>
            
            <form id="signup-form" data-role="patient">
              <div class="form-group">
                <label class="form-label" for="signup-name">Full Name</label>
                <div class="form-input-wrapper">
                  <i data-lucide="user" class="form-icon"></i>
                  <input type="text" id="signup-name" class="form-input" placeholder="John Doe" required>
                </div>
              </div>

              <div class="form-group">
                <label class="form-label" for="signup-email">Secure Email</label>
                <div class="form-input-wrapper">
                  <i data-lucide="mail" class="form-icon"></i>
                  <input type="email" id="signup-email" class="form-input" placeholder="e.g. john@patient.com" required>
                </div>
              </div>

              <div class="form-group">
                <label class="form-label" for="signup-phone">Contact Phone</label>
                <div class="form-input-wrapper">
                  <i data-lucide="phone" class="form-icon"></i>
                  <input type="tel" id="signup-phone" class="form-input" placeholder="+1 (555) 012-3456" required>
                </div>
              </div>

              <div class="form-group">
                <label class="form-label" for="signup-password">Portal Password</label>
                <div class="form-input-wrapper">
                  <i data-lucide="lock" class="form-icon"></i>
                  <input type="password" id="signup-password" class="form-input" placeholder="••••••••" required>
                </div>
              </div>

              <button type="submit" class="btn-primary">
                <i data-lucide="check"></i> Create Secure Account
              </button>
            </form>

            <div class="auth-footer">
              Already have an account? <a href="#" id="toggle-to-login">Log In instead</a>
            </div>
          </div>

        </div>
      </div>
    `;
  },

  // Patient Dashboard Frame & Tabs
  patientDashboard: () => {
    const user = Dentiva.state.user;
    const tab = Dentiva.state.currentTab;

    let tabBodyHtml = '';

    if (tab === 'overview') {
      const appointments = Dentiva.db.get('appointments').filter(a => a.patientId === user.id);
      const upcoming = appointments.find(a => a.status === 'approved' && new Date(a.dateTime) >= new Date());
      const records = Dentiva.db.get('records').filter(r => r.patientId === user.id);
      const latestRecord = records[records.length - 1];

      // Quick summary widgets
      const bookingWidget = upcoming 
        ? `
          <div class="stat-icon-wrapper success"><i data-lucide="calendar"></i></div>
          <div class="stat-info">
            <span class="stat-val" style="font-size: 1.15rem;">${new Date(upcoming.dateTime).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
            <span class="stat-lbl">${upcoming.reason} (Approved)</span>
          </div>
        `
        : `
          <div class="stat-icon-wrapper primary"><i data-lucide="calendar"></i></div>
          <div class="stat-info">
            <span class="stat-val" style="font-size: 1.1rem; color: var(--text-muted);">None Scheduled</span>
            <span class="stat-lbl">No upcoming consultations</span>
          </div>
        `;

      const healthWidget = latestRecord
        ? `
          <div class="stat-icon-wrapper secondary"><i data-lucide="activity"></i></div>
          <div class="stat-info">
            <span class="stat-val" style="font-size: 1.15rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 180px;">${latestRecord.diagnosis}</span>
            <span class="stat-lbl">Last diagnosed &bull; ${latestRecord.date}</span>
          </div>
        `
        : `
          <div class="stat-icon-wrapper secondary"><i data-lucide="activity"></i></div>
          <div class="stat-info">
            <span class="stat-val" style="font-size: 1.1rem; color: var(--text-muted);">No Records Yet</span>
            <span class="stat-lbl">EMR charts clean</span>
          </div>
        `;

      // Blog article teaser
      const latestBlogs = Dentiva.db.get('blogs').slice(0, 2);
      const blogTeaserHtml = latestBlogs.map(b => `
        <div class="blog-card" data-blog-id="${b.id}" style="cursor: pointer; flex-direction:row; height: 110px; gap: 15px; margin-bottom: 12px; box-shadow:none; border: 1px solid var(--border); padding: 12px; border-radius: var(--radius-sm);">
          <div style="width: 80px; height: 86px; border-radius:4px; flex-shrink: 0; background: linear-gradient(135deg, var(--primary-light), var(--secondary-light)); display:flex; align-items:center; justify-content:center; color: var(--primary);">
            <i data-lucide="file-text"></i>
          </div>
          <div style="display:flex; flex-direction:column; justify-content:center; overflow:hidden;">
            <span style="font-size: 0.75rem; color: var(--text-muted); font-weight:600;">${b.date}</span>
            <h4 style="font-size: 0.95rem; line-height: 1.3; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${b.title}</h4>
            <p style="font-size: 0.8rem; color: var(--text-muted); text-overflow:ellipsis; white-space:nowrap; overflow:hidden; margin-top:2px;">${b.summary}</p>
          </div>
        </div>
      `).join('');

      tabBodyHtml = `
        <div class="page-header">
          <div class="page-title-group">
            <h2>Welcome Back, ${user.name}</h2>
            <p>Secure HIPAA Client Hub &bull; Last clinic visit sync was today at 08:00 AM</p>
          </div>
          <button class="btn-primary" id="btn-open-book-modal">
            <i data-lucide="plus-circle"></i> Book New Consultation
          </button>
        </div>

        <div class="stats-grid">
          <div class="stat-card">${bookingWidget}</div>
          <div class="stat-card">${healthWidget}</div>
          <div class="stat-card">
            <div class="stat-icon-wrapper success"><i data-lucide="shield-check"></i></div>
            <div class="stat-info">
              <span class="stat-val" style="font-size: 1.15rem;">Active</span>
              <span class="stat-lbl">Portal Credentials Secure</span>
            </div>
          </div>
        </div>

        <div class="content-grid">
          <!-- Left side: Appointments & Brief History -->
          <div style="display:flex; flex-direction:column; gap: 30px;">
            <div class="card">
              <div class="card-header">
                <h3 class="card-title">Recent Clinic Bookings</h3>
                <button class="btn-secondary" style="padding: 6px 12px; font-size:0.75rem;" data-tab="appointments">View All</button>
              </div>
              <div class="card-body" style="padding:0;">
                <div class="table-wrapper">
                  <table class="custom-table">
                    <thead>
                      <tr>
                        <th>Date & Time</th>
                        <th>Clinic Doctor</th>
                        <th>Reason for Visit</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${appointments.length === 0 
                        ? `<tr><td colspan="4" style="text-align: center; color: var(--text-muted); padding: 30px;">No appointments requested yet. Book one today!</td></tr>`
                        : appointments.slice(0, 3).map(a => `
                            <tr>
                              <td><strong>${a.dateTime.replace('T', ' ')}</strong></td>
                              <td>${a.doctorName}</td>
                              <td>${a.reason}</td>
                              <td><span class="badge ${a.status}">${a.status}</span></td>
                            </tr>
                          `).join('')}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            
            <div class="card">
              <div class="card-header">
                <h3 class="card-title">Latest Medical Diagnosis</h3>
                <button class="btn-secondary" style="padding: 6px 12px; font-size:0.75rem;" data-tab="records">Browse Timeline</button>
              </div>
              <div class="card-body">
                ${latestRecord 
                  ? `
                    <div style="display:flex; justify-content:space-between; margin-bottom:12px;">
                      <span style="font-size: 0.8rem; font-weight:700; color:var(--primary);">${latestRecord.date} &bull; Clinical Record</span>
                      <span style="font-size: 0.8rem; color:var(--text-muted); font-weight:600;">Dr: ${latestRecord.doctorName}</span>
                    </div>
                    <h3 style="font-size:1.2rem; margin-bottom: 8px;">${latestRecord.diagnosis}</h3>
                    <p style="font-size:0.9rem; color: var(--text-muted); margin-bottom: 16px;"><strong>Treatment:</strong> ${latestRecord.treatment}</p>
                    <div class="timeline-rx-box">
                      <div class="timeline-rx-label">Active Prescription</div>
                      <div class="timeline-rx-content" style="white-space: pre-line;">${latestRecord.prescription}</div>
                    </div>
                    <button class="btn-secondary" data-print-prescription-id="${latestRecord.id}">
                      <i data-lucide="printer"></i> Print / Download Prescription (PDF)
                    </button>
                  `
                  : `<div style="text-align:center; color:var(--text-muted); padding: 20px;">No diagnoses recorded in your portal EMR timeline yet.</div>`}
              </div>
            </div>
          </div>

          <!-- Right side: Quick Blogs Teaser -->
          <div class="card" style="height: fit-content;">
            <div class="card-header">
              <h3 class="card-title">Recent Dental Articles</h3>
              <button class="btn-secondary" style="padding: 6px 12px; font-size:0.75rem;" data-tab="blogs">Read Blogs</button>
            </div>
            <div class="card-body">
              ${blogTeaserHtml}
            </div>
          </div>
        </div>
      `;
    } else if (tab === 'appointments') {
      const appointments = Dentiva.db.get('appointments').filter(a => a.patientId === user.id);
      tabBodyHtml = `
        <div class="page-header">
          <div class="page-title-group">
            <h2>My Consultations</h2>
            <p>Track history and real-time status of your clinic bookings.</p>
          </div>
          <button class="btn-primary" id="btn-open-book-modal">
            <i data-lucide="plus-circle"></i> Book New Consultation
          </button>
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Your Appointments Calendar Entries</h3>
          </div>
          <div class="card-body" style="padding: 0;">
            <div class="table-wrapper">
              <table class="custom-table">
                <thead>
                  <tr>
                    <th>Date & Time</th>
                    <th>Clinic Doctor</th>
                    <th>Reason / Service</th>
                    <th>Patient Notes</th>
                    <th>Status Badge</th>
                  </tr>
                </thead>
                <tbody>
                  ${appointments.length === 0 
                    ? `<tr><td colspan="5" style="text-align: center; color: var(--text-muted); padding: 40px;">No appointments booked. Click "Book New Consultation" to reserve a slot.</td></tr>`
                    : appointments.map(a => `
                        <tr>
                          <td><strong>${a.dateTime.replace('T', ' ')}</strong></td>
                          <td>${a.doctorName}</td>
                          <td>${a.reason}</td>
                          <td style="color: var(--text-muted); font-size:0.85rem; font-style:italic; max-width: 250px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${a.notes || ''}">
                            "${a.notes || 'None'}"
                          </td>
                          <td><span class="badge ${a.status}">${a.status}</span></td>
                        </tr>
                      `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;
    } else if (tab === 'records') {
      const records = Dentiva.db.get('records').filter(r => r.patientId === user.id);
      
      const timelineHtml = records.length === 0
        ? `<div style="text-align: center; color: var(--text-muted); padding: 40px; background:var(--bg-surface); border:1px solid var(--border); border-radius:var(--radius-md);">Your patient electronic medical record is clean. No visits logged yet.</div>`
        : `<div class="timeline">
            ${records.map(rec => {
              const attachHtml = rec.attachments && rec.attachments.length > 0 
                ? `<div class="timeline-attachments">
                    ${rec.attachments.map(att => `
                      <a href="${att.dataUrl}" target="_blank" class="attachment-badge" title="View attached image">
                        <i data-lucide="image" style="width:14px; height:14px;"></i>
                        <span>${att.name}</span>
                      </a>
                    `).join('')}
                   </div>`
                : '';

              return `
                <div class="timeline-item">
                  <div class="timeline-marker"></div>
                  <div class="timeline-content-card">
                    <div class="timeline-header">
                      <span class="timeline-date"><i data-lucide="calendar" style="width:12px; height:12px; vertical-align:middle; margin-right:4px;"></i>${rec.date}</span>
                      <span class="timeline-dr"><i data-lucide="user" style="width:12px; height:12px; vertical-align:middle; margin-right:4px;"></i>Prescribed by: ${rec.doctorName}</span>
                    </div>
                    <h4 class="timeline-diag">${rec.diagnosis}</h4>
                    <p class="timeline-treatment"><strong>Treatment Administered:</strong> ${rec.treatment}</p>
                    
                    <div class="timeline-rx-box">
                      <div class="timeline-rx-label">Clinical Prescription (Rx)</div>
                      <div class="timeline-rx-content" style="white-space: pre-line;">${rec.prescription}</div>
                    </div>
                    
                    ${rec.notes ? `<p class="timeline-notes"><strong>Doctor Instructions:</strong> ${rec.notes}</p>` : ''}
                    ${attachHtml}
                    
                    <button class="btn-secondary" style="margin-top: 15px;" data-print-prescription-id="${rec.id}">
                      <i data-lucide="printer"></i> Download PDF / Print Prescription
                    </button>
                  </div>
                </div>
              `;
            }).join('')}
           </div>`;

      tabBodyHtml = `
        <div class="page-header">
          <div class="page-title-group">
            <h2>Electronic Medical Record (EMR)</h2>
            <p>Access diagnoses, treatments, prescriptions, and official medical files.</p>
          </div>
        </div>
        ${timelineHtml}
      `;
    } else if (tab === 'blogs') {
      const blogs = Dentiva.db.get('blogs');
      tabBodyHtml = `
        <div class="page-header">
          <div class="page-title-group">
            <h2>Dental Health & Science Intelligence</h2>
            <p>Professional health tips and articles published by Dentiva clinic doctors.</p>
          </div>
        </div>

        <div class="blog-grid">
          ${blogs.length === 0
            ? `<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 40px; background:var(--bg-surface); border:1px solid var(--border); border-radius:var(--radius-md);">No articles published yet.</div>`
            : blogs.map(b => `
                <div class="blog-card" data-blog-id="${b.id}" style="cursor: pointer;">
                  <div>
                    <div class="blog-image">
                      <i data-lucide="shield-check" style="width: 48px; height: 48px; opacity:0.3;"></i>
                      <span class="blog-badge">Oral Science</span>
                    </div>
                    <div class="blog-card-body">
                      <span class="blog-date-time">${b.date} &bull; ${b.readTime}</span>
                      <h3 class="blog-card-title">${b.title}</h3>
                      <p class="blog-card-summary">${b.summary}</p>
                    </div>
                  </div>
                  <div class="blog-card-footer">
                    <div class="blog-author">
                      <div class="blog-author-avatar">SE</div>
                      <span class="blog-author-name">${b.authorName}</span>
                    </div>
                    <span style="font-size: 0.8rem; font-weight: 700; color: var(--primary); display:flex; align-items:center; gap:4px;">
                      Read Article <i data-lucide="chevron-right" style="width: 14px;"></i>
                    </span>
                  </div>
                </div>
              `).join('')}
        </div>
      `;
    }

    return `
      <div class="dashboard-container">
        ${Dentiva.templates.sidebar(tab, 'patient')}
        <div class="main-content">
          ${Dentiva.templates.navbar()}
          <main class="dashboard-content">
            ${tabBodyHtml}
          </main>
        </div>
        ${Dentiva.templates.modalContainer()}
      </div>
    `;
  },

  // Doctor Dashboard Frame & Tabs
  doctorDashboard: () => {
    const user = Dentiva.state.user;
    const tab = Dentiva.state.currentTab;

    let tabBodyHtml = '';

    if (tab === 'overview') {
      const appointments = Dentiva.db.get('appointments');
      const pending = appointments.filter(a => a.status === 'pending');
      const patients = Dentiva.db.get('users').filter(u => u.role === 'patient');
      const blogs = Dentiva.db.get('blogs');

      tabBodyHtml = `
        <div class="page-header">
          <div class="page-title-group">
            <h2>Welcome, ${user.name}</h2>
            <p>Orthodontist Dashboard &bull; Clinical environment active</p>
          </div>
          <div style="display:flex; gap:12px;">
            <button class="btn-secondary" id="btn-open-blog-modal">
              <i data-lucide="file-text"></i> Write Article
            </button>
          </div>
        </div>

        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon-wrapper primary"><i data-lucide="calendar"></i></div>
            <div class="stat-info">
              <span class="stat-val">${appointments.filter(a => a.status === 'approved').length}</span>
              <span class="stat-lbl">Approved Bookings</span>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon-wrapper warning"><i data-lucide="activity"></i></div>
            <div class="stat-info">
              <span class="stat-val">${pending.length}</span>
              <span class="stat-lbl">Pending Review</span>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon-wrapper success"><i data-lucide="users"></i></div>
            <div class="stat-info">
              <span class="stat-val">${patients.length}</span>
              <span class="stat-lbl">Total Clinic Patients</span>
            </div>
          </div>
        </div>

        <div class="content-grid">
          <!-- Pending Actions column -->
          <div class="card">
            <div class="card-header">
              <h3 class="card-title">Pending Consultation Requests</h3>
              <button class="btn-secondary" style="padding: 6px 12px; font-size:0.75rem;" data-tab="appointments">Manage</button>
            </div>
            <div class="card-body" style="padding: 0;">
              <div class="table-wrapper">
                <table class="custom-table">
                  <thead>
                    <tr>
                      <th>Patient Name</th>
                      <th>Date / Time Slot</th>
                      <th>Symptom Reason</th>
                      <th style="text-align: right;">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${pending.length === 0
                      ? `<tr><td colspan="4" style="text-align: center; color: var(--text-muted); padding: 30px;">All caught up! No pending appointment requests.</td></tr>`
                      : pending.slice(0, 3).map(a => `
                          <tr>
                            <td><strong>${a.patientName}</strong></td>
                            <td>${a.dateTime.replace('T', ' ')}</td>
                            <td>${a.reason}</td>
                            <td style="text-align: right;">
                              <div class="btn-icon-actions" style="justify-content: flex-end;">
                                <button class="btn-action-round success" data-approve-apt="${a.id}" title="Approve Request">
                                  <i data-lucide="check" style="width:16px;"></i>
                                </button>
                                <button class="btn-action-round danger" data-reject-apt="${a.id}" title="Reject Request">
                                  <i data-lucide="x" style="width:16px;"></i>
                                </button>
                              </div>
                            </td>
                          </tr>
                        `).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <!-- Quick statistics side widget -->
          <div class="card" style="height: fit-content;">
            <div class="card-header">
              <h3 class="card-title">Latest Articles</h3>
              <button class="btn-secondary" style="padding: 6px 12px; font-size:0.75rem;" data-tab="blogs">Publish Section</button>
            </div>
            <div class="card-body">
              ${blogs.slice(0, 2).map(b => `
                <div style="border-bottom: 1px solid var(--border); padding-bottom:12px; margin-bottom:12px;">
                  <span style="font-size:0.75rem; color:var(--text-muted); font-weight:600;">${b.date}</span>
                  <h4 style="font-size:0.95rem; line-height: 1.3;">${b.title}</h4>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    } else if (tab === 'appointments') {
      const appointments = Dentiva.db.get('appointments');
      
      tabBodyHtml = `
        <div class="page-header">
          <div class="page-title-group">
            <h2>Appointments Manager</h2>
            <p>Review patient booking calendars and change booking statuses.</p>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Master Clinic Consultation Schedule</h3>
          </div>
          <div class="card-body" style="padding: 0;">
            <div class="table-wrapper">
              <table class="custom-table">
                <thead>
                  <tr>
                    <th>Patient</th>
                    <th>Date & Time Slot</th>
                    <th>Service Reason</th>
                    <th>Status Badge</th>
                    <th style="text-align: right;">Approval Action</th>
                  </tr>
                </thead>
                <tbody>
                  ${appointments.length === 0
                    ? `<tr><td colspan="5" style="text-align: center; color: var(--text-muted); padding: 40px;">No appointments in database.</td></tr>`
                    : appointments.map(a => {
                        let actionHtml = '';
                        if (a.status === 'pending') {
                          actionHtml = `
                            <div class="btn-icon-actions" style="justify-content: flex-end;">
                              <button class="btn-secondary" style="padding: 6px 12px; background:var(--success-light); color:var(--success); border-color:transparent;" data-approve-apt="${a.id}">Approve</button>
                              <button class="btn-secondary" style="padding: 6px 12px; background:var(--danger-light); color:var(--danger); border-color:transparent;" data-reject-apt="${a.id}">Reject</button>
                            </div>
                          `;
                        } else {
                          actionHtml = `<span style="font-size:0.8rem; color:var(--text-muted); font-style:italic;">No action required</span>`;
                        }

                        return `
                          <tr>
                            <td>
                              <div style="display:flex; flex-direction:column;">
                                <strong>${a.patientName}</strong>
                                <span style="font-size:0.75rem; color:var(--text-muted);">${a.patientPhone || ''}</span>
                              </div>
                            </td>
                            <td><strong>${a.dateTime.replace('T', ' ')}</strong></td>
                            <td>${a.reason}</td>
                            <td><span class="badge ${a.status}">${a.status}</span></td>
                            <td style="text-align: right;">${actionHtml}</td>
                          </tr>
                        `;
                      }).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;
    } else if (tab === 'patients') {
      if (Dentiva.state.selectedPatientId) {
        // RENDER DETAILED PATIENT EMR (Clinical Medical Chart!)
        const patient = Dentiva.db.get('users').find(u => u.id === Dentiva.state.selectedPatientId);
        const records = Dentiva.db.get('records').filter(r => r.patientId === Dentiva.state.selectedPatientId);

        const recordTimelineHtml = records.length === 0
          ? `<div style="text-align: center; color: var(--text-muted); padding: 40px; background:var(--bg-surface); border:1px solid var(--border); border-radius:var(--radius-md);">Electronic Health Record is currently empty. Click "Publish Clinical Record" to add historical medical files.</div>`
          : `<div class="timeline">
              ${records.map(rec => {
                const attachHtml = rec.attachments && rec.attachments.length > 0 
                  ? `<div class="timeline-attachments">
                      ${rec.attachments.map(att => `
                        <a href="${att.dataUrl}" target="_blank" class="attachment-badge" title="View attached image">
                          <i data-lucide="image" style="width:14px; height:14px;"></i>
                          <span>${att.name}</span>
                        </a>
                      `).join('')}
                     </div>`
                  : '';

                return `
                  <div class="timeline-item">
                    <div class="timeline-marker"></div>
                    <div class="timeline-content-card">
                      <div class="timeline-header">
                        <span class="timeline-date"><i data-lucide="calendar" style="width:12px; height:12px; vertical-align:middle; margin-right:4px;"></i>${rec.date}</span>
                        <span class="timeline-dr">Dr. Evans DDS</span>
                      </div>
                      <h4 class="timeline-diag">${rec.diagnosis}</h4>
                      <p class="timeline-treatment"><strong>Treatment rendered:</strong> ${rec.treatment}</p>
                      <div class="timeline-rx-box">
                        <div class="timeline-rx-label">Prescription (Rx)</div>
                        <div class="timeline-rx-content" style="white-space: pre-line;">${rec.prescription}</div>
                      </div>
                      ${rec.notes ? `<p class="timeline-notes"><strong>Doctor Instructions:</strong> ${rec.notes}</p>` : ''}
                      ${attachHtml}
                      <button class="btn-secondary" style="margin-top: 15px;" data-print-prescription-id="${rec.id}">
                        <i data-lucide="printer"></i> Download PDF
                      </button>
                    </div>
                  </div>
                `;
              }).join('')}
             </div>`;

        tabBodyHtml = `
          <div class="page-header">
            <button class="btn-secondary" id="btn-back-patients">
              <i data-lucide="arrow-left"></i> Back to Patient Directory
            </button>
            <button class="btn-primary" id="btn-open-record-modal">
              <i data-lucide="folder-plus"></i> Add EMR Chart Entry
            </button>
          </div>

          <div class="card" style="margin-bottom: 30px;">
            <div class="card-header" style="background:var(--primary-light);">
              <h3 class="card-title" style="color:var(--primary); font-weight:800;">ELECTRONIC MEDICAL RECORD: ${patient ? patient.name : 'Patient EMR'}</h3>
            </div>
            <div class="card-body">
              <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap:20px; font-size:0.9rem; border-bottom:1px solid var(--border); padding-bottom:20px; margin-bottom:20px;">
                <div><span style="color:var(--text-muted); font-weight:600;">Date of Birth:</span> <strong>${patient ? patient.dob : 'N/A'}</strong></div>
                <div><span style="color:var(--text-muted); font-weight:600;">Gender:</span> <strong>${patient ? patient.gender : 'N/A'}</strong></div>
                <div><span style="color:var(--text-muted); font-weight:600;">Contact Phone:</span> <strong>${patient ? patient.phone : 'N/A'}</strong></div>
                <div><span style="color:var(--text-muted); font-weight:600;">Secure Email:</span> <strong>${patient ? patient.email : 'N/A'}</strong></div>
              </div>
              
              <h3 style="font-size:1.15rem; margin-bottom: 20px; font-weight:700;"><i data-lucide="activity" style="vertical-align:middle; margin-right:6px; color:var(--primary);"></i>Clinical Historical Timeline</h3>
              ${recordTimelineHtml}
            </div>
          </div>
        `;
      } else {
        // RENDER STANDARD DIRECTORY LIST
        const patients = Dentiva.db.get('users').filter(u => u.role === 'patient');

        tabBodyHtml = `
          <div class="page-header">
            <div class="page-title-group">
              <h2>Patient Database</h2>
              <p>Search clinic health charts, review histories, and manage prescriptions.</p>
            </div>
          </div>

          <div class="search-filter-bar">
            <div class="search-input-wrapper">
              <i data-lucide="search" class="search-icon"></i>
              <input type="text" id="patient-search-input" class="form-input" placeholder="Search patients by name, email, or telephone...">
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="card-title">Electronic Health Chart Directory</h3>
            </div>
            <div class="card-body" style="padding: 0;">
              <div class="table-wrapper">
                <table class="custom-table">
                  <thead>
                    <tr>
                      <th>Patient Full Name</th>
                      <th>Date of Birth</th>
                      <th>Gender</th>
                      <th>Contact Phone</th>
                      <th>Portal Email</th>
                    </tr>
                  </thead>
                  <tbody id="patients-table-body">
                    ${patients.length === 0
                      ? `<tr><td colspan="5" style="text-align: center; color: var(--text-muted); padding: 30px;">No patients signed up in clinic system yet.</td></tr>`
                      : patients.map(pat => `
                          <tr data-patient-id="${pat.id}" style="cursor: pointer;">
                            <td>
                              <div style="display: flex; align-items: center; gap: 10px;">
                                <div class="user-avatar" style="width: 32px; height: 32px; font-size: 0.85rem;">${pat.avatar}</div>
                                <strong>${pat.name}</strong>
                              </div>
                            </td>
                            <td>${pat.dob}</td>
                            <td>${pat.gender}</td>
                            <td>${pat.phone}</td>
                            <td>${pat.email}</td>
                          </tr>
                        `).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        `;
      }
    } else if (tab === 'blogs') {
      const blogs = Dentiva.db.get('blogs');
      tabBodyHtml = `
        <div class="page-header">
          <div class="page-title-group">
            <h2>Dental Article Composer</h2>
            <p>Publish clinical articles, tips, and science updates to all patient portal grids.</p>
          </div>
          <button class="btn-primary" id="btn-open-blog-modal">
            <i data-lucide="plus-circle"></i> Compose New Article
          </button>
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Active Health Science Feed</h3>
          </div>
          <div class="card-body" style="padding: 0;">
            <div class="table-wrapper">
              <table class="custom-table">
                <thead>
                  <tr>
                    <th>Publish Date</th>
                    <th>Article Title</th>
                    <th>Brief Summary Teaser</th>
                    <th>Length</th>
                    <th>Author</th>
                  </tr>
                </thead>
                <tbody>
                  ${blogs.length === 0
                    ? `<tr><td colspan="5" style="text-align: center; color: var(--text-muted); padding: 30px;">No articles published yet. Compose one!</td></tr>`
                    : blogs.map(b => `
                        <tr data-blog-id="${b.id}" style="cursor: pointer;">
                          <td><strong>${b.date}</strong></td>
                          <td><strong>${b.title}</strong></td>
                          <td>${b.summary}</td>
                          <td>${b.readTime}</td>
                          <td>${b.authorName}</td>
                        </tr>
                      `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;
    } else if (tab === 'calendar') {
      // MASTER CLINIC CALENDAR COMPONENT
      if (!Dentiva.state.calendarDate) Dentiva.state.calendarDate = new Date();
      const calDate = Dentiva.state.calendarDate;
      const month = calDate.getMonth();
      const year = calDate.getFullYear();

      // Month name
      const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
      
      // Get first day of month
      const firstDay = new Date(year, month, 1).getDay(); // 0 is Sunday, 1 is Monday...
      
      // Get number of days in month
      const daysInMonth = new Date(year, month + 1, 0).getDate();
      
      // Get days in previous month for padding
      const daysInPrevMonth = new Date(year, month, 0).getDate();

      // Build Calendar Grid HTML
      let gridCells = [];

      // 1. Padding from previous month
      for (let i = firstDay - 1; i >= 0; i--) {
        gridCells.push(`<div class="calendar-day-cell other-month"><span class="calendar-day-number">${daysInPrevMonth - i}</span></div>`);
      }

      // 2. Days in active viewed month
      const appointments = Dentiva.db.get('appointments');
      const today = new Date();

      for (let day = 1; day <= daysInMonth; day++) {
        const fullDateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        
        // Filter appointments on this day
        const dayApts = appointments.filter(a => a.dateTime.startsWith(fullDateStr));
        
        // Check if today
        const isToday = today.getDate() === day && today.getMonth() === month && today.getFullYear() === year;
        
        // Generate dots HTML
        const dotsHtml = dayApts.length > 0 
          ? `<div class="calendar-dots">
              ${dayApts.map(apt => `<div class="calendar-dot ${apt.status}" title="${apt.patientName}: ${apt.reason} (${apt.status})"></div>`).join('')}
             </div>`
          : '';

        gridCells.push(`
          <div class="calendar-day-cell ${isToday ? 'today' : ''}" data-date="${fullDateStr}">
            <span class="calendar-day-number">${day}</span>
            ${dotsHtml}
          </div>
        `);
      }

      // 3. Padding for next month
      const totalCells = gridCells.length;
      const remainingCells = 42 - totalCells; // Standard 6-row layout
      for (let i = 1; i <= remainingCells; i++) {
        gridCells.push(`<div class="calendar-day-cell other-month"><span class="calendar-day-number">${i}</span></div>`);
      }

      tabBodyHtml = `
        <div class="page-header">
          <div class="page-title-group">
            <h2>Clinic Consultation Calendar</h2>
            <p>Visual scheduling workspace. View date slots, pending loads, and approved visits.</p>
          </div>
        </div>

        <div class="calendar-component">
          <div class="calendar-header">
            <h3 class="calendar-month-year">${monthNames[month]} ${year}</h3>
            <div class="calendar-nav-btns">
              <button id="calendar-prev-month" class="calendar-nav-btn" title="Previous Month">
                <i data-lucide="chevron-left"></i>
              </button>
              <button id="calendar-next-month" class="calendar-nav-btn" title="Next Month">
                <i data-lucide="chevron-right"></i>
              </button>
            </div>
          </div>

          <div class="calendar-days-grid">
            <div class="calendar-day-header">Sun</div>
            <div class="calendar-day-header">Mon</div>
            <div class="calendar-day-header">Tue</div>
            <div class="calendar-day-header">Wed</div>
            <div class="calendar-day-header">Thu</div>
            <div class="calendar-day-header">Fri</div>
            <div class="calendar-day-header">Sat</div>
            
            ${gridCells.join('')}
          </div>
        </div>
      `;
    }

    return `
      <div class="dashboard-container">
        ${Dentiva.templates.sidebar(tab, 'doctor')}
        <div class="main-content">
          ${Dentiva.templates.navbar()}
          <main class="dashboard-content">
            ${tabBodyHtml}
          </main>
        </div>
        ${Dentiva.templates.modalContainer()}
      </div>
    `;
  }
};

// Initialize Application on window load
window.addEventListener('DOMContentLoaded', () => {
  Dentiva.db.init();
  Dentiva.render();
});
