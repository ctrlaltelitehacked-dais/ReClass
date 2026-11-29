# ReClass — Learning Without Limits

> **School may stop. Learning shouldn't.**

**Ctrl Alt Elite · DAIS HackED 2026 · UN Sustainable Development Goal 4: Quality Education**

ReClass is a browser-based learning and school-community platform built during HackED 2026 to reduce three barriers to education: **school disruption, language barriers, and reading or comprehension difficulties**. It brings school administration, classroom teaching, independent learning, communication, accessibility, and catch-up tools into one experience.

**Team:** Aadit Bansal · Aarav Gang · Atharva Sinha · Smayan Gupta  
**Live website:** **https://reclass.edgeone.dev**  
**Public GitHub repository (source and downloadable HTML):** **https://github.com/ctrlaltelitehacked-dais/ReClass**  
**SDG:** https://sdgs.un.org/goals/goal4

---

## Open ReClass: live website or source code

**Use ReClass online:** **https://reclass.edgeone.dev** (the hosted, HTTPS version on Tencent EdgeOne Pages).

**Inspect the code or download the website:** **https://github.com/ctrlaltelitehacked-dais/ReClass**. Open the repository, select **`ReClassFinalWebsiteHTML.html`**, and use GitHub's download/raw option. You can view the entire HTML, CSS and JavaScript source before running it. The HTML source contains the user interface, learning guides and browser-side functionality; Firebase, Google Apps Script and cloud data are separate services.

**For reliable local testing:** serve the downloaded HTML from a local web server instead of double-clicking a `file://` URL. For example, put the HTML in a folder, run `python -m http.server 8000` inside that folder, and visit **http://localhost:8000/ReClassFinalWebsiteHTML.html**. The project's Firebase Authentication authorised-domain settings have been configured for `localhost`, `127.0.0.1` and `reclass.edgeone.dev`. Local email/password sign-in has been manually tested by the team; browser password/email autofill can behave differently between local and hosted origins. You may also rename a local copy to `index.html` to browse via `http://localhost:8000/`.

**Judges:** The public website is the simplest way to demonstrate the complete hosted experience. The GitHub version is supplied for code inspection and independent execution. Both depend on connectivity for cloud authentication, live messages, translation and AI. Access to private school records still requires an appropriate account and is subject to Firestore security rules.

## The challenge

- **Interrupted schooling:** Bad weather, emergencies and closures disrupt lessons and make it hard to catch up.
- **Language differences:** Students may understand ideas better in another language or through bilingual explanations.
- **Invisible learning barriers:** Some students need spoken material, larger text, more time or a simpler explanation without having to disclose a difficulty publicly.

Our goal is to help learning adapt to students' circumstances instead of requiring every student to learn in the same way.

## What we built

ReClass has separate experiences for **school administrators**, **teachers**, **students**, and visitors exploring the public learning library.

| Area | Main capabilities |
|---|---|
| School administration | Register a school, generate and revoke role-specific invitation codes, approve users individually or in bulk, manage membership and configure the school's curriculum board |
| Classrooms | Create classes, choose grade/subject/curriculum, manage rosters, publish lessons and announcements |
| Documents | Upload and download files; extract supported text from PDF, PowerPoint and Word formats |
| Assignments | Set tasks and deadlines, receive submissions, mark work, leave feedback, display grades/report cards |
| Communication | Classroom channels, direct/group messages, replies, edited-message labels, forwarding, copy/delete, local pins, search, shared notes, 1:1 audio/video call controls and external meeting links |
| Learning Library | **522** supplementary topic guides across **28** subject areas, with board/grade filters, worked examples, explanations, practice questions, answers and reference links |
| Language support | **11** selectable languages, supported lesson translation, bilingual reading and text-to-speech |
| Accessibility | Reading-size/spacing options, contrast and themes, type-to-speak, supported speech captions, visual Braille preview |
| Continuity | Study Ahead, Understanding Signals, Recovery Compass and Learning Continuity Passport |
| Offline | Download supported lesson text for reading without a connection |
| Organisation | Class calendars, deadlines, event scheduling and calendar export |
| WordLens dictionary | Click eligible English words in library text to see a built-in glossary definition or online dictionary lookup, listen to pronunciation and follow source links |
| **ReClass AI** | Conversational learning helper UI with follow-up chat, explanation level and language choices; requests go through Apps Script to Google's Gemini service when that backend is configured and deployed |
| School board controls | Administrators choose the school curriculum; enrolled teachers and students receive board-appropriate Learning Library filtering (guests can explore publicly) |

### Student-focused innovations

**Understanding Signals** is implemented as private student check-ins on classroom posts: a student selects **Understood** or **Need help**; the teacher's **Check-ins** view summarises those responses and shows which students need support. These are self-reported signals, **not proof of mastery or a diagnosis**.

**Recovery Compass** builds a structured catch-up plan using learning history, grades and tagged topics; **Learning Continuity Passport** helps students track progress and resume after disruption. **Study Ahead** lets learners work through topics and prerequisites independently.

**Lesson Pack Studio** reorganises pasted lesson content into a more approachable, structured reading pack with a selectable level of explanation and language-support tools. Its core processing is rules/template-based; it is distinct from the generative **ReClass AI** chatbot.

**School curriculum controls** let a school administrator select a board/pathway in school settings. Enrolled members are directed towards material that matches that school setting, while public visitors can browse the general library. These pathways are broad supplemental mappings, not official accreditation or guaranteed complete syllabus coverage.

### Classrooms, assessments, organisation and collaboration

- **School setup and access:** administrators create their school, share distinct teacher/student invitation codes, manage approvals, including bulk approval, and manage school membership.
- **Teaching workflow:** teachers create subject/grade/curriculum classrooms, manage rosters, publish announcements and lessons, and attach supported documents. PDF, Word and PowerPoint text can be extracted for supported reading tools; original downloads are offered where possible.
- **Assignments and grading:** teachers set deadlines, students submit written responses, teachers provide marks and feedback, and learners can review grades/report cards. Do not assume general-purpose assignment file attachments are supported.
- **Class and private messages:** class channels, direct conversations and group threads support search, message reply/quote, copy, forwarding, author edits (with edited indicators), removal and a locally stored pinned-message shortcut. Authorised staff moderation and original-message retention can apply; removal is not a guarantee of permanent erasure.
- **Meetings and calls:** the site includes 1:1 WebRTC call UI with microphone mute, camera toggle, speaker mute, elapsed timer and fullscreen controls, alongside external meeting links. Group video/breakout rooms are not implemented; real network connectivity and permissions determine whether a call connects.
- **Shared notes:** participants can collaborate through school notes with reader/editor permission choices.
- **Calendar:** classroom events, exams, meetings, assignment deadlines and calendar export help organise activity.

### ReClass AI — Google Gemini learning assistant

The latest frontend contains a **ReClass AI** chatbot panel. Students can ask a question, choose a language and explanation difficulty, submit follow-up questions within a conversation, retry a question and start a new conversation. This is different from Lesson Pack Studio's deterministic reading-pack transformations.

**Integration path:** frontend chat -> **Google Apps Script** web-app endpoint -> **Google Gemini API**, with Google AI Studio used to configure/test the Gemini model and API access. The Gemini API key belongs in **Apps Script Script Properties**, not inside public HTML or the GitHub repository. The chatbot needs network access and a deployed, compatible Apps Script endpoint.

**Deployment distinction:** the current GitHub `Code.gs` is an earlier **translation-bridge** source. It should not be assumed to contain the complete Gemini chat backend, even though the latest HTML contains the chat client. The team must separately deploy/test the Gemini-enabled Apps Script and verify the exact URL; the README does not claim that all live AI requests have passed end-to-end tests. Do not send sensitive student records or credentials to the AI chatbot.

### Learning Library

The library provides 522 supplementary learning guides covering STEM, languages, humanities and other school subjects, with pathways such as Cambridge/IGCSE, CBSE, ICSE/ISC, IB, Maharashtra, NIOS and general study. Topic coverage and grade mappings are **not claims of complete official syllabus coverage**. Guides may contain AI-assisted explanations, practice prompts, worked examples and model answers. The UI includes topic-related and curriculum-related **reference links**, but these are **not source-by-source verification of every sentence**.

### WordLens dictionary

**WordLens** is an integrated click-to-define aid for Learning Library text. The updated frontend provides a small built-in offline English glossary and optional online lookup through the **Free Dictionary API** (`dictionaryapi.dev`) for other English words, along with supported browser text-to-speech pronunciation and a source link. Offline coverage is limited to built-in terms, while remote dictionary lookups need an internet connection. The feature appears in the uploaded `ReClassFinalWebsiteHTML.html`; live hosting and every dictionary response have not been independently verified.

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
      +------------+------------------+
      |            |                  |
 Firebase Auth  Cloud Firestore   Browser APIs
      |            |             speech, files,
  Sign-in     School/class data  downloads, WebRTC
                   |
        Firestore Security Rules

Lesson translation:
Browser -> Google Apps Script web app -> Google LanguageApp

ReClass AI chat (when Gemini backend deployed):
Browser -> Google Apps Script web app -> Gemini API
                                      (Google AI Studio setup)

WordLens online definitions:
Browser -> Free Dictionary API

Hosting: Tencent EdgeOne Pages  |  Source: GitHub
```

The application is primarily implemented as a **single HTML file** with embedded CSS, JavaScript and curriculum content, currently uploaded to GitHub as `ReClassFinalWebsiteHTML.html`. `firestore.rules` defines database authorisation. `Code.gs` in this repository is the original Google Apps Script translation bridge; a Gemini-capable chat backend requires a compatible separately deployed Apps Script version. `TESTING.md` contains a testing checklist, not proof that every live service has passed testing.

### Technologies and services

| Technology/service | Use in ReClass | Disclosure / official link |
|---|---|---|
| HTML5, CSS3 and vanilla JavaScript | Site structure, interface, responsiveness and application logic | Browser-native web standards |
| **Firebase JS SDK 11.10.0** | Authentication and Cloud Firestore integration | https://firebase.google.com/docs/web |
| Firebase Authentication | User accounts and sign-in | https://firebase.google.com/docs/auth |
| Cloud Firestore | Schools, rosters, posts, assignments, grades, messages and shared data | https://firebase.google.com/docs/firestore |
| Firestore Security Rules | Restrict database operations to appropriate users/roles | https://firebase.google.com/docs/firestore/security/get-started |
| Google Apps Script | Server-side bridge for translation and, when the Gemini-enabled deployment is used, ReClass AI requests | https://developers.google.com/apps-script |
| Google `LanguageApp` | Translates supported selected text | https://developers.google.com/apps-script/reference/language |
| **Google AI Studio and Google Gemini API** | Configure/test the Gemini model and power conversational ReClass AI explanations through Apps Script | https://aistudio.google.com/ · https://ai.google.dev/ |
| **Free Dictionary API** | Optional online English dictionary definitions for WordLens | https://dictionaryapi.dev/ |
| **Tencent EdgeOne Pages** | Hosts the live static website at https://reclass.edgeone.dev | https://pages.edgeone.ai/ |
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
├── ReClassFinalWebsiteHTML.html  # Latest uploaded website frontend
├── Code.gs          # Earlier Apps Script translation endpoint
├── firestore.rules  # Firestore database access rules
├── README.md        # Project and attribution documentation
└── TESTING.md       # Testing checklist
```

**Deployment note:** The public repository currently names the HTML file `ReClassFinalWebsiteHTML.html`, not `index.html`. The code is directly inspectable and downloadable as-is. A conventional static-site root usually expects `index.html`; copy/rename it for a **new deployment** if that hosting setup requires it. The existing live EdgeOne deployment is separate and should be checked independently. No site code was changed as part of this README update.



### 2. Run downloaded HTML locally

1. Download **`ReClassFinalWebsiteHTML.html`** from https://github.com/ctrlaltelitehacked-dais/ReClass .
2. Save it in a folder; open a terminal in that folder.
3. Run `python -m http.server 8000` (or serve the same folder with VS Code Live Server).
4. Visit `http://localhost:8000/ReClassFinalWebsiteHTML.html` and log in with an authorised Firebase test account.

The team has verified local email/password login. Firebase Authentication's approved domains include `localhost`, `127.0.0.1`, and `reclass.edgeone.dev`. Direct `file://` opening is **not** the recommended testing method because browser origin, storage, autofill and permission behaviour can differ. **Authorised domains are not a substitute for Firestore Security Rules**, which determine access to school data.

### 3. Configure Firebase

1. Create or use the team's Firebase project and enable the required sign-in method in **Authentication**.
2. Create the **Cloud Firestore** database.
3. Ensure the frontend Firebase configuration points to that same project.
4. Review and publish the matching `firestore.rules` in the Firebase console. Merely committing the file to GitHub does **not** deploy security rules.
5. Test access using distinct administrator, teacher and student accounts; verify users cannot access another school's information.

### 4. Configure translation and ReClass AI

1. Open `Code.gs` in Google Apps Script for the earlier translation bridge. The latest frontend's conversational chatbot additionally expects an Apps Script implementation supporting a chat action and returning an answer.
2. For ReClass AI, configure and test a **Gemini** model using **Google AI Studio**, and store the API key as `GEMINI_API_KEY` in **Apps Script Script Properties**. Never commit the secret to GitHub or embed it in the public frontend.
3. Deploy the relevant Apps Script version as a web app with carefully chosen access settings. Confirm that the frontend's configured endpoint matches the actual web-app deployment URL.
4. Test translation responses and Gemini chat with the specific frontend request/JSONP response formats. Changing Apps Script source without creating a new deployment version may leave the live endpoint on an older implementation.
5. Publicly callable endpoints may incur model/Apps Script quotas; apply rate limiting and avoid sending personal or confidential student information.

### 5. Deploy frontend

Deploy an `index.html` entry point to **Tencent EdgeOne Pages** or another HTTPS-capable static host; the team's public demo is **https://reclass.edgeone.dev**. Confirm the correct Firebase project, published Firestore rules, configured Apps Script endpoint and actual deployed frontend version. Test signing in, classroom permissions, PDF/PPTX/DOCX extraction, WordLens, AI responses, translations and offline downloads. Camera/microphone features typically require HTTPS and explicit user permission.

### 6. Recommended demonstration flow

Register an administrator, select the school board, invite/approve teachers and students, create a classroom, upload a lesson, assign and mark student work, show private understanding check-ins, demonstrate library board filtering, WordLens, accessibility and lesson download, then use ReClass AI **only after confirming that the deployed Gemini backend returns real responses**.

---

## Required disclosure: AI tools and contributions

**AI tools/services used: [OpenAI ChatGPT](https://chatgpt.com/) and [Google AI Studio / Gemini](https://aistudio.google.com/).** ChatGPT was used substantially to generate and revise frontend/backend code, educational guides, documentation and the logo, and to provide technical explanations and troubleshooting suggestions. Google AI Studio was used in configuring/testing the Gemini model/API that the ReClass AI chatbot is designed to call. The project **must not** be described as entirely hand-coded or independently authored without AI. The team's idea, decisions, execution, refinement, filming and deployment remain team-led.

| Area | Contribution / ownership |
|---|---|
| **Original idea, problem selection and ideation** | **Ctrl Alt Elite team** |
| **Feature choices, innovation, scope and product decisions** | **Ctrl Alt Elite team** |
| **Visual design direction and feedback** | **Ctrl Alt Elite team**; ChatGPT generated implementation code and styling |
| **Execution, coordinating and assembling the project** | **Ctrl Alt Elite team** |
| **Frontend coding (HTML, CSS, JavaScript)** | **ChatGPT-generated / AI-assisted code**, directed, integrated and reviewed by the team |
| **Backend implementation (Firebase integration, Firestore rules, Apps Script)** | **ChatGPT-generated / AI-assisted code and guidance**; configuration and real-world setup performed by the team |
| **ReClass AI integration** | Team selected the feature and configured Google AI Studio/Gemini; **ChatGPT assisted with chatbot and Apps Script integration code** |
| **Learning Library topic guides, examples and practice material** | **ChatGPT-generated / AI-assisted**; team selected goals, reviewed and checked resources (not every line independently verified) |
| **Testing, debugging feedback, refinement and final decisions** | **Ctrl Alt Elite team**; ChatGPT provided code fixes and technical troubleshooting assistance |
| **Deployment to Tencent EdgeOne and Firebase/Google service configuration** | **Ctrl Alt Elite team**; ChatGPT provided technical guidance |
| **Hackathon video: script decisions, screen recording, voiceovers, editing and final presentation** | **Ctrl Alt Elite team**; ChatGPT assisted with script drafting/revisions |
| **README, technical documentation and explanations** | **ChatGPT-assisted / AI-drafted**, reviewed and directed by the team |
| **Logo generation and implementation guidance** | **ChatGPT-assisted**; team selected branding and approved the final appearance |

The team originated the project, shaped its features, organised the work, made product decisions, configured services, tested and refined the product, prepared the presentation and completed deployment. ChatGPT performed substantial code generation and supplied technical support. **No proprietary model was trained by the team**; ReClass AI uses a third-party Gemini API when its backend is operational. AI-generated content and responses require human verification, and team review does not imply every learning guide has been independently fact-checked.

### Templates, datasets and other sources

- **Website starter template:** None identified in the submitted frontend; the site is a custom single-file HTML/CSS/JavaScript application, developed with AI assistance rather than copied from a named site template.
- **Structured training dataset:** None used for model training.
- **Learning content:** An original, AI-assisted compilation of topic guides stored in the frontend; not scraped or republished as official textbooks.
- **Third-party libraries and services:** PDF.js, JSZip (including Pako), Firebase SDK, the Free Dictionary API, Google Apps Script, Google Gemini/AI Studio and Tencent EdgeOne are credited above.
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

1. Translation and Gemini AI require connectivity and may make mistakes, particularly with specialist vocabulary or factual explanations. The Gemini-enabled Apps Script backend must be deployed separately from the repository's older translation-only `Code.gs`.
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
- Secure multiple-account switching for households with several children; the current website still uses ordinary sign-out/sign-in rather than a saved-account selector.
- Complete end-to-end validation and production-grade access controls, error handling and monitoring for the existing ReClass AI / Gemini integration.
- Additional classroom analytics and student feedback loops.

---

## Credits and acknowledgement

Conceptualised, coordinated, refined, presented and deployed by **Ctrl Alt Elite** for **DAIS HackED 2026**, with substantial ChatGPT coding and technical assistance and Gemini used for ReClass AI. We acknowledge the open-source projects, web services, curriculum organisations, and AI tools listed above. The team remains responsible for the final submission and for distinguishing implemented functionality from future plans.

**ReClass — Every learner belongs.**
