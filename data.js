/* ==========================================================================
   Herfati | حرفتي — Mock Database
   بيانات تجريبية تُستخدم كبذرة (Seed) عند أول تشغيل، وتُنسخ إلى LocalStorage
   ليتم تعديلها أثناء الاستخدام. عند الربط بـ Backend لاحقًا، استبدل دوال DB
   في app.js بنداءات API حقيقية دون تغيير الواجهات.
   ========================================================================== */
window.HERFATI = (function () {
  const d = (days) => new Date(Date.now() - days * 864e5).toISOString();
  const h = (days, hour, min = 0) => {
    const t = new Date(Date.now() - days * 864e5);
    t.setHours(hour, min, 0, 0);
    return t.toISOString();
  };

  /* ---------- التصنيفات ---------- */
  const categories = [
    { id: 'plumbing', name: 'سباكة', desc: 'أعطال السباكة وتسليك المجاري وتمديدات المياه', icon: 'wrench' },
    { id: 'electrical', name: 'كهرباء', desc: 'تأسيسات وتمديدات كهربائية وإصلاح أعطال', icon: 'bolt' },
    { id: 'carpentry', name: 'نجارة وأثاث', desc: 'تفصيل وإصلاح الأثاث والأبواب والمطابخ', icon: 'hammer' },
    { id: 'painting', name: 'دهانات وديكور', desc: 'دهانات حوائط وتشطيبات وديكورات حديثة', icon: 'paint' },
    { id: 'ac', name: 'تكييف وتبريد', desc: 'تركيب وصيانة وغسيل جميع أنواع التكييفات', icon: 'snow' },
    { id: 'cleaning', name: 'نظافة منازل', desc: 'تنظيف شامل وتعقيم للشقق والفلل والمكاتب', icon: 'sparkles' },
    { id: 'metalwork', name: 'حدادة ولحام', desc: 'لحام وأعمال حديدية وتركيب شبابيك', icon: 'flame' },
    { id: 'upholstery', name: 'تنجيد وستائر', desc: 'تنجيد الأثاث وتفصيل وتركيب الستائر', icon: 'sofa' },
    { id: 'gypsum', name: 'جبس وديكورات', desc: 'أسقف جبسية وديكورات حائط عصرية', icon: 'layers' },
    { id: 'tiling', name: 'رخام وسيراميك', desc: 'تركيب وتلميع الرخام والسيراميك والبورسلين', icon: 'grid' },
    { id: 'appliances', name: 'أجهزة منزلية', desc: 'صيانة الغسالات والثلاجات والبوتاجازات', icon: 'plug' },
    { id: 'locksmith', name: 'مفاتيح وأقفال', desc: 'فك أقفال ونسخ مفاتيح وتأمين الأبواب', icon: 'key' },
  ];

  /* ---------- الحرفيون ---------- */
  const providers = [
    { id: 'p1', name: 'أحمد سمير', title: 'سباك محترف', cat: 'plumbing', city: 'القاهرة', area: 'مدينة نصر', rating: 4.9, reviews: 187, jobs: 1280, years: 12, price: 150, verified: true, featured: true, available: true, resp: 'يرد خلال ~15 دقيقة', ontime: 98, member: '2019', phone: '01001234567', email: 'ahmed.samir@demo.com', plan: 'pro', status: 'active',
      bio: 'سباك محترف بخبرة أكثر من 12 سنة في أعمال السباكة المنزلية والتجارية. متخصص في كشف التسربات وتسليك البالوعات وتمديدات الحمامات والمطابخ. أضمن شغلي بضمان حقيقي، وألتزم بالمواعيد.',
      skills: ['تسليك بالوعات', 'كشف تسربات', 'تمديدات صحية', 'تركيب أدوات صحية', 'سخانات'] },
    { id: 'p2', name: 'محمود عادل', title: 'فني كهرباء', cat: 'electrical', city: 'الجيزة', area: 'الدقي', rating: 4.8, reviews: 143, jobs: 940, years: 9, price: 200, verified: true, featured: true, available: true, resp: 'يرد خلال ~10 دقائق', ontime: 96, member: '2020', phone: '01011234568', email: 'mahmoud.adel@demo.com', plan: 'pro', status: 'active',
      bio: 'فني كهرباء مرخص خبرة 9 سنوات في التأسيسات الكهربائية للمنازل والشركات، تركيب اللوحات والعدادات، وإصلاح جميع الأعطال الكهربائية بأحدث الأجهزة.',
      skills: ['تأسيس كهرباء', 'لوحات توزيع', 'إضاءة ونجف', 'أعطال كهربائية', 'سخانات'] },
    { id: 'p3', name: 'الحاج سيد عبدالرحمن', title: 'نجار مسلح وأثاث', cat: 'carpentry', city: 'القاهرة', area: 'حلوان', rating: 4.9, reviews: 211, jobs: 1560, years: 18, price: 300, verified: true, featured: true, available: false, resp: 'يرد خلال ~30 دقيقة', ontime: 97, member: '2018', phone: '01021234569', email: 'sayeed.carp@demo.com', plan: 'business', status: 'active',
      bio: 'نجار ابن كار بخبرة 18 سنة في تفصيل المطابخ الخشبية والأثاث المنزلي. شغال بالإيد الواحدة من الخامة للتشطيب، وعندي ورشة مجهزة بالكامل.',
      skills: ['مطابخ خشبية', 'دواليب وغرف نوم', 'إصلاح أبواب', 'ديكورات خشبية', 'أرضيات باركيه'] },
    { id: 'p4', name: 'كريم فتحي', title: 'فني تكييف وتبريد', cat: 'ac', city: 'القاهرة', area: 'المعادي', rating: 4.7, reviews: 98, jobs: 620, years: 7, price: 250, verified: true, featured: true, available: true, resp: 'يرد خلال ~20 دقيقة', ontime: 94, member: '2021', phone: '01031234570', email: 'karim.ac@demo.com', plan: 'pro', status: 'active',
      bio: 'متخصص في تركيب وصيانة التكييفات السبليت والشباك والمركزي. غسيل وتعقيم وحدات، شحن فريون، وكشف الأعطال بأجهزة حديثة.',
      skills: ['تركيب سبليت', 'غسيل تكييف', 'شحن فريون', 'صيانة كمبروسر', 'تكييف مركزي'] },
    { id: 'p5', name: 'عمرو حسن', title: 'مقاول دهانات', cat: 'painting', city: 'الجيزة', area: 'الشيخ زايد', rating: 4.8, reviews: 120, jobs: 450, years: 10, price: 350, verified: true, featured: true, available: true, resp: 'يرد خلال ~25 دقيقة', ontime: 95, member: '2020', phone: '01041234571', email: 'amro.paint@demo.com', plan: 'pro', status: 'active',
      bio: 'مقاول دهانات وديكورات بخبرة 10 سنوات. دهانات حوائط بجميع الخامات، تشطيبات إسفنجية وورق حائط، وتنفيذ ديكورات حديثة بمعايير عالية.',
      skills: ['دهانات حوائط', 'ورق حائط', 'تشطيبات إسفنجية', 'معالجة رطوبة', 'ديكورات'] },
    { id: 'p6', name: 'مصطفى كامل', title: 'فني أجهزة منزلية', cat: 'appliances', city: 'القاهرة', area: 'شبرا', rating: 4.6, reviews: 76, jobs: 830, years: 11, price: 150, verified: true, featured: false, available: true, resp: 'يرد خلال ~20 دقيقة', ontime: 92, member: '2019', phone: '01051234572', email: 'mostafa.app@demo.com', plan: 'free', status: 'active',
      bio: 'صيانة جميع الأجهزة المنزلية: غسالات، ثلاجات، بوتاجازات، سخانات. قطع غيار أصلية وضمان على الصيانة.',
      skills: ['صيانة غسالات', 'ثلاجات', 'بوتاجازات', 'مجففات', 'سخانات'] },
    { id: 'p7', name: 'إبراهيم صالح', title: 'حداد ولحام', cat: 'metalwork', city: 'القاهرة', area: '15 مايو', rating: 4.7, reviews: 64, jobs: 380, years: 14, price: 200, verified: true, featured: false, available: true, resp: 'يرد خلال ~35 دقيقة', ontime: 93, member: '2020', phone: '01061234573', email: 'ibrahim.metal@demo.com', plan: 'free', status: 'active',
      bio: 'جميع أعمال الحدادة واللحام: شبابيك حديد، بوابات، سلالم، هناجر خفيفة، ولحام جميع المعادن بالكهرباء والغاز.',
      skills: ['لحام كهرباء', 'شبابيك حديد', 'بوابات', 'سلالم', 'تربيزات'] },
    { id: 'p8', name: 'حسام الدين', title: 'فني جبس وديكور', cat: 'gypsum', city: 'الجيزة', area: '6 أكتوبر', rating: 4.8, reviews: 89, jobs: 310, years: 6, price: 400, verified: true, featured: true, available: true, resp: 'يرد خلال ~15 دقيقة', ontime: 97, member: '2021', phone: '01071234574', email: 'hossam.gypsum@demo.com', plan: 'pro', status: 'active',
      bio: 'تصميم وتنفيذ أسقف جبسية وديكورات حائط عصرية، جبس بورد، كورنيش، وإضاءة مخفية. تنفيذ على أحدث الموديلات.',
      skills: ['أسقف جبسية', 'جبس بورد', 'كورنيش', 'إضاءة مخفية', 'قواطع جبس'] },
    { id: 'p9', name: 'وليد النجار', title: 'فني رخام وسيراميك', cat: 'tiling', city: 'القاهرة', area: 'التجمع الخامس', rating: 4.9, reviews: 102, jobs: 540, years: 8, price: 280, verified: true, featured: false, available: true, resp: 'يرد خلال ~30 دقيقة', ontime: 96, member: '2020', phone: '01081234575', email: 'walid.tile@demo.com', plan: 'pro', status: 'pending',
      bio: 'تركيب سيراميك ورخام وبورسلين بجميع المقاسات، جلي وتلميع الرخام، وتشطيب واجهات. شغل نظيف بميزان حساس.',
      skills: ['تركيب سيراميك', 'رخام وبورسلين', 'جلي رخام', 'واجهات', 'ترميم'] },
    { id: 'p10', name: 'طارق محمود', title: 'تنجيد أرضي وكنب', cat: 'upholstery', city: 'القاهرة', area: 'الزيتون', rating: 4.7, reviews: 58, jobs: 260, years: 13, price: 220, verified: false, featured: false, available: true, resp: 'يرد خلال ~40 دقيقة', ontime: 91, member: '2019', phone: '01091234576', email: 'tarek.uph@demo.com', plan: 'free', status: 'active',
      bio: 'تنجيد الكنب والأنتريهات والكراسي بجميع أنواع الأقمشة، تغيير الإسفنج، وإصلاح الهياكل الخشبية.',
      skills: ['تنجيد كنب', 'تغيير إسفنج', 'إصلاح هياكل', 'أقمشة مستوردة'] },
    { id: 'p11', name: 'هاني السيد', title: 'شركة نظافة منازل', cat: 'cleaning', city: 'القاهرة', area: 'المهندسين', rating: 4.8, reviews: 164, jobs: 970, years: 6, price: 180, verified: true, featured: true, available: true, resp: 'يرد خلال ~10 دقائق', ontime: 99, member: '2020', phone: '01101234577', email: 'hany.clean@demo.com', plan: 'business', status: 'active',
      bio: 'فريق مدرب ومواد معتمدة آمنة على الأطفال. تنظيف شامل للشقق والفلل والمكاتب مع تعقيم كامل بعد التنظيف.',
      skills: ['تنظيف شامل', 'تعقيم', 'تنظيف كنب وسجاد', 'تلميع أرضيات', 'تنظيف واجهات'] },
    { id: 'p12', name: 'أمل محمد', title: 'تفصيل وتركيب ستائر', cat: 'upholstery', city: 'الجيزة', area: 'فيصل', rating: 4.9, reviews: 77, jobs: 410, years: 9, price: 190, verified: true, featured: true, available: true, resp: 'يرد خلال ~20 دقيقة', ontime: 98, member: '2020', phone: '01111234578', email: 'amal.curtain@demo.com', plan: 'pro', status: 'active',
      bio: 'متخصصة في تفصيل وتركيب الستائر والمفروشات بخامات مصرية ومستوردة، مع خدمة معاينة مجانية داخل المنزل للسيدات والعائلات.',
      skills: ['ستائر قماش', 'ستائر رأسية', 'مفروشات', 'خداديات', 'معاينة منزلية'] },
  ];

  /* ---------- الخدمات ---------- */
  const services = [
    { id: 's1', pid: 'p1', cat: 'plumbing', title: 'تسليك بالوعات وأحواض', desc: 'تسليك كامل لبالوعات المطبخ والحمام باستخدام ماكينة تسليك حديثة مع ضمان عدم الانسداد لمدة 30 يوم.', price: 200, unit: 'للمهمة', dur: '1-2 ساعة', rating: 4.9, orders: 340, img: 'plumbing.jpg', inc: ['معاينة مجانية', 'ضمان 30 يوم', 'ماكينة تسليك حديثة'], popular: true },
    { id: 's2', pid: 'p1', cat: 'plumbing', title: 'كشف وإصلاح تسربات المياه', desc: 'كشف تسربات المياه بالحساسات الصوتية الحديثة دون تكسير، مع إصلاح التسريب وضمان كتابي على العمل.', price: 350, unit: 'للمهمة', dur: '2-3 ساعات', rating: 4.8, orders: 210, img: 'plumbing.jpg', inc: ['جهاز كشف إلكتروني', 'إصلاح شامل', 'ضمان سنة'] },
    { id: 's3', pid: 'p1', cat: 'plumbing', title: 'تمديدات سباكة حمام كامل', desc: 'تمديدات مواسير حمام كامل من المحابس حتى التغذية، بمواسير PP-R الألماني مع اختبار ضغط قبل التشطيب.', price: 1800, unit: 'للمشروع', dur: '1-2 يوم', rating: 4.9, orders: 88, img: 'plumbing.jpg', inc: ['مواسير PP-R', 'اختبار ضغط', 'ضمان 5 سنوات'] },
    { id: 's4', pid: 'p2', cat: 'electrical', title: 'تأسيس كهرباء شقة', desc: 'تأسيس كهربائي كامل لشقة جديدة: تمديدات، علب، لوحة توزيع حديثة، وخراطيم معتمدة مطابقة للمواصفات.', price: 4500, unit: 'للمشروع', dur: '2-4 أيام', rating: 4.8, orders: 156, img: 'electrical.jpg', inc: ['لوحة توزيع', 'خراطيم معتمدة', 'مخطط كهربائي'], popular: true },
    { id: 's5', pid: 'p2', cat: 'electrical', title: 'تركيب وإصلاح سخانات', desc: 'تركيب سخانات كهرباء وغاز، وإصلاح أعطال السخانات مع توفير قطع الغيار الأصلية.', price: 150, unit: 'للمهمة', dur: '1 ساعة', rating: 4.7, orders: 195, img: 'electrical.jpg', inc: ['قطع أصلية', 'فحص أمان مجاني', 'ضمان 90 يوم'] },
    { id: 's6', pid: 'p2', cat: 'electrical', title: 'تركيب نجف وإضاءة', desc: 'تركيب النجف والإضاءة المخفية والسبوتات مع توفير الإضاءة الموفرة عند الطلب.', price: 120, unit: 'للقطعة', dur: '30-60 دقيقة', rating: 4.9, orders: 260, img: 'electrical.jpg', inc: ['تركيب احترافي', 'موازنة النجف', 'تنظيف بعد التركيب'] },
    { id: 's7', pid: 'p3', cat: 'carpentry', title: 'تفصيل مطبخ خشبي', desc: 'تفصيل مطبخ خشبي حسب المقاسات مع جميع الإكسسوارات (مفصلات سوفت كلوز، أرفف، دراعات) بأحدث الموديلات.', price: 12000, unit: 'للمشروع', dur: '10-15 يوم', rating: 4.9, orders: 62, img: 'carpentry.jpg', inc: ['مفصلات سوفت كلوز', 'ضمان 5 سنوات', 'تركيب مجاني'] },
    { id: 's8', pid: 'p3', cat: 'carpentry', title: 'إصلاح أثاث وأبواب', desc: 'إصلاح الأبواب المتهالكة، تغيير المفصلات والأقفال، وضبط الأثاث الخشبي المتضرر.', price: 300, unit: 'للمهمة', dur: '1-3 ساعات', rating: 4.8, orders: 180, img: 'carpentry.jpg', inc: ['معاينة مجانية', 'قطع أصلية', 'ضمان 90 يوم'] },
    { id: 's9', pid: 'p4', cat: 'ac', title: 'غسيل وصيانة تكييف', desc: 'غسيل وتعقيم الوحدة الداخلية والخارجية، فحص الفريون والضغط، وتنظيف الفلاتر بمواد معتمدة.', price: 350, unit: 'للجهاز', dur: '1 ساعة', rating: 4.8, orders: 420, img: 'ac.jpg', inc: ['غسيل شامل', 'فحص فريون', 'تعقيم'], popular: true },
    { id: 's10', pid: 'p4', cat: 'ac', title: 'تركيب تكييف سبليت', desc: 'تركيب تكييف سبليت 1.5 و2.25 حصان مع تأسيس النحاس والتصريف وعمل اختبار تشغيل كامل.', price: 800, unit: 'للجهاز', dur: '2-3 ساعات', rating: 4.7, orders: 230, img: 'ac.jpg', inc: ['مواسير نحاس', 'اختبار تشغيل', 'ضمان تركيب'] },
    { id: 's11', pid: 'p5', cat: 'painting', title: 'دهان شقة 100م²', desc: 'دهان كامل للشقة: معجون، سنفرة، وجهين دهان بلاستيك من خامات جوتن أو سيبس حسب اختيارك.', price: 6000, unit: 'للمشروع', dur: '3-5 أيام', rating: 4.8, orders: 140, img: 'painting.jpg', inc: ['خامات جوتن/سيبس', 'نقل عفش خفيف', 'تنظيف نهائي'], popular: true },
    { id: 's12', pid: 'p8', cat: 'gypsum', title: 'ديكورات جبس بورد', desc: 'تصميم وتنفيذ أسقف جبس بورد حديثة مع إضاءة مخفية وسبوتات حسب رغبتك.', price: 450, unit: 'للمتر', dur: '2-4 أيام', rating: 4.8, orders: 96, img: 'tiling.jpg', inc: ['تصميم مجاني', 'إضاءة مخفية', 'ضمان سنتين'] },
    { id: 's13', pid: 'p9', cat: 'tiling', title: 'تركيب سيراميك ورخام', desc: 'تركيب سيراميك وبورسلين للحوائط والأرضيات بميزان حساس ومواد لاصقة ألمانية.', price: 220, unit: 'للمتر', dur: '2-6 أيام', rating: 4.9, orders: 175, img: 'tiling.jpg', inc: ['مواد لاصقة ألمانية', 'ميزان حساس', 'ضمان سنة'] },
    { id: 's14', pid: 'p9', cat: 'tiling', title: 'تلميع وجلي رخام', desc: 'جلي وتلميع الأرضيات الرخامية لإزالة الخدوش وإعادة اللمعان باستخدام ماكينات حديثة.', price: 180, unit: 'للمتر', dur: '1-2 يوم', rating: 4.8, orders: 88, img: 'tiling.jpg', inc: ['ماكينات حديثة', 'مواد تلميع', 'نتيجة فورية'], popular: true },
    { id: 's15', pid: 'p6', cat: 'appliances', title: 'صيانة غسالات وثلاجات', desc: 'كشف وإصلاح أعطال الغسالات والثلاجات في المنزل مع قطع غيار أصلية وضمان على الصيانة.', price: 250, unit: 'للمهمة', dur: '1-2 ساعة', rating: 4.6, orders: 310, img: 'plumbing.jpg', inc: ['كشف مجاني', 'قطع أصلية', 'ضمان 90 يوم'] },
    { id: 's16', pid: 'p12', cat: 'upholstery', title: 'تفصيل وتركيب ستائر', desc: 'تفصيل ستائر قماش ورأسية حسب المقاس مع معاينة مجانية وتوريد الخامات وتركيب احترافي.', price: 350, unit: 'للمهمة', dur: '3-7 أيام', rating: 4.9, orders: 150, img: 'upholstery.jpg', inc: ['معاينة مجانية', 'خامات متنوعة', 'تركيب مجاني'] },
    { id: 's17', pid: 'p10', cat: 'upholstery', title: 'تنجيد كنب وأنتريهات', desc: 'تنجيد كامل للكنب والأنتريهات بتغيير القماش والإسفنج مع إصلاح الهيكل إذا لزم الأمر.', price: 900, unit: 'للقطعة', dur: '2-4 أيام', rating: 4.7, orders: 95, img: 'upholstery.jpg', inc: ['أقمشة متنوعة', 'إسفنج كثافة عالية', 'نقل مجاني داخل المدينة'] },
    { id: 's18', pid: 'p11', cat: 'cleaning', title: 'تنظيف شقة شامل', desc: 'تنظيف شامل للشقة: أرضيات، مطبخ، حمامات، نوافذ، مع تعقيم كامل بمواد آمنة.', price: 400, unit: 'للشقة', dur: '3-4 ساعات', rating: 4.8, orders: 520, img: 'cleaning.jpg', inc: ['فريق مدرب', 'مواد آمنة', 'تعقيم شامل'], popular: true },
    { id: 's19', pid: 'p7', cat: 'metalwork', title: 'لحام وتركيب شبابيك', desc: 'تصنيع وتركيب شبابيك وأبواب حديدية ولحام جميع الأعمال المعدنية حسب المقاس.', price: 350, unit: 'للمهمة', dur: '2-5 ساعات', rating: 4.7, orders: 120, img: 'electrical.jpg', inc: ['لحام احترافي', 'دهان حماية', 'ضمان سنة'] },
    { id: 's20', pid: 'p11', cat: 'cleaning', title: 'تنظيف عميق مع تعقيم', desc: 'تنظيف عميق متقدم: فك وتنظيف الأثاث، تنظيف السجاد بالبخار، وتعقيم كامل بالأوزون.', price: 600, unit: 'للشقة', dur: '4-6 ساعات', rating: 4.9, orders: 210, img: 'cleaning.jpg', inc: ['تنظيف بالبخار', 'تعقيم بالأوزون', 'فريق كامل'] },
  ];

  /* ---------- التقييمات ---------- */
  const reviews = [
    { id: 'r1', pid: 'p1', name: 'كريم عبدالله', rating: 5, date: d(6), text: 'الأستاذ أحمد جيه في المعاد بالظبط، سلّك بالوعة المطبخ في أقل من ساعة ونضّف مكانه قبل ما يمشي. شغل نضيف وذوق، هكلمه تاني أكيد.', service: 'تسليك بالوعات وأحواض', status: 'approved', reply: null },
    { id: 'r2', pid: 'p1', name: 'منى الشاذلي', rating: 5, date: d(14), text: 'اكتشف تسريب مياه كان هيبوظ الديكور كله من غير أي تكسير، وشرحلي المشكلة بالتفصيل. سعر عادل جدًا مقارنة بالجودة.', service: 'كشف وإصلاح تسربات المياه', status: 'approved', reply: 'شكرًا يا فندم على كلامك الجميل، دي مسؤوليتنا 🙏' },
    { id: 'r3', pid: 'p1', name: 'حسن البنا', rating: 4, date: d(22), text: 'شغل كويس وضمان حقيقي، بس اتأخر نص ساعة عن المعاد. غير كده ممتاز.', service: 'تسليك بالوعات وأحواض', status: 'approved', reply: null },
    { id: 'r4', pid: 'p2', name: 'سارة إبراهيم', rating: 5, date: d(4), text: 'أسس كهرباء الشقة كلها باحترافية شديدة، ورجع تاني بعد التشطيب يركب اللوحة والنجف. أنصح بيه وبقوة.', service: 'تأسيس كهرباء شقة', status: 'approved', reply: null },
    { id: 'r5', pid: 'p2', name: 'محمد رضا', rating: 5, date: d(18), text: 'ركب 4 نجفات في ساعتين وشغلهم كلهم، وراح مسلّم على طول. محترم وذوق في التعامل.', service: 'تركيب نجف وإضاءة', status: 'approved', reply: null },
    { id: 'r6', pid: 'p2', name: 'دينا محمود', rating: 4, date: d(30), text: 'أصلح عطل في الكهرباء كان بيرجع تاني، وفضل لحد ما اتأكد إنه خلص نهائي. سعره مناسب.', service: 'أعطال كهربائية', status: 'approved', reply: null },
    { id: 'r7', pid: 'p3', name: 'أشرف زكي', rating: 5, date: d(9), text: 'عمل مطبخ العمر! خشب زان طبيعي ومفصلات سوفت كلوز، والتفاصيل أدق من الصور. الحاج سيد أستاذ بجد.', service: 'تفصيل مطبخ خشبي', status: 'approved', reply: 'ربنا يسعدك يا أستاذ أشرف، نورتنا 🌹' },
    { id: 'r8', pid: 'p3', name: 'هالة سمير', rating: 5, date: d(25), text: 'صلّح دولاب غرفة النوم وضبط الأبواب كلها، وسعر في متناول الجميع. شغل أمانة.', service: 'إصلاح أثاث وأبواب', status: 'approved', reply: null },
    { id: 'r9', pid: 'p4', name: 'يوسف عادل', rating: 5, date: d(3), text: 'غسل 3 تكييفات في يوم واحد، البيت بقى بارد والهوا نضيف جدًا. محترف ومعداته نظيفة.', service: 'غسيل وصيانة تكييف', status: 'approved', reply: null },
    { id: 'r10', pid: 'p4', name: 'نهى عبدالحميد', rating: 4, date: d(16), text: 'تركيب ممتاز للتكييف واختبار تشغيل كامل، بس كان محتاج يوضح سعر النحاس من الأول. المجمل تجربة جيدة.', service: 'تركيب تكييف سبليت', status: 'approved', reply: null },
    { id: 'r11', pid: 'p5', name: 'رامي الجندي', rating: 5, date: d(7), text: 'دهن الشقة 3 غرف وصالة في 4 أيام، الشغل نضيف والخطوط مستقيمة والتنظيف بعدهم ممتاز. فريق محترم.', service: 'دهان شقة 100م²', status: 'approved', reply: null },
    { id: 'r12', pid: 'p5', name: 'سلمى فؤاد', rating: 4, date: d(21), text: 'الألوان طلعت أجمل مما توقعت، بس في تأخير يومين في التسليم بسبب نقص خامة. النتيجة تستاهل.', service: 'دهان شقة 100م²', status: 'approved', reply: null },
    { id: 'r13', pid: 'p11', name: 'مروة عصام', rating: 5, date: d(2), text: 'فريق كامل جه في المعاد ونضف الشقة من الألف للياء، حتى الكنب والسجاد بالبخار. تجربة فوق الممتاز.', service: 'تنظيف شقة شامل', status: 'approved', reply: null },
    { id: 'r14', pid: 'p11', name: 'خالد منير', rating: 5, date: d(12), text: 'تعقيم كامل بعد التنظيف والريحة حلوة جدًا. أول مرة أشوف شركة نظافة ملتزمة بالدرجة دي.', service: 'تنظيف عميق مع تعقيم', status: 'approved', reply: null },
    { id: 'r15', pid: 'p12', name: 'إيمان خالد', rating: 5, date: d(5), text: 'الأستاذة أمل جات المعاينة بنفسها ورشحت الألوان والخامات، والستاير طلعت تحفة. شكرًا ليكي 🌷', service: 'تفصيل وتركيب ستائر', status: 'approved', reply: 'تسلمي يا فندم، ده بعض ذوقك 🌷' },
    { id: 'r16', pid: 'p12', name: 'عبير سامي', rating: 5, date: d(19), text: 'تعامل راقي جدًا وخصوصية تامة في البيت، والتركيب تم في المعاد بالظبط.', service: 'تفصيل وتركيب ستائر', status: 'approved', reply: null },
    { id: 'r17', pid: 'p8', name: 'تامر الشرقاوي', rating: 5, date: d(8), text: 'سقف الجبس طلع قطعة فنية، والإضاءة المخفية بتفرق كتير. فنان بمعنى الكلمة.', service: 'ديكورات جبس بورد', status: 'approved', reply: null },
    { id: 'r18', pid: 'p9', name: 'ولاء حسن', rating: 4, date: d(27), text: 'سيراميك الصالة اتركب بميزان مظبوط، بس اتأخر يوم عن الجدول. الشغل نفسه ممتاز.', service: 'تركيب سيراميك ورخام', status: 'approved', reply: null },
    { id: 'r19', pid: 'p11', name: 'أحمد زيدان', rating: 2, date: d(1), text: 'الفريق جه متأخر ساعة، والتنظيف كان كويس لكن في جزء من المطبخ محتاج يتعاد. تواصلت معاهم وهيكملوا.', service: 'تنظيف شقة شامل', status: 'pending', reply: null },
    { id: 'r20', pid: 'p6', name: 'شريف علام', rating: 3, date: d(2), text: 'أصلح الغسالة بس قطعة الغيار غالية مقارنة بالسوق. الشغل نفسه تمام.', service: 'صيانة غسالات وثلاجات', status: 'pending', reply: null },
  ];

  /* ---------- الطلبات ---------- */
  const orders = [
    { id: 'HRF-4821', cid: 'c1', clientName: 'أحمد مصطفى', pid: 'p1', sid: 's1', title: 'تسليك بالوعة مطبخ', price: 200, pay: 'كاش عند التسليم', status: 'completed', createdAt: d(5), date: '2026-08-11', slot: 'صباحًا (9-12)', city: 'القاهرة', address: 'مدينة نصر، شارع عباس العقاد، عمارة 12، شقة 4', note: 'البالوعة مسدودة من يومين', reviewed: false, events: [] },
    { id: 'HRF-4822', cid: 'c1', clientName: 'أحمد مصطفى', pid: 'p4', sid: 's9', title: 'غسيل وصيانة تكييف (جهازان)', price: 700, pay: 'كاش عند التسليم', status: 'in_progress', createdAt: d(1), date: '2026-08-16', slot: 'ظهرًا (12-3)', city: 'القاهرة', address: 'مدينة نصر، شارع عباس العقاد، عمارة 12، شقة 4', note: 'تكييف الصالة فيه صوت خفيف', reviewed: false, events: [] },
    { id: 'HRF-4823', cid: 'c1', clientName: 'أحمد مصطفى', pid: 'p2', sid: 's6', title: 'تركيب نجف وسخان', price: 390, pay: 'محفظة حرفتي', status: 'pending', createdAt: d(0), date: '2026-08-17', slot: 'عصرًا (3-6)', city: 'القاهرة', address: 'مدينة نصر، شارع عباس العقاد، عمارة 12، شقة 4', note: 'النجف في الصالة والسخان في الحمام', reviewed: false, events: [] },
    { id: 'HRF-4824', cid: 'c1', clientName: 'أحمد مصطفى', pid: 'p5', sid: 's11', title: 'دهان غرفة نوم', price: 900, pay: 'كاش عند التسليم', status: 'accepted', createdAt: d(2), date: '2026-08-19', slot: 'صباحًا (9-12)', city: 'القاهرة', address: 'مدينة نصر، شارع عباس العقاد، عمارة 12، شقة 4', note: 'لون بيج فاتح مع سقف أبيض', reviewed: false, events: [] },
    { id: 'HRF-4825', cid: 'c1', clientName: 'أحمد مصطفى', pid: 'p11', sid: 's18', title: 'تنظيف شقة شامل', price: 400, pay: 'كاش عند التسليم', status: 'completed', createdAt: d(18), date: '2026-07-29', slot: 'صباحًا (9-12)', city: 'القاهرة', address: 'مدينة نصر، شارع عباس العقاد، عمارة 12، شقة 4', note: '', reviewed: true, events: [] },
    { id: 'HRF-4826', cid: 'c1', clientName: 'أحمد مصطفى', pid: 'p12', sid: 's16', title: 'تفصيل وتركيب ستائر صالة', price: 750, pay: 'كاش عند التسليم', status: 'cancelled', createdAt: d(10), date: '2026-08-08', slot: 'عصرًا (3-6)', city: 'القاهرة', address: 'مدينة نصر، شارع عباس العقاد، عمارة 12، شقة 4', note: '', reviewed: false, events: [] },
    { id: 'HRF-4827', cid: 'c2', clientName: 'هالة يوسف', pid: 'p1', sid: 's3', title: 'تمديدات سباكة حمام كامل', price: 1800, pay: 'كاش عند التسليم', status: 'pending', createdAt: h(0, 10, 15), date: '2026-08-17', slot: 'ظهرًا (12-3)', city: 'القاهرة', address: 'مصر الجديدة، شارع الحجاز، عمارة 8، شقة 2', note: 'الحمام الرئيسي', reviewed: false, events: [] },
    { id: 'HRF-4828', cid: 'c3', clientName: 'ياسر القاضي', pid: 'p1', sid: 's2', title: 'كشف تسريب في السقف', price: 350, pay: 'محفظة حرفتي', status: 'accepted', createdAt: d(1), date: '2026-08-17', slot: 'مساءً (6-9)', city: 'القاهرة', address: 'الزمالك، شارع 26 يوليو، عمارة 5، شقة 9', note: 'بقع مياه في سقف الصالة', reviewed: false, events: [] },
    { id: 'HRF-4829', cid: 'c4', clientName: 'سمر فتحي', pid: 'p1', sid: 's1', title: 'تسليك بالوعة حمام', price: 200, pay: 'كاش عند التسليم', status: 'completed', createdAt: d(3), date: '2026-08-13', slot: 'صباحًا (9-12)', city: 'القاهرة', address: 'مدينة نصر، شارع مصطفى النحاس، عمارة 22، شقة 7', note: '', reviewed: true, events: [] },
    { id: 'HRF-4830', cid: 'c5', clientName: 'عادل حامد', pid: 'p2', sid: 's4', title: 'تأسيس كهرباء شقة جديدة', price: 4500, pay: 'كاش عند التسليم', status: 'in_progress', createdAt: d(4), date: '2026-08-14', slot: 'صباحًا (9-12)', city: 'الجيزة', address: 'الشيخ زايد، الحي الثالث، فيلا 14', note: '', reviewed: false, events: [] },
    { id: 'HRF-4831', cid: 'c6', clientName: 'ليلى عبدالرحمن', pid: 'p4', sid: 's10', title: 'تركيب تكييف سبليت 1.5 حصان', price: 800, pay: 'محفظة حرفتي', status: 'pending', createdAt: h(0, 12, 40), date: '2026-08-18', slot: 'عصرًا (3-6)', city: 'القاهرة', address: 'المعادي، شارع 9، عمارة 30، شقة 11', note: 'الجهاز جاهز عندي', reviewed: false, events: [] },
    { id: 'HRF-4832', cid: 'c7', clientName: 'ماجد السيد', pid: 'p11', sid: 's20', title: 'تنظيف عميق مع تعقيم (فيلا)', price: 1200, pay: 'كاش عند التسليم', status: 'pending', createdAt: h(0, 14, 5), date: '2026-08-18', slot: 'صباحًا (9-12)', city: 'الجيزة', address: '6 أكتوبر، الحصري، فيلا 8', note: 'فيلا دورين', reviewed: false, events: [] },
    { id: 'HRF-4833', cid: 'c8', clientName: 'رانيا عثمان', pid: 'p5', sid: 's11', title: 'دهان شقة 100م²', price: 6000, pay: 'كاش عند التسليم', status: 'completed', createdAt: d(15), date: '2026-07-30', slot: 'صباحًا (9-12)', city: 'الجيزة', address: 'الدقي، شارع التحرير، عمارة 40، شقة 3', note: '', reviewed: true, events: [] },
    { id: 'HRF-4834', cid: 'c2', clientName: 'هالة يوسف', pid: 'p9', sid: 's14', title: 'جلي وتلميع رخام صالة', price: 900, pay: 'كاش عند التسليم', status: 'completed', createdAt: d(20), date: '2026-07-26', slot: 'ظهرًا (12-3)', city: 'القاهرة', address: 'مصر الجديدة، شارع الحجاز، عمارة 8، شقة 2', note: '', reviewed: false, events: [] },
  ];

  /* ---------- المحادثات ---------- */
  const chats = [
    {
      id: 'c1', pid: 'p1', clientName: 'أحمد مصطفى', peerTitle: 'سباك محترف', unread: 0,
      msgs: [
        { from: 'client', text: 'السلام عليكم يا أستاذ أحمد، كنت عايز أطلب تسليك بالوعة المطبخ امتى متاح؟', time: d(6) },
        { from: 'provider', text: 'وعليكم السلام يا فندم، متاح النهارده بعد العصر أو بكرة الصبح، أيهما أقرب لك؟', time: d(6) },
        { from: 'client', text: 'بكرة الصبح أحسن، الساعة 10 مثلًا', time: d(6) },
        { from: 'provider', text: 'تمام، ثبّت الطلب وهكون عندك في المعاد إن شاء الله 👌', time: d(6) },
      ],
    },
    {
      id: 'c2', pid: 'p4', clientName: 'أحمد مصطفى', peerTitle: 'فني تكييف وتبريد', unread: 2,
      msgs: [
        { from: 'client', text: 'مساء الخير، التكييف بتاع الصالة مش ببرد كويس', time: d(1) },
        { from: 'provider', text: 'مساء النور، غالبًا محتاج غسيل وشحن فريون. هبعتلك فريق الصيانة بكرة الصبح', time: d(1) },
        { from: 'provider', text: 'تمام كده يا فندم؟ جهاز واحد ولا اتنين؟', time: d(1) },
        { from: 'provider', text: 'الفريق هيوصل الساعة 1 ظهرًا إن شاء الله', time: h(0, 9, 30) },
      ],
    },
    {
      id: 'c3', pid: 'p11', clientName: 'أحمد مصطفى', peerTitle: 'شركة نظافة منازل', unread: 0,
      msgs: [
        { from: 'client', text: 'ممكن تنظيف شقة 120 متر بكرة الصبح؟', time: d(20) },
        { from: 'provider', text: 'أهلًا يا فندم، متاح عندنا الساعة 9 أو 10 الصبح، فريق 3 أفراد مع المواد', time: d(20) },
        { from: 'client', text: 'تمام، 9 الصبح من فضلك', time: d(20) },
        { from: 'provider', text: 'اتفضل ثبّت الطلب وهنتشرف بيك 🌟', time: d(20) },
      ],
    },
    {
      id: 'c4', pid: 'p5', clientName: 'أحمد مصطفى', peerTitle: 'مقاول دهانات', unread: 0,
      msgs: [
        { from: 'client', text: 'عايز أدهن غرفة النوم بيج فاتح، ممكن معاينة؟', time: d(2) },
        { from: 'provider', text: 'طبعًا، المعاينة مجانية. انسب وقت امتى؟', time: d(2) },
      ],
    },
  ];

  /* ---------- الإشعارات ---------- */
  const notifs = [
    { id: 'n1', role: 'client', type: 'order', title: 'تم قبول طلبك 🎉', body: 'كريم فتحي قبل طلب "غسيل وصيانة تكييف" وسيبدأ التنفيذ اليوم في الفترة المحددة.', time: d(0), read: false, link: 'client-orders.html' },
    { id: 'n2', role: 'client', type: 'chat', title: 'رسالة جديدة', body: 'لديك رسالتان جديدتان من كريم فتحي بخصوص موعد الصيانة.', time: h(0, 9, 30), read: false, link: 'client-chat.html' },
    { id: 'n3', role: 'client', type: 'order', title: 'طلبك قيد التنفيذ 🔧', body: 'بدأ كريم فتحي تنفيذ طلب "غسيل وصيانة تكييف"، وتابع الحالة من صفحة الطلبات.', time: h(0, 11, 0), read: false, link: 'client-orders.html' },
    { id: 'n4', role: 'client', type: 'review', title: 'تقييمك تم نشره ✅', body: 'شكرًا لتقييمك لخدمة "تنظيف شقة شامل"، تقييمك يساعد جيرانك على الاختيار.', time: d(14), read: true, link: 'client-orders.html' },
    { id: 'n5', role: 'client', type: 'system', title: 'خصم 20% على أول طلب 🎁', body: 'استخدم كود HERFATI20 عند طلب أي خدمة جديدة واحصل على خصم 20%.', time: d(3), read: true, link: 'client-dashboard.html' },
    { id: 'n6', role: 'client', type: 'order', title: 'اكتمل طلبك 🎊', body: 'اكتمل طلب "تنظيف شقة شامل" بنجاح. نتمنى أن تكون التجربة ممتازة — قيّم الخدمة من فضلك.', time: d(18), read: true, link: 'client-orders.html' },
    { id: 'n7', role: 'provider', type: 'order', title: 'طلب جديد 📥', body: 'طلب جديد من "هالة يوسف" — تمديدات سباكة حمام كامل بقيمة 1,800 ج.م. رد خلال ساعة للحفاظ على نسبة استجابتك.', time: h(0, 10, 15), read: false, link: 'provider-orders.html' },
    { id: 'n8', role: 'provider', type: 'order', title: 'طلب جديد 📥', body: 'طلب جديد من "ياسر القاضي" — كشف تسريب في السقف بقيمة 350 ج.م.', time: d(1), read: false, link: 'provider-orders.html' },
    { id: 'n9', role: 'provider', type: 'review', title: 'تقييم جديد 5 نجوم ⭐', body: 'حصلت على تقييم 5 نجوم من "سمر فتحي" على خدمة تسليك البالوعات. أحسنت!', time: d(3), read: false, link: 'provider-reviews.html' },
    { id: 'n10', role: 'provider', type: 'payment', title: 'تم تحويل أرباحك 💰', body: 'تم تحويل 2,000 ج.م إلى حسابك البنكي بنجاح.', time: d(6), read: true, link: 'provider-earnings.html' },
    { id: 'n11', role: 'provider', type: 'system', title: 'أكمل ملفك الشخصي', body: 'ملفك مكتمل بنسبة 85%. أضف صورة شخصية لتحصل على شارة "ملف موثوق".', time: d(8), read: true, link: 'provider-profile.html' },
    { id: 'n12', role: 'provider', type: 'chat', title: 'رسالة جديدة', body: 'لديك رسالة من "أحمد مصطفى" بخصوص دهان غرفة النوم.', time: d(2), read: true, link: 'provider-chat.html' },
    { id: 'n13', role: 'admin', type: 'user', title: 'حرفي جديد بانتظار التوثيق', body: 'سجّل "وليد النجار" (رخام وسيراميك) حسابًا جديدًا ويطلب توثيق الحساب.', time: d(1), read: false, link: 'admin-providers.html' },
    { id: 'n14', role: 'admin', type: 'review', title: 'تقييمان بانتظار المراجعة', body: 'هناك تقييمان جديدان بانتظار مراجعتك قبل النشر.', time: d(1), read: false, link: 'admin-reviews.html' },
    { id: 'n15', role: 'admin', type: 'payment', title: 'طلبات سحب جديدة', body: '3 حرفيين طلبوا سحب أرباح بإجمالي 5,800 ج.م.', time: d(2), read: false, link: 'admin-billing.html' },
    { id: 'n16', role: 'admin', type: 'system', title: 'اشتراك انتهى', body: 'انتهى الاشتراك الشهري لـ 6 حرفيين، وسيتم تحويلهم للخطة المجانية تلقائيًا.', time: d(3), read: true, link: 'admin-billing.html' },
  ];

  /* ---------- المعاملات المالية (الحرفي) ---------- */
  const txns = [
    { id: 't1', date: d(3), title: 'أرباح مهمة #HRF-4829 — تسليك بالوعة حمام', type: 'earning', amount: 200, status: 'done' },
    { id: 't2', date: d(3), title: 'عمولة المنصة (10%) على المهمة #HRF-4829', type: 'commission', amount: 20, status: 'done' },
    { id: 't3', date: d(5), title: 'أرباح مهمة #HRF-4821 — تسليك بالوعة مطبخ', type: 'earning', amount: 200, status: 'done' },
    { id: 't4', date: d(5), title: 'عمولة المنصة (10%) على المهمة #HRF-4821', type: 'commission', amount: 20, status: 'done' },
    { id: 't5', date: d(6), title: 'سحب أرباح — تحويل بنكي', type: 'withdraw', amount: 2000, status: 'done' },
    { id: 't6', date: d(9), title: 'أرباح مهمة #HRF-4788 — كشف تسربات', type: 'earning', amount: 350, status: 'done' },
    { id: 't7', date: d(9), title: 'عمولة المنصة (10%) على المهمة #HRF-4788', type: 'commission', amount: 35, status: 'done' },
    { id: 't8', date: d(12), title: 'أرباح مهمة #HRF-4760 — تركيب سخان', type: 'earning', amount: 150, status: 'done' },
    { id: 't9', date: d(12), title: 'عمولة المنصة (10%) على المهمة #HRF-4760', type: 'commission', amount: 15, status: 'done' },
    { id: 't10', date: d(15), title: 'أرباح مهمة #HRF-4722 — تمديدات مطبخ', type: 'earning', amount: 1200, status: 'done' },
    { id: 't11', date: d(15), title: 'عمولة المنصة (10%) على المهمة #HRF-4722', type: 'commission', amount: 120, status: 'done' },
    { id: 't12', date: d(20), title: 'سحب أرباح — محفظة إلكترونية', type: 'withdraw', amount: 1500, status: 'done' },
  ];

  /* ---------- العملاء (لوحة الأدمن) ---------- */
  const clients = [
    { id: 'c1', name: 'أحمد مصطفى', email: 'ahmed@demo.com', phone: '01000001111', city: 'القاهرة', orders: 14, joined: '2025-03-12', status: 'active' },
    { id: 'c2', name: 'هالة يوسف', email: 'hala.y@mail.com', phone: '01011112222', city: 'القاهرة', orders: 8, joined: '2025-06-02', status: 'active' },
    { id: 'c3', name: 'ياسر القاضي', email: 'yasser.k@mail.com', phone: '01022223333', city: 'القاهرة', orders: 5, joined: '2025-08-19', status: 'active' },
    { id: 'c4', name: 'سمر فتحي', email: 'samar.f@mail.com', phone: '01033334444', city: 'القاهرة', orders: 11, joined: '2025-01-27', status: 'active' },
    { id: 'c5', name: 'عادل حامد', email: 'adel.h@mail.com', phone: '01044445555', city: 'الجيزة', orders: 3, joined: '2025-11-05', status: 'active' },
    { id: 'c6', name: 'ليلى عبدالرحمن', email: 'laila.a@mail.com', phone: '01055556666', city: 'القاهرة', orders: 2, joined: '2026-02-14', status: 'active' },
    { id: 'c7', name: 'ماجد السيد', email: 'maged.s@mail.com', phone: '01066667777', city: 'الجيزة', orders: 6, joined: '2025-05-30', status: 'active' },
    { id: 'c8', name: 'رانيا عثمان', email: 'rania.o@mail.com', phone: '01077778888', city: 'الجيزة', orders: 4, joined: '2025-09-11', status: 'active' },
    { id: 'c9', name: 'فاطمة الزهراء', email: 'fatma.z@mail.com', phone: '01088889999', city: 'الإسكندرية', orders: 1, joined: '2026-06-20', status: 'blocked' },
    { id: 'c10', name: 'عمرو دياب', email: 'amro.d@mail.com', phone: '01099990000', city: 'المنصورة', orders: 9, joined: '2025-04-08', status: 'active' },
  ];

  /* ---------- خطط الاشتراك ---------- */
  const plans = [
    { id: 'free', name: 'أساسية', price: 0, per: 'شهريًا', pop: false, users: 892, features: ['إدراج حتى 3 خدمات', 'استقبال طلبات غير محدود', 'محادثة مع العملاء', 'عمولة منصة 12%'] },
    { id: 'pro', name: 'محترفة', price: 149, per: 'شهريًا', pop: true, users: 296, features: ['إدراج خدمات غير محدود', 'شارة حرفي موثوق', 'أولوية الظهور في البحث', 'عمولة مخفضة 10%', 'إحصائيات مفصلة للأرباح'] },
    { id: 'business', name: 'أعمال', price: 349, per: 'شهريًا', pop: false, users: 72, features: ['كل مزايا الخطة المحترفة', 'وسم ذهبي وترتيب مميز', 'مدير حساب مخصص', 'تقارير ربع سنوية', 'عمولة منصة 8%'] },
  ];

  /* ---------- فواتير الاشتراكات (الأدمن) ---------- */
  const invoices = [
    { id: 'INV-1042', pid: 'p2', name: 'محمود عادل', plan: 'محترفة', amount: 149, date: '2026-08-10', status: 'paid' },
    { id: 'INV-1043', pid: 'p3', name: 'الحاج سيد عبدالرحمن', plan: 'أعمال', amount: 349, date: '2026-08-10', status: 'paid' },
    { id: 'INV-1044', pid: 'p1', name: 'أحمد سمير', plan: 'محترفة', amount: 149, date: '2026-08-12', status: 'due' },
    { id: 'INV-1045', pid: 'p11', name: 'هاني السيد', plan: 'أعمال', amount: 349, date: '2026-08-12', status: 'paid' },
    { id: 'INV-1046', pid: 'p5', name: 'عمرو حسن', plan: 'محترفة', amount: 149, date: '2026-08-13', status: 'due' },
    { id: 'INV-1047', pid: 'p12', name: 'أمل محمد', plan: 'محترفة', amount: 149, date: '2026-08-14', status: 'due' },
    { id: 'INV-1048', pid: 'p4', name: 'كريم فتحي', plan: 'محترفة', amount: 149, date: '2026-08-15', status: 'paid' },
  ];

  /* ---------- طلبات السحب (الأدمن) ---------- */
  const payouts = [
    { id: 'PO-201', pid: 'p3', name: 'الحاج سيد عبدالرحمن', amount: 3200, method: 'تحويل بنكي', date: '2026-08-14', status: 'pending' },
    { id: 'PO-202', pid: 'p9', name: 'وليد النجار', amount: 1400, method: 'فودافون كاش', date: '2026-08-15', status: 'pending' },
    { id: 'PO-203', pid: 'p5', name: 'عمرو حسن', amount: 1200, method: 'محفظة إلكترونية', date: '2026-08-15', status: 'pending' },
    { id: 'PO-204', pid: 'p11', name: 'هاني السيد', amount: 2500, method: 'تحويل بنكي', date: '2026-08-12', status: 'done' },
  ];

  /* ---------- إحصائيات الأدمن ---------- */
  const stats = {
    clients: 8421, clientsDelta: 3.2, providers: 1260, providersDelta: 1.8,
    services: 3482, ordersToday: 214, gmv: 512400, commission: 51240,
    orders30: [142, 158, 149, 171, 165, 188, 176, 194, 201, 187, 210, 214, 205, 198, 220, 228, 216, 205, 231, 240, 224, 218, 235, 252, 244, 231, 248, 260, 255, 214],
    revenue12: [212, 238, 226, 274, 298, 315, 342, 361, 348, 402, 455, 512],
    catsDist: [
      { cat: 'plumbing', pct: 22 }, { cat: 'electrical', pct: 17 }, { cat: 'cleaning', pct: 14 },
      { cat: 'ac', pct: 12 }, { cat: 'painting', pct: 10 }, { cat: 'carpentry', pct: 9 },
      { cat: 'tiling', pct: 7 }, { cat: 'upholstery', pct: 5 }, { cat: 'other', pct: 4 },
    ],
    topProviders: [
      { pid: 'p3', orders: 1560, revenue: 418000 }, { pid: 'p1', orders: 1280, revenue: 302000 },
      { pid: 'p11', orders: 970, revenue: 268000 }, { pid: 'p2', orders: 940, revenue: 255000 },
      { pid: 'p6', orders: 830, revenue: 178000 },
    ],
    signups7: [14, 22, 18, 27, 25, 31, 28],
  };

  /* ---------- آراء العملاء (الصفحة الرئيسية) ---------- */
  const testimonials = [
    { name: 'منى الشاذلي', job: 'عميلة — القاهرة', rating: 5, text: 'أول مرة أجرب منصة زي كده. الحرفي جه في المعاد، شغله كان ممتاز، والسعر اللي اتعرض هو اللي اتدفع بالظبط. بقيت بطلب كل حاجة من حرفتي.' },
    { name: 'أشرف زكي', job: 'عميل — الجيزة', rating: 5, text: 'التقييمات الحقيقية هي اللي خلّتني أثق في الحاج سيد. عمل مطبخي من الخامة للتشطيب، وكل مرحلة كنت متابعها من الطلب. تجربة محترمة جدًا.' },
    { name: 'إيمان خالد', job: 'عميلة — القاهرة', rating: 5, text: 'كميزة إضافية، وجود أسماء حرفيات في التنجيد والستائر خلاني مرتاحة وأنا في البيت لوحدي. شكرًا حرفتي على الاهتمام بالتفاصيل دي.' },
  ];

  /* ---------- حساب العميل التجريبي ---------- */
  const demoClient = { id: 'c1', name: 'أحمد مصطفى', email: 'ahmed@demo.com', phone: '01000001111', city: 'القاهرة' };

  return { categories, providers, services, reviews, orders, chats, notifs, txns, clients, plans, invoices, payouts, stats, testimonials, demoClient };
})();
