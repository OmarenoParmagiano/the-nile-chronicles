  let quizContainer = document.querySelector("#quiz-container");
  let btnBack = document.querySelector(".back");
  let storyCards = document.querySelector(".storyCards");
  let story = document.querySelector(".story");

  let questions = [
    // الاختبار الأول: الملك نعرمر وتوحيد مصر
    [
      {
        question: "ما أهم حدث ارتبط بالملك نعرمر؟",
        answers: [
          "توحيد مصر الشمالية والجنوبية",
          "بناء الهرم الأكبر",
          "حفر قناة السويس",
          "تأسيس مدينة الإسكندرية",
        ],
        correctAnswer: "توحيد مصر الشمالية والجنوبية",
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
          "مملكة النيل ومملكة الصحراء",
          "مملكة الشمال ومملكة الغرب",
        ],
        correctAnswer: "المملكة الشمالية والمملكة الجنوبية",
      },
      {
        question: "ما لون التاج الذي ارتداه نعرمر بوصفه حاكمًا للجنوب؟",
        answers: ["الأحمر", "الأزرق", "الذهبي", "الأبيض"],
        correctAnswer: "الأبيض",
      },
      {
        question: "ما لون التاج الذي كان يرمز إلى حكم مصر الشمالية؟",
        answers: ["الأبيض", "الأحمر", "الأسود", "الأخضر"],
        correctAnswer: "الأحمر",
      },
      {
        question: "أي ملك ارتبطت باسمه محاولات مبكرة لتوحيد مصر قبل نعرمر؟",
        answers: ["الملك خوفو", "الملك أحمس", "الملك العقرب", "الملك زوسر"],
        correctAnswer: "الملك العقرب",
      },
      {
        question: "ماذا عبّر ارتداء نعرمر التاجين الأبيض والأحمر معًا؟",
        answers: [
          "حكمه لمصر الموحدة",
          "انتصاره في معركة بحرية",
          "انتقال العاصمة إلى الدلتا",
          "توليه منصبًا دينيًا فقط",
        ],
        correctAnswer: "حكمه لمصر الموحدة",
      },
      {
        question: "لماذا كان توحيد مصر حدثًا مهمًا في تاريخها؟",
        answers: [
          "لأنه أنهى استخدام الكتابة الهيروغليفية",
          "لأنه أسس لحكم مصر كدولة موحدة",
          "لأنه نقل المصريين إلى الصحراء",
          "لأنه جعل مصر جزءًا من مملكة أجنبية",
        ],
        correctAnswer: "لأنه أسس لحكم مصر كدولة موحدة",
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
        question: "ما الذي كان يحتاج إليه دفتر قبل إعادة آدم إلى زمنه؟",
        answers: [
          "الوصول إلى نقطة زمنية مستقرة",
          "العثور على تاج الملك",
          "الحصول على موافقة الملك",
          "بناء آلة زمنية جديدة",
        ],
        correctAnswer: "الوصول إلى نقطة زمنية مستقرة",
      },
    ],

    // الاختبار الثاني: الملك خوفو والهرم الأكبر
    [
      {
        question: "من الملك الذي أمر ببناء الهرم الأكبر؟",
        answers: [
          "الملك زوسر",
          "الملك خوفو",
          "الملك نعرمر",
          "الملك منتوحتب الثاني",
        ],
        correctAnswer: "الملك خوفو",
      },
      {
        question: "أين بُني الهرم الأكبر؟",
        answers: ["هضبة سقارة", "هضبة الجيزة", "وادي الملوك", "أبيدوس"],
        correctAnswer: "هضبة الجيزة",
      },
      {
        question: "بالقرب من أي عاصمة مصرية قديمة تقع جبانة الجيزة؟",
        answers: ["طيبة", "أبيدوس", "منف", "تل العمارنة"],
        correctAnswer: "منف",
      },
      {
        question: "كيف يُصنَّف الهرم الأكبر ضمن عجائب العالم القديم؟",
        answers: [
          "إحدى عجائب الدنيا السبع",
          "إحدى عجائب العالم الحديث",
          "أحد المعابد السبعة الكبرى",
          "أحد قصور ملوك مصر",
        ],
        correctAnswer: "إحدى عجائب الدنيا السبع",
      },
      {
        question: "ما الحجر الذي استُخدم في بناء معظم جسم الهرم الأكبر؟",
        answers: [
          "الحجر الجيري المحلي",
          "الجرانيت الأحمر",
          "الحجر الرملي",
          "الرخام",
        ],
        correctAnswer: "الحجر الجيري المحلي",
      },
      {
        question: "ما استخدام الحجر الجيري الأبيض في بناء الهرم الأكبر؟",
        answers: [
          "كساء الهرم من الخارج",
          "بناء الممرات المائية",
          "صناعة الأدوات الزراعية",
          "تزيين السفن",
        ],
        correctAnswer: "كساء الهرم من الخارج",
      },
      {
        question: "أي نوع من الأحجار استُخدم في بعض أجزاء الهرم الأكبر؟",
        answers: [
          "الحجر الرملي",
          "الجرانيت الأحمر",
          "الحجر الجيري الأبيض",
          "البازلت الأسود",
        ],
        correctAnswer: "الجرانيت الأحمر",
      },
      {
        question: "ما الغرض الأساسي من بناء الهرم الأكبر؟",
        answers: [
          "أن يكون حصنًا عسكريًا",
          "أن يكون مقرًا للحكم",
          "أن يكون مقبرة ملكية",
          "أن يكون معبدًا للتعليم",
        ],
        correctAnswer: "أن يكون مقبرة ملكية",
      },
      {
        question: "ما المشروع المدرسي الذي كان آدم يحاول إنجازه؟",
        answers: [
          "لعبة إلكترونية",
          "تطبيق للتعلّم الذاتي وحساب الدرجات",
          "موقع عن الحضارة المصرية",
          "برنامج لتحرير الصور",
        ],
        correctAnswer: "تطبيق للتعلّم الذاتي وحساب الدرجات",
      },
      {
        question: "ما السبب الذي اكتشفه آدم وراء عدم عمل مشروعه؟",
        answers: [
          "وجود خطأ في تصميم الصفحة",
          "عدم وجود اتصال بالإنترنت",
          "استخدام إصدار قديم من الأداة الأساسية",
          "حذف جميع ملفات المشروع",
        ],
        correctAnswer: "استخدام إصدار قديم من الأداة الأساسية",
      },
    ],

    // الاختبار الثالث: عصر الانتقال الأول ومنتوحـتب الثاني
    [
      {
        question: "ما أحد أسباب ضعف الحكم المركزي في أواخر الدولة القديمة؟",
        answers: [
          "زيادة قوة حكام الأقاليم واستقلالهم",
          "غزو الرومان لمصر",
          "انتقال العاصمة إلى الإسكندرية",
          "بناء المعابد في جنوب مصر",
        ],
        correctAnswer: "زيادة قوة حكام الأقاليم واستقلالهم",
      },
      {
        question: "ارتبط عهد أي ملك بفترة من الاضطراب وضعف السلطة المركزية؟",
        answers: ["خوفو", "نعرمر", "بيبي الثاني", "منتوحتب الثاني"],
        correctAnswer: "بيبي الثاني",
      },
      {
        question: "ما اسم العصر الذي شهد انقسام مصر بعد نهاية الدولة القديمة؟",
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
        question: "ماذا تعني عبارة «سبعون ملكًا حكموا في سبعين يومًا»؟",
        answers: [
          "استقرار الحكم في مصر",
          "المبالغة في وصف الاضطراب السياسي",
          "ازدهار التجارة البحرية",
          "بداية بناء الأهرامات",
        ],
        correctAnswer: "المبالغة في وصف الاضطراب السياسي",
      },
      {
        question: "أي مدينة كانت مركزًا مهمًا لحكم منتوحتب الثاني؟",
        answers: ["منف", "طيبة", "الإسكندرية", "أبيدوس"],
        correctAnswer: "طيبة",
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
        question: "ما أهم إنجاز للملك منتوحتب الثاني؟",
        answers: [
          "توحيد مصر وإنهاء عصر الانتقال الأول",
          "تأسيس الأسرة الأولى",
          "بناء أهرامات الجيزة",
          "فتح مصر في العصر الإسلامي",
        ],
        correctAnswer: "توحيد مصر وإنهاء عصر الانتقال الأول",
      },
      {
        question: "لماذا فشل آدم في حل الخلاف بين الفلاحين؟",
        answers: [
          "لأنه لم يفهم اختلاف احتياجاتهما",
          "لأنه لم يكن يعرف لغتهما",
          "لأنه رفض الاستماع إلى دفتر",
          "لأنه لم يجد مصدرًا للمياه",
        ],
        correctAnswer: "لأنه لم يفهم اختلاف احتياجاتهما",
      },
      {
        question: "ما الذي تعلّمه آدم من اجتماع منتوحتب مع قادته؟",
        answers: [
          "أن القائد يجب أن يفرض رأيه دائمًا",
          "أن القيادة تعني إصدار الأوامر فقط",
          "أهمية الاستماع للآخرين وفهم الاختلاف وتوزيع المسؤوليات",
          "أن تجنّب النقاش هو أفضل حل للخلافات",
        ],
        correctAnswer: "أهمية الاستماع للآخرين وفهم الاختلاف وتوزيع المسؤوليات",
      },
    ],

    // الاختبار الرابع: رمسيس الثاني ومعركة قادش
    [
      {
        question: "في عهد أي ملك مصري وقعت معركة قادش؟",
        answers: ["أحمس الأول", "رمسيس الثاني", "تحتمس الثالث", "أمنحتب الثالث"],
        correctAnswer: "رمسيس الثاني",
      },
      {
        question: "أين وقعت معركة قادش؟",
        answers: [
          "جنوب شبه جزيرة سيناء",
          "قرب نهر العاصي في بلاد الشام",
          "غرب دلتا النيل",
          "جنوب بلاد النوبة",
        ],
        correctAnswer: "قرب نهر العاصي في بلاد الشام",
      },
      {
        question: "من كان ملك الحيثيين خلال معركة قادش؟",
        answers: [
          "مواتلّي الثاني",
          "حاتوشيلي الثالث",
          "شوبيلوليوما الأول",
          "أمنحتب الثالث",
        ],
        correctAnswer: "مواتلّي الثاني",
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
        question: "ما النتيجة العامة لمعركة قادش؟",
        answers: [
          "انتصار مصري أدى إلى إخضاع الحيثيين",
          "انتصار مصري أنهى المملكة الحيثية",
          "انتصار حاسم للحيثيين أدى إلى احتلال مصر",
          "لم تحسم المعركة الصراع نهائيًا بين الطرفين",
        ],
        correctAnswer: "لم تحسم المعركة الصراع نهائيًا بين الطرفين",
      },
      {
        question: "مع أي مملكة عقد رمسيس الثاني معاهدة سلام؟",
        answers: [
          "المملكة الحيثية",
          "المملكة الفارسية",
          "المملكة الرومانية",
          "المملكة الآشورية",
        ],
        correctAnswer: "المملكة الحيثية",
      },
      {
        question: "ما أبرز ما نصت عليه معاهدة السلام المصرية الحيثية؟",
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
      {
        question: "ما التصرف الذي تسبب في خلاف آدم مع صديقه؟",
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
          "أن التمسك بالرأي أفضل وسيلة لحل الخلاف",
          "أن الاعتذار وحده يُجبر الآخرين على المسامحة",
          "أهمية تفهّم مشاعر الآخرين واحترام رغبتهم في المصالحة",
          "أن تجنّب الأصدقاء هو الحل عند حدوث الخلاف",
        ],
        correctAnswer: "أهمية تفهّم مشاعر الآخرين واحترام رغبتهم في المصالحة",
      },
    ],

    // الاختبار الخامس: الإسكندر الأكبر والعصور التي تلت حكمه
    [
      {
        question: "من القائد المقدوني الذي دخل مصر؟",
        answers: ["الإسكندر الأكبر", "يوليوس قيصر", "أغسطس", "بطليموس الأول"],
        correctAnswer: "الإسكندر الأكبر",
      },
      {
        question: "من أبرز قادة الإسكندر الذي حكم مصر وأسس الأسرة البطلمية؟",
        answers: [
          "بطليموس الأول",
          "كليوباترا السابعة",
          "دقلديانوس",
          "عمرو بن العاص",
        ],
        correctAnswer: "بطليموس الأول",
      },
      {
        question: "أي قوة حكمت مصر بعد انتهاء الحكم البطلمي؟",
        answers: ["الفرس", "الرومان", "العثمانيون", "البيزنطيون"],
        correctAnswer: "الرومان",
      },
      {
        question:
          "من الإمبراطور الروماني الذي ارتبط عهده باضطهاد كبير للمسيحيين؟",
        answers: ["قسطنطين", "ثيودوسيوس الأول", "دقلديانوس", "جستنيان"],
        correctAnswer: "دقلديانوس",
      },
      {
        question: "ما القرار الذي ارتبط بالإمبراطور قسطنطين في تاريخ المسيحية؟",
        answers: [
          "السماح للمسيحيين بممارسة شعائرهم الدينية",
          "تأسيس الدولة البطلمية",
          "بناء مدينة الفسطاط",
          "افتتاح قناة السويس",
        ],
        correctAnswer: "السماح للمسيحيين بممارسة شعائرهم الدينية",
      },
      {
        question: "من قائد الحملة الإسلامية التي دخلت مصر؟",
        answers: [
          "خالد بن الوليد",
          "عمرو بن العاص",
          "سعد بن أبي وقاص",
          "أبو عبيدة بن الجراح",
        ],
        correctAnswer: "عمرو بن العاص",
      },
      {
        question: "ما الحصن الذي حاصرته القوات الإسلامية حتى استسلم؟",
        answers: [
          "حصن بابليون",
          "حصن الفرما",
          "قلعة صلاح الدين",
          "حصن الإسكندرية",
        ],
        correctAnswer: "حصن بابليون",
      },
      {
        question: "ما أول عاصمة إسلامية لمصر؟",
        answers: ["الإسكندرية", "الفسطاط", "منف", "الفرما"],
        correctAnswer: "الفسطاط",
      },
      {
        question: "لماذا ابتعد مأمون عن آدم؟",
        answers: [
          "لأن آدم رفض مساعدته في الدراسة",
          "لأن آدم كان يرد عليه ببرود وجفاء",
          "لأن مأمون لم يعجبه الفصل",
          "لأن آدم تشاجر معه أمام المعلم",
        ],
        correctAnswer: "لأن آدم كان يرد عليه ببرود وجفاء",
      },
      {
        question: "ماذا قرر آدم أن يفعل بعد عودته من رحلته مع دفتر؟",
        answers: [
          "تجنّب مأمون حتى نهاية العام",
          "مطالبة المعلم بنقله إلى فصل آخر",
          "التحدث مع مأمون ومحاولة إصلاح ما فعله",
          "نشر ما تعلمه عن الرحلة على مواقع التواصل",
        ],
        correctAnswer: "التحدث مع مأمون ومحاولة إصلاح ما فعله",
      },
    ],

    // الاختبار السادس: الحسن بن الهيثم وعلم البصريات
    [
      {
        question: "بماذا اشتهر العالم الحسن بن الهيثم؟",
        answers: [
          "إسهاماته في علم البصريات",
          "تأسيس الدولة الأيوبية",
          "تطوير الزراعة",
          "بناء المساجد",
        ],
        correctAnswer: "إسهاماته في علم البصريات",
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
        question: "ما الأسلوب الذي اعتمد عليه ابن الهيثم في دراسة الظواهر؟",
        answers: [
          "الملاحظة والتجربة",
          "التخمين فقط",
          "نقل الآراء دون اختبارها",
          "تفسير الظواهر عن طريق الأساطير",
        ],
        correctAnswer: "الملاحظة والتجربة",
      },
      {
        question: "ما اسم الكتاب الشهير الذي ألّفه ابن الهيثم؟",
        answers: ["القانون في الطب", "كتاب المناظر", "المقدمة", "الحاوي في الطب"],
        correctAnswer: "كتاب المناظر",
      },
      {
        question: "ما الموضوع الأساسي الذي تناوله كتاب المناظر؟",
        answers: [
          "الضوء والرؤية",
          "بناء الأهرامات",
          "تاريخ الممالك القديمة",
          "الملاحة البحرية",
        ],
        correctAnswer: "الضوء والرؤية",
      },
      {
        question: "ما التفسير الذي دعمه ابن الهيثم لحدوث الرؤية؟",
        answers: [
          "أن العين تطلق أشعة نحو الأشياء",
          "أن الضوء يصل إلى العين من الأجسام",
          "أن الرؤية تحدث دون وجود الضوء",
          "أن العين ترى الأشياء عن طريق الصوت",
        ],
        correctAnswer: "أن الضوء يصل إلى العين من الأجسام",
      },
      {
        question: "ماذا يحدث عندما يمر الضوء عبر فتحة صغيرة في حجرة مظلمة؟",
        answers: [
          "تتكون صورة مقلوبة على الجدار المقابل",
          "تختفي الأجسام الموجودة خارج الغرفة",
          "يتحول الضوء إلى صوت",
          "تتكون صورة مكبرة دائمًا",
        ],
        correctAnswer: "تتكون صورة مقلوبة على الجدار المقابل",
      },
      {
        question: "ما الذي ساعد على انتشار أفكار ابن الهيثم في أوروبا؟",
        answers: [
          "ترجمة كتاب المناظر إلى اللاتينية",
          "نقش أفكاره على جدران المعابد",
          "تدريسها في الجيش",
          "نقل مكتبته إلى الإسكندرية",
        ],
        correctAnswer: "ترجمة كتاب المناظر إلى اللاتينية",
      },
      {
        question: "ما الهدية التي اشتراها والد آدم له في عيد ميلاده؟",
        answers: ["حاسوب جديد", "كاميرا جديدة", "هاتف محمول", "جهاز ألعاب جديد"],
        correctAnswer: "كاميرا جديدة",
      },
      {
        question: "بماذا شبّه آدم الحجرة المظلمة أثناء تجربة ابن الهيثم؟",
        answers: ["المجهر", "التلسكوب", "البروجكتور", "الطابعة"],
        correctAnswer: "البروجكتور",
      },
    ],

    // الاختبار السابع: المماليك ومعركة عين جالوت
    [
      {
        question: "ما الذي دفع المماليك إلى الاستعداد لمواجهة المغول؟",
        answers: [
          "تقدم المغول وتهديدهم للمنطقة",
          "اكتشاف طريق رأس الرجاء الصالح",
          "قيام الدولة البطلمية",
          "حفر قناة السويس",
        ],
        correctAnswer: "تقدم المغول وتهديدهم للمنطقة",
      },
      {
        question: "من كان قائد الجيش المغولي في معركة عين جالوت؟",
        answers: ["هولاكو", "كتبغا", "جنكيز خان", "قوبلاي خان"],
        correctAnswer: "كتبغا",
      },
      {
        question: "من تولّت حكم مصر بعد مقتل توران شاه؟",
        answers: ["شجرة الدر", "قطز", "عز الدين أيبك", "المنصور علي"],
        correctAnswer: "شجرة الدر",
      },
      {
        question: "من السلطان الذي قاد الجيش المملوكي في معركة عين جالوت؟",
        answers: ["شجرة الدر", "قطز", "عز الدين أيبك", "المنصور علي"],
        correctAnswer: "قطز",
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
        question: "من قاد مقدمة الجيش المملوكي في معركة عين جالوت؟",
        answers: ["قطز", "كتبغا", "الظاهر بيبرس", "هولاكو"],
        correctAnswer: "الظاهر بيبرس",
      },
      {
        question: "أين وقعت معركة عين جالوت؟",
        answers: ["العراق", "مصر", "بلاد الشام", "شبه الجزيرة العربية"],
        correctAnswer: "بلاد الشام",
      },
      {
        question: "ما أبرز نتيجة لمعركة عين جالوت؟",
        answers: [
          "توقف تقدم المغول نحو مصر",
          "سقوط الدولة المملوكية",
          "سقوط بغداد",
          "انتهاء الدولة الأيوبية",
        ],
        correctAnswer: "توقف تقدم المغول نحو مصر",
      },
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
        question: "كيف رد قطز على رسل المغول بعد قراءة رسالة هولاكو؟",
        answers: [
          "وافق على الاستسلام",
          "طلب مهلة للتفكير",
          "قرر إرسال الأموال إليهم",
          "أعلن استعداده لمواجهتهم",
        ],
        correctAnswer: "أعلن استعداده لمواجهتهم",
      },
    ],

    // الاختبار الثامن: قناة السويس
    [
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
        question: "ما الهدف الأساسي من حفر قناة السويس؟",
        answers: [
          "ربط البحر المتوسط بالبحر الأحمر",
          "ربط نهر النيل بالبحر المتوسط",
          "توصيل القاهرة بأسوان",
          "إنشاء ميناء على البحر الأحمر",
        ],
        correctAnswer: "ربط البحر المتوسط بالبحر الأحمر",
      },
      {
        question: "ما المقصود بنظام السخرة الذي استُخدم في حفر قناة السويس؟",
        answers: [
          "العمل التطوعي دون مقابل",
          "إجبار الناس على العمل دون حرية الاختيار",
          "العمل بأجر مرتفع",
          "العمل باستخدام الآلات الحديثة",
        ],
        correctAnswer: "إجبار الناس على العمل دون حرية الاختيار",
      },
      {
        question: "ما أثر قناة السويس في حركة التجارة العالمية؟",
        answers: [
          "اختصرت طريق الملاحة بين أوروبا وآسيا",
          "أوقفت التجارة البحرية بين القارات",
          "ربطت البحر المتوسط بالمحيط الأطلسي مباشرة",
          "ألغت الحاجة إلى الموانئ البحرية",
        ],
        correctAnswer: "اختصرت طريق الملاحة بين أوروبا وآسيا",
      },
      {
        question: "ما البحران اللذان تربط بينهما قناة السويس؟",
        answers: [
          "البحر الأحمر والبحر المتوسط",
          "البحر الأسود والبحر الأحمر",
          "بحر العرب والبحر المتوسط",
          "البحر الميت والبحر الأحمر",
        ],
        correctAnswer: "البحر الأحمر والبحر المتوسط",
      },
      {
        question: "في عهد من تم الافتتاح الرسمي لقناة السويس؟",
        answers: [
          "محمد علي باشا",
          "سعيد باشا",
          "الخديو إسماعيل",
          "الملك فؤاد الأول",
        ],
        correctAnswer: "الخديو إسماعيل",
      },
      {
        question: "ما المدينة التي أُنشئت عند المدخل الشمالي لقناة السويس؟",
        answers: ["الإسماعيلية", "بورسعيد", "السويس", "دمياط"],
        correctAnswer: "بورسعيد",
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

    // الاختبار التاسع: حرب أكتوبر
    [
      {
        question: "أين خاض الجيش المصري معاركه لعبور قناة السويس؟",
        answers: [
          "الجبهة الشرقية",
          "جبهة سيناء",
          "جبهة الجولان",
          "جبهة البحر الأحمر",
        ],
        correctAnswer: "جبهة سيناء",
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
        question: "لماذا استُخدمت اللغة النوبية في بعض الاتصالات العسكرية؟",
        answers: [
          "للحفاظ على سرية الاتصالات",
          "لتسهيل التجارة",
          "لتدريب الطيارين",
          "لتسجيل الأحداث التاريخية",
        ],
        correctAnswer: "للحفاظ على سرية الاتصالات",
      },
      {
        question:
          "من صاحب اقتراح استخدام اللغة النوبية في الاتصالات العسكرية السرية؟",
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
          "ما الفكرة التي اقترحها باقي زكي يوسف للتغلب على الساتر الترابي لخط بارليف؟",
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
      {
        question: "لماذا شعر آدم بالحزن والحرج في بداية القصة؟",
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
          "ما الفكرة الأساسية التي أراد دفتر إيصالها إلى آدم من خلال رحلة حرب أكتوبر؟",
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
    let storyAudio = document.querySelector(".story-audio");
    let storyPlayer = document.querySelector(".play-audio");
    let progressBar = document.querySelector(".progress-bar");
    let progressTrack = document.querySelector(".progress-track");
    let currentTime = document.querySelector(".current-time");
    let duration = document.querySelector(".duration");

    let animationFrame;

    function formatTime(time) {
      if (!Number.isFinite(time)) return "00:00";

      let minutes = Math.floor(time / 60);
      let seconds = Math.floor(time % 60);

      return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    }

    function updateProgress() {
      if (!Number.isFinite(storyAudio.duration)) return;

      let progressPercent = (storyAudio.currentTime / storyAudio.duration) * 100;

      progressBar.value = progressPercent;

      progressTrack.style.setProperty("--progress", `${progressPercent}%`);

      currentTime.textContent = formatTime(storyAudio.currentTime);

      if (!storyAudio.paused && !storyAudio.ended) {
        animationFrame = requestAnimationFrame(updateProgress);
      }
    }

    function playingCheck() {
      if (storyPlayer.classList.contains("playing")) {
        storyPlayer.innerHTML = `<i class="fa-solid fa-pause"></i>`;
        storyAudio.play();
      } else {
        storyPlayer.innerHTML = `<i class="fa-solid fa-play"></i>`;
        storyAudio.pause();
      }
    }

    // Play / Pause
    storyPlayer.addEventListener("click", function () {
      storyPlayer.classList.toggle("playing");
      playingCheck();
    });

    // Duration
    storyAudio.addEventListener("loadedmetadata", function () {
      duration.textContent = formatTime(storyAudio.duration);
    });

    storyAudio.addEventListener("durationchange", function () {
      if (Number.isFinite(storyAudio.duration)) {
        duration.textContent = formatTime(storyAudio.duration);
      }
    });

    storyAudio.addEventListener("error", function () {
      console.error("Audio Error:", storyAudio.error);
    });
    storyAudio.load();

    storyAudio.addEventListener("play", function () {
      cancelAnimationFrame(animationFrame);
      updateProgress();
    });

    storyAudio.addEventListener("pause", function () {
      cancelAnimationFrame(animationFrame);
    });

    storyAudio.addEventListener("ended", function () {
      storyPlayer.classList.remove("playing");
      storyPlayer.innerHTML = `<i class="fa-solid fa-play"></i>`;
    });

    // Seek
    progressBar.addEventListener("input", function () {
      if (!Number.isFinite(storyAudio.duration)) return;

      storyAudio.currentTime = (progressBar.value / 100) * storyAudio.duration;

      progressTrack.style.setProperty("--progress", `${progressBar.value}%`);

      currentTime.textContent = formatTime(storyAudio.currentTime);
    });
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

  let btnSE = document.querySelector("#btn-click-sound");

  document.addEventListener("click", function (event) {
    let btn = event.target.closest("button, a, input[type='radio']");
    if (!btn || !btnSE) return;

    // تشغيل الصوت
    btnSE.currentTime = 0;
    let sound = btnSE.play();

    // تأخير الانتقال في حالة الروابط
    if (
      btn.tagName === "A" &&
      btn.href &&
      btn.getAttribute("href") !== "#" &&
      btn.target !== "_blank" &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey &&
      !event.metaKey
    ) {
      event.preventDefault();

      let destination = btn.href;

      setTimeout(function () {
        window.location.href = destination;
      }, 300);
    }
  });