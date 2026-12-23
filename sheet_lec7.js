/* Doctor's question sheet — Lecture 7 (Cardiovascular system)
   Source: BUA platform, "CVS questions e answers" (7. CVS questions.pdf)
   Questions and options are verbatim; the Arabic translation is shown when the site is in AR mode.
   Answers come from the sheet's own answer key;
   the two places where that key disagrees with the lecture are flagged in the hint. */
(function () {
    const lec = allLectures.find(l => l.id === 'lec7');
    if (!lec) return;

    lec.sheetQuiz = [
        {
            "q": {
                "en": "Increased pressure in the carotid sinus causes:",
                "ar": "زيادة الضغط في الجيب السباتي تؤدي إلى:"
            },
            "opts": {
                "en": [
                    "An increase in heart rate",
                    "Reflex bradycardia",
                    "A reflex increase in venous pressure",
                    "Increased force of ventricular contraction"
                ],
                "ar": [
                    "زيادة معدل ضربات القلب",
                    "بطء قلب منعكس",
                    "زيادة منعكسة في الضغط الوريدي",
                    "زيادة قوة انقباض البطين"
                ]
            },
            "correct": 1,
            "hint": {
                "en": "Baroreceptor stimulation raises vagal tone → reflex bradycardia.",
                "ar": "تحفيز مستقبلات الضغط يزيد نغمة المبهم فيحدث بطء قلب منعكس."
            }
        },
        {
            "q": {
                "en": "Which statement about the absolute refractory period (ARP) in cardiac muscle is correct?",
                "ar": "أي العبارات التالية عن الفترة الحرارية المطلقة (ARP) في عضلة القلب صحيحة؟"
            },
            "opts": {
                "en": [
                    "Excitability is at its maximum",
                    "A strong stimulus can start a propagated fast action potential",
                    "It extends from the start of phase 0 to the middle of phase 3",
                    "It extends from the start of phase 0 to the end of phase 4"
                ],
                "ar": [
                    "الاستثارة في أقصى درجاتها",
                    "المؤثر القوي يمكنه إحداث جهد فعل سريع منتشر",
                    "تمتد من بداية الطور 0 إلى منتصف الطور 3",
                    "تمتد من بداية الطور 0 إلى نهاية الطور 4"
                ]
            },
            "correct": 2,
            "hint": {
                "en": "ARP runs from the start of phase 0 to about the middle of phase 3.",
                "ar": "الفترة الحرارية المطلقة من بداية الطور 0 إلى منتصف الطور 3 تقريباً."
            }
        },
        {
            "q": {
                "en": "Which process causes repolarization?",
                "ar": "أي عملية تؤدي إلى عودة الاستقطاب؟"
            },
            "opts": {
                "en": [
                    "Movement of Na+ into the cell",
                    "Movement of Na+ out of the cell",
                    "Movement of K+ into the cell",
                    "Movement of K+ out of the cell"
                ],
                "ar": [
                    "دخول الصوديوم إلى الخلية",
                    "خروج الصوديوم من الخلية",
                    "دخول البوتاسيوم إلى الخلية",
                    "خروج البوتاسيوم من الخلية"
                ]
            },
            "correct": 3,
            "hint": {
                "en": "Repolarization is K+ efflux.",
                "ar": "عودة الاستقطاب بسبب خروج البوتاسيوم من الخلية."
            }
        },
        {
            "q": {
                "en": "Stimulation of baroreceptors leads to:",
                "ar": "تحفيز مستقبلات الضغط يؤدي إلى:"
            },
            "opts": {
                "en": [
                    "Stimulation of the vasodilator center",
                    "Stimulation of the respiratory center",
                    "Increased ATP excretion",
                    "All of the above"
                ],
                "ar": [
                    "تنشيط مركز توسع الأوعية",
                    "تنشيط المركز التنفسي",
                    "زيادة إخراج ATP",
                    "كل ما سبق"
                ]
            },
            "correct": 0,
            "hint": {
                "en": "Baroreceptors stimulate the vasodilator center and vagal tone → lower BP.",
                "ar": "مستقبلات الضغط تنشط مركز توسع الأوعية ونغمة المبهم فينخفض الضغط."
            }
        },
        {
            "q": {
                "en": "The greatest resistance to blood flow occurs in the:",
                "ar": "أكبر مقاومة لسريان الدم توجد في:"
            },
            "opts": {
                "en": [
                    "Capillaries",
                    "Arterioles",
                    "Veins",
                    "Venules"
                ],
                "ar": [
                    "الشعيرات الدموية",
                    "الشرينات",
                    "الأوردة",
                    "الأوردة الصغيرة"
                ]
            },
            "correct": 1,
            "hint": {
                "en": "Arterioles are the main site of peripheral resistance.",
                "ar": "الشريانات الصغيرة هي أكبر موقع للمقاومة الطرفية."
            }
        },
        {
            "q": {
                "en": "Which of the following is NOT a function of the cardiovascular system?",
                "ar": "أي مما يلي ليس من وظائف الجهاز القلبي الوعائي؟"
            },
            "opts": {
                "en": [
                    "Transporting substances to and from other systems",
                    "Absorbing nutrients from food",
                    "Transporting oxygen and carbon dioxide",
                    "Delivering blood to all tissues"
                ],
                "ar": [
                    "نقل المواد من وإلى الأجهزة الأخرى",
                    "امتصاص المواد الغذائية من الطعام",
                    "نقل الأكسجين وثاني أكسيد الكربون",
                    "إيصال الدم إلى جميع الأنسجة"
                ]
            },
            "correct": 1,
            "hint": {
                "en": "Absorbing nutrients is the digestive system's job.",
                "ar": "امتصاص الغذاء وظيفة الجهاز الهضمي وليس الدوري."
            }
        },
        {
            "q": {
                "en": "Which statement about baroreceptors is INCORRECT?",
                "ar": "أي العبارات التالية عن مستقبلات الضغط غير صحيحة؟"
            },
            "opts": {
                "en": [
                    "They are receptors",
                    "If stimulated, they decrease blood pressure",
                    "If stimulated, they increase blood pressure",
                    "If stimulated, they stimulate the parasympathetic system"
                ],
                "ar": [
                    "هي مستقبلات حسية",
                    "عند تحفيزها تخفض ضغط الدم",
                    "عند تحفيزها ترفع ضغط الدم",
                    "عند تحفيزها تنشط الجهاز الباراسمبثاوي"
                ]
            },
            "correct": 2,
            "hint": {
                "en": "Baroreceptors only lower pressure when stimulated.",
                "ar": "مستقبلات الضغط تخفض الضغط عند تحفيزها ولا ترفعه أبداً."
            }
        },
        {
            "q": {
                "en": "The action potential of a ventricular muscle cell is characterized by:",
                "ar": "يتميز جهد الفعل في خلية عضلة البطين بـ:"
            },
            "opts": {
                "en": [
                    "A slow depolarization, a plateau, then a rapid repolarization",
                    "Initial depolarization due to a slow Na+ influx",
                    "Repolarization due to K+ influx",
                    "A plateau due to slowly opening Ca2+ (Na+-Ca2+) channels",
                    "Ca2+ efflux during the plateau"
                ],
                "ar": [
                    "زوال استقطاب بطيء ثم هضبة ثم عودة استقطاب سريعة",
                    "زوال استقطاب أولي بسبب دخول صوديوم بطيء",
                    "عودة استقطاب بسبب دخول البوتاسيوم",
                    "هضبة بسبب قنوات كالسيوم (Na+-Ca2+) تفتح ببطء",
                    "خروج الكالسيوم أثناء الهضبة"
                ]
            },
            "correct": 3,
            "hint": {
                "en": "The plateau is caused by slow Ca2+ influx through slow channels.",
                "ar": "الهضبة بسبب دخول الكالسيوم البطيء عبر القنوات البطيئة."
            }
        },
        {
            "q": {
                "en": "Which statement about the inputs to the vasomotor center is correct?",
                "ar": "أي العبارات التالية عن المدخلات إلى المركز الحركي الوعائي صحيحة؟"
            },
            "opts": {
                "en": [
                    "Baroreceptors stimulate it",
                    "Chemoreceptors inhibit it",
                    "Baroreceptors give major input when mean arterial pressure is below 70 mmHg",
                    "Atrial stretch receptors inhibit the cardio-inhibitory area",
                    "Direct inputs include pO2"
                ],
                "ar": [
                    "مستقبلات الضغط تنشطه",
                    "المستقبلات الكيميائية تثبطه",
                    "مستقبلات الضغط تعطي مدخلات كبيرة عندما يقل متوسط الضغط الشرياني عن 70 مم زئبق",
                    "مستقبلات الشد الأذينية تثبط المنطقة المثبطة للقلب",
                    "من المدخلات المباشرة ضغط الأكسجين الجزئي (pO2)"
                ]
            },
            "correct": 3,
            "hint": {
                "en": "Atrial stretch receptors inhibit the cardio-inhibitory area.",
                "ar": "مستقبلات الشد الأذينية تثبط المنطقة المثبطة للقلب."
            }
        },
        {
            "q": {
                "en": "Which statement about the conduction system of the heart is correct?",
                "ar": "أي العبارات التالية عن النظام الناقل للقلب صحيحة؟"
            },
            "opts": {
                "en": [
                    "The right bundle branch divides into anterior and posterior fascicles",
                    "The AV node has the slowest conduction velocity",
                    "Myocardial fibers have a resting membrane potential of -60 mV",
                    "Action potentials in the SA and AV nodes are largely due to Na+ outflux",
                    "Pacemaker tissue has two types of K+ channels: transient and long-acting"
                ],
                "ar": [
                    "الفرع الأيمن للحزمة ينقسم إلى حزمتين أمامية وخلفية",
                    "العقدة الأذينية البطينية أبطأ سرعة توصيل",
                    "جهد الغشاء وقت الراحة لألياف عضلة القلب -60 مم فولت",
                    "جهود الفعل في العقدتين الجيبية والأذينية البطينية ترجع أساساً إلى خروج الصوديوم",
                    "لنسيج ناظم الخطو نوعان من قنوات البوتاسيوم: عابرة وطويلة المفعول"
                ]
            },
            "correct": 1,
            "hint": {
                "en": "AV node = slowest conduction (about 0.05 m/s) → the AV delay.",
                "ar": "العقدة الأذينية البطينية أبطأ توصيل، ومنها تأخير AV."
            }
        },
        {
            "q": {
                "en": "Which statement about conduction rates in myocardial cells is TRUE?",
                "ar": "أي العبارات التالية عن سرعة التوصيل في خلايا عضلة القلب صحيحة؟"
            },
            "opts": {
                "en": [
                    "The refractory period of fast fibers is shorter than that of slow fibers",
                    "Purkinje fibers are fast-conducting fibers",
                    "The action potential of fast fibers is shorter than that of slow fibers",
                    "Initial depolarization of fast fibers is due to rapid Ca2+ release from the sarcoplasmic reticulum"
                ],
                "ar": [
                    "الفترة الحرارية للألياف السريعة أقصر منها للألياف البطيئة",
                    "ألياف بركنجي ألياف سريعة التوصيل",
                    "جهد الفعل في الألياف السريعة أقصر منه في الألياف البطيئة",
                    "زوال الاستقطاب الأولي في الألياف السريعة بسبب تحرر كالسيوم سريع من الشبكة الساركوبلازمية"
                ]
            },
            "correct": 1,
            "hint": {
                "en": "Purkinje fibers conduct fastest (about 4 m/s).",
                "ar": "ألياف بركنجي أسرع توصيل في القلب (حوالي 4 م/ث)."
            }
        },
        {
            "q": {
                "en": "Which of these is part of the reflex response to a rise in arterial pressure?",
                "ar": "أي مما يلي جزء من الاستجابة المنعكسة لارتفاع الضغط الشرياني؟"
            },
            "opts": {
                "en": [
                    "Increased parasympathetic activity to the skin",
                    "Increased sympathetic activity to the ventricles",
                    "Increased parasympathetic activity to the SA node",
                    "Increased parasympathetic activity to the arterioles of skeletal muscle",
                    "Increased parasympathetic stimulation of the ventricles"
                ],
                "ar": [
                    "زيادة النشاط الباراسمبثاوي إلى الجلد",
                    "زيادة النشاط السمبثاوي إلى البطينين",
                    "زيادة النشاط الباراسمبثاوي إلى العقدة الجيبية الأذينية",
                    "زيادة النشاط الباراسمبثاوي إلى شرينات العضلات الهيكلية",
                    "زيادة التحفيز الباراسمبثاوي للبطينين"
                ]
            },
            "correct": 2,
            "hint": {
                "en": "Rise in ABP → more vagal activity to the SA node → bradycardia.",
                "ar": "ارتفاع الضغط يزيد المبهم على العقدة الجيبية فيبطأ القلب."
            }
        },
        {
            "q": {
                "en": "Which statement about the nerve supply of the heart is correct?",
                "ar": "أي العبارات التالية عن التغذية العصبية للقلب صحيحة؟"
            },
            "opts": {
                "en": [
                    "The SA node is supplied by sympathetic fibers only",
                    "Atrial muscle is supplied by both sympathetic and parasympathetic fibers",
                    "The right vagus supplies both the SA and AV nodes",
                    "The left vagus supplies the SA node",
                    "Parasympathetic fibers supply ventricular muscle"
                ],
                "ar": [
                    "العقدة الجيبية الأذينية يغذيها ألياف سمبثاوية فقط",
                    "عضلة الأذين يغذيها ألياف سمبثاوية وباراسمبثاوية",
                    "المبهم الأيمن يغذي العقدتين الجيبية والأذينية البطينية",
                    "المبهم الأيسر يغذي العقدة الجيبية الأذينية",
                    "الألياف الباراسمبثاوية تغذي عضلة البطين"
                ]
            },
            "correct": 1,
            "hint": {
                "en": "Atrial muscle gets both divisions; the ventricles get sympathetic only.",
                "ar": "عضلة الأذين تأخذ ودي ومبهمي، أما البطين فيأخذ ودي فقط."
            }
        },
        {
            "q": {
                "en": "Which statement about the electrical activity of cardiac muscle is true?",
                "ar": "أي العبارات التالية عن النشاط الكهربائي لعضلة القلب صحيحة؟"
            },
            "opts": {
                "en": [
                    "Increased extracellular K+ causes hyperpolarization",
                    "Repolarization is due to a Na+ current",
                    "The pacemaker potential is caused mainly by K+ influx",
                    "The plateau of the action potential is due to Ca2+ influx",
                    "Initial repolarization is due to K+ influx"
                ],
                "ar": [
                    "زيادة البوتاسيوم خارج الخلية تسبب فرط استقطاب",
                    "عودة الاستقطاب بسبب تيار صوديوم",
                    "جهد ناظم الخطو ينتج أساساً عن دخول البوتاسيوم",
                    "هضبة جهد الفعل بسبب دخول الكالسيوم",
                    "عودة الاستقطاب الأولية بسبب دخول البوتاسيوم"
                ]
            },
            "correct": 3,
            "hint": {
                "en": "Plateau of the ventricular action potential = Ca2+ influx.",
                "ar": "هضبة جهد الفعل البطيني بسبب دخول الكالسيوم."
            }
        },
        {
            "q": {
                "en": "The conductive system of the heart does NOT include:",
                "ar": "النظام الناقل للقلب لا يشمل:"
            },
            "opts": {
                "en": [
                    "Internodal pathways",
                    "Bundle of His and its branches",
                    "Purkinje fibers",
                    "Interventricular septum",
                    "AV node"
                ],
                "ar": [
                    "المسارات بين العقدتين",
                    "حزمة هيس وفروعها",
                    "ألياف بركنجي",
                    "الحاجز بين البطينين",
                    "العقدة الأذينية البطينية"
                ]
            },
            "correct": 3,
            "hint": {
                "en": "The interventricular septum is muscle, not conducting tissue.",
                "ar": "الحاجز بين البطينين عضلة وليس من النظام الناقل."
            }
        },
        {
            "q": {
                "en": "Which statement about baroreceptors is NOT correct?",
                "ar": "أي العبارات التالية عن مستقبلات الضغط غير صحيحة؟"
            },
            "opts": {
                "en": [
                    "They are found in the wall of the carotid sinuses",
                    "They are found in the aortic arch",
                    "They monitor pressure in the arterial system",
                    "Carotid sinus receptors send impulses through the glossopharyngeal nerve",
                    "They normally fire during diastole"
                ],
                "ar": [
                    "توجد في جدار الجيوب السباتية",
                    "توجد في القوس الأورطي",
                    "تقيس الضغط في الجهاز الشرياني",
                    "مستقبلات الجيب السباتي ترسل نبضات عبر العصب البلعومي اللساني",
                    "عادة تطلق نبضاتها أثناء الانبساط"
                ]
            },
            "correct": 4,
            "hint": {
                "en": "Baroreceptors fire during systole, with each pressure wave.",
                "ar": "مستقبلات الضغط تطلق أثناء الانقباض مع كل موجة ضغط، لا في الانبساط."
            }
        },
        {
            "q": {
                "en": "The lowest intrinsic rate of discharge is in the:",
                "ar": "أقل معدل تفريغ ذاتي (فطري) يوجد في:"
            },
            "opts": {
                "en": [
                    "SA node",
                    "AV node",
                    "Bundle of His",
                    "Bundle branches",
                    "Purkinje fibers"
                ],
                "ar": [
                    "العقدة الجيبية الأذينية",
                    "العقدة الأذينية البطينية",
                    "حزمة هيس",
                    "فرعا الحزمة",
                    "ألياف بركنجي"
                ]
            },
            "correct": 4,
            "hint": {
                "en": "Purkinje fibers have the lowest intrinsic rate (15-40/min).  ⚠ The sheet's answer key prints b (AV node) here, which looks like a mistype: the AV node is 40-60/min and Purkinje is 15-40. I marked Purkinje fibers (e).",
                "ar": "ألياف بركنجي أقل معدل إطلاق ذاتي (15-40/دقيقة).  ⚠ مفتاح إجابة الشيت مكتوب فيه b (العقدة الأذينية البطينية) وده يبدو خطأ مطبعي: العقدة 40-60/دقيقة وبركنجي 15-40. أنا اخترت بركنجي (e)."
            }
        },
        {
            "q": {
                "en": "The SA node is the pacemaker of the heart because of its:",
                "ar": "العقدة الجيبية الأذينية هي ناظم الخطو للقلب بسبب:"
            },
            "opts": {
                "en": [
                    "Location in the right atrium",
                    "Neural control",
                    "Natural leakiness to Cl-",
                    "Natural leakiness to K+",
                    "Fastest rate of discharge"
                ],
                "ar": [
                    "موقعها في الأذين الأيمن",
                    "التحكم العصبي لها",
                    "نفاذيتها الطبيعية للكلور",
                    "نفاذيتها الطبيعية للبوتاسيوم",
                    "أسرع معدل تفريغ ذاتي"
                ]
            },
            "correct": 4,
            "hint": {
                "en": "SA node has the fastest rate of spontaneous discharge (70-80/min).",
                "ar": "العقدة الجيبية أسرع إطلاق ذاتي فتعمل ناظم خطو."
            }
        },
        {
            "q": {
                "en": "Cardiac output (L/min) divided by heart rate (beats/min) equals:",
                "ar": "النتاج القلبي (لتر/دقيقة) مقسوماً على معدل ضربات القلب (ضربة/دقيقة) يساوي:"
            },
            "opts": {
                "en": [
                    "Cardiac index",
                    "Cardiac efficiency",
                    "Mean arterial pressure",
                    "Stroke volume",
                    "Blood velocity"
                ],
                "ar": [
                    "مؤشر القلب",
                    "كفاءة القلب",
                    "متوسط الضغط الشرياني",
                    "حجم الضربة",
                    "سرعة الدم"
                ]
            },
            "correct": 3,
            "hint": {
                "en": "CO = HR × SV, so CO ÷ HR = stroke volume.",
                "ar": "النتاج القلبي = النبض × حجم الضربة، فالقسمة تعطي حجم الضربة."
            }
        },
        {
            "q": {
                "en": "The absolute refractory period of the heart:",
                "ar": "الفترة الحرارية المطلقة في القلب:"
            },
            "opts": {
                "en": [
                    "Corresponds to the duration of relaxation",
                    "Lasts until the middle of cardiac contraction",
                    "Is shorter than the refractory period of skeletal muscle",
                    "Lasts as long as the cardiac contraction",
                    "Allows the heart to be stimulated by a very strong stimulus"
                ],
                "ar": [
                    "تساوي مدة الاسترخاء",
                    "تستمر حتى منتصف الانقباض القلبي",
                    "أقصر من الفترة الحرارية للعضلة الهيكلية",
                    "تستمر بطول مدة الانقباض القلبي",
                    "تسمح بتحفيز القلب بمؤثر قوي جداً"
                ]
            },
            "correct": 3,
            "hint": {
                "en": "Cardiac ARP lasts as long as contraction → no summation, no tetany.",
                "ar": "الفترة الحرارية في القلب تساوي زمن الانقباض فلا تكزز."
            }
        },
        {
            "q": {
                "en": "Cardiac muscle has a long absolute refractory period because of:",
                "ar": "تتميز عضلة القلب بفترة حرارية مطلقة طويلة بسبب:"
            },
            "opts": {
                "en": [
                    "The 0.2 s delay for the impulse to travel from the SA node to the AV node",
                    "The all-or-none law",
                    "A delay in Na+ influx",
                    "Ca2+ influx",
                    "High permeability to K+"
                ],
                "ar": [
                    "تأخر 0.2 ثانية لانتقال النبضة من العقدة الجيبية إلى العقدة الأذينية البطينية",
                    "قانون الكل أو لا شيء",
                    "تأخر دخول الصوديوم",
                    "دخول الكالسيوم",
                    "النفاذية العالية للبوتاسيوم"
                ]
            },
            "correct": 3,
            "hint": {
                "en": "The Ca2+ plateau (phase 2) lengthens the ARP.",
                "ar": "هضبة الكالسيوم (الطور 2) هي التي تطيل الفترة الحرارية."
            }
        },
        {
            "q": {
                "en": "Stimulation of baroreceptors leads to:",
                "ar": "تحفيز مستقبلات الضغط يؤدي إلى:"
            },
            "opts": {
                "en": [
                    "Tachycardia",
                    "Increased stroke volume",
                    "Stimulation of the vasomotor center",
                    "Vasoconstriction",
                    "Decreased arterial blood pressure"
                ],
                "ar": [
                    "تسارع القلب",
                    "زيادة حجم الضربة",
                    "تنشيط المركز الحركي الوعائي",
                    "تضيق الأوعية",
                    "انخفاض ضغط الدم الشرياني"
                ]
            },
            "correct": 4,
            "hint": {
                "en": "Baroreceptor stimulation lowers arterial blood pressure.",
                "ar": "تحفيز مستقبلات الضغط يخفض ضغط الدم الشرياني."
            }
        },
        {
            "q": {
                "en": "Heart rate is increased by all of the following EXCEPT:",
                "ar": "كل ما يلي يزيد معدل ضربات القلب ما عدا:"
            },
            "opts": {
                "en": [
                    "Fever",
                    "Increased venous return",
                    "Parasympathetic inhibition",
                    "Hypothyroidism",
                    "Adrenaline"
                ],
                "ar": [
                    "الحمى",
                    "زيادة الراجع الوريدي",
                    "تثبيط الجهاز الباراسمبثاوي",
                    "قصور الغدة الدرقية",
                    "الأدرينالين"
                ]
            },
            "correct": 3,
            "hint": {
                "en": "Hypothyroidism slows the heart; the other four raise it.",
                "ar": "قصور الغدة الدرقية يبطئ القلب، والأربعة الأخرى تسرعه."
            }
        },
        {
            "q": {
                "en": "What is the most important factor in determining peripheral resistance?",
                "ar": "ما أهم عامل يحدد المقاومة الطرفية؟"
            },
            "opts": {
                "en": [
                    "Blood viscosity",
                    "Plasma protein concentration",
                    "Arterial (arteriolar) diameter",
                    "Cardiac output",
                    "Metabolic autoregulation"
                ],
                "ar": [
                    "لزوجة الدم",
                    "تركيز بروتينات البلازما",
                    "قطر الشرينات",
                    "النتاج القلبي",
                    "التنظيم الذاتي الأيضي"
                ]
            },
            "correct": 2,
            "hint": {
                "en": "Arteriolar diameter is the main determinant of peripheral resistance (resistance varies with 1/r^4).  ⚠ The sheet's answer key prints a (blood viscosity). The lecture gives diameter as the main factor, so I marked c.",
                "ar": "قطر الشريانات الصغيرة هو العامل الأهم في المقاومة الطرفية (المقاومة تتناسب عكسياً مع r^4).  ⚠ مفتاح إجابة الشيت مكتوب فيه a (لزوجة الدم)، لكن المحاضرة تقول إن القطر هو العامل الأهم، فاخترت c."
            }
        },
        {
            "q": {
                "en": "Increased pressure in the carotid sinus leads to:",
                "ar": "زيادة الضغط في الجيب السباتي تؤدي إلى:"
            },
            "opts": {
                "en": [
                    "Increased vasomotor tone",
                    "Increased vagal tone",
                    "Reflex vasoconstriction",
                    "Venoconstriction",
                    "Tachycardia"
                ],
                "ar": [
                    "زيادة نغمة المركز الحركي الوعائي",
                    "زيادة نغمة المبهم",
                    "تضيق أوعية منعكس",
                    "تضيق الأوردة",
                    "تسارع القلب"
                ]
            },
            "correct": 1,
            "hint": {
                "en": "Carotid sinus stretch → increased vagal tone.",
                "ar": "شد الجيب السباتي يزيد نغمة المبهم."
            }
        },
        {
            "q": {
                "en": "Cardiac output is:",
                "ar": "النتاج القلبي هو:"
            },
            "opts": {
                "en": [
                    "The volume of blood pumped by the heart in one beat",
                    "Heart rate multiplied by stroke volume",
                    "Measured by an ECG",
                    "Increased on standing up",
                    "Greater in the left ventricle than in the right"
                ],
                "ar": [
                    "حجم الدم الذي يضخه القلب في ضربة واحدة",
                    "معدل ضربات القلب مضروباً في حجم الضربة",
                    "يُقاس برسم القلب الكهربائي",
                    "يزيد عند الوقوف",
                    "أكبر في البطين الأيسر منه في الأيمن"
                ]
            },
            "correct": 1,
            "hint": {
                "en": "CO = HR × SV, about 5 L/min at rest.",
                "ar": "النتاج القلبي = النبض × حجم الضربة، وحوالي 5 لتر/دقيقة وقت الراحة."
            }
        },
        {
            "q": {
                "en": "The peripheral chemoreceptors are found in:",
                "ar": "المستقبلات الكيميائية الطرفية توجد في:"
            },
            "opts": {
                "en": [
                    "The lungs",
                    "Glomus bodies",
                    "The wall of the aortic arch",
                    "The wall of the carotid sinus",
                    "The medulla"
                ],
                "ar": [
                    "الرئتين",
                    "الأجسام الكروية (glomus)",
                    "جدار القوس الأورطي",
                    "جدار الجيب السباتي",
                    "النخاع المستطيل"
                ]
            },
            "correct": 2,
            "hint": {
                "en": "Peripheral chemoreceptors sit in the carotid and aortic bodies, in the wall of the aortic arch.",
                "ar": "المستقبلات الكيميائية الطرفية في الأجسام السباتية والأبهريّة بجدار قوس الأورطي."
            }
        },
        {
            "q": {
                "en": "Increased arterial blood pressure leads to:",
                "ar": "ارتفاع ضغط الدم الشرياني يؤدي إلى:"
            },
            "opts": {
                "en": [
                    "Decreased firing of carotid sinus baroreceptors",
                    "Increased sympathetic activity to the ventricles",
                    "Increased parasympathetic activity to the SA node",
                    "Increased parasympathetic activity to arterioles of skeletal muscle and skin",
                    "Increased parasympathetic stimulation of the ventricles"
                ],
                "ar": [
                    "نقص إطلاق مستقبلات الضغط في الجيب السباتي",
                    "زيادة النشاط السمبثاوي إلى البطينين",
                    "زيادة النشاط الباراسمبثاوي إلى العقدة الجيبية الأذينية",
                    "زيادة النشاط الباراسمبثاوي إلى شرينات العضلات الهيكلية والجلد",
                    "زيادة التحفيز الباراسمبثاوي للبطينين"
                ]
            },
            "correct": 2,
            "hint": {
                "en": "Rise in ABP → more parasympathetic activity to the SA node → slower heart.",
                "ar": "ارتفاع الضغط يزيد نشاط المبهم على العقدة الجيبية فيبطأ القلب."
            }
        },
        {
            "q": {
                "en": "In the heart, impulses are transmitted fastest in the:",
                "ar": "في القلب، تنتقل النبضات بأسرع ما يمكن في:"
            },
            "opts": {
                "en": [
                    "Atrial muscle",
                    "Bundle of His",
                    "Ventricular muscle",
                    "Purkinje fibers",
                    "AV nodal fibers"
                ],
                "ar": [
                    "عضلة الأذين",
                    "حزمة هيس",
                    "عضلة البطين",
                    "ألياف بركنجي",
                    "ألياف العقدة الأذينية البطينية"
                ]
            },
            "correct": 3,
            "hint": {
                "en": "Purkinje fibers conduct fastest.",
                "ar": "ألياف بركنجي أسرع توصيل في القلب."
            }
        },
        {
            "q": {
                "en": "The relative refractory period differs from the absolute refractory period because:",
                "ar": "تختلف الفترة الحرارية النسبية عن المطلقة لأن:"
            },
            "opts": {
                "en": [
                    "A normal stimulus can produce an action potential",
                    "A stronger-than-normal stimulus can produce an action potential",
                    "No stimulus can produce an action potential",
                    "It occurs before depolarization"
                ],
                "ar": [
                    "المؤثر العادي يمكنه إحداث جهد فعل",
                    "المؤثر الأقوى من العادي يمكنه إحداث جهد فعل",
                    "لا يمكن لأي مؤثر إحداث جهد فعل",
                    "تحدث قبل زوال الاستقطاب"
                ]
            },
            "correct": 1,
            "hint": {
                "en": "In the RRP only a stronger-than-normal stimulus excites.",
                "ar": "في الفترة الحرارية النسبية لا يثير الخلية إلا منبه أقوى من العادي."
            }
        },
        {
            "q": {
                "en": "What is the importance of the absolute refractory period in the heart?",
                "ar": "ما أهمية الفترة الحرارية المطلقة في القلب؟"
            },
            "opts": {
                "en": [
                    "It prevents tetany and ensures rhythmic, coordinated contraction",
                    "It allows sustained, continuous contraction of the ventricles",
                    "It shortens the action potential to increase heart rate",
                    "It promotes automaticity in ventricular tissue"
                ],
                "ar": [
                    "تمنع التكزز وتضمن انقباضاً إيقاعياً منسقاً",
                    "تسمح بانقباض مستمر للبطينين",
                    "تقصر جهد الفعل لزيادة معدل ضربات القلب",
                    "تعزز الاستقلالية الذاتية في نسيج البطين"
                ]
            },
            "correct": 0,
            "hint": {
                "en": "ARP prevents tetany and keeps the heart rhythmic.",
                "ar": "الفترة الحرارية تمنع التكزز وتحفظ إيقاع القلب."
            }
        },
        {
            "q": {
                "en": "Which statement about cardiac muscle is true?",
                "ar": "أي العبارات التالية عن عضلة القلب صحيحة؟"
            },
            "opts": {
                "en": [
                    "All cardiac muscle cells have pacemaker potentials",
                    "The rate of contraction is always set by nerves to the heart",
                    "Impulses spread easily from one muscle cell to another",
                    "Cardiac muscle looks smooth under the microscope",
                    "Cardiac muscle has shorter refractory periods than skeletal muscle"
                ],
                "ar": [
                    "كل خلايا عضلة القلب لها جهود ناظم خطو",
                    "معدل الانقباض تحدده دائماً الأعصاب المغذية للقلب",
                    "النبضات تنتشر بسهولة من خلية عضلية إلى أخرى",
                    "عضلة القلب تبدو ملساء تحت المجهر",
                    "الفترة الحرارية لعضلة القلب أقصر منها للعضلة الهيكلية"
                ]
            },
            "correct": 2,
            "hint": {
                "en": "Cardiac cells are electrically coupled by gap junctions at the intercalated discs.",
                "ar": "الخلايا متصلة كهربياً بالوصلات الفجوية عند الأقراص البينية."
            }
        }
    ];

    lec.sheetMatch = [
        {
            "title": {
                "en": "Conducting system",
                "ar": "النظام الناقل"
            },
            "colA": {
                "en": [
                    "SA node",
                    "AV node",
                    "Bundle of His",
                    "Purkinje fibers"
                ],
                "ar": [
                    "العقدة الجيبية الأذينية",
                    "العقدة الأذينية البطينية",
                    "حزمة هيس",
                    "ألياف بركنجي"
                ]
            },
            "colB": {
                "en": [
                    "Slowest conduction velocity",
                    "Fastest conduction; lowest intrinsic discharge rate",
                    "Natural pacemaker with the fastest discharge rate",
                    "Carries the impulse from the AV node to the bundle branches"
                ],
                "ar": [
                    "أبطأ سرعة توصيل",
                    "أسرع توصيل؛ وأقل معدل تفريغ ذاتي",
                    "ناظم الخطو الطبيعي بأسرع معدل تفريغ",
                    "ينقل النبضة من العقدة الأذينية البطينية إلى فرعي الحزمة"
                ]
            },
            "answer": "1-C, 2-A, 3-D, 4-B"
        },
        {
            "title": {
                "en": "Phases of the ventricular action potential",
                "ar": "أطوار جهد الفعل البطيني"
            },
            "colA": {
                "en": [
                    "Phase 0",
                    "Phase 1",
                    "Phase 2",
                    "Phase 3",
                    "Phase 4"
                ],
                "ar": [
                    "الطور 0",
                    "الطور 1",
                    "الطور 2",
                    "الطور 3",
                    "الطور 4"
                ]
            },
            "colB": {
                "en": [
                    "Plateau caused by Ca2+ influx",
                    "Rapid repolarization by K+ efflux",
                    "Resting membrane potential of about -90 mV",
                    "Rapid depolarization by Na+ influx",
                    "Brief early repolarization"
                ],
                "ar": [
                    "هضبة بسبب دخول الكالسيوم",
                    "عودة استقطاب سريعة بسبب خروج البوتاسيوم",
                    "جهد غشاء وقت الراحة حوالي -90 مم فولت",
                    "زوال استقطاب سريع بسبب دخول الصوديوم",
                    "عودة استقطاب مبكرة قصيرة"
                ]
            },
            "answer": "1-D, 2-E, 3-A, 4-B, 5-C"
        },
        {
            "title": {
                "en": "Currents",
                "ar": "التيارات الأيونية"
            },
            "colA": {
                "en": [
                    "Fast Na+ influx",
                    "Ca2+ influx",
                    "K+ efflux",
                    "Slow Na+ influx"
                ],
                "ar": [
                    "دخول صوديوم سريع",
                    "دخول الكالسيوم",
                    "خروج البوتاسيوم",
                    "دخول صوديوم بطيء"
                ]
            },
            "colB": {
                "en": [
                    "Repolarization",
                    "Depolarization of ventricular muscle and Purkinje fibers",
                    "Plateau phase; also the upstroke in the SA and AV nodes",
                    "Pacemaker potential (slow spontaneous depolarization)"
                ],
                "ar": [
                    "عودة الاستقطاب",
                    "زوال استقطاب عضلة البطين وألياف بركنجي",
                    "طور الهضبة؛ وأيضاً الصعود في العقدتين الجيبية والأذينية البطينية",
                    "جهد ناظم الخطو (زوال استقطاب تلقائي بطيء)"
                ]
            },
            "answer": "1-B, 2-C, 3-A, 4-D"
        },
        {
            "title": {
                "en": "Receptors and their nerves",
                "ar": "المستقبلات وأعصابها"
            },
            "colA": {
                "en": [
                    "Baroreceptors",
                    "Carotid sinus afferent fibers",
                    "Aortic arch afferent fibers",
                    "Chemoreceptors"
                ],
                "ar": [
                    "مستقبلات الضغط",
                    "الألياف الواردة من الجيب السباتي",
                    "الألياف الواردة من القوس الأورطي",
                    "المستقبلات الكيميائية"
                ]
            },
            "colB": {
                "en": [
                    "Travel in the glossopharyngeal nerve",
                    "Sense low O2, high CO2, and low pH",
                    "Travel in the vagus nerve",
                    "Sense arterial pressure by wall stretch"
                ],
                "ar": [
                    "تسير في العصب البلعومي اللساني",
                    "تحس بنقص الأكسجين وارتفاع CO2 وانخفاض الأس الهيدروجيني",
                    "تسير في العصب المبهم",
                    "تحس بالضغط الشرياني عن طريق شد الجدار"
                ]
            },
            "answer": "1-D, 2-A, 3-C, 4-B"
        },
        {
            "title": {
                "en": "Rise or fall in carotid sinus pressure (choices can be used more than once)",
                "ar": "ارتفاع أو انخفاض الضغط في الجيب السباتي (الاختيارات تتكرر)"
            },
            "colA": {
                "en": [
                    "Bradycardia",
                    "Increased sympathetic tone",
                    "Venoconstriction",
                    "Vasodilation",
                    "Increased contractility",
                    "Increased vagal tone",
                    "Tachycardia",
                    "Decreased cardiac output"
                ],
                "ar": [
                    "بطء القلب",
                    "زيادة النغمة السمبثاوية",
                    "تضيق الأوردة",
                    "توسع الأوعية",
                    "زيادة الانقباضية",
                    "زيادة نغمة المبهم",
                    "تسارع القلب",
                    "نقص النتاج القلبي"
                ]
            },
            "colB": {
                "en": [
                    "Rise in carotid sinus pressure",
                    "Fall in carotid sinus pressure"
                ],
                "ar": [
                    "ارتفاع الضغط في الجيب السباتي",
                    "انخفاض الضغط في الجيب السباتي"
                ]
            },
            "answer": "1-A, 2-B, 3-B, 4-A, 5-B, 6-A, 7-B, 8-A"
        },
        {
            "title": {
                "en": "Definitions",
                "ar": "التعريفات"
            },
            "colA": {
                "en": [
                    "Stroke volume",
                    "Cardiac output",
                    "Absolute refractory period",
                    "Relative refractory period",
                    "Peripheral resistance"
                ],
                "ar": [
                    "حجم الضربة",
                    "النتاج القلبي",
                    "الفترة الحرارية المطلقة",
                    "الفترة الحرارية النسبية",
                    "المقاومة الطرفية"
                ]
            },
            "colB": {
                "en": [
                    "Only a stronger-than-normal stimulus can start an action potential",
                    "Heart rate multiplied by stroke volume",
                    "Mainly determined by the diameter of the arterioles",
                    "Volume of blood pumped by one ventricle per beat",
                    "No stimulus can start another action potential"
                ],
                "ar": [
                    "المؤثر الأقوى من العادي فقط هو الذي يبدأ جهد فعل",
                    "معدل ضربات القلب مضروباً في حجم الضربة",
                    "يتحدد أساساً بقطر الشرينات",
                    "حجم الدم الذي يضخه بطين واحد في ضربة",
                    "لا يمكن لأي مؤثر بدء جهد فعل آخر"
                ]
            },
            "answer": "1-D, 2-B, 3-E, 4-A, 5-C"
        },
        {
            "title": {
                "en": "Nerve supply of the heart",
                "ar": "التغذية العصبية للقلب"
            },
            "colA": {
                "en": [
                    "Right vagus",
                    "Left vagus",
                    "Sympathetic nerves",
                    "Parasympathetic (vagus) nerves"
                ],
                "ar": [
                    "المبهم الأيمن",
                    "المبهم الأيسر",
                    "الأعصاب السمبثاوية",
                    "الأعصاب الباراسمبثاوية (المبهم)"
                ]
            },
            "colB": {
                "en": [
                    "Mainly supplies the AV node",
                    "Increase heart rate, conduction speed, and contractility",
                    "Mainly supplies the SA node",
                    "Slow heart rate and AV conduction; little effect on the ventricles"
                ],
                "ar": [
                    "يغذي أساساً العقدة الأذينية البطينية",
                    "تزيد معدل القلب وسرعة التوصيل والانقباضية",
                    "يغذي أساساً العقدة الجيبية الأذينية",
                    "تبطئ القلب والتوصيل الأذيني البطيني؛ وتأثيرها على البطينين ضعيف"
                ]
            },
            "answer": "1-C, 2-A, 3-B, 4-D"
        },
        {
            "title": {
                "en": "Blood vessels",
                "ar": "الأوعية الدموية"
            },
            "colA": {
                "en": [
                    "Aorta and large arteries",
                    "Arterioles",
                    "Capillaries",
                    "Veins"
                ],
                "ar": [
                    "الأورطي والشرايين الكبيرة",
                    "الشرينات",
                    "الشعيرات الدموية",
                    "الأوردة"
                ]
            },
            "colB": {
                "en": [
                    "Site of exchange between blood and tissues",
                    "Main site of resistance to blood flow",
                    "Hold most of the blood volume (capacitance vessels)",
                    "Elastic vessels that smooth out pressure during the cardiac cycle"
                ],
                "ar": [
                    "مكان التبادل بين الدم والأنسجة",
                    "المكان الرئيسي لمقاومة سريان الدم",
                    "تحتوي معظم حجم الدم (أوعية السعة)",
                    "أوعية مرنة تلطف الضغط أثناء الدورة القلبية"
                ]
            },
            "answer": "1-D, 2-B, 3-A, 4-C"
        },
        {
            "title": {
                "en": "Factors affecting heart rate (choices can be used more than once)",
                "ar": "العوامل المؤثرة على معدل النبض (الاختيارات تتكرر)"
            },
            "colA": {
                "en": [
                    "Fever",
                    "Vagal stimulation",
                    "Hypothyroidism",
                    "Adrenaline",
                    "Rise in carotid sinus pressure",
                    "Increased venous return",
                    "Hyperthyroidism",
                    "Acetylcholine"
                ],
                "ar": [
                    "الحمى",
                    "تحفيز المبهم",
                    "قصور الغدة الدرقية",
                    "الأدرينالين",
                    "ارتفاع الضغط في الجيب السباتي",
                    "زيادة الراجع الوريدي",
                    "فرط نشاط الغدة الدرقية",
                    "الأسيتيل كولين"
                ]
            },
            "colB": {
                "en": [
                    "Increases heart rate",
                    "Decreases heart rate"
                ],
                "ar": [
                    "يزيد معدل ضربات القلب",
                    "يقلل معدل ضربات القلب"
                ]
            },
            "answer": "1-A, 2-B, 3-B, 4-A, 5-B, 6-A, 7-A, 8-B"
        }
    ];
})();
