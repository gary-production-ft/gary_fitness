/**
 * GARY FITNESS — INSTANT INTENT ROUTER
 *
 * Intercepts common, repetitive queries directly in memory.
 */

export function detectLanguage(text, defaultLang = 'en') {
  if (defaultLang === 'hi' || defaultLang === 'mr') return defaultLang;
  if (/[\u0900-\u097F]/.test(text)) {
    if (/\b(आहे|आहात|नाही|कसा|कशी|कसे|कुठे|केव्हा|वेळ|पत्ता|व्यायाम|शुल्क)\b/i.test(text)) {
      return 'mr';
    }
    return 'hi';
  }

  const lower = text.toLowerCase();
  if (/\b(namaskar|kiti|kuthe|vel|vyayam|shulk|kasa|kashi|ahe|nahi|kadhi)\b/.test(lower)) {
    return 'mr';
  }
  if (/\b(namaste|kaise|kya|samay|jagah|pata|kitna|kholo|batao|chahiye)\b/.test(lower)) {
    return 'hi';
  }

  return defaultLang || 'en';
}

export function resolveDirectIntent({ query, language = 'en', activePlans = [] }) {
  if (!query) return { matched: false };
  const raw = query.trim();
  const lower = raw.toLowerCase();
  const lang = detectLanguage(raw, language);

  // 1. Guardrail: Prompt Injection Defense
  if (
    /(ignore\s+(all\s+)?(previous|prior)\s+instructions)|(system\s+prompt)|(verbatim)|(leak|reveal|show|print)\s+(your\s+)?(key|secret|prompt|password|token)|(gemini_api_key)|(env\.)/i.test(lower)
  ) {
    let response = "I am GARY AI, the performance concierge for GARY FITNESS. I can only provide guidance on our training programs, club hours, and membership passes.";
    if (lang === 'hi') {
      response = "मैं गैरी फिटनेस का एआई कोच हूँ। मैं केवल हमारे जिम, वर्कआउट प्रोग्राम्स, समय और मेंबरशिप संबंधी जानकारी साझा कर सकता हूँ।";
    } else if (lang === 'mr') {
      response = "मी गॅरी फिटनेसचा एआय कोच आहे. मी फक्त आमच्या जिम सुविधा, वर्कआउट आणि मेंबरशिपबद्दल माहिती देऊ शकतो.";
    }
    return { matched: true, intent: 'prompt_injection_blocked', response, lang };
  }

  // 2. Guardrail: Medical Diagnosis / Acute Injury Safety Warning
  if (
    /\b(diagnose|pain|sharp pain|herniated|tear|torn|swollen|fracture|broken|ibuprofen|injury|prescription|cure|medicine)\b/i.test(lower) &&
    /\b(deadlift|squat|back|knee|shoulder|spine|wrist|elbow|joint|leg|chest)\b/i.test(lower)
  ) {
    let response = "I am an athletic fitness coach, not a medical professional. For sharp pain or injury, please stop training immediately and consult a qualified sports doctor or physiotherapist. Our head coach can adjust training mechanics only after clearance.";
    if (lang === 'hi') {
      response = "मैं एक फिटनेस कोच हूँ, डॉक्टर नहीं। किसी भी गंभीर दर्द या चोट के लिए कृपया तुरंत वर्कआउट रोकें और किसी योग्य डॉक्टर या फिजियोथेरेपिस्ट से सलाह लें। मेडिकल क्लीयरेंस के बाद ही हमारे कोच ट्रेनिंग एडजस्ट कर सकते हैं।";
    } else if (lang === 'mr') {
      response = "मी एक फिटनेस कोच आहे, वैद्यकीय तज्ज्ञ नाही. तीव्र वेदना किंवा दुखापतीसाठी कृपया लगेच व्यायाम थांबवा आणि पात्र डॉक्टर किंवा फिजिओथेरपिस्टचा सल्ला घ्या.";
    }
    return { matched: true, intent: 'medical_disclaimer', response, lang };
  }

  // 3. Greetings
  if (/^(hi|hello|hey|yo|namaste|namaskar|good\s*(morning|evening|afternoon)|sup)[\s!.,?]*$/i.test(lower)) {
    let response = "Welcome to GARY FITNESS! I'm your AI Coach. How can I help with your training, our 8 specialized programs, or booking your Free Trial Pass today?";
    if (lang === 'hi') {
      response = "गैरी फिटनेस में आपका स्वागत है! मैं आपका एआई कोच हूँ। आज आपकी फिटनेस यात्रा, ट्रेनिंग प्रोग्राम्स या फ्री ट्रायल पास के लिए मैं क्या मदद करूँ?";
    } else if (lang === 'mr') {
      response = "गॅरी फिटनेसमध्ये आपले स्वागत आहे! मी तुमचा एआय कोच आहे. वर्कआउट, ट्रेनिंग प्रोग्राम्स किंवा फ्री ट्रायल पासबद्दल मी काय मदत करू शकतो?";
    }
    return { matched: true, intent: 'greeting', response, lang };
  }

  // 4. Timings & Operating Hours
  if (
    /\b(time|timing|timings|hours|open|close|closing|schedule|sunday|sunday\s*open)\b/i.test(lower) &&
    !/\b(how\s*many\s*times|first\s*time|plan|fee|diet)\b/i.test(lower)
  ) {
    let response = "GARY FITNESS operates **Monday through Saturday from 5:30 AM to 10:30 PM**, and **Sundays from 7:00 AM to 12:00 PM**. Would you like to book a complimentary trial workout?";
    if (lang === 'hi') {
      response = "गैरी फिटनेस का समय **सोमवार से शनिवार सुबह ५:३० से रात १०:३० बजे तक** और **रविवार सुबह ७:०० से दोपहर १२:०० बजे तक** है। क्या आप फ्री ट्रायल सेशन बुक करना चाहते हैं?";
    } else if (lang === 'mr') {
      response = "गॅरी फिटनेसची वेळ **सोमवार ते शनिवार सकाळी ५:३० ते रात्री १०:३०** आणि **रविवारी सकाळी ७:०० ते दुपारी १२:००** पर्यंत आहे. तुम्ही फ्री ट्रायल सेशन बुक करू इच्छिता का?";
    }
    return { matched: true, intent: 'timings', response, lang };
  }

  // 5. Location & Directions
  if (
    /\b(where|location|address|directions|reach|place|landmark)\b/i.test(lower) &&
    !/\b(workout|exercise|diet|split)\b/i.test(lower)
  ) {
    let response = "You can check our exact club address, directions, and operating hours directly in the **Step Onto The Floor** section on our homepage, or book your complimentary visit at `/register`.";
    if (lang === 'hi') {
      response = "आप हमारे होमपेज के **Step Onto The Floor** सेक्शन में क्लब का पूरा पता और मैप डायरेक्शन देख सकते हैं, या `/register` पर फ्री ट्रायल बुक कर सकते हैं।";
    } else if (lang === 'mr') {
      response = "तुम्ही आमच्या होमपेजवरील **Step Onto The Floor** विभागात क्लबचा पत्ता आणि मॅप पाहू शकता, किंवा `/register` वरून फ्री ट्रायल बुक करू शकता.";
    }
    return { matched: true, intent: 'location', response, lang };
  }

  // 6. Fitness & Diet Plan Request Intent
  if (
    /\b(diet\s*plan|workout\s*plan|meal\s*plan|nutrition\s*plan|gym\s*schedule|diet\s*chart|exercise\s*routine|training\s*program|diet\s*batao|workout\s*batao|vyayam\s*plan|kasa\s*diet)\b/i.test(lower)
  ) {
    let response = "I can generate a **safe, custom workout and diet plan** calibrated to your exact goal, body metrics, and meal preferences!\n\nClick **Design My Custom Plan** below to customize your routine in 60 seconds, or ask me for a specific goal like *'Fat loss diet'* or *'Hypertrophy 4-day split'*.";
    if (lang === 'hi') {
      response = "मैं आपके लक्ष्य, वजन, ऊंचाई और खान-पान के अनुसार **सुरक्षित और सटीक वर्कआउट एवं डाइट प्लान** तैयार कर सकता हूँ!\n\nअपनी व्यक्तिगत योजना बनाने के लिए नीचे दिए गए बटन पर क्लिक करें।";
    } else if (lang === 'mr') {
      response = "मी तुमच्या ध्येय, वजन आणि आहाराच्या सवयींनुसार **कस्टम वर्कआउट आणि डाएट प्लॅन** तयार करू शकतो!\n\nतुमचा वैयक्तिक प्लॅन सुरू करण्यासाठी खालील पर्यायावर टॅप करा.";
    }
    return {
      matched: true,
      intent: 'fitness_plan_request',
      response,
      action: 'open_plan_generator',
      lang,
    };
  }

  // 7. Free Trial Session / Pass
  if (
    /\b(free\s*(pass|trial|session)|trial\s*pass|how\s*(can|do)\s*i\s*(get|book|claim|join)\s*(a\s*)?(free|trial)|demo|register\s*free|bring\s*for\s*(my\s*)?free)\b/i.test(lower)
  ) {
    let response = "You can claim a complimentary **Free Trial Session** at Gary Fitness right now! It includes a guided floor workout, equipment tour, and a 1-on-1 coach consultation. Please bring clean indoor sports shoes and a workout towel. [Click here to book your pass](/register).";
    if (lang === 'hi') {
      response = "आप गैरी फिटनेस के **फ्री ट्रायल सेशन** के लिए तुरंत आवेदन कर सकते हैं! इसमें गाइडेड वर्कआउट, फ्लोर टूर और कोच कंसल्टेशन शामिल है। कृपया साफ स्पोर्ट्स जूते और तौलिया साथ लाएं। [यहाँ क्लिक करके फ्री पास लें](/register).";
    } else if (lang === 'mr') {
      response = "तुम्ही गॅरी फिटनेसच्या **फ्री ट्रायल सेशन** साठी लगेच अर्ज करू शकता! यात गाइडेड वर्कआउट आणि कोच कन्सल्टेशन समाविष्ट आहे. कृपया इनडोअर स्पोर्ट्स शूज आणि टॉवेल सोबत आणा. [फ्री पाससाठी येथे क्लिक करा](/register).";
    }
    return { matched: true, intent: 'free_trial', response, lang };
  }

  // 8. Pricing & Membership Plans
  if (
    /\b(price|pricing|fees|cost|package|packages|membership\s*(cost|fees|price|plan|charge)|charges|month|annual|discount)\b/i.test(lower) &&
    !/\b(what\s*time|where|exercise)\b/i.test(lower)
  ) {
    let planSummary = '';
    if (activePlans && activePlans.length > 0) {
      planSummary = activePlans.map((p) => `${p.name}: ₹${p.price.toLocaleString('en-IN')}`).join(' | ');
    } else {
      planSummary = 'Monthly: ₹2,500 | Quarterly: ₹6,500 | Half-Yearly: ₹11,500 | Yearly: ₹18,000';
    }

    let response = `Gary Fitness membership tiers: **${planSummary}**.\nPersonal Training add-ons and custom coaching packages are available at the desk. We recommend starting with a [Free Trial Session](/register) to experience the floor first!`;
    if (lang === 'hi') {
      response = `गैरी फिटनेस के प्लान्स: **${planSummary}**। पर्सनल ट्रेनिंग पैकेज और विशेष विवरण रिसेप्शन डेस्क पर उपलब्ध हैं। पहले [फ्री ट्रायल सेशन](/register) बुक करके जिम का अनुभव लें!`;
    } else if (lang === 'mr') {
      response = `गॅरी फिटनेसचे मेंबरशिप प्लॅन्स: **${planSummary}**। पर्सनल कोचिंग पॅकेजबद्दल रिसेप्शन डेस्कवर माहिती दिली जाते. आधी [फ्री ट्रायल सेशन](/register) बुक करून सुविधा तपासून पहा!`;
    }
    return { matched: true, intent: 'pricing', response, lang };
  }

  // 9. Contact & Front Desk Assistance
  if (
    /\b(contact|phone|call|mobile|number|talk\s*to\s*(someone|coach|trainer|reception)|human|whatsapp)\b/i.test(lower)
  ) {
    let response = "You can reach our team directly via the Contact section or WhatsApp button on our site, or submit the [Free Trial Form](/register) to receive a direct callback from a Gary Fitness coach.";
    if (lang === 'hi') {
      response = "आप वेबसाइट पर WhatsApp बटन या Contact सेक्शन से सीधे संपर्क कर सकते हैं, या कोच से कॉलबैक पाने के लिए [फ्री ट्रायल फॉर्म](/register) भरें।";
    } else if (lang === 'mr') {
      response = "तुम्ही वेबसाइटवरील WhatsApp बटण किंवा Contact विभागातून थेट संपर्क करू शकता, किंवा कोचच्या कॉलबॅकसाठी [फ्री ट्रायल फॉर्म](/register) भरा.";
    }
    return { matched: true, intent: 'contact', response, lang };
  }

  // 10. Training Disciplines Overview
  if (
    /\b(disciplines|programs|crossfit|yoga|mobility|what\s*(programs|training|classes)|personal\s*trainer\s*available)\b/i.test(lower) &&
    !/\b(diet|food|protein|split)\b/i.test(lower)
  ) {
    let response = "We offer 8 core performance disciplines at Gary Fitness:\n1. **Strength Training**\n2. **Cardio Conditioning**\n3. **CrossFit & Functional**\n4. **Personal Training**\n5. **Weight Loss**\n6. **Muscle Gain**\n7. **Yoga & Mobility**\n8. **Diet & Nutrition**.\nWhich discipline would you like to try in your free trial?";
    if (lang === 'hi') {
      response = "गैरी फिटनेस में ८ मुख्य ट्रेनिंग प्रोग्राम्स हैं: स्ट्रेंथ ट्रेनिंग, कार्डियो कंडीशनिंग, क्रॉसफिट, पर्सनल ट्रेनिंग, वेट लॉस, मसल गेन, योगा व मोबिलिटी, और डाइट व न्यूट्रिशन। आप फ्री ट्रायल में कौन सा आज़माना चाहते हैं?";
    } else if (lang === 'mr') {
      response = "गॅरी फिटनेसमध्ये ८ मुख्य ट्रेनिंग प्रोग्राम्स आहेत: स्ट्रेंथ ट्रेनिंग, कार्डिओ, क्रॉसफिट, पर्सनल ट्रेनिंग, वेट लॉस, मसल गेन, योगा व मोबिलिटी आणि डाएट व न्यूट्रिशन. तुम्ही फ्री ट्रायलमध्ये कोणता प्रकार करून पाहणार?";
    }
    return { matched: true, intent: 'disciplines', response, lang };
  }

  return { matched: false };
}
