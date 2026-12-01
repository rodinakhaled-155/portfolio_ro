/* language.js — English / Arabic switch with persistence + RTL */
(function () {
  var root = document.documentElement;
  var toggle = document.getElementById("langToggle");
  var KEY = "rk-lang";

  var dict = {
    en: {
      brandName: "Rodina Khaled",
      navHome: "Home", navAbout: "About", navEducation: "Education",
      navExperience: "Experience", navSkills: "Skills", navServices: "Services",
      navProjects: "Projects", navCertificates: "Certificates", navArticles: "Articles",
      navRoadmap: "Roadmap", navGoals: "Future Goals", navFeedback: "Feedback",
      navContact: "Contact",

      heroEyebrow: "UI / UX Designer — Mansoura, Egypt",
      heroName: "Rodina Khaled",
      heroTagline: "Turning Ideas into Meaningful Experiences",
      typingPrefix: "I craft",
      availability: "Available for Freelance, Part-Time, Full-Time and Remote opportunities.",
      ctaExplore: "Explore My Work",
      ctaContact: "Contact Me",
      ctaCv: "Download CV",
      openToWork: "Open to Work",

      typingWords: ["meaningful experiences", "human-centered products", "elegant interfaces", "design that feels right"],

      statProjects: "Projects", statCaseStudies: "Case Studies",
      statCertifications: "Certifications", statCompetition: "Competition",
      statVolunteer: "Volunteer Experiences",

      aboutEyebrow: "About",
      aboutTitle: "The Story Behind the Pixels",
      aboutText1: "My journey began with a simple question whenever I used an app or website:",
      aboutText2: "Why do we love some digital products instantly while closing others within seconds?",
      aboutText3: "That curiosity led me to UI/UX Design where I combine logical thinking, creativity and human-centered design to create meaningful digital experiences.",
      aboutInfoTitle: "Quick Facts",
      metaName: "Name", metaNameValue: "Rodina Khaled",
      metaRole: "Role", metaRoleValue: "UI/UX Designer",
      metaLocation: "Location", metaLocationValue: "Mansoura, Egypt",
      metaFocus: "Focus", metaFocusValue: "Human-Centered Design",

      educationEyebrow: "Education",
      educationTitle: "Academic Foundation",
      eduUniversity: "Mansoura University",
      eduFaculty: "Faculty of Computers & Information",
      eduMajor: "Information Systems (IS)",
      eduGrade: "Grade: Very Good",
      coursesTitle: "Courses & Scholarships",
      courseTsquare: "UI/UX Scholarship — T-Square",
      courseTsquareDur: "Duration: 3 Months",
      courseNti: "NTI Scholarship",
      courseNtiDesc: "Intensive UI/UX training track",

      expEyebrow: "Experience",
      expTitle: "Leadership in Action",
      expOrg: "MEGA Team",
      expRole1: "HR Member",
      expRole1Desc: "Supporting member recruitment, onboarding and team culture.",
      expRole2: "Vice HR Tech",
      expRole2Desc: "Coordinating HR technology and internal team workflows.",
      expRole3: "Monitor",
      expRole3Desc: "Tracking attendance, progress and accountability across the team.",

      skillsEyebrow: "Skills",
      skillsTitle: "Craft & Tools",
      skillFigma: "Figma", skillXd: "Adobe XD", skillCanva: "Canva",
      skillGraphic: "Graphic Design", skillEnglish: "English Communication",
      skillFrench: "Basic French",

      servicesEyebrow: "Services",
      servicesTitle: "What I Offer",
      svcUi: "UI Design", svcUiDesc: "Pixel-perfect interfaces with hierarchy, rhythm and intent.",
      svcUxr: "UX Research", svcUxrDesc: "Interviews, surveys and insights that ground every decision.",
      svcWire: "Wireframing", svcWireDesc: "Low-fidelity structures that validate ideas fast.",
      svcFlow: "User Flow", svcFlowDesc: "Clear journeys from first touch to final action.",
      svcPersona: "Persona", svcPersonaDesc: "Research-backed profiles that keep real users at the center.",
      svcSystem: "Design System", svcSystemDesc: "Scalable components, tokens and rules for consistent products.",
      svcProto: "Prototype", svcProtoDesc: "Interactive flows that feel real before a line of code.",
      svcUsability: "Usability Testing", svcUsabilityDesc: "Task-based testing that surfaces friction early.",
      svcResponsive: "Responsive Design", svcResponsiveDesc: "Experiences that adapt gracefully to every screen.",

      projectsEyebrow: "Selected Work",
      projectsTitle: "Projects & Case Studies",
      proj1Type: "Website",
      proj1Desc: "A platform helping couples prepare for marriage by comparing furniture, materials, colors, wedding preparation, honeymoon planning and nearby stores using AI-powered recommendations.",
      proj1Role: "Leader + UI/UX Designer", proj1Dur: "3 Months", proj1Team: "6 Members",
      proj2Type: "Mobile Application",
      proj2Desc: "An AI-powered educational assistant helping parents support children with learning difficulties by providing personalized AI guidance, online specialists, and clinic recommendations.",
      proj2Role: "UI/UX Designer", proj2Dur: "6 Weeks", proj2Team: "NTI Team Project",
      proj3Type: "Solo Project",
      proj3Desc: "A tourism experience allowing visitors to scan Egyptian landmarks and discover their stories through AI-generated podcasts and videos in their native language.",
      proj3Role: "UI/UX Designer", proj3Dur: "1 Week", proj3Team: "Solo Project",
      lblRole: "Role", lblDuration: "Duration", lblTeam: "Team",
      tagResearch: "Research", tagPersona: "Persona", tagFlow: "User Flow",
      tagWire: "Wireframe", tagSystem: "Design System", tagProto: "Prototype",
      btnCaseStudy: "Case Study",
      phWebsite: "Website · Placeholder",
      phMobile: "Mobile App · Placeholder",
      phTourism: "Tourism Experience · Placeholder",

      certsEyebrow: "Certificates",
      certsTitle: "A Gallery of Learning",
      certIti: "ITI", certNti: "NTI", certRedDev: "RedDev",
      certTs: "T-Square", certBp: "BreakPoint", certMega: "Best Member (MEGA)",
      phCert: "Certificate Placeholder",

      articlesEyebrow: "Articles",
      articlesTitle: "Notes on Design",
      comingSoon: "Coming Soon",
      articlesSoonTitle: "Something Worth Reading Is on Its Way",
      articlesSoonText: "I am writing about design thinking, UX research and lessons from real projects. Stay tuned.",

      roadmapEyebrow: "Roadmap",
      roadmapTitle: "The Road Ahead",
      roadNow: "Now", roadNext: "Next", roadLater: "Later", roadVision: "Vision",
      roadStep1: "Deepen UX Research Mastery",
      roadStep1Desc: "Advanced research methods, interviews and usability practices.",
      roadStep2: "Design Systems at Scale",
      roadStep2Desc: "Building robust component libraries and token architectures.",
      roadStep3: "Product Design Leadership",
      roadStep3Desc: "Leading end-to-end product design and mentoring young designers.",
      roadStep4: "Human-Centered Impact",
      roadStep4Desc: "Designing products that improve everyday life across the region.",

      goalsEyebrow: "Future Goals",
      goalsTitle: "Ambitions, Written Down",
      goal1: "Specialize in AI-Driven UX",
      goal1Desc: "Design intelligent products that feel personal, ethical and effortless.",
      goal2: "Share Knowledge Globally",
      goal2Desc: "Publish articles, speak at events and mentor aspiring designers.",
      goal3: "Grow Into a Product Leader",
      goal3Desc: "Own end-to-end product strategy in a forward-thinking team.",

      feedbackEyebrow: "Feedback",
      feedbackTitle: "Kind Words & Your Thoughts",
      formTitle: "Leave Your Feedback",
      formName: "Name", formRole: "Role / Company", formMessage: "Message",
      formSubmit: "Send Feedback",
      formOk: "Thank you! Your feedback has been received.",
      formErr: "Please fill in your name and message.",
      feedbackTitleLabel: "Feedback",

      contactEyebrow: "Contact",
      contactTitle: "Let's Create Something Meaningful",
      lblEmail: "Email", lblPhone: "Phone", lblLinkedin: "LinkedIn",
      lblBehance: "Behance", lblGithub: "GitHub", lblDiscord: "Discord",
      lblLocation: "Location"
    },

    ar: {
      brandName: "رودينا خالد",
      navHome: "الرئيسية", navAbout: "نبذة عني", navEducation: "التعليم",
      navExperience: "الخبرة", navSkills: "المهارات", navServices: "الخدمات",
      navProjects: "المشاريع", navCertificates: "الشهادات", navArticles: "المقالات",
      navRoadmap: "خارطة الطريق", navGoals: "أهدافي", navFeedback: "آراء",
      navContact: "تواصل",

      heroEyebrow: "مصممة واجهات وتجربة مستخدم — المنصورة، مصر",
      heroName: "رودينا خالد",
      heroTagline: "أحوّل الأفكار إلى تجارب ذات معنى",
      typingPrefix: "أصمم",
      availability: "متاحة للعمل الحر، بدوام جزئي، بدوام كامل، والعمل عن بُعد.",
      ctaExplore: "استكشفي أعمالي",
      ctaContact: "تواصلي معي",
      ctaCv: "تحميل السيرة الذاتية",
      openToWork: "متاحة للعمل",

      typingWords: ["تجارب ذات معنى", "منتجات تتمحور حول الإنسان", "واجهات أنيقة", "تصميم يلامس القلب"],

      statProjects: "مشروع", statCaseStudies: "دراسات حالة",
      statCertifications: "شهادات", statCompetition: "مسابقة",
      statVolunteer: "تجارب تطوعية",

      aboutEyebrow: "نبذة عني",
      aboutTitle: "القصة وراء كل تفصيلة",
      aboutText1: "بدأت رحلتي بسؤال بسيط يراودني كلما استخدمت تطبيقًا أو موقعًا:",
      aboutText2: "لماذا نُحب بعض المنتجات الرقمية من أول لحظة، بينما نغلق غيرها خلال ثوانٍ؟",
      aboutText3: "هذا الفضول قادني إلى تصميم واجهات وتجربة المستخدم، حيث أمزج التفكير المنطقي بالإبداع والتصميم المتمحور حول الإنسان لأصنع تجارب رقمية ذات معنى.",
      aboutInfoTitle: "نبذة سريعة",
      metaName: "الاسم", metaNameValue: "رودينا خالد",
      metaRole: "المهنة", metaRoleValue: "مصممة UI/UX",
      metaLocation: "الموقع", metaLocationValue: "المنصورة، مصر",
      metaFocus: "التركيز", metaFocusValue: "تصميم متمحور حول الإنسان",

      educationEyebrow: "التعليم",
      educationTitle: "الأساس الأكاديمي",
      eduUniversity: "جامعة المنصورة",
      eduFaculty: "كلية الحاسبات والمعلومات",
      eduMajor: "نظم المعلومات (IS)",
      eduGrade: "التقدير: جيد جدًا",
      coursesTitle: "الدورات والمنح",
      courseTsquare: "منحة UI/UX — T-Square",
      courseTsquareDur: "المدة: 3 أشهر",
      courseNti: "منحة NTI",
      courseNtiDesc: "تدريب مكثف على تصميم الواجهات والتجربة",

      expEyebrow: "الخبرة",
      expTitle: "قيادة ومبادرة",
      expOrg: "فريق MEGA",
      expRole1: "عضو موارد بشرية",
      expRole1Desc: "دعم استقطاب الأعضاء وتهيئتهم وبناء ثقافة الفريق.",
      expRole2: "نائب مسؤول تقنية الموارد البشرية",
      expRole2Desc: "تنسيق تقنيات الموارد البشرية وسير العمل الداخلي.",
      expRole3: "مُراقب",
      expRole3Desc: "متابعة الحضور والتقدم والمسؤولية داخل الفريق.",

      skillsEyebrow: "المهارات",
      skillsTitle: "الحرفة والأدوات",
      skillFigma: "Figma", skillXd: "Adobe XD", skillCanva: "Canva",
      skillGraphic: "تصميم جرافيك", skillEnglish: "التواصل بالإنجليزية",
      skillFrench: "الفرنسية (مستوى مبتدئ)",

      servicesEyebrow: "الخدمات",
      servicesTitle: "ماذا أقدم",
      svcUi: "تصميم واجهات", svcUiDesc: "واجهات دقيقة التفاصيل بإيقاع وهرمية واضحة.",
      svcUxr: "أبحاث تجربة المستخدم", svcUxrDesc: "مقابلات واستبيانات ورؤى تُسند كل قرار.",
      svcWire: "الرسومات التخطيطية", svcWireDesc: "هياكل أولية تتحقق من صحة الأفكار بسرعة.",
      svcFlow: "تدفقات المستخدم", svcFlowDesc: "رحلات واضحة من أول لمسة حتى الإجراء الأخير.",
      svcPersona: "شخصيات المستخدم", svcPersonaDesc: "ملفات مبنية على البحث تُبقي المستخدم الحقيقي في المركز.",
      svcSystem: "أنظمة التصميم", svcSystemDesc: "مكوّنات وأنظمة ألوان وقواعد قابلة للتوسع.",
      svcProto: "النماذج التفاعلية", svcProtoDesc: "تدفقات تفاعلية تبدو حقيقية قبل كتابة أي كود.",
      svcUsability: "اختبار قابلية الاستخدام", svcUsabilityDesc: "اختبارات قائمة على المهام تكشف العقبات مبكرًا.",
      svcResponsive: "التصميم المتجاوب", svcResponsiveDesc: "تجارب تتكيف بأناقة مع كل الشاشات.",

      projectsEyebrow: "أعمال مختارة",
      projectsTitle: "المشاريع ودراسات الحالة",
      proj1Type: "موقع إلكتروني",
      proj1Desc: "منصة تساعد الأزواج على الاستعداد للزواج بمقارنة الأثاث والمواد والألوان وتحضيرات الزفاف وتخطيط شهر العسل والمتاجر القريبة باستخدام توصيات مدعومة بالذكاء الاصطناعي.",
      proj1Role: "قائدة + مصممة UI/UX", proj1Dur: "3 أشهر", proj1Team: "6 أعضاء",
      proj2Type: "تطبيق موبايل",
      proj2Desc: "مساعد تعليمي مدعوم بالذكاء الاصطناعي يساعد أولياء الأمور على دعم أبنائهم ذوي صعوبات التعلم من خلال إرشادات ذكية مخصصة ومتخصصين عبر الإنترنت وترشيحات عيادات.",
      proj2Role: "مصممة UI/UX", proj2Dur: "6 أسابيع", proj2Team: "مشروع فريق NTI",
      proj3Type: "مشروع فردي",
      proj3Desc: "تجربة سياحية تتيح للزوار مسح المعالم المصرية واكتشاف حكاياتها من خلال ملفات بودكاست وفيديوهات ينتجها الذكاء الاصطناعي بلغتهم الأم.",
      proj3Role: "مصممة UI/UX", proj3Dur: "أسبوع واحد", proj3Team: "مشروع فردي",
      lblRole: "الدور", lblDuration: "المدة", lblTeam: "الفريق",
      tagResearch: "بحث", tagPersona: "شخصيات", tagFlow: "تدفق المستخدم",
      tagWire: "رسومات تخطيطية", tagSystem: "نظام تصميم", tagProto: "نموذج تفاعلي",
      btnCaseStudy: "دراسة الحالة",
      phWebsite: "موقع إلكتروني · صورة مؤقتة",
      phMobile: "تطبيق موبايل · صورة مؤقتة",
      phTourism: "تجربة سياحية · صورة مؤقتة",

      certsEyebrow: "الشهادات",
      certsTitle: "معرض من التعلم",
      certIti: "ITI", certNti: "NTI", certRedDev: "RedDev",
      certTs: "T-Square", certBp: "BreakPoint", certMega: "أفضل عضو (MEGA)",
      phCert: "صورة الشهادة مؤقتة",

      articlesEyebrow: "المقالات",
      articlesTitle: "خواطر في التصميم",
      comingSoon: "قريبًا",
      articlesSoonTitle: "مقالات تستحق القراءة في الطريق",
      articlesSoonText: "أكتب عن التفكير التصميمي وأبحاث تجربة المستخدم ودروس من مشاريع حقيقية. تابعوني.",

      roadmapEyebrow: "خارطة الطريق",
      roadmapTitle: "الطريق أمامي",
      roadNow: "الآن", roadNext: "التالي", roadLater: "لاحقًا", roadVision: "الرؤية",
      roadStep1: "إتقان أبحاث تجربة المستخدم",
      roadStep1Desc: "أساليب بحث متقدمة ومقابلات وممارسات قابلية الاستخدام.",
      roadStep2: "أنظمة تصميم على نطاق واسع",
      roadStep2Desc: "بناء مكتبات مكوّنات ومعمارية أنظمة ألوان قوية.",
      roadStep3: "قيادة تصميم المنتجات",
      roadStep3Desc: "قيادة تصميم المنتجات من البداية للنهاية وتوجيه المصممين الشباب.",
      roadStep4: "أثر متمحور حول الإنسان",
      roadStep4Desc: "تصميم منتجات تُحسّن الحياة اليومية في المنطقة.",

      goalsEyebrow: "أهدافي",
      goalsTitle: "طموحات مكتوبة",
      goal1: "التخصص في تجربة المستخدم بالذكاء الاصطناعي",
      goal1Desc: "تصميم منتجات ذكية تشعر بأنها شخصية وأخلاقية وسلسة.",
      goal2: "مشاركة المعرفة عالميًا",
      goal2Desc: "نشر المقالات والتحدث في الفعاليات وتوجيه المصممين الناشئين.",
      goal3: "النمو إلى قيادة المنتجات",
      goal3Desc: "امتلاك استراتيجية المنتج من البداية للنهاية في فريق طموح.",

      feedbackEyebrow: "آراء",
      feedbackTitle: "كلمات جميلة وآراؤكم",
      formTitle: "شاركني رأيك",
      formName: "الاسم", formRole: "المسمى / الجهة", formMessage: "رسالتك",
      formSubmit: "إرسال الرأي",
      formOk: "شكرًا لك! تم استلام رأيك بنجاح.",
      formErr: "من فضلك اكتب اسمك ورسالتك.",
      feedbackTitleLabel: "رأي",

      contactEyebrow: "تواصل",
      contactTitle: "لنصنع معًا شيئًا ذا معنى",
      lblEmail: "البريد الإلكتروني", lblPhone: "الهاتف", lblLinkedin: "لينكدإن",
      lblBehance: "بيهانس", lblGithub: "جيت هاب", lblDiscord: "ديسكورد",
      lblLocation: "الموقع"
    }
  };

  var current = "en";
  try {
    var saved = localStorage.getItem(KEY);
    if (saved === "ar" || saved === "en") current = saved;
  } catch (e) {}

  function apply() {
    var d = dict[current];
    var els = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < els.length; i++) {
      var key = els[i].getAttribute("data-i18n");
      if (d[key] != null) els[i].textContent = d[key];
    }

    root.setAttribute("lang", current);
    root.setAttribute("dir", current === "ar" ? "rtl" : "ltr");
    document.title = current === "ar"
      ? "رودينا خالد — مصممة واجهات وتجربة مستخدم"
      : "Rodina Khaled — UI/UX Designer";

    if (toggle) toggle.querySelector(".lang-label").textContent = current === "ar" ? "EN" : "AR";

    document.dispatchEvent(new CustomEvent("languagechange", { detail: { lang: current, dict: d } }));
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      current = current === "en" ? "ar" : "en";
      try { localStorage.setItem(KEY, current); } catch (e) {}
      apply();
    });
  }

  window.getDict = function () { return dict[current]; };
  window.getLang = function () { return current; };
  apply();
})();
