/* Doctor's question sheet — Lecture 8 (Respiratory system)
   Source: BUA platform, "Respiratory questions e answers" (8. Resp questions.pdf)
   Questions and options are verbatim; the Arabic translation is shown when the site is in AR mode.
   Answers come from the sheet's own answer key. */
(function () {
    const lec = allLectures.find(l => l.id === 'lec8');
    if (!lec) return;

    lec.sheetQuiz = [
        {
            "q": {
                "en": "Which statement is correct?",
                "ar": "أي العبارات التالية صحيحة؟"
            },
            "opts": {
                "en": [
                    "The pneumotaxic center excites the inspiratory neurons",
                    "Central chemoreceptors are stimulated mainly by PCO2 in the CSF",
                    "Central chemoreceptors are stimulated mainly by PO2 in the CSF",
                    "The carotid and aortic sinuses are stimulated by high arterial PCO2"
                ],
                "ar": [
                    "المركز الداعم للتنفس ينشط الخلايا العصبية الشهيقية",
                    "المستقبلات الكيميائية المركزية تتأثر أساساً بضغط CO2 في السائل المخي الشوكي",
                    "المستقبلات الكيميائية المركزية تتأثر أساساً بضغط الأكسجين في السائل المخي الشوكي",
                    "الجيبان السباتي والأورطي يتأثران بارتفاع ضغط CO2 الشرياني"
                ]
            },
            "correct": 1,
            "hint": {
                "en": "Central chemoreceptors respond to the H+ that CO2 produces in the CSF.",
                "ar": "المستقبلات المركزية تتأثر بحمضية السائل النخاعي الناتجة عن CO2."
            }
        },
        {
            "q": {
                "en": "Which statement about the mechanics of respiration is correct?",
                "ar": "أي العبارات التالية عن ميكانيكية التنفس صحيحة؟"
            },
            "opts": {
                "en": [
                    "Expiration is always active",
                    "Inspiration is passive at rest",
                    "The expiratory muscles work at rest",
                    "The diaphragm is the main inspiratory muscle"
                ],
                "ar": [
                    "الزفير نشط دائماً",
                    "الشهيق سلبي وقت الراحة",
                    "عضلات الزفير تعمل وقت الراحة",
                    "الحجاب الحاجز هو العضلة الأساسية للشهيق"
                ]
            },
            "correct": 3,
            "hint": {
                "en": "The diaphragm is the main muscle of quiet inspiration.",
                "ar": "الحجاب الحاجز هو العضلة الأساسية للشهيق الهادئ."
            }
        },
        {
            "q": {
                "en": "Transpulmonary pressure is:",
                "ar": "الضغط عبر الرئة (transpulmonary) هو:"
            },
            "opts": {
                "en": [
                    "Alveolar pressure minus atmospheric pressure",
                    "Intrapleural pressure minus atmospheric pressure",
                    "Alveolar pressure minus intrapleural pressure",
                    "Atmospheric pressure minus intrapleural pressure"
                ],
                "ar": [
                    "ضغط الحويصلات ناقص الضغط الجوي",
                    "ضغط الغشاء الجنبي ناقص الضغط الجوي",
                    "ضغط الحويصلات ناقص ضغط الغشاء الجنبي",
                    "الضغط الجوي ناقص ضغط الغشاء الجنبي"
                ]
            },
            "correct": 2,
            "hint": {
                "en": "Transpulmonary pressure = alveolar minus intrapleural (the distending pressure).",
                "ar": "الضغط عبر الرئوي = الحويصلي ناقص الجنبي، وهو ضغط تمدد الرئة."
            }
        },
        {
            "q": {
                "en": "Which statement about central chemoreceptors is INCORRECT?",
                "ar": "أي العبارات التالية عن المستقبلات الكيميائية المركزية غير صحيحة؟"
            },
            "opts": {
                "en": [
                    "They are inside the respiratory center",
                    "They are on the ventral surface of the brainstem",
                    "They monitor H+ in the cerebrospinal fluid (CSF)",
                    "They are activated by increased blood PCO2"
                ],
                "ar": [
                    "توجد داخل المركز التنفسي",
                    "توجد على السطح البطني لجذع الدماغ",
                    "تقيس أيونات الهيدروجين في السائل المخي الشوكي",
                    "تنشطها زيادة ضغط CO2 في الدم"
                ]
            },
            "correct": 0,
            "hint": {
                "en": "They lie on the ventral surface of the medulla, not inside the respiratory center.",
                "ar": "موجودة على السطح البطني للنخاع وليست داخل المركز التنفسي."
            }
        },
        {
            "q": {
                "en": "Which statement about anemic hypoxia is INCORRECT?",
                "ar": "أي العبارات التالية عن نقص الأكسجين الأنيمي غير صحيحة؟"
            },
            "opts": {
                "en": [
                    "Hemoglobin content is low",
                    "It occurs in CO poisoning",
                    "PO2 is normal but the O2 content of arterial blood is low",
                    "Cytochrome oxidase enzyme activity is low"
                ],
                "ar": [
                    "نسبة الهيموجلوبين منخفضة",
                    "يحدث في التسمم بأول أكسيد الكربون",
                    "ضغط الأكسجين طبيعي لكن محتوى الأكسجين في الدم الشرياني منخفض",
                    "نشاط إنزيم السيتوكروم أوكسيديز منخفض"
                ]
            },
            "correct": 3,
            "hint": {
                "en": "Low cytochrome oxidase activity is histotoxic hypoxia, not anemic.",
                "ar": "نقص نشاط إنزيم السيتوكروم أوكسيديز هو نقص تأكسد الأنسجة وليس نقص أكسجين أنيميك."
            }
        },
        {
            "q": {
                "en": "Which statement about the respiratory response to O2 lack is correct?",
                "ar": "أي العبارات التالية عن استجابة الجهاز التنفسي لنقص الأكسجين صحيحة؟"
            },
            "opts": {
                "en": [
                    "O2 lack stimulates the respiratory center through the central chemoreceptors",
                    "O2 lack stimulates the carotid and aortic chemoreceptors",
                    "When alveolar PO2 is below normal, there is no respiratory response",
                    "A 2-3 mmHg rise in alveolar PCO2 does not affect ventilation"
                ],
                "ar": [
                    "نقص الأكسجين ينشط المركز التنفسي عن طريق المستقبلات الكيميائية المركزية",
                    "نقص الأكسجين ينشط المستقبلات الكيميائية في الجسمين السباتي والأورطي",
                    "عندما يقل ضغط الأكسجين في الحويصلات عن الطبيعي لا توجد استجابة تنفسية",
                    "ارتفاع ضغط CO2 في الحويصلات بمقدار 2-3 مم زئبق لا يؤثر على التهوية"
                ]
            },
            "correct": 1,
            "hint": {
                "en": "Hypoxia acts through the peripheral (carotid and aortic) chemoreceptors.",
                "ar": "نقص الأكسجين يؤثر عبر المستقبلات الكيميائية الطرفية (السباتية والأبهريّة)."
            }
        },
        {
            "q": {
                "en": "Which statement about the respiratory center is INCORRECT?",
                "ar": "أي العبارات التالية عن المركز التنفسي غير صحيحة؟"
            },
            "opts": {
                "en": [
                    "The apneustic center has inherent activity",
                    "Both the apneustic and pneumotaxic centers are in the medulla",
                    "Both the apneustic and inspiratory centers are stimulated by high blood PCO2",
                    "The medullary respiratory centers can discharge spontaneously"
                ],
                "ar": [
                    "المركز المطيل للشهيق له نشاط ذاتي",
                    "المركزان المطيل للشهيق والداعم للتنفس كلاهما في النخاع المستطيل",
                    "المركز المطيل للشهيق والمركز الشهيقي ينشطهما ارتفاع ضغط CO2 في الدم",
                    "مراكز التنفس في النخاع المستطيل يمكنها التفريغ تلقائياً"
                ]
            },
            "correct": 1,
            "hint": {
                "en": "The pneumotaxic center is in the pons, not the medulla.",
                "ar": "المركز الرئوي (pneumotaxic) في الجسر وليس في النخاع."
            }
        },
        {
            "q": {
                "en": "Which statement is correct?",
                "ar": "أي العبارات التالية صحيحة؟"
            },
            "opts": {
                "en": [
                    "The carotid body contains mechanoreceptors that affect breathing and blood pressure",
                    "The carotid sinus contains chemoreceptors that affect breathing and blood pressure",
                    "CO poisoning causes anemic hypoxia",
                    "Venous PO2 is lower than normal in histotoxic hypoxia"
                ],
                "ar": [
                    "الجسم السباتي يحتوي مستقبلات ميكانيكية تؤثر على التنفس وضغط الدم",
                    "الجيب السباتي يحتوي مستقبلات كيميائية تؤثر على التنفس وضغط الدم",
                    "التسمم بأول أكسيد الكربون يسبب نقص أكسجين أنيمي",
                    "ضغط الأكسجين الوريدي أقل من الطبيعي في نقص الأكسجين السمّي للأنسجة"
                ]
            },
            "correct": 2,
            "hint": {
                "en": "CO poisoning makes Hb unable to carry O2 → anemic hypoxia.",
                "ar": "التسمم بأول أكسيد الكربون يعطل حمل الأكسجين على الهيموجلوبين فيسبب نقص أكسجين أنيميك."
            }
        },
        {
            "q": {
                "en": "Which statement is correct?",
                "ar": "أي العبارات التالية صحيحة؟"
            },
            "opts": {
                "en": [
                    "Surfactant is secreted by the bronchial epithelium",
                    "Too much surfactant causes respiratory distress syndrome",
                    "Alveolar air is completely replaced by atmospheric air with each breath",
                    "About 97% of the O2 carried from the lungs to the tissues is bound to hemoglobin"
                ],
                "ar": [
                    "السيرفاكتانت تفرزه الظهارة الشعبية",
                    "زيادة السيرفاكتانت تسبب متلازمة الضائقة التنفسية",
                    "هواء الحويصلات يُستبدل بالكامل بالهواء الجوي مع كل نفس",
                    "حوالي 97% من الأكسجين المنقول من الرئتين إلى الأنسجة مرتبط بالهيموجلوبين"
                ]
            },
            "correct": 3,
            "hint": {
                "en": "About 97% of O2 travels bound to Hb; only about 3% is dissolved.",
                "ar": "حوالي 97% من الأكسجين يُحمل على الهيموجلوبين و3% مذاب في البلازما."
            }
        },
        {
            "q": {
                "en": "Which statement is correct?",
                "ar": "أي العبارات التالية صحيحة؟"
            },
            "opts": {
                "en": [
                    "Slow breathing is called tachypnea",
                    "Hypoventilation increases blood O2 content",
                    "The air that fills the respiratory passages is called dead space air",
                    "Venous blood pH is higher than arterial blood pH"
                ],
                "ar": [
                    "التنفس البطيء يسمى تسرع التنفس (tachypnea)",
                    "نقص التهوية يزيد محتوى الأكسجين في الدم",
                    "الهواء الذي يملأ الممرات التنفسية يسمى هواء الحيز الميت",
                    "الأس الهيدروجيني للدم الوريدي أعلى من الدم الشرياني"
                ]
            },
            "correct": 2,
            "hint": {
                "en": "Air in the conducting passages takes no part in exchange → dead space air.",
                "ar": "الهواء في الممرات الهوائية لا يشارك في التبادل ويسمى هواء الحيز الميت."
            }
        },
        {
            "q": {
                "en": "Which statement about the respiratory center is INCORRECT?",
                "ar": "أي العبارات التالية عن المركز التنفسي غير صحيحة؟"
            },
            "opts": {
                "en": [
                    "It is in the hypothalamus",
                    "It is regulated by afferent vagal impulses",
                    "It responds to low blood PO2",
                    "It is sensitive to blood pH changes"
                ],
                "ar": [
                    "يوجد في منطقة تحت المهاد",
                    "تنظمه النبضات الواردة في العصب المبهم",
                    "يستجيب لانخفاض ضغط الأكسجين في الدم",
                    "يتأثر بتغيرات الأس الهيدروجيني للدم"
                ]
            },
            "correct": 0,
            "hint": {
                "en": "The respiratory center is in the medulla and pons, not the hypothalamus.",
                "ar": "مركز التنفس في النخاع والجسر وليس في تحت المهاد."
            }
        },
        {
            "q": {
                "en": "Which statement is INCORRECT?",
                "ar": "أي العبارات التالية غير صحيحة؟"
            },
            "opts": {
                "en": [
                    "At the tissues, blood pH falls",
                    "The respiratory center is inhibited during swallowing and vomiting",
                    "Surfactant increases lung expansion",
                    "Venous blood has a higher PO2 than arterial blood"
                ],
                "ar": [
                    "عند الأنسجة ينخفض الأس الهيدروجيني للدم",
                    "المركز التنفسي يتثبط أثناء البلع والقيء",
                    "السيرفاكتانت يزيد تمدد الرئة",
                    "الدم الوريدي ضغط الأكسجين فيه أعلى من الدم الشرياني"
                ]
            },
            "correct": 3,
            "hint": {
                "en": "Venous PO2 is lower than arterial PO2, not higher.",
                "ar": "ضغط الأكسجين في الدم الوريدي أقل من الشرياني وليس أعلى."
            }
        },
        {
            "q": {
                "en": "Which statement about the mechanics of respiration is INCORRECT?",
                "ar": "أي العبارات التالية عن ميكانيكية التنفس غير صحيحة؟"
            },
            "opts": {
                "en": [
                    "Airflow is directly proportional to the pressure difference between the alveoli and the mouth",
                    "During normal expiration, alveolar pressure reaches +1 mmHg",
                    "At the end of quiet expiration, intrapleural pressure reaches +6 mmHg",
                    "In forced expiration, the internal intercostal muscles lower the ribs"
                ],
                "ar": [
                    "سريان الهواء يتناسب طردياً مع فرق الضغط بين الحويصلات والفم",
                    "أثناء الزفير العادي يصل ضغط الحويصلات إلى +1 مم زئبق",
                    "في نهاية الزفير الهادئ يصل ضغط الغشاء الجنبي إلى +6 مم زئبق",
                    "في الزفير القسري العضلات الوربية الداخلية تنزل الأضلاع"
                ]
            },
            "correct": 2,
            "hint": {
                "en": "Intrapleural pressure is about -6 mmHg at the end of quiet expiration; it never becomes positive.",
                "ar": "الضغط الجنبي في نهاية الزفير الهادئ حوالي -6 ملم زئبق ولا يصبح موجباً."
            }
        },
        {
            "q": {
                "en": "Which statement is correct?",
                "ar": "أي العبارات التالية صحيحة؟"
            },
            "opts": {
                "en": [
                    "Surfactant is a glycoprotein secreted by the pulmonary capillary endothelium",
                    "Respiratory distress syndrome is due to a hole in the chest wall",
                    "The work of breathing decreases in restrictive lung disease",
                    "Surfactant lowers the surface tension inside the alveoli"
                ],
                "ar": [
                    "السيرفاكتانت بروتين سكري تفرزه بطانة الشعيرات الرئوية",
                    "متلازمة الضائقة التنفسية بسبب ثقب في جدار الصدر",
                    "مجهود التنفس يقل في أمراض الرئة التقييدية",
                    "السيرفاكتانت يقلل التوتر السطحي داخل الحويصلات"
                ]
            },
            "correct": 3,
            "hint": {
                "en": "Surfactant lowers alveolar surface tension and prevents collapse.",
                "ar": "المادة السطحية تخفض التوتر السطحي داخل الحويصلات وتمنع انطوائها."
            }
        },
        {
            "q": {
                "en": "Which statement is correct?",
                "ar": "أي العبارات التالية صحيحة؟"
            },
            "opts": {
                "en": [
                    "Peripheral chemoreceptors respond better to increased H+ than to decreased PO2",
                    "Mixing of venous blood into arterial blood causes anemic hypoxia",
                    "Cyanosis is absent in anemic and histotoxic hypoxia",
                    "CO poisoning causes stagnant hypoxia"
                ],
                "ar": [
                    "المستقبلات الكيميائية الطرفية تستجيب لزيادة أيونات الهيدروجين أكثر من نقص ضغط الأكسجين",
                    "خلط الدم الوريدي بالدم الشرياني يسبب نقص أكسجين أنيمي",
                    "الزرقة غائبة في نقص الأكسجين الأنيمي والسمّي للأنسجة",
                    "التسمم بأول أكسيد الكربون يسبب نقص أكسجين راكد"
                ]
            },
            "correct": 2,
            "hint": {
                "en": "Cyanosis is absent in anemic and histotoxic hypoxia (it appears in hypoxic and stagnant types).",
                "ar": "الزرقة لا تظهر في نقص الأكسجين الأنيميك والنقص التأكسدي، وتظهر في الهيبوكسيك والركودي."
            }
        },
        {
            "q": {
                "en": "Which statement is INCORRECT?",
                "ar": "أي العبارات التالية غير صحيحة؟"
            },
            "opts": {
                "en": [
                    "Lactic acid increases ventilation by stimulating the carotid bodies",
                    "Breathing stops only after brainstem transection at the lower medulla",
                    "CO2 retention is most likely in CO poisoning",
                    "Changes in arterial Na+ do not affect breathing"
                ],
                "ar": [
                    "حمض اللاكتيك يزيد التهوية بتحفيز الجسمين السباتيين",
                    "التنفس يتوقف فقط بعد قطع جذع الدماغ عند الجزء السفلي من النخاع المستطيل",
                    "احتجاز CO2 أكثر احتمالاً في التسمم بأول أكسيد الكربون",
                    "تغيرات الصوديوم في الدم لا تؤثر على التنفس"
                ]
            },
            "correct": 2,
            "hint": {
                "en": "CO poisoning causes anemic hypoxia; CO2 retention is not its feature.",
                "ar": "التسمم بـ CO يسبب نقص أكسجين أنيميك وليس احتباس CO2."
            }
        },
        {
            "q": {
                "en": "Which statement about surfactant is INCORRECT?",
                "ar": "أي العبارات التالية عن السيرفاكتانت غير صحيحة؟"
            },
            "opts": {
                "en": [
                    "It is a lipoprotein made by type II alveolar cells",
                    "It helps prevent alveolar collapse",
                    "Its deficiency causes hyaline membrane disease (respiratory distress syndrome)",
                    "It is increased in the lungs of heavy smokers"
                ],
                "ar": [
                    "دهن بروتيني تفرزه خلايا الحويصلات النوع الثاني",
                    "يساعد على منع انهيار الحويصلات",
                    "نقصه يسبب مرض الغشاء الهلامي (متلازمة الضائقة التنفسية)",
                    "يزيد في رئتي المدخنين بكثرة"
                ]
            },
            "correct": 3,
            "hint": {
                "en": "Heavy smoking increases surfactant, it does not decrease it.",
                "ar": "التدخين الشديد يزيد المادة السطحية ولا يقللها."
            }
        },
        {
            "q": {
                "en": "Which statement about inspiration is INCORRECT?",
                "ar": "أي العبارات التالية عن الشهيق غير صحيحة؟"
            },
            "opts": {
                "en": [
                    "The thoracic cavity increases in all diameters",
                    "Intrapleural pressure becomes more negative",
                    "Intra-abdominal pressure increases",
                    "Venous return decreases"
                ],
                "ar": [
                    "التجويف الصدري يزداد في كل أقطاره",
                    "ضغط الغشاء الجنبي يصبح أكثر سلبية",
                    "الضغط داخل البطن يزداد",
                    "الراجع الوريدي يقل"
                ]
            },
            "correct": 3,
            "hint": {
                "en": "Venous return increases during inspiration (more negative intrapleural pressure).",
                "ar": "العائد الوريدي يزيد في الشهيق لأن الضغط الجنبي يصبح أكثر سالبية."
            }
        },
        {
            "q": {
                "en": "Stimulation of the carotid chemoreceptors (which increases ventilation) results in:",
                "ar": "تحفيز المستقبلات الكيميائية في الجيب السباتي (الذي يزيد التهوية) يؤدي إلى:"
            },
            "opts": {
                "en": [
                    "A decrease in arterial pH",
                    "An increase in arterial HCO3-",
                    "A decrease in arterial PO2",
                    "A decrease in arterial H+ concentration"
                ],
                "ar": [
                    "انخفاض الأس الهيدروجيني الشرياني",
                    "زيادة البيكربونات الشريانية",
                    "انخفاض ضغط الأكسجين الشرياني",
                    "نقص تركيز أيونات الهيدروجين الشريانية"
                ]
            },
            "correct": 3,
            "hint": {
                "en": "More ventilation blows off CO2 → arterial H+ falls.",
                "ar": "زيادة التهوية تخرج CO2 فيقل تركيز H+ في الدم."
            }
        },
        {
            "q": {
                "en": "Which statement about the respiratory center is INCORRECT?",
                "ar": "أي العبارات التالية عن المركز التنفسي غير صحيحة؟"
            },
            "opts": {
                "en": [
                    "It is located in the medulla and pons",
                    "It discharges spontaneously to the inspiratory muscles",
                    "It is affected by impulses from the chemoreceptors",
                    "It is unaffected by stimulation of the cerebral cortex"
                ],
                "ar": [
                    "يوجد في النخاع المستطيل والجسر",
                    "يفرغ تلقائياً إلى العضلات الشهيقية",
                    "يتأثر بنبضات المستقبلات الكيميائية",
                    "لا يتأثر بتحفيز القشرة المخية"
                ]
            },
            "correct": 3,
            "hint": {
                "en": "The cerebral cortex can affect breathing (voluntary control, speech, emotion).",
                "ar": "القشرة المخية تؤثر على التنفس إرادياً وأثناء الكلام والانفعال."
            }
        }
    ];

    lec.sheetMatch = [
        {
            "title": {
                "en": "Respiratory centers",
                "ar": "مراكز التنفس"
            },
            "colA": {
                "en": [
                    "Dorsal respiratory group (medulla)",
                    "Ventral respiratory group (medulla)",
                    "Pneumotaxic center (pons)",
                    "Apneustic center (pons)"
                ],
                "ar": [
                    "المجموعة التنفسية الظهرية (النخاع المستطيل)",
                    "المجموعة التنفسية البطنية (النخاع المستطيل)",
                    "المركز الداعم للتنفس (الجسر)",
                    "المركز المطيل للشهيق (الجسر)"
                ]
            },
            "colB": {
                "en": [
                    "Prolongs inspiration",
                    "Mainly inspiratory neurons; sets the basic rhythm",
                    "Switches off inspiration",
                    "Works mainly during forced breathing"
                ],
                "ar": [
                    "يطيل الشهيق",
                    "خلايا عصبية شهيقية أساساً؛ تحدد الإيقاع الأساسي",
                    "يوقف الشهيق",
                    "يعمل أساساً في التنفس القسري"
                ]
            },
            "answer": "1-B, 2-D, 3-C, 4-A"
        },
        {
            "title": {
                "en": "Chemoreceptors",
                "ar": "المستقبلات الكيميائية"
            },
            "colA": {
                "en": [
                    "Central chemoreceptors",
                    "Peripheral chemoreceptors",
                    "Carotid body afferent fibers",
                    "Aortic body afferent fibers"
                ],
                "ar": [
                    "المستقبلات الكيميائية المركزية",
                    "المستقبلات الكيميائية الطرفية",
                    "الألياف الواردة من الجسم السباتي",
                    "الألياف الواردة من الجسم الأورطي"
                ]
            },
            "colB": {
                "en": [
                    "Travel in the vagus nerve",
                    "Ventral surface of the medulla; respond to H+ from CO2 in the CSF",
                    "Carotid and aortic bodies; respond mainly to low PO2",
                    "Travel in the glossopharyngeal nerve"
                ],
                "ar": [
                    "تسير في العصب المبهم",
                    "السطح البطني للنخاع المستطيل؛ تستجيب لأيونات الهيدروجين الناتجة عن CO2 في السائل المخي الشوكي",
                    "الجسمان السباتي والأورطي؛ تستجيب أساساً لنقص ضغط الأكسجين",
                    "تسير في العصب البلعومي اللساني"
                ]
            },
            "answer": "1-B, 2-C, 3-D, 4-A"
        },
        {
            "title": {
                "en": "Types of hypoxia",
                "ar": "أنواع نقص الأكسجين"
            },
            "colA": {
                "en": [
                    "Hypoxic hypoxia",
                    "Anemic hypoxia",
                    "Stagnant hypoxia",
                    "Histotoxic hypoxia"
                ],
                "ar": [
                    "نقص أكسجين نقصي (hypoxic)",
                    "نقص أكسجين أنيمي",
                    "نقص أكسجين راكد",
                    "نقص أكسجين سمّي للأنسجة"
                ]
            },
            "colB": {
                "en": [
                    "Cells cannot use O2, for example in cyanide poisoning",
                    "Low arterial PO2, for example at high altitude",
                    "Reduced blood flow to the tissues",
                    "Normal PO2 but reduced O2-carrying capacity, for example in anemia or CO poisoning"
                ],
                "ar": [
                    "الخلايا لا تستطيع استخدام الأكسجين، مثل التسمم بالسيانيد",
                    "انخفاض ضغط الأكسجين الشرياني، مثل المرتفعات العالية",
                    "نقص سريان الدم إلى الأنسجة",
                    "ضغط أكسجين طبيعي مع نقص قدرة الدم على حمل الأكسجين، مثل الأنيميا أو التسمم بأول أكسيد الكربون"
                ]
            },
            "answer": "1-B, 2-D, 3-C, 4-A"
        },
        {
            "title": {
                "en": "Volumes and terms",
                "ar": "الأحجام والمصطلحات"
            },
            "colA": {
                "en": [
                    "Tidal volume",
                    "Dead space",
                    "Tachypnea",
                    "Hypoventilation",
                    "Apnea"
                ],
                "ar": [
                    "حجم النفس",
                    "الحيز الميت",
                    "تسرع التنفس",
                    "نقص التهوية",
                    "انقطاع النفس"
                ]
            },
            "colB": {
                "en": [
                    "Volume of air breathed in or out in one quiet breath",
                    "Temporary stop of breathing",
                    "Air in the respiratory passages that takes no part in gas exchange",
                    "Ventilation too low, causing a rise in PCO2",
                    "Rapid breathing"
                ],
                "ar": [
                    "حجم الهواء الداخل أو الخارج في نفس هادئ واحد",
                    "توقف مؤقت للتنفس",
                    "الهواء في الممرات التنفسية الذي لا يشارك في تبادل الغازات",
                    "تهوية منخفضة تسبب ارتفاع ضغط CO2",
                    "تنفس سريع"
                ]
            },
            "answer": "1-A, 2-C, 3-E, 4-D, 5-B"
        },
        {
            "title": {
                "en": "Surfactant",
                "ar": "المادة السطحية"
            },
            "colA": {
                "en": [
                    "Produced by",
                    "Chemical nature",
                    "Main action",
                    "Deficiency causes",
                    "Effect of heavy smoking"
                ],
                "ar": [
                    "يفرزه",
                    "طبيعته الكيميائية",
                    "تأثيره الأساسي",
                    "نقصه يسبب",
                    "تأثير التدخين بكثرة"
                ]
            },
            "colB": {
                "en": [
                    "Lowers surface tension and prevents alveolar collapse",
                    "Respiratory distress syndrome (hyaline membrane disease)",
                    "Type II alveolar cells",
                    "Decreased surfactant",
                    "Lipoprotein"
                ],
                "ar": [
                    "يقلل التوتر السطحي ويمنع انهيار الحويصلات",
                    "متلازمة الضائقة التنفسية (مرض الغشاء الهلامي)",
                    "خلايا الحويصلات النوع الثاني",
                    "نقص السيرفاكتانت",
                    "دهن بروتيني"
                ]
            },
            "answer": "1-C, 2-E, 3-A, 4-B, 5-D"
        },
        {
            "title": {
                "en": "Pressures and muscles",
                "ar": "الضغوط والعضلات"
            },
            "colA": {
                "en": [
                    "Transpulmonary pressure",
                    "Intrapleural pressure",
                    "Intra-alveolar pressure",
                    "Diaphragm",
                    "Internal intercostal muscles"
                ],
                "ar": [
                    "الضغط عبر الرئة",
                    "ضغط الغشاء الجنبي",
                    "الضغط داخل الحويصلات",
                    "الحجاب الحاجز",
                    "العضلات الوربية الداخلية"
                ]
            },
            "colB": {
                "en": [
                    "Main muscle of quiet inspiration",
                    "Alveolar pressure minus intrapleural pressure",
                    "Lower the ribs in forced expiration",
                    "About -5 mmHg at the end of quiet expiration",
                    "About +1 mmHg during quiet expiration"
                ],
                "ar": [
                    "العضلة الأساسية للشهيق الهادئ",
                    "ضغط الحويصلات ناقص ضغط الغشاء الجنبي",
                    "تنزل الأضلاع في الزفير القسري",
                    "حوالي -5 مم زئبق في نهاية الزفير الهادئ",
                    "حوالي +1 مم زئبق أثناء الزفير الهادئ"
                ]
            },
            "answer": "1-B, 2-D, 3-E, 4-A, 5-C"
        },
        {
            "title": {
                "en": "Quiet inspiration or expiration (choices can be used more than once)",
                "ar": "شهيق أو زفير هادئ (الاختيارات تتكرر)"
            },
            "colA": {
                "en": [
                    "Diaphragm contracts",
                    "Alveolar pressure is above atmospheric pressure",
                    "Intrapleural pressure becomes more negative",
                    "Lungs recoil passively",
                    "Air flows out of the lungs",
                    "External intercostal muscles contract",
                    "Thoracic cavity enlarges",
                    "Diaphragm relaxes and rises"
                ],
                "ar": [
                    "الحجاب الحاجز ينقبض",
                    "ضغط الحويصلات أعلى من الضغط الجوي",
                    "ضغط الغشاء الجنبي يصبح أكثر سلبية",
                    "الرئتان ترتدان بشكل سلبي",
                    "الهواء يخرج من الرئتين",
                    "العضلات الوربية الخارجية تنقبض",
                    "التجويف الصدري يتسع",
                    "الحجاب الحاجز يسترخي ويرتفع"
                ]
            },
            "colB": {
                "en": [
                    "During quiet inspiration",
                    "During quiet expiration"
                ],
                "ar": [
                    "أثناء الشهيق الهادئ",
                    "أثناء الزفير الهادئ"
                ]
            },
            "answer": "1-A, 2-B, 3-A, 4-B, 5-B, 6-A, 7-A, 8-B"
        }
    ];
})();
