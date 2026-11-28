# ReClass — Learning Without Limits

> **School may stop. Learning shouldn't.**

**Ctrl Alt Elite · DAIS HackED 2026 · UN Sustainable Development Goal 4: Quality Education**

ReClass is a browser-based learning and school-community platform built during HackED 2026 to reduce three barriers to education: **school disruption, language barriers, and reading or comprehension difficulties**. It brings school administration, classroom teaching, independent learning, communication, accessibility, and catch-up tools into one experience.

**Team:** Aadit Bansal · Aarav Gang · Atharva Sinha · Smayan Gupta  
**Source repository:** https://github.com/ctrlaltelitehacked-dais/ReClass  
**SDG:** https://sdgs.un.org/goals/goal4

---

## The challenge

- **Interrupted schooling:** Bad weather, emergencies and closures disrupt lessons and make it hard to catch up.
- **Language differences:** Students may understand ideas better in another language or through bilingual explanations.
- **Invisible learning barriers:** Some students need spoken material, larger text, more time or a simpler explanation without having to disclose a difficulty publicly.

Our goal is to help learning adapt to students' circumstances instead of requiring every student to learn in the same way.

## What we built

ReClass has separate experiences for **school administrators**, **teachers**, **students**, and visitors exploring the public learning library.

| Area | Main capabilities |
|---|---|
| School administration | Create a school, invite members with role-specific codes, approve users in bulk, manage school membership |
| Classrooms | Create classes, choose grade/subject/curriculum, manage rosters, publish lessons and announcements |
| Documents | Upload and download files; extract supported text from PDF, PowerPoint and Word formats |
| Assignments | Set tasks and deadlines, receive submissions, mark work, leave feedback, display grades/report cards |
| Communication | Class channels, direct/group messaging, search and replies, shared notes and external meeting links |
| Learning Library | **522** topic guides across **28** subject areas, with curriculum filters, examples, questions, answers and supplementary references |
| Language support | **11** selectable languages, supported lesson translation, bilingual reading and text-to-speech |
| Accessibility | Reading-size/spacing options, contrast and themes, type-to-speak, supported speech captions, visual Braille preview |
| Continuity | Study Ahead, Understanding Signals, Recovery Compass and Learning Continuity Passport |
| Offline | Download supported lesson text for reading without a connection |
| Organisation | Class calendars, deadlines, event scheduling and calendar export |

### Student-focused innovations

**Understanding Signals** lets students indicate when they need additional help, without publicly announcing a difficulty. **Recovery Compass** and the **Learning Continuity Passport** help organise missed material following school interruptions. **Study Ahead** encourages self-paced exploration. **Lesson Pack Studio** helps teachers prepare structured, more approachable learning resources; it uses rules and templates rather than a live generative-AI API.

### Learning Library

The library provides 522 supplementary learning guides covering STEM, languages, humanities and other school subjects, with pathways such as Cambridge/IGCSE, CBSE, ICSE/ISC, IB, Maharashtra, NIOS and general study. Topic coverage and grade mappings are **not claims of complete official syllabus coverage**. Guides may contain AI-assisted explanations, practice prompts, worked examples and model answers. The UI includes topic-related and curriculum-related **reference links**, but these are **not source-by-source verification of every sentence**.

### Accessibility limitations

- A **visual Braille preview** displays Braille symbols on a regular screen; it is **not tactile Braille** and does not substitute for a refreshable Braille display.
- Text-to-speech, speech recognition and camera/microphone functions depend on browser, device, language and permissions.
- Offline **downloads** work without internet after saving, but cloud messages, authentication, translation and synchronisation require connectivity.
- Individual WebRTC calls are network-dependent; **group video conferencing and breakout rooms are not implemented**.

---

## Technical architecture

```text
Student / Teacher / Administrator / Guest
                  |
       HTML + CSS + JavaScript
                  |
      +-----------+----------------+
      |           |                |
 Firebase Auth  Cloud Firestore   Local browser APIs
      |           |                |
 Identity      School/class data  Speech, files,
 and sign-in    and permissions    downloads, WebRTC
                  |
       Firestore Security Rules

Translation on request:
Browser -> Google Apps Script web app -> Google LanguageApp

Hosting: EdgeOne Pages  |  Source control: GitHub
```

The application is primarily implemented as a **single-page `index.html`** with embedded CSS, JavaScript and curriculum content. `firestore.rules` defines database authorisation. `Code.gs` is the Google Apps Script translation bridge. `TESTING.md` contains a testing checklist, not proof that every live service has passed testing.

### Technologies and services

| Technology/service | Use in ReClass | Disclosure / official link |
|---|---|---|
| HTML5, CSS3 and vanilla JavaScript | Site structure, interface, responsiveness and application logic | Browser-native web standards |
| **Firebase JS SDK 11.10.0** | Authentication and Cloud Firestore integration | https://firebase.google.com/docs/web |
| Firebase Authentication | User accounts and sign-in | https://firebase.google.com/docs/auth |
| Cloud Firestore | Schools, rosters, posts, assignments, grades, messages and shared data | https://firebase.google.com/docs/firestore |
| Firestore Security Rules | Restrict database operations to appropriate users/roles | https://firebase.google.com/docs/firestore/security/get-started |
| Google Apps Script | Hosts the translation bridge (`Code.gs`) | https://developers.google.com/apps-script |
| Google `LanguageApp` | Translates supported selected text | https://developers.google.com/apps-script/reference/language |
| Tencent EdgeOne Pages | Static website deployment | https://pages.edgeone.ai/ |
| GitHub | Public source code, version history and submission | https://github.com/ |
| Cloudinary | Logo/favicons and square-padding image transformations | https://cloudinary.com/ |
| Google STUN server | Helps establish WebRTC peer-to-peer connections (`stun.l.google.com:19302`) | https://webrtc.org/ |

### Third-party JavaScript libraries

The following are identifiable in the supplied website source:

| Library | Version | Purpose | Source / licence |
|---|---|---|---|
| **Mozilla PDF.js** | **4.10.38** | PDF text extraction; dynamically imported from jsDelivr | https://github.com/mozilla/pdf.js · Apache-2.0 |
| **JSZip** | **3.10.1** | Read ZIP-based `.pptx` and `.docx` document internals; bundled inside the HTML | https://github.com/Stuk/jszip · MIT or GPLv3 |
| **Pako** | Bundled dependency of JSZip | Compression/decompression support within JSZip | https://github.com/nodeca/pako · MIT |
| **Firebase JavaScript SDK** | **11.10.0** | Firebase app, authentication and Firestore modules, dynamically imported from Google's CDN | https://github.com/firebase/firebase-js-sdk · Apache-2.0 |

**Delivery/CDNs:** Firebase JS modules load from `www.gstatic.com`; PDF.js and its worker load from `cdn.jsdelivr.net`. JSZip is bundled directly in the HTML, with third-party licence notices retained. No React, Bootstrap or Tailwind dependency was identified in this implementation.

### Browser APIs (not third-party libraries)

- Web Speech APIs: supported text-to-speech and speech recognition.
- WebRTC / MediaDevices: individual audio/video call functionality.
- File, Blob, DOM and download capabilities: reading uploads and exporting material.
- Local storage: local preferences and supported browser-side state.

---

## How to run or deploy

### 1. Source files

```text
ReClass/
├── index.html       # Main website (add/restore before a static-host deployment)
├── Code.gs          # Google Apps Script translation endpoint
├── firestore.rules  # Firestore database access rules
├── README.md        # Project and attribution documentation
└── TESTING.md       # Testing checklist
```

> **Repository status note (29 Nov 2026):** The previous file named `index (9).html` was intentionally deleted. Before deploying, ensure the latest complete website is uploaded as **`index.html`** at the repository root. The README itself does not deploy the website.

### 2. Configure Firebase

1. Create or use the team's Firebase project and enable the required sign-in method in **Authentication**.
2. Create the **Cloud Firestore** database.
3. Ensure the frontend Firebase configuration points to that same project.
4. Review and publish the matching `firestore.rules` in the Firebase console. Merely committing the file to GitHub does **not** deploy security rules.
5. Test access using distinct administrator, teacher and student accounts; verify users cannot access another school's information.

### 3. Configure translation

1. Open `Code.gs` in Google Apps Script.
2. Deploy the script as a web app with the access settings appropriate for the prototype.
3. Update the frontend translation endpoint if the URL changes.
4. Test the exact frontend request and JSONP response format. The endpoint can be publicly invoked, so **do not send private student information**. Apps Script quotas apply.

### 4. Deploy frontend

Upload `index.html` to EdgeOne Pages or another HTTPS-capable static host, then verify signing in, classroom permissions, PDFs/PPTs/DOCXs, translations and downloads in the live deployment. Camera/microphone features typically require HTTPS and user permission.

### 5. Recommended demonstration flow

Register a school administrator, invite a teacher and students, approve membership, create a class, upload a lesson, assign work, demonstrate the student library and translation/accessibility tools, then show understanding signals and a downloaded lesson offline.

---

## Required disclosure: AI tools and contributions

**AI tool used: [OpenAI ChatGPT](https://chatgpt.com/).** AI was used extensively during this hackathon as a development and writing assistant. We disclose it because the submitted source includes AI-assisted code and educational content; the work should **not** be represented as entirely hand-coded or independently authored without AI.

| Task | How ChatGPT was used |
|---|---|
| Problem exploration | Brainstorming approaches to the three educational barriers and refining feature priorities |
| Product design | Proposing role-specific workflows, feature lists, navigation structures and accessible reading interactions |
| Coding | Generating, editing and integrating substantial HTML, CSS and JavaScript for the website |
| Firebase/App Script | Assisting with authentication/database integration patterns, Firestore rules and the translation bridge |
| Debugging and testing | Suggesting fixes, writing checks and analysing browser or syntax-test findings |
| Learning content | Assisting with explanations, worked examples, quizzes and educational guide structure |
| Documentation | Drafting README text, feature explanations, source-attribution notes and hackathon presentation material |
| Visual identity | AI-assisted logo generation was used during the project; the hosted favicon uses the team's selected image |

**Human contribution:** The Ctrl Alt Elite team selected the problem and final feature direction, directed iterations, assembled and submitted the prototype, configured services and reviewed the project's suitability for the challenge. AI suggestions and generated content still require human review and live testing. No custom-trained AI model or proprietary fine-tuning dataset is used by the website. The deployed Lesson Pack Studio is not a generative-AI service.

### Templates, datasets and other sources

- **Website starter template:** None identified in the submitted frontend; the site is a custom single-file HTML/CSS/JavaScript application, developed with AI assistance rather than copied from a named site template.
- **Structured training dataset:** None used for model training.
- **Learning content:** An original, AI-assisted compilation of topic guides stored in the frontend; not scraped or republished as official textbooks.
- **Third-party libraries:** PDF.js, JSZip (including Pako) and Firebase SDK are individually credited above.
- **Educational/curriculum references:** Listed below. These are supplementary reference destinations, **not a claim that each guide was independently verified against or derived verbatim from each site**.

---

## Educational and design references

### Curriculum organisations

- [Cambridge International](https://www.cambridgeinternational.org/) — programme and syllabus information.
- [NCERT](https://ncert.nic.in/) — Indian school textbooks and educational materials.
- [CBSE Academic](https://cbseacademic.nic.in/) — CBSE curriculum information.
- [CISCE](https://cisce.org/) — ICSE and ISC examination information.
- [International Baccalaureate](https://www.ibo.org/) — IB programme information.
- [NIOS](https://www.nios.ac.in/) — open schooling information.
- [Balbharati](https://ebalbharati.in/) — Maharashtra educational materials.

### Supplementary subject-learning resources

- [Khan Academy](https://www.khanacademy.org/)
- [OpenStax](https://openstax.org/)
- [PhET Interactive Simulations](https://phet.colorado.edu/)
- [National Geographic Education](https://education.nationalgeographic.org/)
- [World History Encyclopedia](https://www.worldhistory.org/)
- [British Council LearnEnglish](https://learnenglish.britishcouncil.org/)
- [United Nations](https://www.un.org/)
- [World Health Organization](https://www.who.int/)

### Accessibility and development standards

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) — web accessibility reference.
- [UN Sustainable Development Goal 4](https://sdgs.un.org/goals/goal4) — challenge context.

**Academic-integrity note:** The ReClass Learning Library is AI-assisted supplementary material. Curriculum organisations above have not endorsed ReClass. External references are provided for further reading and checking; they do not prove that all 522 guides have been fact-checked line by line. Users should consult their teachers and prescribed textbooks for authoritative coursework.

---

## Testing and known limitations

`TESTING.md` documents intended checks. The development process has included local syntax and browser-oriented checks, but **this README does not claim successful live end-to-end validation of every deployment feature**. The team should record actual results before the final submission.

Important limitations include:

1. Translation requires connectivity and may introduce mistakes, particularly with specialist vocabulary.
2. Offline use is limited to previously downloaded material; Firestore features are not fully offline replacements for an internet connection.
3. Speech features and WebRTC vary by device/browser; a public STUN server alone does not guarantee connection across restrictive networks. A TURN server may be needed.
4. Some `.pdf`, `.pptx` and `.docx` formatting, scanned pages and embedded images may not extract as readable text.
5. The library is supplementary; curricular coverage, guide quality and reference relevance need teacher review.
6. Visual Braille display is not tactile accessibility hardware.
7. Real school use would require additional privacy, safeguarding, security testing and operational controls beyond a hackathon prototype.

## Privacy and responsible use

ReClass is a hackathon prototype. Do not upload real student records, private assessment data, protected documents or credentials for public demonstrations. Use fictional demo accounts, protect authentication and Firestore rules, and avoid sending sensitive text to third-party translation services. Keep Firebase configuration, deployed rules and classroom permissions consistent.

## Future development

- Stronger offline caching and progress synchronisation.
- More granular topic-level sources and educator review of generated guides.
- Better handling of scanned documents and complex presentations.
- More robust WebRTC calls with secure TURN support.
- Expanded accessibility testing with assistive-technology users.
- Additional classroom analytics and student feedback loops.

---

## Credits and acknowledgement

Created by **Ctrl Alt Elite** for **DAIS HackED 2026**. We acknowledge the open-source projects, web services, curriculum organisations, and AI tools listed above. The team remains responsible for the final submission and for distinguishing implemented functionality from future plans.

**ReClass — Every learner belongs.**
