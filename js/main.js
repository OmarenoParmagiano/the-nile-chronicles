let quizContainer = document.querySelector("#quiz-container");
let btnBack = document.querySelector(".back");
let storyCards = document.querySelector(".storyCards");
let story = document.querySelector(".story");

let questions = [
  [
    {
      question: "في أي فترة زمنية وقعت معارك الملك نعرمر المذكورة في القصة؟",
      answers: [
        "2500–2400 قبل الميلاد",
        "3150–3100 قبل الميلاد",
        "2000–1900 قبل الميلاد",
        "1500–1400 قبل الميلاد",
      ],
      correctAnswer: "3150–3100 قبل الميلاد",
    },
    {
      question: "إلى كم مملكة كانت مصر منقسمة قبل توحيدها؟",
      answers: ["مملكة واحدة", "ثلاث ممالك", "مملكتين", "أربع ممالك"],
      correctAnswer: "مملكتين",
    },
    {
      question: "ما اسما المملكتين اللتين انقسمت إليهما مصر؟",
      answers: [
        "مملكة الشرق ومملكة الغرب",
        "المملكة الشمالية والمملكة الجنوبية",
        "مملكة الدلتا ومملكة الصعيد",
        "مملكة النيل ومملكة الصحراء",
      ],
      correctAnswer: "المملكة الشمالية والمملكة الجنوبية",
    },
    {
      question: "ما لون التاج الذي كان يرتديه الملك نعرمر بصفته حاكم الجنوب؟",
      answers: ["الأحمر", "الأزرق", "الذهبي", "الأبيض"],
      correctAnswer: "الأبيض",
    },
    {
      question: "ما لون التاج الذي كان يرتديه ملك الشمال؟",
      answers: ["الأبيض", "الأحمر", "الأسود", "اﻷخضر"],
      correctAnswer: "الأحمر",
    },
    {
      question: "من الملك الذي سبقت محاولاته محاولات نعرمر في توحيد مصر؟",
      answers: ["الملك خوفو", "الملك أحمس", "الملك العقرب", "الملك زوسر"],
      correctAnswer: "الملك العقرب",
    },
    {
      question:
        "ما الدلالة التاريخية لارتداء الملك نعرمر التاجين الأبيض والأحمر معًا؟",
      answers: [
        "انتصاره في معركة واحدة فقط.",
        "توليه حكم المملكة الجنوبية وحدها.",
        "توحيد المملكتين الشمالية والجنوبية تحت حكم واحد.",
        "انتقاله من الحكم الملكي إلى الحكم الديني.",
      ],
      correctAnswer: "توحيد المملكتين الشمالية والجنوبية تحت حكم واحد.",
    },
    {
      question: "لماذا يُعد توحيد نعرمر لمصر نقطة تحول مهمة في تاريخها؟",
      answers: [
        "لأنه أنهى استخدام الكتابة الهيروغليفية.",
        "لأنه وضع أساس الحكم الموحد وبداية عصر الأسرات.",
        "لأنه نقل المصريين إلى الصحراء.",
        "لأنه جعل مصر جزءًا من مملكة أجنبية.",
      ],
      correctAnswer: "لأنه وضع أساس الحكم الموحد وبداية عصر الأسرات.",
    },
    {
      question: "ما الهدية التي كان آدم يتمنى الحصول عليها من والده؟",
      answers: [
        "هاتف جديد",
        "سماعة جديدة",
        "جهاز نينتندو سويتش 2",
        "حاسوب جديد",
      ],
      correctAnswer: "جهاز نينتندو سويتش 2",
    },
    {
      question: "لماذا لم يستطع دفتر إعادة آدم إلى زمنه مباشرة؟",
      answers: [
        "لأنه فقد قدراته السحرية",
        "لأن قوانينه تشترط الوصول إلى نقطة زمنية مستقرة",
        "لأنه لم يكن يعرف زمن آدم",
        "لأن آدم رفض العودة",
      ],
      correctAnswer: "لأن قوانينه تشترط الوصول إلى نقطة زمنية مستقرة",
    },
  ],

  [
    // أولًا: 8 أسئلة تاريخية
    {
      question: "في أي فترة زمنية تدور أحداث القصة؟",
      answers: [
        "منتصف القرن السادس والعشرين قبل الميلاد",
        "منتصف القرن الخامس والعشرين قبل الميلاد",
        "منتصف القرن السابع والعشرين قبل الميلاد",
        "منتصف القرن الرابع والعشرين قبل الميلاد",
      ],
      correctAnswer: "منتصف القرن السادس والعشرين قبل الميلاد",
    },
    {
      question: "في أي منطقة بُني الهرم الأكبر؟",
      answers: ["هضبة سقارة", "هضبة الجيزة", "وادي الملوك", "منطقة أبيدوس"],
      correctAnswer: "هضبة الجيزة",
    },
    {
      question: "إلى أي مدينة قديمة كانت تتبع جبانة الجيزة؟",
      answers: ["طيبة", "أبيدوس", "منف", "تل العمارنة"],
      correctAnswer: "منف",
    },
    {
      question: "بماذا يُصنَّف الهرم الأكبر ضمن عجائب العالم القديم؟",
      answers: [
        "إحدى عجائب الدنيا السبع",
        "إحدى عجائب العالم الحديث",
        "أحد المعابد السبعة الكبرى",
        "أحد قصور ملوك مصر",
      ],
      correctAnswer: "إحدى عجائب الدنيا السبع",
    },
    {
      question: "ما نوع الحجر الذي استُخدم في بناء معظم جسم الهرم الأكبر؟",
      answers: [
        "الجرانيت الأحمر",
        "الحجر الجيري المحلي",
        "الحجر الرملي",
        "الحجر الجيري الأبيض من طرة",
      ],
      correctAnswer: "الحجر الجيري المحلي",
    },
    {
      question: "من أين أُحضر الحجر الجيري الأبيض المستخدم في كساء الهرم؟",
      answers: ["أسوان", "الجيزة", "طرة", "الإسكندرية"],
      correctAnswer: "طرة",
    },
    {
      question: "من أين أُحضر الجرانيت الأحمر المستخدم في بعض أجزاء الهرم؟",
      answers: ["منف", "أسوان", "طرة", "الدلتا"],
      correctAnswer: "أسوان",
    },
    {
      question: "ما الغرض الأساسي من بناء الهرم الأكبر في عهد الملك خوفو؟",
      answers: [
        "أن يكون حصنًا عسكريًا",
        "أن يكون مقرًا للحكم",
        "أن يكون مقبرة ملكية",
        "أن يكون معبدًا مخصصًا للتعليم",
      ],
      correctAnswer: "أن يكون مقبرة ملكية",
    },

    // ثانيًا: سؤالان عن أحداث القصة
    {
      question: "ما المشروع المدرسي الذي كان آدم يحاول إنجازه في بداية القصة؟",
      answers: [
        "لعبة إلكترونية",
        "تطبيق للتعلّم الذاتي وحساب الدرجات",
        "موقع عن الحضارة المصرية",
        "برنامج لتحرير الصور",
      ],
      correctAnswer: "تطبيق للتعلّم الذاتي وحساب الدرجات",
    },
    {
      question: "ما السبب الذي اكتشفه آدم وراء عدم عمل مشروعه في النهاية؟",
      answers: [
        "وجود خطأ في تصميم الصفحة",
        "عدم وجود اتصال بالإنترنت",
        "استخدام إصدار قديم من الأداة الأساسية",
        "حذف جميع ملفات المشروع",
      ],
      correctAnswer: "استخدام إصدار قديم من الأداة الأساسية",
    },
  ],
  [
    // أولًا: 8 أسئلة تاريخية
    {
      question:
        "ما السبب الرئيسي لضعف الحكومة المركزية في أواخر عصر الدولة القديمة؟",
      answers: [
        "زيادة قوة حكام الأقاليم واستقلالهم",
        "غزو الرومان لمصر",
        "انتقال العاصمة إلى الإسكندرية",
        "بناء المعابد في جنوب مصر",
      ],
      correctAnswer: "زيادة قوة حكام الأقاليم واستقلالهم",
    },
    {
      question:
        "في عهد أي ملك بدأت سلطة الحكومة المركزية تتراجع في أواخر الدولة القديمة؟",
      answers: ["خوفو", "نعرمر", "بيبي الثاني", "منتوحتب الثاني"],
      correctAnswer: "بيبي الثاني",
    },
    {
      question:
        "بماذا عُرف العصر الذي شهد انقسام مصر بعد نهاية الدولة القديمة؟",
      answers: [
        "عصر الدولة الحديثة",
        "عصر الانتقال الأول",
        "عصر الأسرات المبكر",
        "عصر الانتقال الثاني",
      ],
      correctAnswer: "عصر الانتقال الأول",
    },
    {
      question:
        "ما أبرز مركزي القوة المتنافسين على حكم مصر خلال عصر الانتقال الأول؟",
      answers: [
        "منف وأبيدوس",
        "طيبة وأهناسيا",
        "الإسكندرية وطيبة",
        "الجيزة وسقارة",
      ],
      correctAnswer: "طيبة وأهناسيا",
    },
    {
      question: "ما حقيقة عبارة «سبعون ملكًا حكموا في سبعين يومًا»؟",
      answers: [
        "حقيقة تاريخية مؤكدة",
        "مدة حكم الملك بيبي الثاني",
        "مبالغة في وصف الاضطراب السياسي",
        "وصف لعدد حكام الأقاليم",
      ],
      correctAnswer: "مبالغة في وصف الاضطراب السياسي",
    },
    {
      question: "ما صلة القرابة بين إنتف الثاني ومنتوحتب الثاني؟",
      answers: ["والده", "جده", "أخوه", "ابنه"],
      correctAnswer: "جده",
    },
    {
      question: "ما الدور الذي أدّاه إنتف الثاني في تاريخ طيبة؟",
      answers: [
        "أسّس مدينة الإسكندرية",
        "وسّع نفوذ طيبة ومهّد الطريق لإعادة توحيد مصر",
        "بنى الهرم الأكبر",
        "نقل العاصمة إلى منف",
      ],
      correctAnswer: "وسّع نفوذ طيبة ومهّد الطريق لإعادة توحيد مصر",
    },
    {
      question: "ما أهم إنجاز تاريخي للملك منتوحتب الثاني؟",
      answers: [
        "توحيد مصر وإنهاء عصر الانتقال الأول",
        "تأسيس الأسرة الأولى",
        "بناء الأهرامات في الجيزة",
        "فتح مصر في العصر الإسلامي",
      ],
      correctAnswer: "توحيد مصر وإنهاء عصر الانتقال الأول",
    },

    // ثانيًا: سؤالان عن أحداث القصة
    {
      question: "لماذا فشل آدم في حل الخلاف بين الفلاحين؟",
      answers: [
        "لأنه لم يفهم أسباب اختلاف احتياجاتهما",
        "لأنه لم يكن يعرف لغة الفلاحين",
        "لأنه رفض الاستماع إلى دفتر",
        "لأنه لم يجد مصدرًا للمياه",
      ],
      correctAnswer: "لأنه لم يفهم أسباب اختلاف احتياجاتهما",
    },
    {
      question: "ما الذي تعلّمه آدم من مشاهدة اجتماع منتوحتب مع قادته؟",
      answers: [
        "أن القائد يجب أن يفرض رأيه دائمًا",
        "أن القيادة تعني توزيع الأوامر فقط",
        "أهمية الاستماع إلى الآراء وفهم الاختلاف وتحديد المسؤوليات",
        "أن تجنّب النقاش هو أفضل طريقة لحل الخلافات",
      ],
      correctAnswer:
        "أهمية الاستماع إلى الآراء وفهم الاختلاف وتحديد المسؤوليات",
    },
  ],

  [
    // أولًا: 8 أسئلة تاريخية
    {
      question: "في عهد أي ملك مصري وقعت معركة قادش؟",
      answers: ["أحمس الأول", "رمسيس الثاني", "تحتمس الثالث", "أمنحتب الثالث"],
      correctAnswer: "رمسيس الثاني",
    },
    {
      question: "في أي منطقة وقعت معركة قادش؟",
      answers: [
        "جنوب شبه جزيرة سيناء",
        "قرب نهر العاصي في بلاد الشام",
        "غرب دلتا النيل",
        "جنوب بلاد النوبة",
      ],
      correctAnswer: "قرب نهر العاصي في بلاد الشام",
    },
    {
      question: "من كان ملك الحيثيين أثناء معركة قادش؟",
      answers: [
        "حاتوسيلي الثالث",
        "أورخي تيشوب",
        "مواتالي الثاني",
        "شوبيلوليوما الأول",
      ],
      correctAnswer: "مواتالي الثاني",
    },
    {
      question: "أين نشأت المملكة الحيثية؟",
      answers: [
        "شبه الجزيرة العربية",
        "بلاد الرافدين",
        "الأناضول",
        "شمال إفريقيا",
      ],
      correctAnswer: "الأناضول",
    },
    {
      question: "ما النتيجة العامة التي انتهت إليها معركة قادش؟",
      answers: [
        "انتصار مصري حاسم أدى إلى إخضاع الحيثيين",
        "انتصار مصري أنهى المملكة الحيثية",
        "انتصار حاسم للحيثيين أدى إلى احتلال مصر",
        "معركة لم تحسم الصراع نهائيًّا بين الطرفين",
      ],
      correctAnswer: "معركة لم تحسم الصراع نهائيًّا بين الطرفين",
    },
    {
      question:
        "من الملك الحيثي الذي ارتبط اسمه بعقد معاهدة السلام مع رمسيس الثاني؟",
      answers: [
        "مواتالي الثاني",
        "حاتوسيلي الثالث",
        "أورخي تيشوب",
        "مورسيل الثاني",
      ],
      correctAnswer: "حاتوسيلي الثالث",
    },
    {
      question: "ما أبرز المبادئ التي نصت عليها معاهدة السلام المصرية الحيثية؟",
      answers: [
        "إلغاء الحكم الملكي في المملكتين",
        "تقسيم مصر والأناضول بين الطرفين",
        "عدم الاعتداء المتبادل والتعاون عند التعرض لهجوم",
        "إخضاع الحيثيين للحكم المصري",
      ],
      correctAnswer: "عدم الاعتداء المتبادل والتعاون عند التعرض لهجوم",
    },
    {
      question: "بماذا تُعد معاهدة السلام بين مصر والحيثيين؟",
      answers: [
        "واحدة من أقدم معاهدات السلام المكتوبة المعروفة",
        "أول دستور مكتوب في التاريخ",
        "أول اتفاق تجاري بين مصر وبلاد الرافدين",
        "معاهدة أنهت جميع الحروب في العالم القديم",
      ],
      correctAnswer: "واحدة من أقدم معاهدات السلام المكتوبة المعروفة",
    },

    // ثانيًا: سؤالان عن أحداث القصة
    {
      question: "ما التصرفات التي تسببت في خلاف آدم مع صديقه؟",
      answers: [
        "رفضه مساعدته في المشروع المدرسي",
        "مزاحه الثقيل الذي ضايق صديقه",
        "اختلافهما حول معركة قادش",
        "تأخره عن موعد لقائهما",
      ],
      correctAnswer: "مزاحه الثقيل الذي ضايق صديقه",
    },
    {
      question: "ما الدرس الذي تعلّمه آدم من تجربة معاهدة السلام؟",
      answers: [
        "أن التمسك بالرأي هو أفضل وسيلة لحل الخلاف",
        "أن الاعتذار وحده يُجبر الآخرين على المسامحة",
        "أهمية تفهّم مشاعر الآخرين واحترام رغبتهم في المصالحة",
        "أن تجنّب الأصدقاء هو الحل عند حدوث الخلاف",
      ],
      correctAnswer: "أهمية تفهّم مشاعر الآخرين واحترام رغبتهم في المصالحة",
    },
  ],
  [
    // أولًا: 8 أسئلة تاريخية
    {
      question: "في أي عام دخل الإسكندر الأكبر مصر؟",
      answers: [
        "525 قبل الميلاد",
        "332 قبل الميلاد",
        "30 قبل الميلاد",
        "641 ميلادية",
      ],
      correctAnswer: "332 قبل الميلاد",
    },
    {
      question:
        "من الذي تولى حكم مصر بعد وفاة الإسكندر الأكبر وأسس الأسرة البطلمية؟",
      answers: [
        "بطليموس الأول",
        "كليوباترا السابعة",
        "دقلديانوس",
        "عمرو بن العاص",
      ],
      correctAnswer: "بطليموس الأول",
    },
    {
      question: "في أي عام أصبحت مصر تحت الحكم الروماني؟",
      answers: [
        "332 قبل الميلاد",
        "30 قبل الميلاد",
        "303 ميلادية",
        "641 ميلادية",
      ],
      correctAnswer: "30 قبل الميلاد",
    },
    {
      question:
        "من الإمبراطور الروماني الذي بدأ الاضطهاد الكبير للمسيحيين في عهده؟",
      answers: ["قسطنطين", "ثيودوسيوس الأول", "دقلديانوس", "جستنيان"],
      correctAnswer: "دقلديانوس",
    },
    {
      question: "في أي عام بدأ الاضطهاد الكبير للمسيحيين في عهد دقلديانوس؟",
      answers: ["30 قبل الميلاد", "284 ميلادية", "303 ميلادية", "641 ميلادية"],
      correctAnswer: "303 ميلادية",
    },
    {
      question:
        "من قائد الحملة الإسلامية التي دخلت مصر في القرن السابع الميلادي؟",
      answers: [
        "خالد بن الوليد",
        "عمرو بن العاص",
        "سعد بن أبي وقاص",
        "أبو عبيدة بن الجراح",
      ],
      correctAnswer: "عمرو بن العاص",
    },
    {
      question:
        "ما الحصن الذي حاصرته القوات الإسلامية حتى استسلم سنة 641م تقريبًا؟",
      answers: [
        "حصن بابليون",
        "حصن الفرما",
        "قلعة صلاح الدين",
        "حصن الإسكندرية",
      ],
      correctAnswer: "حصن بابليون",
    },
    {
      question:
        "ما المدينة التي اتخذها عمرو بن العاص مركزًا للحكم والإدارة، وأصبحت أول عاصمة إسلامية لمصر؟",
      answers: ["الإسكندرية", "الفسطاط", "منف", "الفرما"],
      correctAnswer: "الفسطاط",
    },

    // ثانيًا: سؤالان عن أحداث القصة
    {
      question: "لماذا ابتعد مأمون عن آدم بعد محاولته التواصل معه؟",
      answers: [
        "لأن آدم رفض مساعدته في الدراسة",
        "لأن آدم كان يرد عليه ببرود وجفاء",
        "لأن مأمون لم يعجبه الفصل",
        "لأن آدم تشاجر معه أمام المعلم",
      ],
      correctAnswer: "لأن آدم كان يرد عليه ببرود وجفاء",
    },
    {
      question: "ما الذي قرر آدم فعله بعد عودته من رحلته مع دفتر؟",
      answers: [
        "تجنب مأمون حتى نهاية العام",
        "مطالبة المعلم بنقله إلى فصل آخر",
        "التحدث مع مأمون ومحاولة إصلاح ما فعله",
        "نشر ما تعلمه عن الرحلة على مواقع التواصل",
      ],
      correctAnswer: "التحدث مع مأمون ومحاولة إصلاح ما فعله",
    },
  ],
  [
    // أولًا: 8 أسئلة تاريخية
    {
      question: "في أي قرن عاش العالم الحسن بن الهيثم؟",
      answers: [
        "القرن السابع الميلادي",
        "القرن التاسع الميلادي",
        "القرن الحادي عشر الميلادي",
        "القرن الثالث عشر الميلادي",
      ],
      correctAnswer: "القرن الحادي عشر الميلادي",
    },
    {
      question: "في عهد أي حاكم فاطمي عاش ابن الهيثم في القاهرة؟",
      answers: [
        "المعز لدين الله",
        "الحاكم بأمر الله",
        "المستنصر بالله",
        "العزيز بالله",
      ],
      correctAnswer: "الحاكم بأمر الله",
    },
    {
      question: "ما المجال العلمي الذي اشتهر ابن الهيثم بإسهاماته فيه؟",
      answers: [
        "علم البصريات",
        "علم الفلك فقط",
        "علم النبات",
        "علم الجيولوجيا",
      ],
      correctAnswer: "علم البصريات",
    },
    {
      question: "ما اسم الكتاب الشهير الذي ألّفه ابن الهيثم؟",
      answers: ["القانون في الطب", "كتاب المناظر", "المقدمة", "الحاوي في الطب"],
      correctAnswer: "كتاب المناظر",
    },
    {
      question: "كم جزءًا يتكون منها كتاب المناظر؟",
      answers: ["ثلاثة أجزاء", "خمسة أجزاء", "سبعة أجزاء", "عشرة أجزاء"],
      correctAnswer: "سبعة أجزاء",
    },
    {
      question: "ما النظرية التي أثبت ابن الهيثم صحتها بشأن حدوث الرؤية؟",
      answers: [
        "أن العين تطلق أشعة نحو الأشياء",
        "أن الضوء يصل إلى العين من الأجسام",
        "أن الرؤية تحدث دون وجود الضوء",
        "أن العين ترى الأشياء عن طريق الصوت",
      ],
      correctAnswer: "أن الضوء يصل إلى العين من الأجسام",
    },
    {
      question:
        "ما الظاهرة التي تحدث عند مرور الضوء عبر فتحة صغيرة في الحجرة المظلمة؟",
      answers: [
        "تتكون صورة مقلوبة على الجدار المقابل",
        "تختفي الأجسام الموجودة خارج الغرفة",
        "يتحول الضوء إلى صوت",
        "تتكون صورة مكبرة دائمًا",
      ],
      correctAnswer: "تتكون صورة مقلوبة على الجدار المقابل",
    },
    {
      question:
        "إلى أي لغة تُرجم كتاب المناظر لاحقًا، مما ساعد على انتشار أفكاره في أوروبا؟",
      answers: ["اليونانية", "الفارسية", "اللاتينية", "الصينية"],
      correctAnswer: "اللاتينية",
    },

    // ثانيًا: سؤالان عن أحداث القصة
    {
      question: "ما الهدية التي اشتراها والد آدم له بمناسبة عيد ميلاده؟",
      answers: ["حاسوب جديد", "كاميرا جديدة", "هاتف محمول", "جهاز ألعاب جديد"],
      correctAnswer: "كاميرا جديدة",
    },
    {
      question: "بماذا شبّه آدم الحجرة المظلمة أثناء مشاهدة تجربة ابن الهيثم؟",
      answers: ["المجهر", "التلسكوب", "البروجكتور", "الطابعة"],
      correctAnswer: "البروجكتور",
    },
  ],

  [
    // أولًا: 8 أسئلة تاريخية
    {
      question: "في أي عام سقطت بغداد على يد المغول؟",
      answers: ["سنة 1099م", "سنة 1250م", "سنة 1258م", "سنة 1260م"],
      correctAnswer: "سنة 1258م",
    },
    {
      question: "من كان قائد الجيش المغولي في معركة عين جالوت؟",
      answers: ["هولاكو", "كتبغا", "جنكيز خان", "قوبلاي خان"],
      correctAnswer: "كتبغا",
    },
    {
      question: "من تولّى حكم مصر بعد مقتل توران شاه؟",
      answers: ["شجرة الدر", "قطز", "عز الدين أيبك", "المنصور علي"],
      correctAnswer: "شجرة الدر",
    },
    {
      question: "في أي عام تولّى قطز سلطنة مصر؟",
      answers: ["سنة 1250م", "سنة 1254م", "سنة 1258م", "سنة 1259م"],
      correctAnswer: "سنة 1259م",
    },
    {
      question: "من تولّى السلطنة بعد عز الدين أيبك؟",
      answers: [
        "الظاهر بيبرس",
        "المنصور علي",
        "توران شاه",
        "الصالح نجم الدين أيوب",
      ],
      correctAnswer: "المنصور علي",
    },
    {
      question: "من قاد مقدمة الجيش المملوكي في حملته لمواجهة المغول؟",
      answers: ["قطز", "كتبغا", "الظاهر بيبرس", "هولاكو"],
      correctAnswer: "الظاهر بيبرس",
    },
    {
      question: "في أي منطقة وقعت معركة عين جالوت؟",
      answers: ["العراق", "مصر", "بلاد الشام", "شبه الجزيرة العربية"],
      correctAnswer: "بلاد الشام",
    },
    {
      question: "ما أبرز نتيجة لمعركة عين جالوت سنة 1260م؟",
      answers: [
        "سقوط الدولة المملوكية",
        "توقف تقدم المغول نحو مصر",
        "سقوط بغداد",
        "انتهاء الدولة الأيوبية",
      ],
      correctAnswer: "توقف تقدم المغول نحو مصر",
    },

    // ثانيًا: سؤالان عن أحداث القصة
    {
      question: "لماذا شعر آدم بالإحباط وفكر في الانسحاب من المسابقة؟",
      answers: [
        "لأنه لم يكن يحب مجالات المسابقة",
        "لأنه اعتقد أن زميله المتفوق سيفوز حتمًا",
        "لأنه لم يستطع حضور المسابقة",
        "لأنه لم تعجبه قيمة الجائزة",
      ],
      correctAnswer: "لأنه اعتقد أن زميله المتفوق سيفوز حتمًا",
    },
    {
      question: "بماذا أجاب قطز رسل المغول بعد قراءة رسالة هولاكو؟",
      answers: [
        "وافق على الاستسلام",
        "طلب مهلة للتفكير",
        "قرر إرسال الأموال إليهم",
        "أعلن الاستعداد لمواجهتهم",
      ],
      correctAnswer: "أعلن الاستعداد لمواجهتهم",
    },
  ],
  [
    // أولًا: 8 أسئلة تاريخية
    {
      question: "في عهد أي حاكم مصري بدأت أعمال حفر قناة السويس؟",
      answers: [
        "محمد علي باشا",
        "سعيد باشا",
        "الخديو إسماعيل",
        "عباس حلمي الثاني",
      ],
      correctAnswer: "سعيد باشا",
    },
    {
      question: "في أي عام بدأت أعمال حفر قناة السويس؟",
      answers: ["1848م", "1859م", "1864م", "1869م"],
      correctAnswer: "1859م",
    },
    {
      question: "ما المقصود بنظام السخرة الذي استُخدم في حفر قناة السويس؟",
      answers: [
        "العمل التطوعي دون مقابل",
        "إجبار الناس على العمل دون حرية الاختيار الحقيقية",
        "العمل بأجر مرتفع",
        "العمل باستخدام الآلات الحديثة",
      ],
      correctAnswer: "إجبار الناس على العمل دون حرية الاختيار الحقيقية",
    },
    {
      question: "في أي عام انتهى استخدام السخرة في أعمال حفر قناة السويس؟",
      answers: ["1859م", "1862م", "1864م", "1869م"],
      correctAnswer: "1864م",
    },
    {
      question:
        "في أي عام اكتمل اتصال البحر المتوسط بالبحر الأحمر عبر قناة السويس؟",
      answers: ["1859م", "1864م", "1867م", "1869م"],
      correctAnswer: "1869م",
    },
    {
      question: "في أي تاريخ افتُتحت قناة السويس رسميًا؟",
      answers: [
        "25 أبريل 1859م",
        "18 أغسطس 1869م",
        "17 نوفمبر 1869م",
        "23 يوليو 1952م",
      ],
      correctAnswer: "17 نوفمبر 1869م",
    },
    {
      question: "في عهد أي حاكم مصري افتُتحت قناة السويس رسميًا؟",
      answers: [
        "محمد علي باشا",
        "سعيد باشا",
        "الخديو إسماعيل",
        "الملك فؤاد الأول",
      ],
      correctAnswer: "الخديو إسماعيل",
    },
    {
      question:
        "ما اسم المشروع الذي اقترحه بارتولدي لإقامة تمثال عند مدخل قناة السويس؟",
      answers: [
        "مصر تحمل النور إلى آسيا",
        "حرية العالم",
        "حارسة البحرين",
        "منارة الشرق",
      ],
      correctAnswer: "مصر تحمل النور إلى آسيا",
    },

    // ثانيًا: سؤالان عن أحداث القصة
    {
      question: "ما الخطأ الذي ارتكبه آدم أثناء قيادته لفريق كرة القدم؟",
      answers: [
        "رفض المشاركة في المباراة",
        "لم يراعِ قدرات اللاعبين عند توزيع الأدوار",
        "اختار فريقًا من المحترفين فقط",
        "ترك قيادة الفريق لأحد أصدقائه",
      ],
      correctAnswer: "لم يراعِ قدرات اللاعبين عند توزيع الأدوار",
    },
    {
      question: "ما السؤال الذي طرحه دفتر على آدم في نهاية الرحلة؟",
      answers: [
        "من الذي افتتح قناة السويس؟",
        "من الذي اقترح مشروع تمثال الحرية؟",
        "من الذي حفر قناة السويس حقًا؟",
        "من الذي اخترع آلات حفر القناة؟",
      ],
      correctAnswer: "من الذي حفر قناة السويس حقًا؟",
    },
  ],
  [
    // أولًا: 8 أسئلة تاريخية
    {
      question: "في أي عام اندلعت حرب أكتوبر؟",
      answers: ["1967م", "1970م", "1973م", "1975م"],
      correctAnswer: "1973م",
    },
    {
      question: "من كان رئيس مصر أثناء حرب أكتوبر؟",
      answers: [
        "جمال عبد الناصر",
        "محمد أنور السادات",
        "محمد نجيب",
        "حسني مبارك",
      ],
      correctAnswer: "محمد أنور السادات",
    },
    {
      question: "ما الحرب التي خاضها الجيش المصري بعد حرب 1967؟",
      answers: ["حرب الاستنزاف", "حرب فلسطين", "حرب الخليج", "حرب السويس"],
      correctAnswer: "حرب الاستنزاف",
    },
    {
      question:
        "في أي شهر من عام 1970 تم التوصل إلى وقف إطلاق النار في حرب الاستنزاف؟",
      answers: ["مارس", "مايو", "أغسطس", "ديسمبر"],
      correctAnswer: "أغسطس",
    },
    {
      question:
        "من صاحب اقتراح استخدام اللغة النوبية في بعض الاتصالات العسكرية السرية؟",
      answers: [
        "باقي زكي يوسف",
        "أحمد إدريس",
        "محمد أنور السادات",
        "أحمد إسماعيل علي",
      ],
      correctAnswer: "أحمد إدريس",
    },
    {
      question:
        "ما الفكرة التي اقترحها اللواء المهندس باقي زكي يوسف للتغلب على الساتر الترابي لخط بارليف؟",
      answers: [
        "استخدام المتفجرات فقط",
        "حفر أنفاق أسفل الساتر",
        "استخدام مضخات المياه ذات الضغط العالي",
        "بناء جسور فوق الساتر",
      ],
      correctAnswer: "استخدام مضخات المياه ذات الضغط العالي",
    },
    {
      question: "على أي جبهة شاركت سوريا في القتال خلال حرب أكتوبر؟",
      answers: [
        "جبهة سيناء",
        "جبهة الجولان",
        "جبهة قناة السويس",
        "جبهة البحر الأحمر",
      ],
      correctAnswer: "جبهة الجولان",
    },
    {
      question: "كيف استخدمت الدول العربية النفط خلال حرب أكتوبر؟",
      answers: [
        "كسلاح سياسي للضغط على الدول الداعمة لإسرائيل",
        "لتمويل بناء خط بارليف",
        "لإيقاف حركة التجارة في قناة السويس",
        "لتوفير الوقود للقوات الإسرائيلية",
      ],
      correctAnswer: "كسلاح سياسي للضغط على الدول الداعمة لإسرائيل",
    },

    // ثانيًا: سؤالان عن أحداث القصة
    {
      question: "لماذا شعر آدم بالحزن في بداية القصة؟",
      answers: [
        "لأنه لم يستطع السفر مع أصدقائه",
        "لأنه ظن أن جيله لن يحقق إنجازات تُذكر",
        "لأنه فقد دفتر",
        "لأنه لم ينجح في دراسته",
      ],
      correctAnswer: "لأنه ظن أن جيله لن يحقق إنجازات تُذكر",
    },
    {
      question:
        "ما الفكرة الأساسية التي أراد دفتر أن يوصلها إلى آدم من خلال رحلة حرب أكتوبر؟",
      answers: [
        "أن الإنجازات لا تتحقق إلا بالقوة العسكرية",
        "أن الأجيال السابقة كانت أفضل من الأجيال الحالية",
        "أن لكل جيل إنجازاته وتحدياته، وأن التاريخ ما زال يُكتب",
        "أن دراسة التاريخ أهم من العمل في الحاضر",
      ],
      correctAnswer: "أن لكل جيل إنجازاته وتحدياته، وأن التاريخ ما زال يُكتب",
    },
  ],
];

if (btnBack) {
  window.addEventListener("scroll", function () {
    if (scrollY >= 1000) {
      btnBack.classList.remove("hidden");
    } else {
      btnBack.classList.add("hidden");
    }
  });

  btnBack.addEventListener("click", function () {
    scrollTo({
      left: 0,
      top: 0,
      behavior: "smooth",
    });
  });

  btnBack.classList.toggle("hidden", scrollY < 500);
}

if (quizContainer) {
  let quiz = document.querySelector(".quiz");
  let questionContainer = document.createElement("section");
  questionContainer.classList.add("questioncontainer");
  quizContainer.appendChild(questionContainer);

  let currentQuiz = Number(quiz.dataset.quiz);
  let progressKey = `progress${currentQuiz}`;

  let currentQuestion = 0;

  // خلط عناصر المصفوفة
  function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      let j = Math.floor(Math.random() * (i + 1));

      [array[i], array[j]] = [array[j], array[i]];
    }

    return array;
  }

  // إنشاء نسخة عشوائية من الأسئلة والاختيارات
  function prepareQuiz() {
    return questions.map((quiz) =>
      shuffleArray([...quiz]).map((question) => ({
        ...question,
        answers: shuffleArray([...question.answers]),
      })),
    );
  }

  let shuffledQuestions = prepareQuiz();

  function showQuestion() {
    let score = localStorage.getItem(`quiz${currentQuiz - 1}`);

    if ((score == null || Number(score) < 6) && currentQuiz != 0) {
      quiz.outerHTML = `<div class="error">
        <h1>خطا <i class="fas fa-circle-xmark"></i></h1>
        <p>لم تجتز اختبار القصة السابقة بعد</p>
        </div>`;
      return;
    }
    questionContainer.innerHTML = "";
    response.innerHTML = "";
    response.classList.add("response-hidden");
    response.classList.remove("response-correct", "response-wrong");

    let questionTitle = document.createElement("h2");
    questionTitle.classList.add("questiontitle");

    questionTitle.textContent = `${currentQuestion + 1}. ${shuffledQuestions[currentQuiz][currentQuestion].question}`;

    questionContainer.appendChild(questionTitle);

    let answersContainer = document.createElement("section");
    answersContainer.classList.add("answerscontainer");

    shuffledQuestions[currentQuiz][currentQuestion].answers.forEach(
      function (answer) {
        let answerElement = document.createElement("section");
        answerElement.classList.add("answerelement");

        let answersInput = document.createElement("input");
        answersInput.setAttribute("type", "radio");
        answersInput.setAttribute("name", "answer");
        answersInput.setAttribute("id", answer);
        answersInput.setAttribute("value", answer);

        if (
          answerChecked &&
          answersInput.value === userAnswers[currentQuestion]
        ) {
          answersInput.checked = true;
          answersInput.disabled = true;
        }

        let answerLabel = document.createElement("label");
        answerLabel.textContent = answer;
        answerLabel.setAttribute("for", answer);

        answerElement.appendChild(answersInput);
        answerElement.appendChild(answerLabel);

        answersContainer.appendChild(answerElement);
      },
    );

    if (answerChecked) {
      response.classList.remove("response-hidden");

      if (
        userAnswers[currentQuestion] ===
        shuffledQuestions[currentQuiz][currentQuestion].correctAnswer
      ) {
        response.innerHTML = `إجابتك صحيحة <i class="fa-solid fa-circle-check"></i>`;
        response.classList.add("response-correct");
      } else {
        response.innerHTML = `إجابتك خاطئة <i class="fa-solid fa-circle-xmark"></i>`;
        response.classList.add("response-wrong");
      }

      if (response.parentElement == null) {
        btnContainer.insertBefore(response, nxtbtn);
      }
    }

    questionContainer.appendChild(answersContainer);

    if (currentQuestion === shuffledQuestions[currentQuiz].length - 1) {
      nxtbtn.innerHTML = `عرض النتائج <i class="fa-solid fa-square-poll-vertical"></i>`;
    } else {
      nxtbtn.innerHTML = `التالي <i class="fa-solid fa-circle-arrow-left"></i>`;
    }
  }

  let btnContainer = document.createElement("section");
  btnContainer.classList.add("btnContainer");
  quizContainer.appendChild(btnContainer);

  let checkbtn = document.createElement("button");
  checkbtn.textContent = "تأكد من الإجابة";
  checkbtn.classList.add("btn", "btn-success");
  btnContainer.appendChild(checkbtn);

  let correctAnswers = 0;
  let answerChecked = false;

  let userAnswers = [];

  let finished = false;

  let nxtbtn = document.createElement("button");
  nxtbtn.innerHTML = `التالي <i class="fa-solid fa-circle-arrow-left"></i>`;
  nxtbtn.classList.add("btn", "btn-primary");
  btnContainer.appendChild(nxtbtn);

  let restartBtn = document.createElement("button");
  restartBtn.textContent = "إعادة الاختبار";
  restartBtn.classList.add("btn", "btn-primary", "hidden");
  btnContainer.appendChild(restartBtn);

  let response = document.createElement("p");
  response.classList.add("response");

  function saveProgress() {
    let progress = JSON.stringify({
      currentQuestion: currentQuestion,
      answerChecked: answerChecked,
      questions: shuffledQuestions[currentQuiz],
      userAnswers: userAnswers,
      correctAnswers: correctAnswers,
      finished: finished,
    });

    localStorage.setItem(progressKey, progress);
  }

  let savedProgress = JSON.parse(localStorage.getItem(progressKey));

  if (savedProgress != null && savedProgress.questions != null) {
    currentQuestion = savedProgress.currentQuestion;
    answerChecked = savedProgress.answerChecked;
    shuffledQuestions[currentQuiz] = savedProgress.questions;
    userAnswers = savedProgress.userAnswers;
    correctAnswers = savedProgress.correctAnswers;
    finished = savedProgress.finished;
  } else {
    saveProgress();
  }

  // عرض النتائج ومراجعة الإجابات
  function showResults() {
    questionContainer.innerHTML = "";

    let resultContainer = document.createElement("section");
    resultContainer.classList.add("result-container");
    questionContainer.appendChild(resultContainer);

    btnContainer.classList.add("centered");

    let resultTitle = document.createElement("h2");
    let scoreTitle = document.createElement("h3");

    if (correctAnswers >= 6) {
      resultTitle.innerHTML = `نجحت <i class="fa-solid fa-circle-check"></i>`;
      resultTitle.style.setProperty("color", "#81C99A", "important");
      scoreTitle.style.setProperty("color", "#B6E3C5", "important");
    } else {
      resultTitle.innerHTML = `فشلت <i class="fa-solid fa-circle-xmark"></i>`;
      resultTitle.style.setProperty("color", "#F08B91", "important");
      scoreTitle.style.setProperty("color", "#FFC1C4", "important");
    }

    resultContainer.appendChild(resultTitle);

    scoreTitle.textContent = `درجتك هي ${correctAnswers} من ${shuffledQuestions[currentQuiz].length}`;
    resultContainer.appendChild(scoreTitle);

    // عنوان مراجعة الإجابات
    let reviewTitle = document.createElement("h3");
    reviewTitle.textContent = "مراجعة إجاباتك";
    resultContainer.appendChild(reviewTitle);

    // عرض الأسئلة وإجابات المستخدم
    shuffledQuestions[currentQuiz].forEach(function (question, index) {
      let reviewItem = document.createElement("section");
      reviewItem.classList.add("review-item");

      let questionTitle = document.createElement("h4");
      questionTitle.textContent = `${index + 1}. ${question.question}`;

      let userAnswer = document.createElement("p");
      userAnswer.textContent = `إجابتك: ${userAnswers[index]}`;

      let correctAnswer = document.createElement("p");
      correctAnswer.textContent = `الإجابة الصحيحة: ${question.correctAnswer}`;

      reviewItem.appendChild(questionTitle);
      reviewItem.appendChild(userAnswer);

      if (userAnswers[index] === question.correctAnswer) {
        reviewItem.classList.add("answer-correct");
      } else {
        reviewItem.classList.add("answer-wrong");
        reviewItem.appendChild(correctAnswer);
      }

      resultContainer.appendChild(reviewItem);
    });

    let btnBackClone = document.createElement("button");
    btnBackClone.classList.add("back", "btn", "btn-primary");
    btnBackClone.innerHTML = `<i class="fas fa-circle-arrow-up"></i>`;

    window.addEventListener("scroll", function () {
      if (scrollY >= 500) {
        btnBackClone.classList.remove("hidden");
      } else {
        btnBackClone.classList.add("hidden");
      }
    });

    btnBackClone.addEventListener("click", function () {
      scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth",
      });
    });

    quiz.appendChild(btnBackClone);
    btnBackClone.classList.toggle("hidden", scrollY < 500);

    nxtbtn.classList.add("hidden");
    checkbtn.classList.add("hidden");
    restartBtn.classList.remove("hidden");
    response.classList.add("response-hidden");

    // حفظ أفضل نتيجة
    let oldScore = localStorage.getItem(`quiz${currentQuiz}`);

    if (oldScore === null || Number(oldScore) < correctAnswers) {
      localStorage.setItem(`quiz${currentQuiz}`, correctAnswers);
    }

    // زر الانتقال إلى الحكاية التالية
    let nextStory = quiz.dataset.nextStory;
    let bestScore = Number(localStorage.getItem(`quiz${currentQuiz}`));

    if (nextStory && bestScore >= 6) {
      let nextStoryBtn = document.createElement("a");

      nextStoryBtn.href = nextStory;
      if (
        nextStory == "../../../islamic-era/beginning-of-new-era/index.html" ||
        nextStory ==
          "../../../modern-era/mystery-of-the-hidden-price/index.html"
      ) {
        nextStoryBtn.textContent = "انتقل إلى العصر التالي";
      } else {
        nextStoryBtn.textContent = "انتقل إلى الحكاية التالي";
      }
      nextStoryBtn.classList.add("btn", "btn-primary", "mt-4");

      resultContainer.appendChild(nextStoryBtn);
    }
  }

  checkbtn.addEventListener("click", function () {
    if (answerChecked == false) {
      let selectedAnswer = document.querySelector(
        'input[name="answer"]:checked',
      );

      response.classList.remove("response-hidden");
      response.classList.remove("response-correct", "response-wrong");

      if (selectedAnswer == null) {
        response.innerHTML = `تنبيه <i class="fa-solid fa-circle-exclamation"></i> لم يتم اختيار إجابة`;
        response.classList.add("response-wrong");
      } else if (
        selectedAnswer.value ==
        shuffledQuestions[currentQuiz][currentQuestion].correctAnswer
      ) {
        userAnswers[currentQuestion] = selectedAnswer.value;
        response.innerHTML = `إجابتك صحيحة <i class="fa-solid fa-circle-check"></i>`;
        response.classList.add("response-correct");
        correctAnswers += 1;
        answerChecked = true;
      } else {
        userAnswers[currentQuestion] = selectedAnswer.value;
        response.innerHTML = `إجابتك خاطئة <i class="fa-solid fa-circle-xmark"></i>`;
        response.classList.add("response-wrong");
        answerChecked = true;
      }

      if (answerChecked) {
        saveProgress();
      }

      if (response.parentElement == null) {
        btnContainer.insertBefore(response, nxtbtn);
      }
    }
  });

  nxtbtn.addEventListener("click", function () {
    if (answerChecked == false) {
      response.innerHTML = `تنبيه <i class="fa-solid fa-circle-exclamation"></i> يجب تأكيد الإجابة أولًا`;

      response.classList.remove("response-hidden");
      response.classList.remove("response-correct", "response-wrong");
      response.classList.add("response-wrong");

      if (response.parentElement == null) {
        btnContainer.insertBefore(response, nxtbtn);
      }
    } else {
      if (currentQuestion < shuffledQuestions[currentQuiz].length - 1) {
        currentQuestion++;
        answerChecked = false;
        saveProgress();
        showQuestion();
        btnContainer.classList.remove("centered");
      } else {
        finished = true;
        saveProgress();
        showResults();
      }
    }
  });

  restartBtn.addEventListener("click", function () {
    localStorage.removeItem(progressKey);

    currentQuestion = 0;
    correctAnswers = 0;
    answerChecked = false;
    userAnswers = [];
    finished = false;
    shuffledQuestions = prepareQuiz();

    nxtbtn.classList.remove("hidden");
    checkbtn.classList.remove("hidden");
    restartBtn.classList.add("hidden");

    saveProgress();

    showQuestion();
    btnContainer.classList.remove("centered");
  });

  // استعادة حالة الاختبار عند فتح الصفحة
  if (finished) {
    showResults();
  } else {
    showQuestion();
  }
}

if (storyCards) {
  let storyLink = document.querySelectorAll(".storylink");

  storyLink.forEach((link) => {
    let storyNumber = Number(link.dataset.story);

    if (storyNumber === 0) {
      return;
    }

    let score = localStorage.getItem(`quiz${storyNumber - 1}`);

    if (score == null || Number(score) < 6) {
      link.outerHTML = `<span title="هذه الحكاية غير متاحة بعد؛ يُرجى اجتياز اختبار الحكاية السابقة لفتحها."><button class="btn btn-primary storylink" disabled>مقفل</button></span>`;
    }
  });
}

if (story) {
  function checkStory() {
    let storyNumber = Number(story.dataset.quiz);
    if (storyNumber === 0) {
      return;
    }

    let score = localStorage.getItem(`quiz${storyNumber - 1}`);

    if (score == null || Number(score) < 6) {
      story.outerHTML = `<div class="error">
        <h1>خطا <i class="fas fa-circle-xmark"></i></h1>
        <p>لم تجتز اختبار القصة السابقة بعد</p>
        </div>`;
    }
  }
  checkStory();
}
// إظهار القواعد تلقائيًا عند أول زيارة للصفحة الرئيسية
if (document.body.dataset.homepage === "true") {
  let rulesModalElement = document.querySelector("#exampleModal");

  if (rulesModalElement && localStorage.getItem("rulesShown") !== "true") {
    let rulesModal = bootstrap.Modal.getOrCreateInstance(rulesModalElement);

    rulesModal.show();

    rulesModalElement.addEventListener(
      "hidden.bs.modal",
      function () {
        localStorage.setItem("rulesShown", "true");
      },
      { once: true },
    );
  }
}
