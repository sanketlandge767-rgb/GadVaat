
from flask import Flask, render_template, abort

app = Flask(__name__)


# ==========================================
# MULTILINGUAL CONTENT HELPER
# ==========================================

def multilingual(en, mr, hi):
    return {
        "en": en,
        "mr": mr,
        "hi": hi
    }


# ==========================================
# FORT DATABASE
# ==========================================

forts = {

    # ======================================
    # SINHAGAD FORT
    # ======================================

    "Sinhagad": {

        "name": multilingual(
            "Sinhagad Fort",
            "सिंहगड किल्ला",
            "सिंहगढ़ किला"
        ),

        "location": multilingual(
            "Donaje Village, Haveli, Pune, Maharashtra",
            "डोणजे गाव, हवेली, पुणे, महाराष्ट्र",
            "डोणजे गाँव, हवेली, पुणे, महाराष्ट्र"
        ),

        "height": multilingual(
            "Approximately 1,312 metres",
            "सुमारे १,३१२ मीटर",
            "लगभग १,३१२ मीटर"
        ),

        "base_village": multilingual(
            "Donaje",
            "डोणजे",
            "डोणजे"
        ),

        "history": [

            multilingual(
                "Sinhagad was formerly known as Kondhana. "
                "It is an important hill fort in the Sahyadri range "
                "and played a significant role in Maratha history.",

                "सिंहगड किल्ल्याचे पूर्वीचे नाव कोंढाणा होते. "
                "सह्याद्री पर्वतरांगेतील हा एक महत्त्वाचा डोंगरी किल्ला "
                "असून मराठ्यांच्या इतिहासात त्याचे विशेष स्थान आहे.",

                "सिंहगढ़ किले का पुराना नाम कोंढाणा था। "
                "सह्याद्री पर्वतमाला में स्थित यह एक महत्वपूर्ण पहाड़ी किला है "
                "और मराठा इतिहास में इसका विशेष स्थान है।"
            ),

            multilingual(
                "In 1670, Chhatrapati Shivaji Maharaj planned to recapture "
                "Kondhana from Mughal control. Tanaji Malusare led the "
                "Maratha forces in the famous Battle of Sinhagad.",

                "इ.स. १६७० मध्ये छत्रपती शिवाजी महाराजांनी मुघलांच्या ताब्यातील "
                "कोंढाणा किल्ला पुन्हा जिंकण्याची योजना आखली. "
                "या प्रसिद्ध सिंहगडाच्या लढाईत तानाजी मालुसरे यांनी "
                "मराठा सैन्याचे नेतृत्व केले.",

                "1670 में छत्रपति शिवाजी महाराज ने मुगलों के कब्जे से "
                "कोंढाणा किले को वापस जीतने की योजना बनाई। "
                "इस प्रसिद्ध सिंहगढ़ युद्ध में तानाजी मालुसरे ने "
                "मराठा सेना का नेतृत्व किया।"
            ),

            multilingual(
                "Tanaji Malusare lost his life during the battle. "
                "The victory came at a great sacrifice. The fort became "
                "known as Sinhagad, remembering the bravery of Tanaji.",

                "या लढाईत तानाजी मालुसरे यांना वीरमरण आले. "
                "मोठ्या त्यागानंतर हा विजय मिळाला. त्यांच्या शौर्याची "
                "आठवण म्हणून कोंढाणा किल्ला सिंहगड या नावाने ओळखला जाऊ लागला.",

                "इस युद्ध में तानाजी मालुसरे वीरगति को प्राप्त हुए। "
                "यह विजय एक बड़े बलिदान के बाद मिली। उनके साहस की याद में "
                "कोंढाणा किले को सिंहगढ़ कहा जाने लगा।"
            )

        ],

        "spots": [

            {
                "name": multilingual(
                    "Pune Darwaza",
                    "पुणे दरवाजा",
                    "पुणे दरवाजा"
                ),
                "description": multilingual(
                    "One of the main historic entrances of the fort, "
                    "facing the Pune side.",
                    "किल्ल्याच्या प्रमुख ऐतिहासिक प्रवेशद्वारांपैकी एक. "
                    "हे प्रवेशद्वार पुण्याच्या दिशेला आहे.",
                    "किले के प्रमुख ऐतिहासिक प्रवेशद्वारों में से एक, "
                    "जो पुणे की दिशा में स्थित है।"
                )
            },

            {
                "name": multilingual(
                    "Kalyan Darwaza",
                    "कल्याण दरवाजा",
                    "कल्याण दरवाजा"
                ),
                "description": multilingual(
                    "An important historic gateway on the Konkan-facing side.",
                    "कोकणाच्या दिशेला असलेले एक महत्त्वाचे ऐतिहासिक प्रवेशद्वार.",
                    "कोंकण की दिशा में स्थित एक महत्वपूर्ण ऐतिहासिक प्रवेशद्वार।"
                )
            },

            {
                "name": multilingual(
                    "Tanaji Malusare Memorial",
                    "तानाजी मालुसरे स्मारक",
                    "तानाजी मालुसरे स्मारक"
                ),
                "description": multilingual(
                    "A memorial remembering the bravery and sacrifice "
                    "of Tanaji Malusare.",
                    "तानाजी मालुसरे यांच्या शौर्याची आणि बलिदानाची आठवण "
                    "करून देणारे स्मारक.",
                    "तानाजी मालुसरे के साहस और बलिदान की याद दिलाने वाला स्मारक।"
                )
            },

            {
                "name": multilingual(
                    "Kaundinyeshwar Temple",
                    "कौंडिण्येश्वर मंदिर",
                    "कौंडिण्येश्वर मंदिर"
                ),
                "description": multilingual(
                    "A historic religious site inside the fort.",
                    "किल्ल्याच्या परिसरातील एक ऐतिहासिक धार्मिक स्थळ.",
                    "किले के परिसर में स्थित एक ऐतिहासिक धार्मिक स्थल।"
                )
            },

            {
                "name": multilingual(
                    "Watchtowers and Bastions",
                    "बुरुज आणि पहारे बुरुज",
                    "बुर्ज और निगरानी स्थल"
                ),
                "description": multilingual(
                    "Defensive structures that show the fort's military importance.",
                    "किल्ल्याचे लष्करी महत्त्व दर्शवणाऱ्या संरक्षणात्मक रचना.",
                    "किले के सैन्य महत्व को दर्शाने वाली रक्षात्मक संरचनाएँ।"
                )
            },

            {
                "name": multilingual(
                    "Underground Water Reservoirs",
                    "भूमिगत पाण्याचे टाके",
                    "भूमिगत जलाशय"
                ),
                "description": multilingual(
                    "Historic water storage structures used by people living on the fort.",
                    "किल्ल्यावर राहणाऱ्या लोकांसाठी तयार केलेली ऐतिहासिक पाणी साठवण व्यवस्था.",
                    "किले पर रहने वाले लोगों के लिए बनाई गई ऐतिहासिक जल भंडारण व्यवस्था।"
                )
            },

            {
                "name": multilingual(
                    "Rajaram Maharaj's Tomb",
                    "राजाराम महाराजांची समाधी",
                    "राजाराम महाराज की समाधि"
                ),
                "description": multilingual(
                    "A historic memorial associated with Rajaram Maharaj.",
                    "राजाराम महाराजांशी संबंधित ऐतिहासिक स्मारक.",
                    "राजाराम महाराज से जुड़ा ऐतिहासिक स्मारक।"
                )
            }

        ],

        "trek": {

            "route": multilingual(
                "Sinhagad Village Route",
                "सिंहगड गाव मार्ग",
                "सिंहगढ़ गाँव मार्ग"
            ),

            "distance": multilingual(
                "Approximately 2.7 km (one way)",
                "सुमारे २.७ किमी (एक बाजू)",
                "लगभग २.७ किमी (एक तरफ)"
            ),

            "duration": multilingual(
                "Approximately 1.5–2 hours",
                "सुमारे १.५ ते २ तास",
                "लगभग १.५ से २ घंटे"
            ),

            "difficulty": multilingual(
                "Moderate",
                "मध्यम",
                "मध्यम"
            ),

            "notes": multilingual(
                "A motorable road also reaches the fort. "
                "Trek timings depend on fitness, weather and trail conditions.",
                "किल्ल्यावर जाण्यासाठी वाहनमार्गही उपलब्ध आहे. "
                "ट्रेकचा वेळ शारीरिक क्षमता, हवामान आणि वाटेच्या स्थितीवर अवलंबून असतो.",
                "किले तक सड़क मार्ग भी उपलब्ध है। "
                "ट्रेक का समय फिटनेस, मौसम और रास्ते की स्थिति पर निर्भर करता है।"
            )
        },

        "best_time": multilingual(
            "October to February is generally comfortable. "
            "Monsoon visits require extra caution due to slippery paths.",
            "ऑक्टोबर ते फेब्रुवारी हा काळ साधारणपणे सोयीचा असतो. "
            "पावसाळ्यात निसरड्या वाटांमुळे विशेष काळजी घ्यावी.",
            "अक्टूबर से फरवरी का समय आमतौर पर आरामदायक होता है। "
            "मानसून में फिसलन भरे रास्तों के कारण अतिरिक्त सावधानी रखें।"
        )

    },


    # ======================================
    # RAJGAD FORT
    # ======================================

    "Rajgad": {

        "name": multilingual(
            "Rajgad Fort",
            "राजगड किल्ला",
            "राजगढ़ किला"
        ),

        "location": multilingual(
            "Velhe Region, Pune, Maharashtra",
            "वेल्हे परिसर, पुणे, महाराष्ट्र",
            "वेल्हे क्षेत्र, पुणे, महाराष्ट्र"
        ),

        "height": multilingual(
            "Approximately 1,376 metres",
            "सुमारे १,३७६ मीटर",
            "लगभग १,३७६ मीटर"
        ),

        "base_village": multilingual(
            "Gunjavane / Pali / Bhor",
            "गुंजवणे / पाली / भोर",
            "गुंजवणे / पाली / भोर"
        ),

        "history": [

            multilingual(
                "Rajgad was formerly known as Murumbdev. "
                "Chhatrapati Shivaji Maharaj developed it into an important "
                "stronghold of Swarajya.",

                "राजगडाचे पूर्वीचे नाव मुरुंबदेव होते. "
                "छत्रपती शिवाजी महाराजांनी त्याचा स्वराज्याच्या "
                "महत्त्वाच्या किल्ल्यांपैकी एक म्हणून विकास केला.",

                "राजगढ़ का पुराना नाम मुरुंबदेव था। "
                "छत्रपति शिवाजी महाराज ने इसे स्वराज्य के महत्वपूर्ण "
                "किलों में विकसित किया।"
            ),

            multilingual(
                "Rajgad served as the capital of the Maratha kingdom "
                "for approximately 26 years, before the capital shifted "
                "to Raigad in 1674.",

                "इ.स. १६७४ मध्ये राजधानी रायगडावर हलवण्यापूर्वी "
                "सुमारे २६ वर्षे राजगड स्वराज्याची राजधानी होता.",

                "1674 में राजधानी रायगढ़ स्थानांतरित होने से पहले "
                "लगभग 26 वर्षों तक राजगढ़ स्वराज्य की राजधानी रहा।"
            ),

            multilingual(
                "Rajgad witnessed several important events in Maratha history, "
                "including the birth of Rajaram Maharaj and the death of Saibai.",

                "राजगडाने मराठ्यांच्या इतिहासातील अनेक महत्त्वाच्या घटनांचा "
                "साक्षीदार म्हणून काळ पाहिला. राजाराम महाराजांचा जन्म "
                "आणि सईबाईंचे निधन या घटनांचा त्याच्याशी संबंध आहे.",

                "राजगढ़ मराठा इतिहास की कई महत्वपूर्ण घटनाओं का साक्षी रहा। "
                "राजाराम महाराज का जन्म और सईबाई का निधन "
                "इन घटनाओं का संबंध इस किले से है।"
            )

        ],

        "spots": [

            {
                "name": multilingual(
                    "Padmavati Machi",
                    "पद्मावती माची",
                    "पद्मावती माची"
                ),
                "description": multilingual(
                    "An important section of Rajgad containing historic remains "
                    "and the Padmavati Temple.",
                    "राजगडाचा महत्त्वाचा भाग. येथे ऐतिहासिक अवशेष "
                    "आणि पद्मावती मंदिर आहे.",
                    "राजगढ़ का महत्वपूर्ण हिस्सा। यहाँ ऐतिहासिक अवशेष "
                    "और पद्मावती मंदिर स्थित हैं।"
                )
            },

            {
                "name": multilingual(
                    "Padmavati Temple",
                    "पद्मावती मंदिर",
                    "पद्मावती मंदिर"
                ),
                "description": multilingual(
                    "A temple located on Padmavati Machi.",
                    "पद्मावती माचीवरील मंदिर.",
                    "पद्मावती माची पर स्थित मंदिर।"
                )
            },

            {
                "name": multilingual(
                    "Padmavati Lake",
                    "पद्मावती तलाव",
                    "पद्मावती झील"
                ),
                "description": multilingual(
                    "A historic water body on Padmavati Machi.",
                    "पद्मावती माचीवरील ऐतिहासिक तलाव.",
                    "पद्मावती माची पर स्थित ऐतिहासिक झील।"
                )
            },

            {
                "name": multilingual(
                    "Sanjivani Machi",
                    "संजीवनी माची",
                    "संजीवनी माची"
                ),
                "description": multilingual(
                    "Known for its impressive multi-layered defensive walls "
                    "and bastions.",
                    "बहुस्तरीय तटबंदी आणि बुरुजांसाठी प्रसिद्ध असलेली माची.",
                    "अपनी बहुस्तरीय रक्षात्मक दीवारों और बुर्जों के लिए प्रसिद्ध माची।"
                )
            },

            {
                "name": multilingual(
                    "Suvela Machi",
                    "सुवेळा माची",
                    "सुवेला माची"
                ),
                "description": multilingual(
                    "A scenic section of the fort with a narrow ridge "
                    "and natural rock formation called Nedhe.",
                    "अरुंद डोंगरधारेसाठी आणि नेढे या नैसर्गिक खडकाच्या रचनेसाठी प्रसिद्ध.",
                    "संकीर्ण पहाड़ी धार और नेढे नामक प्राकृतिक चट्टानी संरचना के लिए प्रसिद्ध।"
                )
            },

            {
                "name": multilingual(
                    "Nedhe (Elephant Hole)",
                    "नेढे",
                    "नेढे"
                ),
                "description": multilingual(
                    "A natural cavity formed in the rock on Suvela Machi.",
                    "सुवेळा माचीवरील खडकात तयार झालेली नैसर्गिक पोकळी.",
                    "सुवेला माची की चट्टान में बनी प्राकृतिक गुहा जैसी संरचना।"
                )
            },

            {
                "name": multilingual(
                    "Balekilla",
                    "बालेकिल्ला",
                    "बालेकिला"
                ),
                "description": multilingual(
                    "The highest fortified section of Rajgad, offering "
                    "wide views of the surrounding Sahyadri region.",
                    "राजगडाचा सर्वात उंच संरक्षित भाग. येथून सह्याद्री परिसराचे "
                    "विस्तृत दृश्य दिसते.",
                    "राजगढ़ का सबसे ऊँचा संरक्षित भाग। यहाँ से सह्याद्री क्षेत्र "
                    "का विस्तृत दृश्य दिखाई देता है।"
                )
            },

            {
                "name": multilingual(
                    "Saibai's Samadhi",
                    "सईबाईंची समाधी",
                    "सईबाई की समाधि"
                ),
                "description": multilingual(
                    "A memorial associated with Saibai, located near Padmavati Temple.",
                    "पद्मावती मंदिराजवळ असलेले सईबाईंशी संबंधित स्मारक.",
                    "पद्मावती मंदिर के पास स्थित सईबाई से जुड़ा स्मारक।"
                )
            },

            {
                "name": multilingual(
                    "Rameshwar Temple",
                    "रामेश्वर मंदिर",
                    "रामेश्वर मंदिर"
                ),
                "description": multilingual(
                    "A historic temple within the fort complex.",
                    "किल्ल्याच्या परिसरातील ऐतिहासिक मंदिर.",
                    "किले के परिसर में स्थित ऐतिहासिक मंदिर।"
                )
            },

            {
                "name": multilingual(
                    "Alu Darwaza",
                    "आळू दरवाजा",
                    "आलू दरवाजा"
                ),
                "description": multilingual(
                    "A historic gateway associated with the route towards Sanjivani Machi.",
                    "संजीवनी माचीकडे जाणाऱ्या मार्गाशी संबंधित ऐतिहासिक दरवाजा.",
                    "संजीवनी माची की ओर जाने वाले रास्ते से जुड़ा ऐतिहासिक दरवाजा।"
                )
            }

        ],

        "trek": {

            "route": multilingual(
                "Gunjavane / Pali / Bhor Routes",
                "गुंजवणे / पाली / भोर मार्ग",
                "गुंजवणे / पाली / भोर मार्ग"
            ),

            "distance": multilingual(
                "Depends on the selected route",
                "निवडलेल्या मार्गानुसार अंतर बदलते",
                "चुने गए रास्ते के अनुसार दूरी बदलती है"
            ),

            "duration": multilingual(
                "Varies by route, fitness and conditions",
                "मार्ग, शारीरिक क्षमता आणि परिस्थितीनुसार बदलतो",
                "रास्ते, फिटनेस और परिस्थितियों के अनुसार बदलता है"
            ),

            "difficulty": multilingual(
                "Moderate to Difficult",
                "मध्यम ते कठीण",
                "मध्यम से कठिन"
            ),

            "notes": multilingual(
                "Rajgad has multiple approaches. Gunjavane, Pali and Bhor "
                "routes differ in terrain and difficulty. Check local conditions "
                "and use a verified route before starting.",
                "राजगडावर जाण्यासाठी अनेक मार्ग आहेत. गुंजवणे, पाली आणि भोर "
                "मार्गांची वाट आणि कठीणपणा वेगवेगळा आहे. ट्रेक सुरू करण्यापूर्वी "
                "स्थानिक परिस्थिती आणि मार्गाची खात्री करा.",
                "राजगढ़ तक पहुँचने के कई रास्ते हैं। गुंजवणे, पाली और भोर "
                "मार्गों की बनावट और कठिनाई अलग-अलग है। ट्रेक शुरू करने से पहले "
                "स्थानीय परिस्थितियों और रास्ते की पुष्टि करें।"
            )
        },

        "best_time": multilingual(
            "October to February is generally comfortable. "
            "Monsoon trekking needs extra caution.",
            "ऑक्टोबर ते फेब्रुवारी हा काळ साधारणपणे सोयीचा असतो. "
            "पावसाळ्यात विशेष काळजी आवश्यक आहे.",
            "अक्टूबर से फरवरी का समय आमतौर पर आरामदायक होता है। "
            "मानसून में विशेष सावधानी जरूरी है।"
        )

    },


    # ======================================
    # TORNA FORT
    # ======================================

    "Torna": {

        "name": multilingual(
            "Torna Fort",
            "तोरणा किल्ला",
            "तोरणा किला"
        ),

        "location": multilingual(
            "Velhe, Pune, Maharashtra",
            "वेल्हे, पुणे, महाराष्ट्र",
            "वेल्हे, पुणे, महाराष्ट्र"
        ),

        "height": multilingual(
            "Approximately 1,403 metres",
            "सुमारे १,४०३ मीटर",
            "लगभग १,४०३ मीटर"
        ),

        "base_village": multilingual(
            "Velhe",
            "वेल्हे",
            "वेल्हे"
        ),

        "history": [

            multilingual(
                "Torna Fort is also known as Prachandagad. "
                "It is an important hill fort in Pune district "
                "and stands among the significant forts of the Sahyadris.",

                "तोरणा किल्ला प्रचंडगड या नावानेही ओळखला जातो. "
                "पुणे जिल्ह्यातील हा एक महत्त्वाचा डोंगरी किल्ला असून "
                "सह्याद्रीतील महत्त्वाच्या किल्ल्यांमध्ये त्याची गणना होते.",

                "तोरणा किले को प्रचंडगढ़ के नाम से भी जाना जाता है। "
                "यह पुणे जिले का एक महत्वपूर्ण पहाड़ी किला है "
                "और सह्याद्री के प्रमुख किलों में गिना जाता है।"
            ),

            multilingual(
                "In 1646, Chhatrapati Shivaji Maharaj captured Torna. "
                "This early victory became an important milestone "
                "in the development of Swarajya.",

                "इ.स. १६४६ मध्ये छत्रपती शिवाजी महाराजांनी तोरणा किल्ला जिंकला. "
                "स्वराज्याच्या उभारणीतील हा एक महत्त्वाचा प्रारंभिक टप्पा होता.",

                "1646 में छत्रपति शिवाजी महाराज ने तोरणा किले पर विजय प्राप्त की। "
                "यह स्वराज्य की स्थापना की दिशा में एक महत्वपूर्ण शुरुआती कदम था।"
            ),

            multilingual(
                "The fort later witnessed changes in control during the "
                "Maratha-Mughal period. Its massive fortifications and "
                "strategic location made it an important stronghold.",

                "पुढील काळात मराठा-मुघल संघर्षाच्या काळात किल्ल्याच्या सत्तेत "
                "बदल झाले. त्याची विशाल तटबंदी आणि मोक्याचे स्थान "
                "यामुळे त्याला विशेष लष्करी महत्त्व प्राप्त झाले.",

                "बाद के समय में मराठा-मुगल संघर्ष के दौरान किले का नियंत्रण "
                "बदलता रहा। इसकी विशाल किलेबंदी और रणनीतिक स्थिति ने "
                "इसे महत्वपूर्ण सैन्य गढ़ बनाया।"
            )

        ],

        "spots": [

            {
                "name": multilingual(
                    "Bini Darwaza",
                    "बिनी दरवाजा",
                    "बिनी दरवाजा"
                ),
                "description": multilingual(
                    "An important historic entrance to the fort.",
                    "किल्ल्याचे एक महत्त्वाचे ऐतिहासिक प्रवेशद्वार.",
                    "किले का एक महत्वपूर्ण ऐतिहासिक प्रवेशद्वार।"
                )
            },

            {
                "name": multilingual(
                    "Kothi Darwaza",
                    "कोठी दरवाजा",
                    "कोठी दरवाजा"
                ),
                "description": multilingual(
                    "Another historic gateway within the fort's defensive layout.",
                    "किल्ल्याच्या संरक्षणात्मक रचनेतील आणखी एक ऐतिहासिक दरवाजा.",
                    "किले की रक्षात्मक संरचना में स्थित एक अन्य ऐतिहासिक दरवाजा।"
                )
            },

            {
                "name": multilingual(
                    "Zunjar Machi",
                    "झुंजार माची",
                    "झुंजार माची"
                ),
                "description": multilingual(
                    "A dramatic defensive spur with steep edges and expansive views.",
                    "उंच कडे आणि विस्तृत दृश्यांसाठी प्रसिद्ध असलेली संरक्षणात्मक माची.",
                    "ऊँची चट्टानों और विस्तृत दृश्यों वाली रक्षात्मक माची।"
                )
            },

            {
                "name": multilingual(
                    "Budhla Machi",
                    "बुधला माची",
                    "बुधला माची"
                ),
                "description": multilingual(
                    "A distinctive natural and defensive feature of Torna Fort.",
                    "तोरणा किल्ल्याचे वैशिष्ट्यपूर्ण नैसर्गिक आणि संरक्षणात्मक ठिकाण.",
                    "तोरणा किले की विशिष्ट प्राकृतिक और रक्षात्मक संरचना।"
                )
            },

            {
                "name": multilingual(
                    "Menghai Devi Temple",
                    "मेंगाई देवी मंदिर",
                    "मेंगाई देवी मंदिर"
                ),
                "description": multilingual(
                    "A temple on the fort where visitors often pause during their visit.",
                    "किल्ल्यावरील मंदिर, जिथे पर्यटक भेटीदरम्यान थांबतात.",
                    "किले पर स्थित मंदिर, जहाँ पर्यटक अपनी यात्रा के दौरान रुकते हैं।"
                )
            },

            {
                "name": multilingual(
                    "Kacheri",
                    "कचेरी",
                    "कचेरी"
                ),
                "description": multilingual(
                    "A historic structure and water-storage area mentioned in fort descriptions.",
                    "किल्ल्याच्या वर्णनांमध्ये उल्लेखलेली ऐतिहासिक वास्तू आणि पाणी साठवण व्यवस्था.",
                    "किले के विवरण में उल्लिखित ऐतिहासिक संरचना और जल भंडारण क्षेत्र।"
                )
            },

            {
                "name": multilingual(
                    "Toranjai Lake",
                    "तोरणजाई तलाव",
                    "तोरणजाई झील"
                ),
                "description": multilingual(
                    "A water body on the fort.",
                    "किल्ल्यावरील पाण्याचा साठा.",
                    "किले पर स्थित जलाशय।"
                )
            },

            {
                "name": multilingual(
                    "Historic Ramparts and Bastions",
                    "ऐतिहासिक तटबंदी आणि बुरुज",
                    "ऐतिहासिक किलेबंदी और बुर्ज"
                ),
                "description": multilingual(
                    "Explore the fort's defensive walls and stone structures.",
                    "किल्ल्याची संरक्षणात्मक तटबंदी आणि दगडी रचना पाहा.",
                    "किले की रक्षात्मक दीवारों और पत्थर की संरचनाओं को देखें।"
                )
            }

        ],

        "trek": {

            "route": multilingual(
                "Velhe Village Route",
                "वेल्हे गाव मार्ग",
                "वेल्हे गाँव मार्ग"
            ),

            "distance": multilingual(
                "Route distance should be verified before publishing",
                "मार्गाचे अंतर प्रकाशित करण्यापूर्वी तपासणे आवश्यक आहे",
                "रास्ते की दूरी प्रकाशित करने से पहले सत्यापित करना जरूरी है"
            ),

            "duration": multilingual(
                "Approximately 3–4 hours uphill (published estimate)",
                "चढाईसाठी सुमारे ३ ते ४ तास (प्रकाशित अंदाज)",
                "चढ़ाई के लिए लगभग ३ से ४ घंटे (प्रकाशित अनुमान)"
            ),

            "difficulty": multilingual(
                "Difficult",
                "कठीण",
                "कठिन"
            ),

            "notes": multilingual(
                "The trail includes steep sections, rocky terrain and narrow ridges. "
                "Avoid risky edges and check weather and local trail conditions.",
                "या वाटेवर तीव्र चढ, दगडी भाग आणि अरुंद डोंगरधारा आहेत. "
                "धोकादायक कड्यांपासून दूर राहा आणि हवामान व स्थानिक परिस्थिती तपासा.",
                "इस रास्ते में खड़ी चढ़ाई, पथरीले हिस्से और संकरी पहाड़ी धारें हैं। "
                "खतरनाक किनारों से दूर रहें और मौसम तथा स्थानीय रास्तों की स्थिति जाँचें।"
            )
        },

        "best_time": multilingual(
            "October to February is generally comfortable. "
            "Monsoon views are beautiful, but slippery trails require caution.",
            "ऑक्टोबर ते फेब्रुवारी हा काळ साधारणपणे सोयीचा असतो. "
            "पावसाळ्यात निसर्ग सुंदर दिसतो, पण निसरड्या वाटांवर काळजी घ्यावी.",
            "अक्टूबर से फरवरी का समय आमतौर पर आरामदायक होता है। "
            "मानसून में दृश्य सुंदर होते हैं, लेकिन फिसलन भरे रास्तों पर सावधानी रखें।"
        )

    }

}


# ==========================================
# ADVANCED TREKKING DETAILS
# ==========================================

advanced_trek_details = {

    "Sinhagad": {
        "start_point": multilingual(
            "Atkarwadi / Sinhagad trail starting area (confirm locally)",
            "अटकर्वाडी / सिंहगड ट्रेकचा प्रारंभ परिसर (स्थानिक पातळीवर खात्री करा)",
            "अटकरवाड़ी / सिंहगढ़ ट्रेक प्रारंभ क्षेत्र (स्थानीय पुष्टि करें)"
        ),
        "checkpoints": [
            multilingual("Trail entrance", "ट्रेकचा प्रवेशमार्ग", "ट्रेक प्रवेश मार्ग"),
            multilingual("Midway uphill section", "मधला चढाचा टप्पा", "बीच का चढ़ाई वाला हिस्सा"),
            multilingual("Pune Darwaza area", "पुणे दरवाजा परिसर", "पुणे दरवाजा क्षेत्र")
        ],
        "distance": multilingual(
            "Approx. 2.7 km one way (verify trail)",
            "सुमारे २.७ किमी एक बाजू (मार्ग तपासा)",
            "लगभग २.७ किमी एक तरफ (रास्ता जाँचें)"
        ),
        "duration": multilingual(
            "Approx. 1.5–2 hours uphill; varies by conditions",
            "चढाईसाठी अंदाजे १.५–२ तास; परिस्थितीनुसार बदलू शकतो",
            "चढ़ाई में लगभग १.५–२ घंटे; परिस्थितियों के अनुसार बदल सकता है"
        ),
        "elevation_gain": multilingual(
            "To be verified using a trail GPS track",
            "ट्रेक GPS मार्गाद्वारे तपासणे बाकी",
            "ट्रेक GPS मार्ग से सत्यापन बाकी"
        ),
        "difficulty": multilingual("Moderate", "मध्यम", "मध्यम"),
        "instructions": [
            multilingual(
                "Start early and follow the marked trekking path.",
                "लवकर सुरुवात करा आणि चिन्हांकित ट्रेक मार्गाचा वापर करा.",
                "जल्दी शुरुआत करें और चिह्नित ट्रेक मार्ग का पालन करें।"
            ),
            multilingual(
                "Take breaks and carry enough drinking water.",
                "मधूनमधून विश्रांती घ्या आणि पुरेसे पाणी सोबत ठेवा.",
                "बीच-बीच में आराम करें और पर्याप्त पानी साथ रखें।"
            ),
            multilingual(
                "Avoid slippery sections during heavy rain.",
                "मुसळधार पावसात निसरड्या भागांपासून दूर राहा.",
                "भारी बारिश में फिसलन वाले हिस्सों से बचें।"
            )
        ]
    },

    "Rajgad": {
        "start_point": multilingual(
            "Gunjavane village trailhead (selected route)",
            "गुंजवणे गाव ट्रेक प्रारंभ बिंदू (निवडलेला मार्ग)",
            "गुंजवणे गाँव ट्रेक प्रारंभ बिंदु (चुना हुआ रास्ता)"
        ),
        "checkpoints": [
            multilingual("Gunjavane village", "गुंजवणे गाव", "गुंजवणे गाँव"),
            multilingual("Initial uphill trail", "सुरुवातीचा चढाचा मार्ग", "शुरुआती चढ़ाई वाला रास्ता"),
            multilingual("Padmavati Machi", "पद्मावती माची", "पद्मावती माची"),
            multilingual("Balekilla (optional; steep section)", "बालेकिल्ला (ऐच्छिक; तीव्र चढ)", "बालेकिला (वैकल्पिक; खड़ी चढ़ाई)")
        ],
        "distance": multilingual(
            "Route distance to be verified for the selected trail",
            "निवडलेल्या मार्गाचे अंतर तपासणे बाकी",
            "चुने हुए रास्ते की दूरी सत्यापित करना बाकी"
        ),
        "duration": multilingual(
            "Varies by route and fitness; allow several hours",
            "मार्ग आणि क्षमतेनुसार वेळ बदलतो; काही तास राखून ठेवा",
            "रास्ते और फिटनेस के अनुसार समय बदलता है; कई घंटे रखें"
        ),
        "elevation_gain": multilingual(
            "To be verified using a trail GPS track",
            "ट्रेक GPS मार्गाद्वारे तपासणे बाकी",
            "ट्रेक GPS मार्ग से सत्यापन बाकी"
        ),
        "difficulty": multilingual(
            "Moderate to Difficult",
            "मध्यम ते कठीण",
            "मध्यम से कठिन"
        ),
        "instructions": [
            multilingual(
                "Confirm the Gunjavane route and current trail conditions before starting.",
                "सुरुवात करण्यापूर्वी गुंजवणे मार्ग आणि सध्याची वाट तपासा.",
                "शुरू करने से पहले गुंजवणे मार्ग और रास्ते की स्थिति जाँचें।"
            ),
            multilingual(
                "Carry sufficient water and food for the trek.",
                "ट्रेकसाठी पुरेसे पाणी आणि अन्न सोबत ठेवा.",
                "ट्रेक के लिए पर्याप्त पानी और भोजन साथ रखें।"
            ),
            multilingual(
                "Do not attempt steep sections in poor weather.",
                "खराब हवामानात तीव्र चढाचे टप्पे पार करण्याचा प्रयत्न करू नका.",
                "खराब मौसम में खड़ी चढ़ाई वाले हिस्सों पर न जाएँ।"
            )
        ]
    },

    "Torna": {
        "start_point": multilingual(
            "Velhe village trailhead",
            "वेल्हे गाव ट्रेक प्रारंभ बिंदू",
            "वेल्हे गाँव ट्रेक प्रारंभ बिंदु"
        ),
        "checkpoints": [
            multilingual("Velhe village", "वेल्हे गाव", "वेल्हे गाँव"),
            multilingual("Initial steep ascent", "सुरुवातीचा तीव्र चढ", "शुरुआती खड़ी चढ़ाई"),
            multilingual("Bini Darwaza", "बिनी दरवाजा", "बिनी दरवाजा"),
            multilingual("Menghai Devi Temple area", "मेंगाई देवी मंदिर परिसर", "मेंगाई देवी मंदिर क्षेत्र")
        ],
        "distance": multilingual(
            "To be verified using a GPS trail",
            "GPS ट्रेक मार्गाद्वारे अंतर तपासणे बाकी",
            "GPS ट्रेक मार्ग से दूरी सत्यापित करना बाकी"
        ),
        "duration": multilingual(
            "Approx. 3–4 hours uphill (estimate; verify locally)",
            "चढाईसाठी अंदाजे ३–४ तास (अंदाज; स्थानिक पातळीवर तपासा)",
            "चढ़ाई में लगभग ३–४ घंटे (अनुमान; स्थानीय पुष्टि करें)"
        ),
        "elevation_gain": multilingual(
            "To be verified using a trail GPS track",
            "ट्रेक GPS मार्गाद्वारे तपासणे बाकी",
            "ट्रेक GPS मार्ग से सत्यापन बाकी"
        ),
        "difficulty": multilingual("Difficult", "कठीण", "कठिन"),
        "instructions": [
            multilingual(
                "Begin early because the ascent can take several hours.",
                "चढाईसाठी काही तास लागू शकतात, त्यामुळे लवकर सुरुवात करा.",
                "चढ़ाई में कई घंटे लग सकते हैं, इसलिए जल्दी शुरुआत करें।"
            ),
            multilingual(
                "Wear proper trekking shoes and carry enough water.",
                "योग्य ट्रेकिंग शूज घाला आणि पुरेसे पाणी सोबत ठेवा.",
                "अच्छे ट्रेकिंग जूते पहनें और पर्याप्त पानी साथ रखें।"
            ),
            multilingual(
                "Stay away from exposed ridges and dangerous edges.",
                "उघड्या डोंगरधारा आणि धोकादायक कड्यांपासून दूर राहा.",
                "खुली पहाड़ी धारों और खतरनाक किनारों से दूर रहें।"
            )
        ]
    }
}

# Attach advanced details without changing existing fort data
for fort_name, details in advanced_trek_details.items():
    forts[fort_name]["advanced_trek"] = details


# ==========================================
# WEBSITE ROUTES
# ==========================================

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/fort/<fort_name>")
def fort_details(fort_name):

    fort = forts.get(fort_name)

    if fort is None:
        abort(404)

    return render_template("fort.html", fort=fort)


# ==========================================
# RUN APPLICATION
# ==========================================

if __name__ == "__main__":
    app.run(debug=True)
