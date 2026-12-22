/* Doctor's question sheet — Lecture 7 (Cardiovascular system)
   Source: BUA platform, "CVS questions e answers" (7. CVS questions.pdf)
   Questions and options are verbatim. Answers come from the sheet's own answer key;
   the two places where that key disagrees with the lecture are flagged in the hint. */
(function () {
    const lec = allLectures.find(l => l.id === 'lec7');
    if (!lec) return;

    const Q = [
        {
            q: "Increased pressure in the carotid sinus causes:",
            o: ["An increase in heart rate", "Reflex bradycardia", "A reflex increase in venous pressure", "Increased force of ventricular contraction"],
            c: 1,
            h: "Baroreceptor stimulation raises vagal tone → reflex bradycardia.",
            ha: "تحفيز مستقبلات الضغط يزيد نغمة المبهم فيحدث بطء قلب منعكس."
        },
        {
            q: "Which statement about the absolute refractory period (ARP) in cardiac muscle is correct?",
            o: ["Excitability is at its maximum", "A strong stimulus can start a propagated fast action potential", "It extends from the start of phase 0 to the middle of phase 3", "It extends from the start of phase 0 to the end of phase 4"],
            c: 2,
            h: "ARP runs from the start of phase 0 to about the middle of phase 3.",
            ha: "الفترة الحرارية المطلقة من بداية الطور 0 إلى منتصف الطور 3 تقريباً."
        },
        {
            q: "Which process causes repolarization?",
            o: ["Movement of Na+ into the cell", "Movement of Na+ out of the cell", "Movement of K+ into the cell", "Movement of K+ out of the cell"],
            c: 3,
            h: "Repolarization is K+ efflux.",
            ha: "عودة الاستقطاب بسبب خروج البوتاسيوم من الخلية."
        },
        {
            q: "Stimulation of baroreceptors leads to:",
            o: ["Stimulation of the vasodilator center", "Stimulation of the respiratory center", "Increased ATP excretion", "All of the above"],
            c: 0,
            h: "Baroreceptors stimulate the vasodilator center and vagal tone → lower BP.",
            ha: "مستقبلات الضغط تنشط مركز توسع الأوعية ونغمة المبهم فينخفض الضغط."
        },
        {
            q: "The greatest resistance to blood flow occurs in the:",
            o: ["Capillaries", "Arterioles", "Veins", "Venules"],
            c: 1,
            h: "Arterioles are the main site of peripheral resistance.",
            ha: "الشريانات الصغيرة هي أكبر موقع للمقاومة الطرفية."
        },
        {
            q: "Which of the following is NOT a function of the cardiovascular system?",
            o: ["Transporting substances to and from other systems", "Absorbing nutrients from food", "Transporting oxygen and carbon dioxide", "Delivering blood to all tissues"],
            c: 1,
            h: "Absorbing nutrients is the digestive system's job.",
            ha: "امتصاص الغذاء وظيفة الجهاز الهضمي وليس الدوري."
        },
        {
            q: "Which statement about baroreceptors is INCORRECT?",
            o: ["They are receptors", "If stimulated, they decrease blood pressure", "If stimulated, they increase blood pressure", "If stimulated, they stimulate the parasympathetic system"],
            c: 2,
            h: "Baroreceptors only lower pressure when stimulated.",
            ha: "مستقبلات الضغط تخفض الضغط عند تحفيزها ولا ترفعه أبداً."
        },
        {
            q: "The action potential of a ventricular muscle cell is characterized by:",
            o: ["A slow depolarization, a plateau, then a rapid repolarization", "Initial depolarization due to a slow Na+ influx", "Repolarization due to K+ influx", "A plateau due to slowly opening Ca2+ (Na+-Ca2+) channels", "Ca2+ efflux during the plateau"],
            c: 3,
            h: "The plateau is caused by slow Ca2+ influx through slow channels.",
            ha: "الهضبة بسبب دخول الكالسيوم البطيء عبر القنوات البطيئة."
        },
        {
            q: "Which statement about the inputs to the vasomotor center is correct?",
            o: ["Baroreceptors stimulate it", "Chemoreceptors inhibit it", "Baroreceptors give major input when mean arterial pressure is below 70 mmHg", "Atrial stretch receptors inhibit the cardio-inhibitory area", "Direct inputs include pO2"],
            c: 3,
            h: "Atrial stretch receptors inhibit the cardio-inhibitory area.",
            ha: "مستقبلات الشد الأذينية تثبط المنطقة المثبطة للقلب."
        },
        {
            q: "Which statement about the conduction system of the heart is correct?",
            o: ["The right bundle branch divides into anterior and posterior fascicles", "The AV node has the slowest conduction velocity", "Myocardial fibers have a resting membrane potential of -60 mV", "Action potentials in the SA and AV nodes are largely due to Na+ outflux", "Pacemaker tissue has two types of K+ channels: transient and long-acting"],
            c: 1,
            h: "AV node = slowest conduction (about 0.05 m/s) → the AV delay.",
            ha: "العقدة الأذينية البطينية أبطأ توصيل، ومنها تأخير AV."
        },
        {
            q: "Which statement about conduction rates in myocardial cells is TRUE?",
            o: ["The refractory period of fast fibers is shorter than that of slow fibers", "Purkinje fibers are fast-conducting fibers", "The action potential of fast fibers is shorter than that of slow fibers", "Initial depolarization of fast fibers is due to rapid Ca2+ release from the sarcoplasmic reticulum"],
            c: 1,
            h: "Purkinje fibers conduct fastest (about 4 m/s).",
            ha: "ألياف بركنجي أسرع توصيل في القلب (حوالي 4 م/ث)."
        },
        {
            q: "Which of these is part of the reflex response to a rise in arterial pressure?",
            o: ["Increased parasympathetic activity to the skin", "Increased sympathetic activity to the ventricles", "Increased parasympathetic activity to the SA node", "Increased parasympathetic activity to the arterioles of skeletal muscle", "Increased parasympathetic stimulation of the ventricles"],
            c: 2,
            h: "Rise in ABP → more vagal activity to the SA node → bradycardia.",
            ha: "ارتفاع الضغط يزيد المبهم على العقدة الجيبية فيبطأ القلب."
        },
        {
            q: "Which statement about the nerve supply of the heart is correct?",
            o: ["The SA node is supplied by sympathetic fibers only", "Atrial muscle is supplied by both sympathetic and parasympathetic fibers", "The right vagus supplies both the SA and AV nodes", "The left vagus supplies the SA node", "Parasympathetic fibers supply ventricular muscle"],
            c: 1,
            h: "Atrial muscle gets both divisions; the ventricles get sympathetic only.",
            ha: "عضلة الأذين تأخذ ودي ومبهمي، أما البطين فيأخذ ودي فقط."
        },
        {
            q: "Which statement about the electrical activity of cardiac muscle is true?",
            o: ["Increased extracellular K+ causes hyperpolarization", "Repolarization is due to a Na+ current", "The pacemaker potential is caused mainly by K+ influx", "The plateau of the action potential is due to Ca2+ influx", "Initial repolarization is due to K+ influx"],
            c: 3,
            h: "Plateau of the ventricular action potential = Ca2+ influx.",
            ha: "هضبة جهد الفعل البطيني بسبب دخول الكالسيوم."
        },
        {
            q: "The conductive system of the heart does NOT include:",
            o: ["Internodal pathways", "Bundle of His and its branches", "Purkinje fibers", "Interventricular septum", "AV node"],
            c: 3,
            h: "The interventricular septum is muscle, not conducting tissue.",
            ha: "الحاجز بين البطينين عضلة وليس من النظام الناقل."
        },
        {
            q: "Which statement about baroreceptors is NOT correct?",
            o: ["They are found in the wall of the carotid sinuses", "They are found in the aortic arch", "They monitor pressure in the arterial system", "Carotid sinus receptors send impulses through the glossopharyngeal nerve", "They normally fire during diastole"],
            c: 4,
            h: "Baroreceptors fire during systole, with each pressure wave.",
            ha: "مستقبلات الضغط تطلق أثناء الانقباض مع كل موجة ضغط، لا في الانبساط."
        },
        {
            q: "The lowest intrinsic rate of discharge is in the:",
            o: ["SA node", "AV node", "Bundle of His", "Bundle branches", "Purkinje fibers"],
            c: 4,
            h: "Purkinje fibers have the lowest intrinsic rate (15-40/min).",
            ha: "ألياف بركنجي أقل معدل إطلاق ذاتي (15-40/دقيقة).",
            n: "The sheet's answer key prints b (AV node) here, which looks like a mistype: the AV node is 40-60/min and Purkinje is 15-40. I marked Purkinje fibers (e).",
            na: "مفتاح إجابة الشيت مكتوب فيه b (العقدة الأذينية البطينية) وده يبدو خطأ مطبعي: العقدة 40-60/دقيقة وبركنجي 15-40. أنا اخترت بركنجي (e)."
        },
        {
            q: "The SA node is the pacemaker of the heart because of its:",
            o: ["Location in the right atrium", "Neural control", "Natural leakiness to Cl-", "Natural leakiness to K+", "Fastest rate of discharge"],
            c: 4,
            h: "SA node has the fastest rate of spontaneous discharge (70-80/min).",
            ha: "العقدة الجيبية أسرع إطلاق ذاتي فتعمل ناظم خطو."
        },
        {
            q: "Cardiac output (L/min) divided by heart rate (beats/min) equals:",
            o: ["Cardiac index", "Cardiac efficiency", "Mean arterial pressure", "Stroke volume", "Blood velocity"],
            c: 3,
            h: "CO = HR × SV, so CO ÷ HR = stroke volume.",
            ha: "النتاج القلبي = النبض × حجم الضربة، فالقسمة تعطي حجم الضربة."
        },
        {
            q: "The absolute refractory period of the heart:",
            o: ["Corresponds to the duration of relaxation", "Lasts until the middle of cardiac contraction", "Is shorter than the refractory period of skeletal muscle", "Lasts as long as the cardiac contraction", "Allows the heart to be stimulated by a very strong stimulus"],
            c: 3,
            h: "Cardiac ARP lasts as long as contraction → no summation, no tetany.",
            ha: "الفترة الحرارية في القلب تساوي زمن الانقباض فلا تكزز."
        },
        {
            q: "Cardiac muscle has a long absolute refractory period because of:",
            o: ["The 0.2 s delay for the impulse to travel from the SA node to the AV node", "The all-or-none law", "A delay in Na+ influx", "Ca2+ influx", "High permeability to K+"],
            c: 3,
            h: "The Ca2+ plateau (phase 2) lengthens the ARP.",
            ha: "هضبة الكالسيوم (الطور 2) هي التي تطيل الفترة الحرارية."
        },
        {
            q: "Stimulation of baroreceptors leads to:",
            o: ["Tachycardia", "Increased stroke volume", "Stimulation of the vasomotor center", "Vasoconstriction", "Decreased arterial blood pressure"],
            c: 4,
            h: "Baroreceptor stimulation lowers arterial blood pressure.",
            ha: "تحفيز مستقبلات الضغط يخفض ضغط الدم الشرياني."
        },
        {
            q: "Heart rate is increased by all of the following EXCEPT:",
            o: ["Fever", "Increased venous return", "Parasympathetic inhibition", "Hypothyroidism", "Adrenaline"],
            c: 3,
            h: "Hypothyroidism slows the heart; the other four raise it.",
            ha: "قصور الغدة الدرقية يبطئ القلب، والأربعة الأخرى تسرعه."
        },
        {
            q: "What is the most important factor in determining peripheral resistance?",
            o: ["Blood viscosity", "Plasma protein concentration", "Arterial (arteriolar) diameter", "Cardiac output", "Metabolic autoregulation"],
            c: 2,
            h: "Arteriolar diameter is the main determinant of peripheral resistance (resistance varies with 1/r^4).",
            ha: "قطر الشريانات الصغيرة هو العامل الأهم في المقاومة الطرفية (المقاومة تتناسب عكسياً مع r^4).",
            n: "The sheet's answer key prints a (blood viscosity). The lecture gives diameter as the main factor, so I marked c.",
            na: "مفتاح إجابة الشيت مكتوب فيه a (لزوجة الدم)، لكن المحاضرة تقول إن القطر هو العامل الأهم، فاخترت c."
        },
        {
            q: "Increased pressure in the carotid sinus leads to:",
            o: ["Increased vasomotor tone", "Increased vagal tone", "Reflex vasoconstriction", "Venoconstriction", "Tachycardia"],
            c: 1,
            h: "Carotid sinus stretch → increased vagal tone.",
            ha: "شد الجيب السباتي يزيد نغمة المبهم."
        },
        {
            q: "Cardiac output is:",
            o: ["The volume of blood pumped by the heart in one beat", "Heart rate multiplied by stroke volume", "Measured by an ECG", "Increased on standing up", "Greater in the left ventricle than in the right"],
            c: 1,
            h: "CO = HR × SV, about 5 L/min at rest.",
            ha: "النتاج القلبي = النبض × حجم الضربة، وحوالي 5 لتر/دقيقة وقت الراحة."
        },
        {
            q: "The peripheral chemoreceptors are found in:",
            o: ["The lungs", "Glomus bodies", "The wall of the aortic arch", "The wall of the carotid sinus", "The medulla"],
            c: 2,
            h: "Peripheral chemoreceptors sit in the carotid and aortic bodies, in the wall of the aortic arch.",
            ha: "المستقبلات الكيميائية الطرفية في الأجسام السباتية والأبهريّة بجدار قوس الأورطي."
        },
        {
            q: "Increased arterial blood pressure leads to:",
            o: ["Decreased firing of carotid sinus baroreceptors", "Increased sympathetic activity to the ventricles", "Increased parasympathetic activity to the SA node", "Increased parasympathetic activity to arterioles of skeletal muscle and skin", "Increased parasympathetic stimulation of the ventricles"],
            c: 2,
            h: "Rise in ABP → more parasympathetic activity to the SA node → slower heart.",
            ha: "ارتفاع الضغط يزيد نشاط المبهم على العقدة الجيبية فيبطأ القلب."
        },
        {
            q: "In the heart, impulses are transmitted fastest in the:",
            o: ["Atrial muscle", "Bundle of His", "Ventricular muscle", "Purkinje fibers", "AV nodal fibers"],
            c: 3,
            h: "Purkinje fibers conduct fastest.",
            ha: "ألياف بركنجي أسرع توصيل في القلب."
        },
        {
            q: "The relative refractory period differs from the absolute refractory period because:",
            o: ["A normal stimulus can produce an action potential", "A stronger-than-normal stimulus can produce an action potential", "No stimulus can produce an action potential", "It occurs before depolarization"],
            c: 1,
            h: "In the RRP only a stronger-than-normal stimulus excites.",
            ha: "في الفترة الحرارية النسبية لا يثير الخلية إلا منبه أقوى من العادي."
        },
        {
            q: "What is the importance of the absolute refractory period in the heart?",
            o: ["It prevents tetany and ensures rhythmic, coordinated contraction", "It allows sustained, continuous contraction of the ventricles", "It shortens the action potential to increase heart rate", "It promotes automaticity in ventricular tissue"],
            c: 0,
            h: "ARP prevents tetany and keeps the heart rhythmic.",
            ha: "الفترة الحرارية تمنع التكزز وتحفظ إيقاع القلب."
        },
        {
            q: "Which statement about cardiac muscle is true?",
            o: ["All cardiac muscle cells have pacemaker potentials", "The rate of contraction is always set by nerves to the heart", "Impulses spread easily from one muscle cell to another", "Cardiac muscle looks smooth under the microscope", "Cardiac muscle has shorter refractory periods than skeletal muscle"],
            c: 2,
            h: "Cardiac cells are electrically coupled by gap junctions at the intercalated discs.",
            ha: "الخلايا متصلة كهربياً بالوصلات الفجوية عند الأقراص البينية."
        }
    ];

    lec.sheetQuiz = Q.map(function (x) {
        const hintEn = x.h + (x.n ? '  ⚠ ' + x.n : '');
        const hintAr = x.ha + (x.na ? '  ⚠ ' + x.na : '');
        return {
            q: { en: x.q, ar: x.q },
            opts: { en: x.o, ar: x.o.slice() },
            correct: x.c,
            hint: { en: hintEn, ar: hintAr }
        };
    });

    lec.sheetMatch = [
        {
            title: { en: "Conducting system", ar: "النظام الناقل" },
            colA: ["SA node", "AV node", "Bundle of His", "Purkinje fibers"],
            colB: ["Slowest conduction velocity", "Fastest conduction; lowest intrinsic discharge rate", "Natural pacemaker with the fastest discharge rate", "Carries the impulse from the AV node to the bundle branches"],
            answer: "1-C, 2-A, 3-D, 4-B"
        },
        {
            title: { en: "Phases of the ventricular action potential", ar: "أطوار جهد الفعل البطيني" },
            colA: ["Phase 0", "Phase 1", "Phase 2", "Phase 3", "Phase 4"],
            colB: ["Plateau caused by Ca2+ influx", "Rapid repolarization by K+ efflux", "Resting membrane potential of about -90 mV", "Rapid depolarization by Na+ influx", "Brief early repolarization"],
            answer: "1-D, 2-E, 3-A, 4-B, 5-C"
        },
        {
            title: { en: "Currents", ar: "التيارات الأيونية" },
            colA: ["Fast Na+ influx", "Ca2+ influx", "K+ efflux", "Slow Na+ influx"],
            colB: ["Repolarization", "Depolarization of ventricular muscle and Purkinje fibers", "Plateau phase; also the upstroke in the SA and AV nodes", "Pacemaker potential (slow spontaneous depolarization)"],
            answer: "1-B, 2-C, 3-A, 4-D"
        },
        {
            title: { en: "Receptors and their nerves", ar: "المستقبلات وأعصابها" },
            colA: ["Baroreceptors", "Carotid sinus afferent fibers", "Aortic arch afferent fibers", "Chemoreceptors"],
            colB: ["Travel in the glossopharyngeal nerve", "Sense low O2, high CO2, and low pH", "Travel in the vagus nerve", "Sense arterial pressure by wall stretch"],
            answer: "1-D, 2-A, 3-C, 4-B"
        },
        {
            title: { en: "Rise or fall in carotid sinus pressure (choices can be used more than once)", ar: "ارتفاع أو انخفاض الضغط في الجيب السباتي (الاختيارات تتكرر)" },
            colA: ["Bradycardia", "Increased sympathetic tone", "Venoconstriction", "Vasodilation", "Increased contractility", "Increased vagal tone", "Tachycardia", "Decreased cardiac output"],
            colB: ["Rise in carotid sinus pressure", "Fall in carotid sinus pressure"],
            answer: "1-A, 2-B, 3-B, 4-A, 5-B, 6-A, 7-B, 8-A"
        },
        {
            title: { en: "Definitions", ar: "التعريفات" },
            colA: ["Stroke volume", "Cardiac output", "Absolute refractory period", "Relative refractory period", "Peripheral resistance"],
            colB: ["Only a stronger-than-normal stimulus can start an action potential", "Heart rate multiplied by stroke volume", "Mainly determined by the diameter of the arterioles", "Volume of blood pumped by one ventricle per beat", "No stimulus can start another action potential"],
            answer: "1-D, 2-B, 3-E, 4-A, 5-C"
        },
        {
            title: { en: "Nerve supply of the heart", ar: "التغذية العصبية للقلب" },
            colA: ["Right vagus", "Left vagus", "Sympathetic nerves", "Parasympathetic (vagus) nerves"],
            colB: ["Mainly supplies the AV node", "Increase heart rate, conduction speed, and contractility", "Mainly supplies the SA node", "Slow heart rate and AV conduction; little effect on the ventricles"],
            answer: "1-C, 2-A, 3-B, 4-D"
        },
        {
            title: { en: "Blood vessels", ar: "الأوعية الدموية" },
            colA: ["Aorta and large arteries", "Arterioles", "Capillaries", "Veins"],
            colB: ["Site of exchange between blood and tissues", "Main site of resistance to blood flow", "Hold most of the blood volume (capacitance vessels)", "Elastic vessels that smooth out pressure during the cardiac cycle"],
            answer: "1-D, 2-B, 3-A, 4-C"
        },
        {
            title: { en: "Factors affecting heart rate (choices can be used more than once)", ar: "العوامل المؤثرة على معدل النبض (الاختيارات تتكرر)" },
            colA: ["Fever", "Vagal stimulation", "Hypothyroidism", "Adrenaline", "Rise in carotid sinus pressure", "Increased venous return", "Hyperthyroidism", "Acetylcholine"],
            colB: ["Increases heart rate", "Decreases heart rate"],
            answer: "1-A, 2-B, 3-B, 4-A, 5-B, 6-A, 7-A, 8-B"
        }
    ];
})();
