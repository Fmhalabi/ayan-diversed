import { mkdir, writeFile } from "node:fs/promises";

const root = new URL("./", import.meta.url);

const arNav = [
  ["الرئيسية", "index.html"],
  ["عن أعيان", "about.html"],
  ["الخدمات", "services.html"],
  ["الحوكمة", "governance.html"],
  ["مجلس الإدارة", "board.html"],
  ["نموذج العمل", "model.html"],
  ["تواصل معنا", "contact.html"],
];

const enNav = [
  ["Home", "index.html"],
  ["About", "about.html"],
  ["Services", "services.html"],
  ["Governance", "governance.html"],
  ["Board", "board.html"],
  ["Model", "model.html"],
  ["Contact", "contact.html"],
];

const arPages = {
  "index.html": {
    title: "جمعية أعيان لإدارة وتنمية الأوقاف",
    desc: "جمعية أهلية غير ربحية متخصصة في تأسيس وإدارة وتنمية الأصول الوقفية وحوكمتها.",
    en: "en/index.html",
    body: `
      <section class="hero">
        <div class="hero__image" role="img" aria-label="مبان إدارية حديثة"></div>
        <div class="hero__shade"></div>
        <div class="container hero__content">
          <p class="eyebrow">جمعية أهلية غير ربحية تحت إشراف الهيئة العامة للأوقاف</p>
          <h1>جمعية أعيان لإدارة وتنمية الأوقاف</h1>
          <p>نعمل على تأسيس وإدارة وتنمية الأصول الوقفية وحوكمتها وفق أفضل الممارسات المؤسسية، بما يحقق الاستدامة المالية ويعظم الأثر الاجتماعي.</p>
          <div class="hero__actions">
            <a class="button button--primary" href="services.html"><i data-lucide="briefcase-business"></i>استعرض خدماتنا</a>
            <a class="button button--ghost" href="contact.html"><i data-lucide="message-circle"></i>تواصل معنا</a>
          </div>
        </div>
      </section>
      <section class="official-strip">
        <div class="container official-strip__grid">
          <div><span>نوع الجهة</span><strong>جمعية أهلية</strong></div>
          <div><span>جهة الإشراف</span><strong>الهيئة العامة للأوقاف</strong></div>
          <div><span>الرقم الوطني الموحد</span><strong>7053934217</strong></div>
          <div><span>رقم الترخيص</span><strong>1000863800</strong></div>
        </div>
      </section>
      <section class="section">
        <div class="container split">
          <div class="section-copy">
            <p class="section-kicker">عن الجمعية</p>
            <h2>منظومة وقفية متخصصة تبني الاستدامة وتحسن كفاءة الأثر</h2>
            <p>أعيان جمعية متخصصة في الوقف، تقدم خدمات مهنية للواقفين والجهات غير الربحية، وتساعد على تحويل النوايا الوقفية إلى أصول منظمة ذات إدارة واضحة وعائد مستدام.</p>
            <a class="text-link" href="about.html">اعرف المزيد عن أعيان</a>
          </div>
          <div class="feature-grid">
            <article><i data-lucide="file-signature"></i><h3>تأسيس الأوقاف</h3><p>تصميم المسار النظامي والتشغيلي للوقف منذ الفكرة وحتى الوثائق.</p></article>
            <article><i data-lucide="shield-check"></i><h3>الحوكمة</h3><p>إجراءات وسياسات تساعد على وضوح الصلاحيات ورفع موثوقية الإدارة.</p></article>
            <article><i data-lucide="trending-up"></i><h3>تنمية الأصول</h3><p>قراءة فرص الاستثمار وتعزيز العائد بما يخدم شرط الواقف والمستفيدين.</p></article>
          </div>
        </div>
      </section>
      <section class="section section--tint">
        <div class="container">
          <div class="section-heading">
            <div><p class="section-kicker">مجالات عملنا</p><h2>خدمات وقفية من التأسيس إلى المتابعة</h2></div>
            <a href="services.html">كل الخدمات</a>
          </div>
          <div class="card-grid three">
            <article class="card"><i data-lucide="landmark"></i><h3>استشارات متخصصة وتأسيس الأوقاف</h3><p>دراسة الاحتياج، بناء التصور، وصياغة المتطلبات الأساسية لتأسيس الوقف.</p></article>
            <article class="card"><i data-lucide="settings-2"></i><h3>إدارة وتشغيل وحوكمة الأوقاف</h3><p>تنظيم النظارة، تشغيل الأصول، ومتابعة الأداء وفق مؤشرات واضحة.</p></article>
            <article class="card"><i data-lucide="chart-no-axes-combined"></i><h3>تنمية واستثمار الأصول الوقفية</h3><p>تطوير العوائد وبناء مسارات استدامة مالية تحفظ الأصل وتعظم المنفعة.</p></article>
          </div>
        </div>
      </section>
      <section class="section board-preview">
        <div class="container split">
          <div class="section-copy">
            <p class="section-kicker">مجلس الإدارة</p>
            <h2>قيادة مؤسسية بخبرات متنوعة</h2>
            <p>يتولى مجلس الإدارة توجيه الجمعية ومتابعة مساراتها الاستراتيجية بما يعزز الشفافية والاستدامة.</p>
            <a class="button button--primary" href="board.html"><i data-lucide="users-round"></i>عرض مجلس الإدارة</a>
          </div>
          <div class="mini-board">
            <span><small>رئيس مجلس الإدارة</small><strong>محمد بن فاروق حلبي</strong></span><span><small>نائب الرئيس</small><strong>رأفت بن إحسان زارع</strong></span><span><small>عضو</small><strong>غفران بنت محمد خشيم</strong></span><span><small>عضو</small><strong>سعد بن فيض عثمان</strong></span><span><small>عضو</small><strong>ندى بنت خلف رحيم</strong></span>
          </div>
        </div>
      </section>
      <section class="cta-band">
        <div class="container cta-band__inner">
          <div><p class="section-kicker">ابدأ معنا</p><h2>هل لديك أصل أو فكرة وقفية تحتاج إلى تنظيم؟</h2></div>
          <a class="button button--light" href="contact.html"><i data-lucide="send"></i>تواصل مع الفريق</a>
        </div>
      </section>`
  },
  "about.html": {
    title: "عن جمعية أعيان",
    desc: "نبذة عن جمعية أعيان لإدارة وتنمية الأوقاف.",
    en: "en/about.html",
    body: pageHero("عن جمعية أعيان", "جمعية أهلية غير ربحية متخصصة في إدارة وتنمية الأوقاف", "نساعد على تأسيس وإدارة وتنمية الأصول الوقفية وحوكمتها وفق أفضل الممارسات المؤسسية.") + `
      <section class="section"><div class="container split">
        <div class="section-copy"><p class="section-kicker">من نحن</p><h2>نحو أوقاف أكثر انتظاما واستدامة</h2><p>جمعية أعيان لإدارة وتنمية الأوقاف هي جمعية أهلية غير ربحية تعمل في مجال تأسيس وإدارة وتنمية الأصول الوقفية وحوكمتها، بما يحقق الاستدامة المالية ويعظم الأثر الاجتماعي.</p></div>
        <div class="feature-grid"><article><i data-lucide="eye"></i><h3>رؤيتنا</h3><p>قطاع وقفي مؤسسي قادر على حفظ الأصول وتعظيم أثرها.</p></article><article><i data-lucide="target"></i><h3>رسالتنا</h3><p>تمكين الواقفين والجهات من بناء أوقاف منظمة ومستدامة.</p></article><article><i data-lucide="gem"></i><h3>قيمنا</h3><p>الأمانة، المهنية، الشفافية، الاستدامة، وتعظيم الأثر.</p></article></div>
      </div></section>
      <section class="section section--tint"><div class="container"><div class="section-heading"><div><p class="section-kicker">ما يميزنا</p><h2>عمل مؤسسي واضح ومقروء</h2></div></div><div class="card-grid three"><article class="card"><h3>تخصص وقفي</h3><p>تركيز كامل على الوقف وإدارته وتنميته بدلا من الخدمات العامة.</p></article><article class="card"><h3>حوكمة ومتابعة</h3><p>إجراءات ومؤشرات تساعد على قياس الأداء وتحسين القرار.</p></article><article class="card"><h3>شراكات فاعلة</h3><p>عمل متكامل مع الواقفين والجهات ذات العلاقة لخدمة المستفيدين.</p></article></div></div></section>`
  },
  "services.html": {
    title: "خدمات جمعية أعيان",
    desc: "خدمات تأسيس وإدارة وحوكمة وتنمية الأوقاف.",
    en: "en/services.html",
    body: pageHero("خدماتنا", "خدمات وقفية متكاملة", "من الاستشارة الأولى إلى الحوكمة والتشغيل وتنمية الأصول.") + servicesAr()
  },
  "governance.html": {
    title: "الحوكمة والبيانات الرسمية",
    desc: "البيانات الرسمية والحوكمة لجمعية أعيان.",
    en: "en/governance.html",
    body: pageHero("الحوكمة", "بيانات رسمية تعزز الثقة", "نضع البيانات الأساسية في متناول الزائر ونعمل على تطوير الإفصاح المؤسسي.") + `
      <section class="section"><div class="container"><div class="info-table"><div><span>الاسم</span><strong>جمعية أعيان لإدارة وتنمية الأوقاف</strong></div><div><span>الاسم بالإنجليزية</span><strong>Ayan for Management and Development of Endowments</strong></div><div><span>نوع الجهة</span><strong>جمعية أهلية غير ربحية</strong></div><div><span>رقم الترخيص</span><strong>1000863800</strong></div><div><span>الرقم الوطني الموحد</span><strong>7053934217</strong></div><div><span>جهة الإشراف</span><strong>الهيئة العامة للأوقاف</strong></div></div></div></section>
      <section class="section section--tint"><div class="container"><div class="card-grid three"><article class="card"><i data-lucide="clipboard-check"></i><h3>السياسات</h3><p>مساحة مخصصة لنشر سياسات الجمعية ولوائحها عند اعتمادها للنشر.</p></article><article class="card"><i data-lucide="bar-chart-3"></i><h3>التقارير</h3><p>يمكن لاحقا إضافة التقارير السنوية وتقارير الأثر والملفات التعريفية.</p></article><article class="card"><i data-lucide="badge-check"></i><h3>الامتثال</h3><p>إبراز جهة الإشراف والبيانات النظامية لرفع موثوقية الموقع.</p></article></div></div></section>`
  },
  "board.html": {
    title: "مجلس الإدارة",
    desc: "مجلس إدارة جمعية أعيان.",
    en: "en/board.html",
    body: pageHero("مجلس الإدارة", "قيادة الجمعية ومسارها الاستراتيجي", "صفحة مخصصة وسهلة الوصول لأعضاء مجلس الإدارة.") + boardAr()
  },
  "model.html": {
    title: "نموذج العمل والاستدامة",
    desc: "نموذج عمل جمعية أعيان ومصادر الإيرادات والاستدامة.",
    en: "en/model.html",
    body: pageHero("نموذج العمل", "استدامة مالية تخدم الأثر الوقفي", "تتنوع مصادر الإيرادات بما يدعم استمرار الخدمات وتعظيم أثر الأوقاف.") + `
      <section class="section"><div class="container"><div class="card-grid three"><article class="card"><i data-lucide="building-2"></i><h3>إدارة ونظارة الأوقاف</h3><p>خدمات إدارة وتشغيل مرتبطة بأصول وقفية ذات احتياج مؤسسي.</p></article><article class="card"><i data-lucide="file-cog"></i><h3>استشارات وخدمات التأسيس</h3><p>خدمات مهنية تساعد الواقفين والجهات في بناء الوقف على أساس واضح.</p></article><article class="card"><i data-lucide="handshake"></i><h3>عقود التشغيل</h3><p>شراكات تشغيلية مع جهات تحتاج إلى إدارة وقفية متخصصة.</p></article><article class="card"><i data-lucide="heart-handshake"></i><h3>تبرعات الأفراد والإسناد الحكومي</h3><p>مصادر داعمة توسع قدرة الجمعية على خدمة القطاع الوقفي.</p></article><article class="card"><i data-lucide="trending-up"></i><h3>عوائد الاستثمار</h3><p>عوائد موجهة لتعزيز الاستدامة المالية وحفظ القدرة التشغيلية.</p></article><article class="card"><i data-lucide="landmark"></i><h3>الأوقاف الخاصة الداعمة</h3><p>أوقاف تسهم في دعم رسالة الجمعية وبرامجها المتخصصة.</p></article></div></div></section>`
  },
  "contact.html": {
    title: "تواصل مع جمعية أعيان",
    desc: "بيانات التواصل ونموذج التواصل لجمعية أعيان.",
    en: "en/contact.html",
    body: contactAr()
  },
  "donate.html": {
    title: "دعم الجمعية",
    desc: "صفحة دعم جمعية أعيان.",
    en: "en/donate.html",
    body: pageHero("دعم الجمعية", "مساهمتك تعزز استدامة الخدمات الوقفية", "هذه الصفحة مهيأة للتطوير لاحقا عند اعتماد آلية التبرع أو الدفع المناسبة.") + `
      <section class="section"><div class="container split"><div class="section-copy"><p class="section-kicker">قريبا</p><h2>مسارات دعم أكثر وضوحا</h2><p>يمكن تطوير هذه الصفحة لاحقا لتشمل التبرع الإلكتروني، التحويل البنكي، أو دعم برامج محددة بعد اعتماد التفاصيل الرسمية.</p></div><div class="donate-box"><button>50 ر.س</button><button>100 ر.س</button><button>250 ر.س</button><button>500 ر.س</button><a class="button button--primary" href="contact.html">استفسر عن طرق الدعم</a></div></div></section>`
  }
};

const enPages = {
  "index.html": {
    title: "Ayan for Management and Development of Endowments",
    desc: "A civil nonprofit association specialized in managing and developing endowments.",
    ar: "../index.html",
    body: `
      <section class="hero">
        <div class="hero__image" role="img" aria-label="Modern office buildings"></div><div class="hero__shade"></div>
        <div class="container hero__content"><p class="eyebrow">Civil nonprofit association supervised by the General Authority for Awqaf</p><h1>Ayan for Management and Development of Endowments</h1><p>We establish, manage, develop, and govern endowment assets according to institutional best practices to support financial sustainability and social impact.</p><div class="hero__actions"><a class="button button--primary" href="services.html"><i data-lucide="briefcase-business"></i>Explore Services</a><a class="button button--ghost" href="contact.html"><i data-lucide="message-circle"></i>Contact Us</a></div></div>
      </section>
      <section class="official-strip"><div class="container official-strip__grid"><div><span>Type</span><strong>Civil Association</strong></div><div><span>Supervisor</span><strong>General Authority for Awqaf</strong></div><div><span>Unified National No.</span><strong>7053934217</strong></div><div><span>License No.</span><strong>1000863800</strong></div></div></section>
      <section class="section"><div class="container split"><div class="section-copy"><p class="section-kicker">About Ayan</p><h2>A specialized endowment platform for sustainable impact</h2><p>Ayan supports endowers and nonprofit entities in turning endowment intentions into structured assets with clear governance, management, and development pathways.</p><a class="text-link" href="about.html">Learn more</a></div><div class="feature-grid"><article><i data-lucide="file-signature"></i><h3>Endowment Setup</h3><p>Planning the legal and operational path from concept to documentation.</p></article><article><i data-lucide="shield-check"></i><h3>Governance</h3><p>Clear policies, roles, and reporting practices.</p></article><article><i data-lucide="trending-up"></i><h3>Asset Development</h3><p>Improving returns while preserving the endowment purpose.</p></article></div></div></section>`
  },
  "about.html": { title: "About Ayan", desc: "About Ayan association.", ar: "../about.html", body: enSimpleHero("About Ayan", "A civil nonprofit association specialized in endowments") + `<section class="section"><div class="container split"><div class="section-copy"><p class="section-kicker">Who We Are</p><h2>Building structured and sustainable endowments</h2><p>Ayan for Management and Development of Endowments is a civil nonprofit association focused on establishing, managing, developing, and governing endowment assets according to institutional best practices.</p></div><div class="feature-grid"><article><h3>Vision</h3><p>An institutional endowment sector that preserves assets and maximizes impact.</p></article><article><h3>Mission</h3><p>Enable endowers and entities to build organized, sustainable endowments.</p></article><article><h3>Values</h3><p>Trust, professionalism, transparency, sustainability, and impact.</p></article></div></div></section>` },
  "services.html": { title: "Services", desc: "Ayan services.", ar: "../services.html", body: enSimpleHero("Services", "Endowment services from setup to development") + servicesEn() },
  "governance.html": { title: "Governance", desc: "Official information.", ar: "../governance.html", body: enSimpleHero("Governance", "Official information that builds trust") + `<section class="section"><div class="container"><div class="info-table"><div><span>Name</span><strong>Ayan for Management and Development of Endowments</strong></div><div><span>Arabic Name</span><strong>جمعية أعيان لإدارة وتنمية الأوقاف</strong></div><div><span>Type</span><strong>Civil nonprofit association</strong></div><div><span>License No.</span><strong>1000863800</strong></div><div><span>Unified National No.</span><strong>7053934217</strong></div><div><span>Supervisor</span><strong>General Authority for Awqaf</strong></div></div></div></section>` },
  "board.html": { title: "Board", desc: "Board members.", ar: "../board.html", body: enSimpleHero("Board of Directors", "Accessible leadership page") + boardEn() },
  "model.html": { title: "Operating Model", desc: "Sustainability model.", ar: "../model.html", body: enSimpleHero("Operating Model", "Revenue and sustainability sources") + `<section class="section"><div class="container"><div class="card-grid three"><article class="card"><h3>Endowment Management</h3><p>Management and supervision services for endowment assets.</p></article><article class="card"><h3>Setup Services</h3><p>Professional consulting for endowment establishment.</p></article><article class="card"><h3>Operating Contracts</h3><p>Operational partnerships with entities needing specialized management.</p></article><article class="card"><h3>Individual Donations and Government Support</h3><p>Supportive sources that expand service capacity.</p></article><article class="card"><h3>Investment Returns</h3><p>Returns that strengthen financial sustainability.</p></article><article class="card"><h3>Supporting Private Endowments</h3><p>Endowments dedicated to supporting Ayan's mission.</p></article></div></div></section>` },
  "contact.html": { title: "Contact", desc: "Contact Ayan.", ar: "../contact.html", body: contactEn() },
  "donate.html": { title: "Support Ayan", desc: "Support page.", ar: "../donate.html", body: enSimpleHero("Support Ayan", "Your contribution supports sustainable endowment services") + `<section class="section"><div class="container split"><div class="section-copy"><p class="section-kicker">Coming Next</p><h2>Clearer support pathways</h2><p>This page is prepared for future donation, bank transfer, or program support details once officially approved.</p></div><div class="donate-box"><button>50 SAR</button><button>100 SAR</button><button>250 SAR</button><button>500 SAR</button><a class="button button--primary" href="contact.html">Ask About Support</a></div></div></section>` }
};

function pageHero(kicker, title, text) {
  return `<section class="page-hero"><div class="container"><p class="section-kicker">${kicker}</p><h1>${title}</h1><p>${text}</p></div></section>`;
}

function enSimpleHero(kicker, title) {
  return `<section class="page-hero"><div class="container"><p class="section-kicker">${kicker}</p><h1>${title}</h1><p>A concise English version is available for team review and demo sharing.</p></div></section>`;
}

function servicesAr() {
  return `<section class="section"><div class="container"><div class="card-grid three"><article class="card"><i data-lucide="file-signature"></i><h3>صياغة وتأسيس الأوقاف</h3><p>إعداد التصورات الأولية والوثائق والمتطلبات التي تساعد على تأسيس الوقف بوضوح.</p></article><article class="card"><i data-lucide="landmark"></i><h3>إدارة الأوقاف وتشغيلها</h3><p>تنظيم العمليات اليومية ومتابعة الالتزامات المرتبطة بالأصول الوقفية.</p></article><article class="card"><i data-lucide="shield-check"></i><h3>حوكمة النظارة</h3><p>بناء السياسات والصلاحيات ومؤشرات المتابعة المناسبة للوقف.</p></article><article class="card"><i data-lucide="bar-chart-3"></i><h3>دراسات الجدوى</h3><p>تقييم الفرص وتحليل قدرة الأصل على تحقيق عائد مستدام.</p></article><article class="card"><i data-lucide="presentation"></i><h3>التدريب والتأهيل</h3><p>برامج معرفية للنظار والفرق العاملة في القطاع الوقفي.</p></article><article class="card"><i data-lucide="badge-check"></i><h3>متابعة الأداء والأثر</h3><p>تقارير ومؤشرات تساعد على قراءة النتائج وتحسين القرار.</p></article></div></div></section><section class="section section--tint"><div class="container"><div class="process"><div><strong>1</strong><span>استقبال الطلب</span></div><div><strong>2</strong><span>دراسة الاحتياج</span></div><div><strong>3</strong><span>إعداد المقترح</span></div><div><strong>4</strong><span>التنفيذ والمتابعة</span></div></div></div></section>`;
}

function servicesEn() {
  return `<section class="section"><div class="container"><div class="card-grid three"><article class="card"><h3>Endowment Setup</h3><p>Concepts, documentation, and requirements for clear establishment.</p></article><article class="card"><h3>Management and Operation</h3><p>Daily operating structure and asset-related follow-up.</p></article><article class="card"><h3>Governance</h3><p>Policies, roles, and performance indicators.</p></article><article class="card"><h3>Feasibility Studies</h3><p>Evaluating opportunities and sustainable return potential.</p></article><article class="card"><h3>Training</h3><p>Knowledge programs for trustees and teams.</p></article><article class="card"><h3>Impact Tracking</h3><p>Reports and indicators to improve decisions.</p></article></div></div></section>`;
}

function boardAr() {
  const members = [
    ["محمد بن فاروق حلبي", "رئيس مجلس الإدارة"],
    ["رأفت بن إحسان زارع", "نائب الرئيس"],
    ["غفران بنت محمد خشيم", "عضو"],
    ["سعد بن فيض عثمان", "عضو"],
    ["ندى بنت خلف رحيم", "عضو"],
  ];
  return `<section class="section"><div class="container"><div class="board-grid">${members.map(([name, role]) => `<article class="member-card"><div>${name.slice(0, 1)}</div><p>${role}</p><h3>${name}</h3></article>`).join("")}</div></div></section>`;
}

function boardEn() {
  const members = [
    ["Mohammed bin Farouk Halabi", "Chairman"],
    ["Raafat bin Ihsan Zarea", "Vice Chairman"],
    ["Ghufran bint Mohammed Khashim", "Member"],
    ["Saad bin Faydh Othman", "Member"],
    ["Nada bint Khalaf Rahim", "Member"],
  ];
  return `<section class="section"><div class="container"><div class="board-grid">${members.map(([name, role]) => `<article class="member-card"><div>${name.slice(0, 1)}</div><p>${role}</p><h3>${name}</h3></article>`).join("")}</div></div></section>`;
}

function contactAr() {
  return pageHero("تواصل معنا", "نسعد بالتواصل معك", "للاستفسار عن تأسيس الأوقاف أو إدارتها أو خدمات الحوكمة والتطوير.") + `<section class="section"><div class="container contact-grid"><div class="contact-cards"><a class="contact-card" href="tel:0563570400"><i data-lucide="phone"></i><span>الهاتف</span><strong>0563570400</strong></a><a class="contact-card" href="https://wa.me/966563570400"><i data-lucide="message-circle"></i><span>واتساب</span><strong>مراسلة مباشرة</strong></a><a class="contact-card" href="https://www.instagram.com/ayan_org_sa/"><i data-lucide="instagram"></i><span>انستغرام</span><strong>@ayan_org_sa</strong></a><a class="contact-card" href="https://ayan.org.sa/"><i data-lucide="globe"></i><span>الموقع الرسمي</span><strong>ayan.org.sa</strong></a><div class="contact-card"><i data-lucide="map-pin"></i><span>المقر الرئيسي</span><strong>المدينة المنورة - حي العيون، طريق الملك عبدالله الفرعي</strong></div></div>${formAr()}</div></section>`;
}

function contactEn() {
  return enSimpleHero("Contact Us", "We would be glad to hear from you") + `<section class="section"><div class="container contact-grid"><div class="contact-cards"><a class="contact-card" href="tel:0563570400"><i data-lucide="phone"></i><span>Phone</span><strong>0563570400</strong></a><a class="contact-card" href="https://wa.me/966563570400"><i data-lucide="message-circle"></i><span>WhatsApp</span><strong>Direct message</strong></a><a class="contact-card" href="https://www.instagram.com/ayan_org_sa/"><i data-lucide="instagram"></i><span>Instagram</span><strong>@ayan_org_sa</strong></a><a class="contact-card" href="https://ayan.org.sa/"><i data-lucide="globe"></i><span>Official website</span><strong>ayan.org.sa</strong></a><div class="contact-card"><i data-lucide="map-pin"></i><span>Head Office</span><strong>Medina, Al Oyoun district, King Abdullah Branch Road</strong></div></div>${formEn()}</div></section>`;
}

function formAr() {
  return `<form class="contact-form" data-web3forms="ready"><input type="hidden" name="access_key" value="PASTE_YOUR_WEB3FORMS_ACCESS_KEY_HERE"><input type="hidden" name="subject" value="رسالة جديدة من موقع جمعية أعيان"><h2>نموذج التواصل</h2><label><span>الاسم</span><input name="name" required placeholder="اكتب اسمك"></label><label><span>البريد الإلكتروني</span><input type="email" name="email" required placeholder="name@example.com"></label><label><span>رقم الجوال</span><input name="phone" inputmode="tel" placeholder="05xxxxxxxx"></label><label><span>نوع الاستفسار</span><select name="inquiry_type"><option>استشارة وقفية</option><option>إدارة أو حوكمة وقف</option><option>شراكة أو تعاون</option><option>دعم الجمعية</option><option>استفسار عام</option></select></label><label><span>الرسالة</span><textarea name="message" required rows="5" placeholder="اكتب رسالتك هنا"></textarea></label><button class="button button--primary" type="submit"><i data-lucide="send"></i>إرسال الرسالة</button><p class="form-note">لتفعيل النموذج: ضع مفتاح Web3Forms بدلا من النص الموجود في حقل access_key.</p><p class="form-status" role="status"></p></form>`;
}

function formEn() {
  return `<form class="contact-form" data-web3forms="ready"><input type="hidden" name="access_key" value="PASTE_YOUR_WEB3FORMS_ACCESS_KEY_HERE"><input type="hidden" name="subject" value="New message from Ayan website"><h2>Contact Form</h2><label><span>Name</span><input name="name" required placeholder="Your name"></label><label><span>Email</span><input type="email" name="email" required placeholder="name@example.com"></label><label><span>Mobile</span><input name="phone" inputmode="tel" placeholder="+966"></label><label><span>Inquiry Type</span><select name="inquiry_type"><option>Endowment consultation</option><option>Management or governance</option><option>Partnership</option><option>Support Ayan</option><option>General inquiry</option></select></label><label><span>Message</span><textarea name="message" required rows="5" placeholder="Write your message"></textarea></label><button class="button button--primary" type="submit"><i data-lucide="send"></i>Send Message</button><p class="form-note">To activate this form, replace the access_key placeholder with your Web3Forms key.</p><p class="form-status" role="status"></p></form>`;
}

function layout({ lang, dir, title, desc, body, nav, altHref, altLabel, prefix = "" }) {
  const logo = `${prefix}assets/ayan-logo.png`;
  const links = nav.map(([label, href]) => `<a href="${href}">${label}</a>`).join("");
  const donateHref = "donate.html";
  return `<!doctype html>
<html lang="${lang}" dir="${dir}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title}</title>
    <meta name="description" content="${desc}" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800;900&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="${prefix}styles.css" />
  </head>
  <body>
    <header class="site-header">
      <div class="container nav">
        <a class="brand" href="index.html" aria-label="${lang === "ar" ? "جمعية أعيان" : "Ayan"}"><img src="${logo}" alt="${lang === "ar" ? "شعار جمعية أعيان" : "Ayan logo"}"><span><strong>${lang === "ar" ? "جمعية أعيان" : "Ayan"}</strong><small>${lang === "ar" ? "لإدارة وتنمية الأوقاف" : "Endowment Management and Development"}</small></span></a>
        <button class="menu-toggle" type="button" aria-label="${lang === "ar" ? "فتح القائمة" : "Open menu"}" aria-expanded="false"><i data-lucide="menu"></i></button>
        <nav class="nav-links" aria-label="${lang === "ar" ? "القائمة الرئيسية" : "Main navigation"}">${links}</nav>
        <div class="header-actions">
          <a class="language-link" href="${altHref}">${altLabel}</a>
          <a class="nav-cta" href="${donateHref}"><i data-lucide="heart-handshake"></i>${lang === "ar" ? "دعم الجمعية" : "Support"}</a>
        </div>
      </div>
    </header>
    <main>${body}</main>
    <footer class="footer">
      <div class="container footer__grid">
        <div><a class="brand brand--footer" href="index.html"><img src="${prefix}assets/ayan-logo-white.png" alt=""><span><strong>${lang === "ar" ? "جمعية أعيان" : "Ayan"}</strong><small>${lang === "ar" ? "لإدارة وتنمية الأوقاف" : "Endowment Management and Development"}</small></span></a><p>${lang === "ar" ? "جمعية أهلية غير ربحية متخصصة في تأسيس وإدارة وتنمية الأصول الوقفية وحوكمتها." : "A civil nonprofit association specialized in establishing, managing, developing, and governing endowment assets."}</p></div>
        <div><h3>${lang === "ar" ? "روابط سريعة" : "Quick Links"}</h3>${links}</div>
        <div><h3>${lang === "ar" ? "بيانات رسمية" : "Official Info"}</h3><p>${lang === "ar" ? "الرقم الوطني الموحد: 7053934217" : "Unified National No.: 7053934217"}</p><p>${lang === "ar" ? "رقم الترخيص: 1000863800" : "License No.: 1000863800"}</p><p>${lang === "ar" ? "تحت إشراف الهيئة العامة للأوقاف" : "Supervised by the General Authority for Awqaf"}</p></div>
        <div><h3>${lang === "ar" ? "تواصل" : "Contact"}</h3><p>${lang === "ar" ? "المدينة المنورة - حي العيون" : "Medina, Al Oyoun district"}</p><p>0563570400</p><p>@ayan_org_sa</p></div>
      </div>
      <div class="container footer__bottom"><span>© 2026 ${lang === "ar" ? "جمعية أعيان. جميع الحقوق محفوظة." : "Ayan. All rights reserved."}</span><span>${lang === "ar" ? "نسخة تجريبية للمراجعة والنشر." : "Demo version for review and sharing."}</span></div>
    </footer>
    <script src="https://unpkg.com/lucide@latest/dist/umd/lucide.min.js"></script>
    <script src="${prefix}script.js"></script>
  </body>
</html>`;
}

await mkdir(new URL("./en/", root), { recursive: true });

for (const [file, page] of Object.entries(arPages)) {
  await writeFile(new URL(file, root), layout({ lang: "ar", dir: "rtl", title: page.title, desc: page.desc, body: page.body, nav: arNav, altHref: page.en, altLabel: "EN" }), "utf8");
}

for (const [file, page] of Object.entries(enPages)) {
  await writeFile(new URL(`en/${file}`, root), layout({ lang: "en", dir: "ltr", title: page.title, desc: page.desc, body: page.body, nav: enNav, altHref: page.ar, altLabel: "العربية", prefix: "../" }), "utf8");
}
