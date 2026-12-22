/* Doctor's question sheet — Lecture 8 (Respiratory system)
   Source: BUA platform, "Respiratory questions e answers" (8. Resp questions.pdf)
   Questions and options are verbatim. Answers come from the sheet's own answer key. */
(function () {
    const lec = allLectures.find(l => l.id === 'lec8');
    if (!lec) return;

    const Q = [
        {
            q: "Which statement is correct?",
            o: ["The pneumotaxic center excites the inspiratory neurons", "Central chemoreceptors are stimulated mainly by PCO2 in the CSF", "Central chemoreceptors are stimulated mainly by PO2 in the CSF", "The carotid and aortic sinuses are stimulated by high arterial PCO2"],
            c: 1,
            h: "Central chemoreceptors respond to the H+ that CO2 produces in the CSF.",
            ha: "المستقبلات المركزية تتأثر بحمضية السائل النخاعي الناتجة عن CO2."
        },
        {
            q: "Which statement about the mechanics of respiration is correct?",
            o: ["Expiration is always active", "Inspiration is passive at rest", "The expiratory muscles work at rest", "The diaphragm is the main inspiratory muscle"],
            c: 3,
            h: "The diaphragm is the main muscle of quiet inspiration.",
            ha: "الحجاب الحاجز هو العضلة الأساسية للشهيق الهادئ."
        },
        {
            q: "Transpulmonary pressure is:",
            o: ["Alveolar pressure minus atmospheric pressure", "Intrapleural pressure minus atmospheric pressure", "Alveolar pressure minus intrapleural pressure", "Atmospheric pressure minus intrapleural pressure"],
            c: 2,
            h: "Transpulmonary pressure = alveolar minus intrapleural (the distending pressure).",
            ha: "الضغط عبر الرئوي = الحويصلي ناقص الجنبي، وهو ضغط تمدد الرئة."
        },
        {
            q: "Which statement about central chemoreceptors is INCORRECT?",
            o: ["They are inside the respiratory center", "They are on the ventral surface of the brainstem", "They monitor H+ in the cerebrospinal fluid (CSF)", "They are activated by increased blood PCO2"],
            c: 0,
            h: "They lie on the ventral surface of the medulla, not inside the respiratory center.",
            ha: "موجودة على السطح البطني للنخاع وليست داخل المركز التنفسي."
        },
        {
            q: "Which statement about anemic hypoxia is INCORRECT?",
            o: ["Hemoglobin content is low", "It occurs in CO poisoning", "PO2 is normal but the O2 content of arterial blood is low", "Cytochrome oxidase enzyme activity is low"],
            c: 3,
            h: "Low cytochrome oxidase activity is histotoxic hypoxia, not anemic.",
            ha: "نقص نشاط إنزيم السيتوكروم أوكسيديز هو نقص تأكسد الأنسجة وليس نقص أكسجين أنيميك."
        },
        {
            q: "Which statement about the respiratory response to O2 lack is correct?",
            o: ["O2 lack stimulates the respiratory center through the central chemoreceptors", "O2 lack stimulates the carotid and aortic chemoreceptors", "When alveolar PO2 is below normal, there is no respiratory response", "A 2-3 mmHg rise in alveolar PCO2 does not affect ventilation"],
            c: 1,
            h: "Hypoxia acts through the peripheral (carotid and aortic) chemoreceptors.",
            ha: "نقص الأكسجين يؤثر عبر المستقبلات الكيميائية الطرفية (السباتية والأبهريّة)."
        },
        {
            q: "Which statement about the respiratory center is INCORRECT?",
            o: ["The apneustic center has inherent activity", "Both the apneustic and pneumotaxic centers are in the medulla", "Both the apneustic and inspiratory centers are stimulated by high blood PCO2", "The medullary respiratory centers can discharge spontaneously"],
            c: 1,
            h: "The pneumotaxic center is in the pons, not the medulla.",
            ha: "المركز الرئوي (pneumotaxic) في الجسر وليس في النخاع."
        },
        {
            q: "Which statement is correct?",
            o: ["The carotid body contains mechanoreceptors that affect breathing and blood pressure", "The carotid sinus contains chemoreceptors that affect breathing and blood pressure", "CO poisoning causes anemic hypoxia", "Venous PO2 is lower than normal in histotoxic hypoxia"],
            c: 2,
            h: "CO poisoning makes Hb unable to carry O2 → anemic hypoxia.",
            ha: "التسمم بأول أكسيد الكربون يعطل حمل الأكسجين على الهيموجلوبين فيسبب نقص أكسجين أنيميك."
        },
        {
            q: "Which statement is correct?",
            o: ["Surfactant is secreted by the bronchial epithelium", "Too much surfactant causes respiratory distress syndrome", "Alveolar air is completely replaced by atmospheric air with each breath", "About 97% of the O2 carried from the lungs to the tissues is bound to hemoglobin"],
            c: 3,
            h: "About 97% of O2 travels bound to Hb; only about 3% is dissolved.",
            ha: "حوالي 97% من الأكسجين يُحمل على الهيموجلوبين و3% مذاب في البلازما."
        },
        {
            q: "Which statement is correct?",
            o: ["Slow breathing is called tachypnea", "Hypoventilation increases blood O2 content", "The air that fills the respiratory passages is called dead space air", "Venous blood pH is higher than arterial blood pH"],
            c: 2,
            h: "Air in the conducting passages takes no part in exchange → dead space air.",
            ha: "الهواء في الممرات الهوائية لا يشارك في التبادل ويسمى هواء الحيز الميت."
        },
        {
            q: "Which statement about the respiratory center is INCORRECT?",
            o: ["It is in the hypothalamus", "It is regulated by afferent vagal impulses", "It responds to low blood PO2", "It is sensitive to blood pH changes"],
            c: 0,
            h: "The respiratory center is in the medulla and pons, not the hypothalamus.",
            ha: "مركز التنفس في النخاع والجسر وليس في تحت المهاد."
        },
        {
            q: "Which statement is INCORRECT?",
            o: ["At the tissues, blood pH falls", "The respiratory center is inhibited during swallowing and vomiting", "Surfactant increases lung expansion", "Venous blood has a higher PO2 than arterial blood"],
            c: 3,
            h: "Venous PO2 is lower than arterial PO2, not higher.",
            ha: "ضغط الأكسجين في الدم الوريدي أقل من الشرياني وليس أعلى."
        },
        {
            q: "Which statement about the mechanics of respiration is INCORRECT?",
            o: ["Airflow is directly proportional to the pressure difference between the alveoli and the mouth", "During normal expiration, alveolar pressure reaches +1 mmHg", "At the end of quiet expiration, intrapleural pressure reaches +6 mmHg", "In forced expiration, the internal intercostal muscles lower the ribs"],
            c: 2,
            h: "Intrapleural pressure is about -6 mmHg at the end of quiet expiration; it never becomes positive.",
            ha: "الضغط الجنبي في نهاية الزفير الهادئ حوالي -6 ملم زئبق ولا يصبح موجباً."
        },
        {
            q: "Which statement is correct?",
            o: ["Surfactant is a glycoprotein secreted by the pulmonary capillary endothelium", "Respiratory distress syndrome is due to a hole in the chest wall", "The work of breathing decreases in restrictive lung disease", "Surfactant lowers the surface tension inside the alveoli"],
            c: 3,
            h: "Surfactant lowers alveolar surface tension and prevents collapse.",
            ha: "المادة السطحية تخفض التوتر السطحي داخل الحويصلات وتمنع انطوائها."
        },
        {
            q: "Which statement is correct?",
            o: ["Peripheral chemoreceptors respond better to increased H+ than to decreased PO2", "Mixing of venous blood into arterial blood causes anemic hypoxia", "Cyanosis is absent in anemic and histotoxic hypoxia", "CO poisoning causes stagnant hypoxia"],
            c: 2,
            h: "Cyanosis is absent in anemic and histotoxic hypoxia (it appears in hypoxic and stagnant types).",
            ha: "الزرقة لا تظهر في نقص الأكسجين الأنيميك والنقص التأكسدي، وتظهر في الهيبوكسيك والركودي."
        },
        {
            q: "Which statement is INCORRECT?",
            o: ["Lactic acid increases ventilation by stimulating the carotid bodies", "Breathing stops only after brainstem transection at the lower medulla", "CO2 retention is most likely in CO poisoning", "Changes in arterial Na+ do not affect breathing"],
            c: 2,
            h: "CO poisoning causes anemic hypoxia; CO2 retention is not its feature.",
            ha: "التسمم بـ CO يسبب نقص أكسجين أنيميك وليس احتباس CO2."
        },
        {
            q: "Which statement about surfactant is INCORRECT?",
            o: ["It is a lipoprotein made by type II alveolar cells", "It helps prevent alveolar collapse", "Its deficiency causes hyaline membrane disease (respiratory distress syndrome)", "It is increased in the lungs of heavy smokers"],
            c: 3,
            h: "Heavy smoking increases surfactant, it does not decrease it.",
            ha: "التدخين الشديد يزيد المادة السطحية ولا يقللها."
        },
        {
            q: "Which statement about inspiration is INCORRECT?",
            o: ["The thoracic cavity increases in all diameters", "Intrapleural pressure becomes more negative", "Intra-abdominal pressure increases", "Venous return decreases"],
            c: 3,
            h: "Venous return increases during inspiration (more negative intrapleural pressure).",
            ha: "العائد الوريدي يزيد في الشهيق لأن الضغط الجنبي يصبح أكثر سالبية."
        },
        {
            q: "Stimulation of the carotid chemoreceptors (which increases ventilation) results in:",
            o: ["A decrease in arterial pH", "An increase in arterial HCO3-", "A decrease in arterial PO2", "A decrease in arterial H+ concentration"],
            c: 3,
            h: "More ventilation blows off CO2 → arterial H+ falls.",
            ha: "زيادة التهوية تخرج CO2 فيقل تركيز H+ في الدم."
        },
        {
            q: "Which statement about the respiratory center is INCORRECT?",
            o: ["It is located in the medulla and pons", "It discharges spontaneously to the inspiratory muscles", "It is affected by impulses from the chemoreceptors", "It is unaffected by stimulation of the cerebral cortex"],
            c: 3,
            h: "The cerebral cortex can affect breathing (voluntary control, speech, emotion).",
            ha: "القشرة المخية تؤثر على التنفس إرادياً وأثناء الكلام والانفعال."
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
            title: { en: "Respiratory centers", ar: "مراكز التنفس" },
            colA: ["Dorsal respiratory group (medulla)", "Ventral respiratory group (medulla)", "Pneumotaxic center (pons)", "Apneustic center (pons)"],
            colB: ["Prolongs inspiration", "Mainly inspiratory neurons; sets the basic rhythm", "Switches off inspiration", "Works mainly during forced breathing"],
            answer: "1-B, 2-D, 3-C, 4-A"
        },
        {
            title: { en: "Chemoreceptors", ar: "المستقبلات الكيميائية" },
            colA: ["Central chemoreceptors", "Peripheral chemoreceptors", "Carotid body afferent fibers", "Aortic body afferent fibers"],
            colB: ["Travel in the vagus nerve", "Ventral surface of the medulla; respond to H+ from CO2 in the CSF", "Carotid and aortic bodies; respond mainly to low PO2", "Travel in the glossopharyngeal nerve"],
            answer: "1-B, 2-C, 3-D, 4-A"
        },
        {
            title: { en: "Types of hypoxia", ar: "أنواع نقص الأكسجين" },
            colA: ["Hypoxic hypoxia", "Anemic hypoxia", "Stagnant hypoxia", "Histotoxic hypoxia"],
            colB: ["Cells cannot use O2, for example in cyanide poisoning", "Low arterial PO2, for example at high altitude", "Reduced blood flow to the tissues", "Normal PO2 but reduced O2-carrying capacity, for example in anemia or CO poisoning"],
            answer: "1-B, 2-D, 3-C, 4-A"
        },
        {
            title: { en: "Volumes and terms", ar: "الأحجام والمصطلحات" },
            colA: ["Tidal volume", "Dead space", "Tachypnea", "Hypoventilation", "Apnea"],
            colB: ["Volume of air breathed in or out in one quiet breath", "Temporary stop of breathing", "Air in the respiratory passages that takes no part in gas exchange", "Ventilation too low, causing a rise in PCO2", "Rapid breathing"],
            answer: "1-A, 2-C, 3-E, 4-D, 5-B"
        },
        {
            title: { en: "Surfactant", ar: "المادة السطحية" },
            colA: ["Produced by", "Chemical nature", "Main action", "Deficiency causes", "Effect of heavy smoking"],
            colB: ["Lowers surface tension and prevents alveolar collapse", "Respiratory distress syndrome (hyaline membrane disease)", "Type II alveolar cells", "Decreased surfactant", "Lipoprotein"],
            answer: "1-C, 2-E, 3-A, 4-B, 5-D"
        },
        {
            title: { en: "Pressures and muscles", ar: "الضغوط والعضلات" },
            colA: ["Transpulmonary pressure", "Intrapleural pressure", "Intra-alveolar pressure", "Diaphragm", "Internal intercostal muscles"],
            colB: ["Main muscle of quiet inspiration", "Alveolar pressure minus intrapleural pressure", "Lower the ribs in forced expiration", "About -5 mmHg at the end of quiet expiration", "About +1 mmHg during quiet expiration"],
            answer: "1-B, 2-D, 3-E, 4-A, 5-C"
        },
        {
            title: { en: "Quiet inspiration or expiration (choices can be used more than once)", ar: "شهيق أو زفير هادئ (الاختيارات تتكرر)" },
            colA: ["Diaphragm contracts", "Alveolar pressure is above atmospheric pressure", "Intrapleural pressure becomes more negative", "Lungs recoil passively", "Air flows out of the lungs", "External intercostal muscles contract", "Thoracic cavity enlarges", "Diaphragm relaxes and rises"],
            colB: ["During quiet inspiration", "During quiet expiration"],
            answer: "1-A, 2-B, 3-A, 4-B, 5-B, 6-A, 7-A, 8-B"
        }
    ];
})();
