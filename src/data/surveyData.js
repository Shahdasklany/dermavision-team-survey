/**
 * ============================================================================
 *  محتوى الاستبيان
 * ============================================================================
 *  الملف ده هو المكان الوحيد اللي بيتغير فيه محتوى الاستبيان.
 *  الواجهة بتقرأ منه، فمش محتاج تلمس أي component لما تضيف أو تعدل سؤال.
 *
 *  شكل السؤال:
 *  {
 *    number: 1,                      // رقم السؤال زي ما هو في محتوى الاستبيان
 *    type: 'single',                 // 'single' | 'multi' | 'ordering' | 'rating' | 'shortText' | 'longText'
 *    prompt: 'نص السؤال',
 *    instruction: 'اختار أهم هدف واحد:',   // سطر الإرشاد (اختياري)
 *    options: ['اختيار ١', 'اختيار ٢'],    // مطلوب في single / multi / ordering
 *    maxSelections: 3,               // اختياري، للاختيار المتعدد
 *    scale: [                        // مطلوب في rating: مقياس التصنيف لكل اختيار
 *      { value: 'must', label: 'Must-have', description: 'شرح قصير' },
 *    ],
 *    required: true,                 // افتراضيًا true
 *  }
 *
 *  نص الأسئلة والاختيارات هنا منقول حرفيًا من محتوى الاستبيان اللي بعته صاحبة المشروع.
 *  مفيش أي سؤال أو اختيار مكتوب من عندنا.
 * ============================================================================
 */

export const SURVEY_META = {
  productName: 'DermaVision',
  title: 'DermaVision – Team Vision & Feature Alignment Survey',
  subtitle: 'استبيان داخلي لأعضاء فريق المشروع',
  /** مقدمة الاستبيان - منقولة كما هي */
  intro: [
    'إحنا كفريق شغالين على DermaVision، محتاجين نوحّد تصورنا عن التطبيق قبل ما نبدأ في تثبيت الـUI/UX Design والـArchitecture والـAI Workflow.',
    'الهدف من الاستبيان مش إننا نختار features وخلاص، لكن إن كل فرد يوضح هو متخيل التطبيق إزاي، وإيه الوظائف اللي شايفها مهمة، والـAI المفروض يعمل إيه بالظبط.',
    'مهم: جاوب بناءً على تصورك الشخصي، حتى لو مش متأكد إن الفكرة قابلة للتنفيذ. هنراجع الإجابات مع بعض ونحدد إيه اللي هنقدر ننفذه وإيه اللي محتاج بحث أو موافقة من الفريق.',
  ],
  closing:
    'الهدف إننا نطلع من الاستبيان برؤية موحدة، ونحول أفكارنا إلى Features واضحة وقرارات قابلة للتنفيذ.',
};

export const SURVEY_SECTIONS = [
  {
    id: 'overall-app-vision',
    number: 1,
    title: 'رؤية التطبيق بشكل عام',
    titleEn: 'Overall App Vision',
    groups: [
      {
        id: 's1-g1',
        title: null,
        questions: [
          {
            number: 1,
            type: 'single',
            prompt: 'إيه الهدف الأساسي اللي شايف إن DermaVision لازم يحققه للمستخدم؟',
            instruction: 'اختار أهم هدف واحد:',
            options: [
              'يساعد المستخدم يعمل تقييم مبدئي لحالة الإكزيما.',
              'يساعد المستخدم يتابع التغيرات في حالة الجلد مع الوقت.',
              'يساعد المستخدم يفهم الأعراض والعوامل المرتبطة بيها.',
              'يجمع كل الوظائف دي في تطبيق واحد.',
            ],
          },
          {
            number: 2,
            type: 'longText',
            prompt: 'تخيل إنك بتشرح DermaVision لشخص لأول مرة. هتوصفه إزاي؟',
            instruction: 'إجابة مفتوحة.',
          },
          {
            number: 3,
            type: 'single',
            prompt: 'مين المستخدم الأساسي اللي بنصمم التطبيق عشانه؟',
            options: [
              'شخص عنده إكزيما مشخصة بالفعل.',
              'شخص عنده أعراض ومش عارف إذا كانت إكزيما.',
              'شخص عايز يتابع حالة الإكزيما عنده.',
              'كل الفئات السابقة، في حدود قدرات التطبيق.',
            ],
          },
          {
            number: 4,
            type: 'rating',
            prompt: 'إيه الوظائف اللي شايف إنها ضرورية في أول نسخة من التطبيق (MVP)؟',
            instruction: 'صنّف كل وظيفة على حسب أهميتها:',
            scale: [
              { value: 'must', label: 'Must-have', description: 'من غيرها التطبيق مينفعش ينزل.' },
              {
                value: 'should',
                label: 'Should-have',
                description: 'مهمة، بس مش لازم تكون في أول نسخة.',
              },
              { value: 'could', label: 'Could-have', description: 'ينفع تتأجل لنسخة بعدين.' },
            ],
            options: [
              'إنشاء حساب وتسجيل الدخول.',
              'تصوير أو رفع صورة للجلد.',
              'Symptom Questionnaire.',
              'AI Skin Assessment.',
              'Severity Estimation.',
              'Assessment History.',
              'Progress Monitoring.',
              'AI Chatbot.',
              'Reports لمشاركة سجل التقييمات.',
            ],
          },
          {
            number: 5,
            required: false,
            type: 'longText',
            prompt: 'هل شايف إن في Features ممكن تتأجل لنسخة مستقبلية؟ اذكرها.',
            instruction: 'إجابة مفتوحة.',
          },
        ],
      },
    ],
  },
  {
    id: 'user-journey',
    number: 2,
    title: 'رحلة المستخدم وتجربة استخدام التطبيق',
    titleEn: 'User Journey & App Experience',
    groups: [
      {
        id: 's2-g1',
        title: null,
        questions: [
          {
            number: 6,
            type: 'ordering',
            prompt: 'تخيل إن مستخدم فتح التطبيق لأول مرة. إيه الخطوات اللي المفروض يمر بيها؟',
            instruction: 'رتّب الخطوات حسب تصورك:',
            options: [
              'Welcome / Onboarding.',
              'Sign Up / Login.',
              'Medical Disclaimer & Consent.',
              'Home Screen.',
              'Start New Assessment.',
              'Upload Skin Image.',
              'Answer Questions.',
              'AI Analysis.',
              'View Assessment Result.',
            ],
          },
          {
            number: 7,
            type: 'single',
            prompt: 'بعد ما المستخدم يسجل الدخول، إيه أهم حاجة المفروض تظهر في الـHome Screen؟',
            options: [
              'زر Start New Assessment بشكل واضح.',
              'آخر Assessment ونتيجته.',
              'ملخص عن حالة الجلد بمرور الوقت.',
              'Progress Chart.',
              'Quick Access للـHistory.',
              'Chatbot.',
              'مزيج من الاختيارات السابقة.',
            ],
          },
          {
            number: 8,
            type: 'single',
            prompt: 'هل تفضل إن المستخدم يبدأ التقييم بالصورة ولا بالأسئلة؟',
            options: [
              'يرفع الصورة الأول، وبعدها يجاوب على الأسئلة.',
              'يجاوب على الأسئلة الأول، وبعدها يرفع الصورة.',
              'يختار بنفسه الترتيب.',
              'مش فارقة، المهم يكون الـFlow واضح.',
            ],
          },
          {
            number: 9,
            type: 'single',
            prompt: 'هل شايف إن الـAssessment يكون خطوة واحدة ولا متقسم لعدة خطوات؟',
            options: [
              'صفحة واحدة فيها كل البيانات.',
              'خطوات منفصلة مع Progress Indicator.',
              'محادثة تفاعلية مع أسئلة واحدة واحدة.',
            ],
          },
          {
            number: 10,
            type: 'multi',
            prompt: 'إيه المعلومات اللي لازم تكون ظاهرة للمستخدم أثناء التقييم؟',
            options: [
              'تعليمات تصوير الجلد.',
              'سبب طلب كل مجموعة أسئلة.',
              'عدد الخطوات المتبقية.',
              'إمكانية الرجوع وتعديل الإجابات.',
              'إمكانية حفظ التقدم واستكماله بعدين.',
            ],
          },
          {
            number: 11,
            type: 'single',
            prompt: 'هل المستخدم يقدر يعمل Assessment جديد في أي وقت؟',
            options: [
              'أيوه، بدون قيود.',
              'الأفضل يكون فيه تذكير بموعد المتابعة.',
              'حسب مدة محددة بين التقييمات.',
              'محتاجين نحدد ده بعد دراسة الاستخدام.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'ai-vision',
    number: 3,
    title: 'رؤية الذكاء الاصطناعي والسلوك المتوقع',
    titleEn: 'AI Vision & Expected Behavior',
    intro: 'الجزء ده مهم جدًا، خصوصًا للـAI Developers، لكنه مطلوب من كل أعضاء الفريق.',
    groups: [
      {
        id: 's3-a',
        title: 'مدخلات الذكاء الاصطناعي',
        titleEn: 'A. AI Inputs',
        questions: [
          {
            number: 12,
            type: 'multi',
            prompt: 'إيه البيانات اللي تتخيل إن الـAI محتاج يستقبلها علشان يعمل Assessment؟',
            instruction: 'اختار كل اللي شايفه مهم:',
            options: [
              'صورة الجلد.',
              'شدة الحكة.',
              'درجة الاحمرار.',
              'جفاف الجلد.',
              'مدة ظهور الأعراض.',
              'المنطقة المصابة في الجسم.',
              'تكرار ظهور الأعراض.',
              'تأثير الأعراض على النوم والحياة اليومية.',
              'العوامل المحتملة اللي بتزود الأعراض.',
              'معلومات طبية سابقة مرتبطة بالإكزيما.',
              'نتائج التقييمات السابقة.',
            ],
          },
          {
            number: 13,
            type: 'single',
            prompt: 'هل تتخيل إن الـAI يعتمد على الصورة فقط ولا يجمع بين الصورة وإجابات المستخدم؟',
            options: [
              'Image Analysis فقط.',
              'Image + Questionnaire.',
              'Image + Questionnaire + Previous Assessments.',
              'مش محدد، محتاجين نناقش الـAI Architecture.',
            ],
          },
          {
            number: 14,
            required: false,
            type: 'longText',
            prompt:
              'هل شايف إن فيه بيانات لازم تتسجل من غير ما تدخل في تحليل الـAI مباشرة؟ اذكرها.',
            instruction: 'إجابة مفتوحة.',
          },
        ],
      },
      {
        id: 's3-b',
        title: 'تحليل الصورة',
        titleEn: 'B. Image Analysis',
        questions: [
          {
            number: 15,
            type: 'multi',
            prompt: 'إيه الحاجات اللي تتوقع إن الـAI يقدر يستخرجها من صورة الجلد؟',
            options: [
              'Redness.',
              'Dryness.',
              'Visible skin irritation.',
              'Affected area.',
              'Visual severity indicators.',
              'مش متأكد من القدرات الممكنة.',
            ],
          },
          {
            number: 16,
            type: 'single',
            prompt: 'هل شايف إن التطبيق لازم يفحص جودة الصورة قبل إرسالها للتحليل؟',
            options: [
              'أيوه، ويتأكد من الإضاءة والوضوح.',
              'أيوه، ويطلب إعادة التصوير لو الصورة غير مناسبة.',
              'مش ضروري.',
              'محتاجين نحدد مع AI Team.',
            ],
          },
          {
            number: 17,
            type: 'single',
            prompt: 'لو الصورة مش واضحة أو مش مناسبة للتحليل، تتخيل التطبيق يتصرف إزاي؟',
            options: [
              'يطلب من المستخدم إعادة التصوير مع إرشادات.',
              'يوضح سبب عدم قبول الصورة.',
              'يسمح للمستخدم بإكمال التقييم لكن بدون نتيجة.',
              'يوقف التقييم ويطلب صورة مناسبة.',
            ],
          },
        ],
      },
      {
        id: 's3-c',
        title: 'التقييم والنتائج',
        titleEn: 'C. AI Assessment & Results',
        questions: [
          {
            number: 18,
            type: 'single',
            prompt: 'إيه النتيجة اللي تتوقع إن الـAI يرجعها؟',
            options: [
              'Possible Eczema Category.',
              'Preliminary Severity Level.',
              'Summary of detected visual features.',
              'Summary of reported symptoms.',
              'Inconclusive Result عند عدم كفاية المعلومات.',
              'كل ما سبق، في حدود قدرات الموديل.',
            ],
          },
          {
            number: 19,
            type: 'single',
            prompt: 'بالنسبة لتصنيف شدة الحالة، إيه التصور اللي شايفه أنسب؟',
            options: [
              'Mild / Moderate / Severe.',
              'Numerical Severity Score.',
              'الاتنين مع بعض.',
              'مش محدد، محتاجين نراجع الـMedical Research والـAI Model.',
            ],
          },
          {
            number: 20,
            type: 'single',
            prompt: 'هل تتخيل إن الـAI يشرح للمستخدم ليه وصل للنتيجة دي؟',
            options: [
              'يعرض النتيجة فقط.',
              'يعرض النتيجة مع العوامل اللي أثرت عليها.',
              'يعرض النتيجة مع ملخص الصورة والأعراض اللي اعتمد عليها.',
              'مش متأكد.',
            ],
          },
          {
            number: 21,
            type: 'single',
            prompt:
              'لو الصورة بتشير لحاجة، لكن إجابات المستخدم بتشير لحاجة مختلفة، إيه التصرف الأفضل؟',
            options: [
              'يرجع Inconclusive Result.',
              'يوضح إن فيه تعارض في المعلومات ويطلب مراجعتها.',
              'يطلب صورة أو إجابات إضافية.',
              'يعرض النتيجة مع توضيح حدودها.',
              'محتاجين نحدد ده مع AI Team.',
            ],
          },
          {
            number: 22,
            type: 'single',
            prompt: 'هل شايف إن الـAI لازم يكون عنده إمكانية إنه يرفض إصدار نتيجة؟',
            options: [
              'أيوه، لو الصورة غير واضحة.',
              'أيوه، لو المعلومات غير كافية.',
              'أيوه، لو الحالة خارج نطاق البيانات اللي الموديل متدرب ومتحقق عليها.',
              'كل الحالات السابقة.',
            ],
          },
        ],
      },
      {
        id: 's3-d',
        title: 'متابعة التقدم',
        titleEn: 'D. AI Progress Monitoring',
        questions: [
          {
            number: 23,
            type: 'multi',
            prompt:
              'تخيل إن المستخدم عمل أكتر من Assessment. إيه الدور اللي تتوقع إن الـAI يقوم بيه؟',
            options: [
              'يقارن نتائج التقييمات السابقة والحالية.',
              'يوضح التغيرات الملحوظة في الصور.',
              'يتابع تغير شدة الأعراض المسجلة.',
              'يلاحظ Patterns متكررة في الأعراض.',
              'يحاول يربط الأعراض بالعوامل اللي المستخدم سجلها.',
              'يعرض ملخص للتغيرات بدون استنتاجات إضافية.',
            ],
          },
          {
            number: 24,
            type: 'single',
            prompt:
              'هل تتخيل إن الـAI يقدر يساعد المستخدم يلاحظ العلاقة بين الأعراض والعوامل المحتملة (Triggers)؟',
            options: [
              'أيوه، من خلال مقارنة البيانات المسجلة بمرور الوقت.',
              'يعرض العوامل اللي المستخدم سجلها فقط.',
              'مش محتاجين الخاصية دي.',
              'محتاجين بحث أكتر قبل اعتمادها.',
            ],
          },
          {
            number: 25,
            type: 'single',
            prompt: 'إيه شكل الـProgress Monitoring اللي تتخيله؟',
            options: [
              'مقارنة صور Before / After.',
              'Timeline للتقييمات.',
              'Graph لتغير Severity Level.',
              'Weekly / Monthly Summary.',
              'Combination of these features.',
            ],
          },
        ],
      },
      {
        id: 's3-e',
        title: 'الشات بوت',
        titleEn: 'E. AI Chatbot',
        questions: [
          {
            number: 26,
            type: 'single',
            prompt: 'هل شايف إن وجود AI Chatbot ضروري في التطبيق؟',
            options: [
              'Feature أساسية.',
              'Feature إضافية.',
              'ممكن تتأجل لنسخة مستقبلية.',
              'مش شايف إنها مناسبة للمشروع.',
            ],
          },
          {
            number: 27,
            type: 'multi',
            prompt: 'إيه المهام اللي المفروض الـChatbot يقدر يعملها؟',
            options: [
              'يجاوب عن أسئلة عامة عن الإكزيما.',
              'يشرح للمستخدم طريقة استخدام التطبيق.',
              'يشرح نتيجة الـAssessment بلغة بسيطة.',
              'يقدم معلومات عامة عن العناية بالبشرة.',
              'يقدم معلومات تثقيفية عامة عن الأدوية المستخدمة عادةً.',
              'ينبه المستخدم لإمكانية الحاجة لمراجعة طبيب.',
              'يساعد المستخدم يفهم سجل التقييمات.',
            ],
          },
          {
            number: 28,
            type: 'single',
            prompt: 'هل تتخيل إن الـChatbot يكون مرتبط ببيانات المستخدم السابقة؟',
            options: [
              'لأ، يكون Chatbot عام.',
              'أيوه، يقدر يشرح التقييمات السابقة.',
              'أيوه، يقدر يستخدم الأعراض المسجلة في الردود.',
              'محتاجين نحدد حدود الوصول للبيانات والخصوصية.',
            ],
          },
          {
            number: 29,
            required: false,
            type: 'longText',
            prompt: 'إيه الحاجات اللي ممنوع الـChatbot يعملها من وجهة نظرك؟',
            instruction: 'إجابة مفتوحة.',
          },
        ],
      },
    ],
  },
  {
    id: 'results-history-reports',
    number: 4,
    title: 'النتائج والسجل والتقارير',
    titleEn: 'Results, History & Reports',
    groups: [
      {
        id: 's4-g1',
        title: null,
        questions: [
          {
            number: 30,
            type: 'multi',
            prompt: 'إيه العناصر اللي لازم تكون موجودة في شاشة نتيجة التقييم؟',
            options: [
              'Preliminary Assessment.',
              'Eczema Category، لو متاح.',
              'Severity Level، لو متاح.',
              'Summary of Symptoms.',
              'Visual Findings.',
              'General Skincare Guidance.',
              'Safety Warnings.',
              'Medical Disclaimer.',
              'Inconclusive Message عند الحاجة.',
            ],
          },
          {
            number: 31,
            type: 'single',
            prompt: 'إزاي تتخيل شكل الـAssessment History؟',
            options: [
              'قائمة بالتقييمات مرتبة بالتاريخ.',
              'Cards فيها صورة ونتيجة كل تقييم.',
              'Timeline.',
              'Calendar View.',
              'مزيج من أكتر من شكل.',
            ],
          },
          {
            number: 32,
            type: 'single',
            prompt: 'هل تحب المستخدم يقدر يفتح أي Assessment قديم ويشوف كل تفاصيله؟',
            options: [
              'أيوه، الصورة والإجابات والنتيجة.',
              'النتيجة والصورة فقط.',
              'ملخص التقييم فقط.',
              'محتاجين نحدد البيانات اللي هنحتفظ بيها.',
            ],
          },
          {
            number: 33,
            type: 'multi',
            prompt: 'هل شايف إن التطبيق يحتاج Reports؟',
            options: [
              'تقرير أسبوعي.',
              'تقرير شهري.',
              'تقرير شامل لكل التقييمات.',
              'PDF قابل للمشاركة مع طبيب.',
              'مش ضروري في أول نسخة.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'ui-ux-design',
    number: 5,
    required: false,
    title: 'رؤية تصميم الواجهة وتجربة المستخدم',
    titleEn: 'UI/UX Design Vision',
    groups: [
      {
        id: 's5-g1',
        title: null,
        questions: [
          {
            number: 34,
            type: 'single',
            prompt: 'إيه الـDesign Style اللي تتخيله مناسب لـDermaVision؟',
            options: [
              'Medical & Professional.',
              'Minimal & Clean.',
              'Friendly & Soft.',
              'Modern & Technology-focused.',
              'مزيج من أكتر من Style.',
            ],
          },
          {
            number: 35,
            type: 'single',
            prompt: 'إيه نوع الألوان اللي شايفه مناسب؟',
            options: [
              'ألوان هادية ومحايدة.',
              'درجات الأزرق والأخضر الطبية.',
              'درجات دافئة وناعمة.',
              'مش محدد، نسيبها للـUI/UX Designer.',
            ],
          },
          {
            number: 36,
            type: 'single',
            prompt: 'تفضل الـNavigation يكون إزاي؟',
            options: [
              'Bottom Navigation Bar.',
              'Side Menu.',
              'Home Screen فيها Cards للوظائف.',
              'مش محدد.',
            ],
          },
          {
            number: 37,
            type: 'multi',
            prompt: 'إيه الـMain Screens اللي متخيل إنها لازم تكون موجودة؟',
            instruction: 'اختار كل اللي شايفه مطلوب:',
            options: [
              'Splash / Onboarding.',
              'Login / Register.',
              'Home.',
              'User Profile.',
              'New Assessment.',
              'Image Capture / Upload.',
              'Symptom Questionnaire.',
              'Assessment Loading.',
              'Assessment Result.',
              'Assessment History.',
              'Assessment Details.',
              'Progress Dashboard.',
              'Chatbot.',
              'Settings / Privacy.',
            ],
          },
          {
            number: 38,
            type: 'single',
            prompt: 'هل التطبيق لازم يدعم العربي والإنجليزي؟',
            options: [
              'عربي فقط.',
              'إنجليزي فقط.',
              'الاتنين مع إمكانية التبديل.',
              'لسه مش محددين.',
            ],
          },
          {
            number: 39,
            type: 'longText',
            prompt: 'إيه أكتر حاجة ممكن تخلي تجربة التطبيق سهلة ومريحة للمستخدم؟',
            instruction: 'إجابة مفتوحة.',
          },
        ],
      },
    ],
  },
  {
    id: 'technical-team',
    number: 6,
    title: 'القرارات التقنية وقرارات الفريق',
    titleEn: 'Technical & Team Decisions',
    groups: [
      {
        id: 's6-g1',
        title: null,
        questions: [
          {
            number: 40,
            type: 'single',
            prompt: 'إيه أكتر نقطة شايف إنها محتاجة نقاش أو بحث قبل ما نبدأ التنفيذ؟',
            options: [
              'AI Model Capabilities.',
              'Dataset Availability.',
              'Severity Assessment Method.',
              'Backend / AI Integration.',
              'Database & Image Storage.',
              'Privacy & Security.',
              'UI/UX User Flow.',
              'Chatbot Architecture.',
              'Other.',
            ],
          },
          {
            number: 41,
            required: false,
            type: 'longText',
            prompt: 'هل فيه Feature شايف إنها مهمة لكن مش موجودة في الأسئلة؟',
            instruction: 'إجابة مفتوحة.',
          },
          {
            number: 42,
            required: false,
            type: 'longText',
            prompt: 'إيه أكتر حاجة قلقان إنها تكون صعبة أو غير واقعية في المشروع؟',
            instruction: 'إجابة مفتوحة.',
          },
          {
            number: 43,
            type: 'longText',
            prompt: 'لو عندك حرية تختار أهم 3 Features في DermaVision، هتختار إيه؟ وليه؟',
            instruction: 'إجابة مفتوحة.',
          },
          {
            number: 44,
            type: 'longText',
            prompt:
              'اكتب وصفًا لشكل التطبيق المثالي من وجهة نظرك، من أول ما المستخدم يفتحه لحد ما ينتهي من متابعة حالته.',
            instruction: 'إجابة مفتوحة.',
          },
        ],
      },
    ],
  },
];

/* ------------------------------ أدوات مساعدة ------------------------------ */

/** كل الأسئلة في مصفوفة واحدة، بالترتيب */
export const ALL_QUESTIONS = SURVEY_SECTIONS.flatMap((section) =>
  section.groups.flatMap((group) => group.questions)
);

export const TOTAL_QUESTIONS = ALL_QUESTIONS.length;

/** معرّف ثابت للسؤال بيستخدم في تخزين الإجابة (بالرقم) */
export function questionId(question) {
  return `q${question.number}`;
}

export function getSectionById(sectionId) {
  return SURVEY_SECTIONS.find((section) => section.id === sectionId) ?? null;
}

export function getQuestionsOfSection(section) {
  return section ? section.groups.flatMap((group) => group.questions) : [];
}
