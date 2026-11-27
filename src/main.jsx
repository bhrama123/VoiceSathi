import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const LANGUAGES = [
  { label: "English (India)", code: "en-IN", short: "EN" },
  { label: "ಕನ್ನಡ (Kannada)", code: "kn-IN", short: "KN" },
  { label: "हिन्दी (Hindi)", code: "hi-IN", short: "HI" },
  { label: "தமிழ் (Tamil)", code: "ta-IN", short: "TA" },
  { label: "తెలుగు (Telugu)", code: "te-IN", short: "TE" }
];

const copy = {
  "en-IN": {
    welcome: "Hello! I'm VoiceSathi. Tell me about your career goals, and I'll help you take the next step.",
    listening: "I'm listening. Speak naturally...",
    placeholder: "Type what you would like career help with...",
    send: "Ask VoiceSathi",
    mic: "Start speaking",
    stop: "Stop listening",
    intro: "Your career companion, powered by your voice.",
    guidance: "Career guidance",
    interview: "Mock interview",
    resume: "Resume tips",
    prompt: "Try asking",
    examples: ["How do I prepare for a software developer job?", "What skills should a fresher learn?", "How can I improve my resume?"],
    unclear: "I didn't catch that clearly. Please try again or type your question.",
    fallback: "Your browser may not support speech recognition. You can type your question below and still hear the response."
  },
  "kn-IN": {
    welcome: "ನಮಸ್ಕಾರ! ನಾನು VoiceSathi. ನಿಮ್ಮ ವೃತ್ತಿ ಗುರಿಗಳ ಬಗ್ಗೆ ಹೇಳಿ, ಮುಂದಿನ ಹಂತಕ್ಕೆ ಸಹಾಯ ಮಾಡುತ್ತೇನೆ.",
    listening: "ನಾನು ಕೇಳುತ್ತಿದ್ದೇನೆ. ಸಹಜವಾಗಿ ಮಾತನಾಡಿ...",
    placeholder: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಇಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ...",
    send: "VoiceSathi ಗೆ ಕೇಳಿ",
    mic: "ಮಾತನಾಡಲು ಪ್ರಾರಂಭಿಸಿ",
    stop: "ಕೇಳುವುದನ್ನು ನಿಲ್ಲಿಸಿ",
    intro: "ನಿಮ್ಮ ಧ್ವನಿಯ ಮೂಲಕ ವೃತ್ತಿ ಮಾರ್ಗದರ್ಶನ.",
    guidance: "ವೃತ್ತಿ ಮಾರ್ಗದರ್ಶನ",
    interview: "ಅಣಕು ಸಂದರ್ಶನ",
    resume: "ರೆಸ್ಯೂಮ್ ಸಲಹೆಗಳು",
    prompt: "ಇವುಗಳನ್ನು ಕೇಳಿ",
    examples: ["ಸಾಫ್ಟ್‌ವೇರ್ ಡೆವಲಪರ್ ಕೆಲಸಕ್ಕೆ ಹೇಗೆ ತಯಾರಾಗಬೇಕು?", "ಹೊಸಬರು ಯಾವ ಕೌಶಲ್ಯಗಳನ್ನು ಕಲಿಯಬೇಕು?", "ನನ್ನ ರೆಸ್ಯೂಮ್ ಅನ್ನು ಹೇಗೆ ಸುಧಾರಿಸಬಹುದು?"],
    unclear: "ನಿಮ್ಮ ಮಾತು ಸ್ಪಷ್ಟವಾಗಿ ಅರ್ಥವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ.",
    fallback: "ನಿಮ್ಮ ಬ್ರೌಸರ್ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆಯನ್ನು ಬೆಂಬಲಿಸದಿರಬಹುದು. ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಬಹುದು."
  },
  "hi-IN": {
    welcome: "नमस्ते! मैं VoiceSathi हूँ। अपने करियर के लक्ष्य बताइए, मैं आपकी मदद करूँगा।",
    listening: "मैं सुन रहा हूँ। आराम से बोलिए...",
    placeholder: "अपना सवाल यहाँ लिखें...",
    send: "VoiceSathi से पूछें",
    mic: "बोलना शुरू करें",
    stop: "सुनना बंद करें",
    intro: "आपकी आवाज़ से करियर मार्गदर्शन।",
    guidance: "करियर मार्गदर्शन",
    interview: "मॉक इंटरव्यू",
    resume: "रिज़्यूमे सुझाव",
    prompt: "यह पूछकर देखें",
    examples: ["सॉफ्टवेयर डेवलपर की नौकरी की तैयारी कैसे करूँ?", "फ्रेशर को कौन से कौशल सीखने चाहिए?", "मैं अपना रिज़्यूमे कैसे बेहतर बनाऊँ?"],
    unclear: "मैं ठीक से समझ नहीं पाया। फिर से बोलें या अपना सवाल लिखें।",
    fallback: "आपका ब्राउज़र वॉइस रिकग्निशन सपोर्ट नहीं कर सकता। आप सवाल टाइप कर सकते हैं।"
  },
  "ta-IN": {
    welcome: "வணக்கம்! நான் VoiceSathi. உங்கள் தொழில் இலக்குகளைச் சொல்லுங்கள்; அடுத்த படிக்கு உதவுகிறேன்.",
    listening: "நான் கேட்கிறேன். இயல்பாகப் பேசுங்கள்...",
    placeholder: "உங்கள் கேள்வியை இங்கே தட்டச்சு செய்யுங்கள்...",
    send: "VoiceSathi-யிடம் கேளுங்கள்",
    mic: "பேசத் தொடங்குங்கள்",
    stop: "கேட்பதை நிறுத்து",
    intro: "உங்கள் குரல் வழியாக தொழில் வழிகாட்டுதல்.",
    guidance: "தொழில் வழிகாட்டுதல்",
    interview: "மாதிரி நேர்காணல்",
    resume: "ரெஸ்யூம் குறிப்புகள்",
    prompt: "இவற்றைக் கேளுங்கள்",
    examples: ["மென்பொருள் உருவாக்குநர் வேலைக்கு எப்படித் தயாராவது?", "புதியவர்கள் என்ன திறன்களைக் கற்க வேண்டும்?", "என் ரெஸ்யூமை எப்படிச் சிறப்பாக்குவது?"],
    unclear: "தெளிவாகப் புரியவில்லை. மீண்டும் பேசுங்கள் அல்லது தட்டச்சு செய்யுங்கள்.",
    fallback: "உங்கள் உலாவி குரல் அடையாளத்தை ஆதரிக்காமல் இருக்கலாம். கேள்வியைத் தட்டச்சு செய்யலாம்."
  },
  "te-IN": {
    welcome: "నమస్కారం! నేను VoiceSathi. మీ కెరీర్ లక్ష్యాలను చెప్పండి, తదుపరి అడుగులో సహాయం చేస్తాను.",
    listening: "నేను వింటున్నాను. సహజంగా మాట్లాడండి...",
    placeholder: "మీ ప్రశ్నను ఇక్కడ టైప్ చేయండి...",
    send: "VoiceSathi ని అడగండి",
    mic: "మాట్లాడటం ప్రారంభించండి",
    stop: "వినడం ఆపండి",
    intro: "మీ స్వరంతో కెరీర్ మార్గదర్శకం.",
    guidance: "కెరీర్ మార్గదర్శకం",
    interview: "మాక్ ఇంటర్వ్యూ",
    resume: "రెజ్యూమే సూచనలు",
    prompt: "ఇవి అడగండి",
    examples: ["సాఫ్ట్‌వేర్ డెవలపర్ ఉద్యోగానికి ఎలా సిద్ధం కావాలి?", "ఫ్రెషర్లు ఏ నైపుణ్యాలు నేర్చుకోవాలి?", "నా రెజ్యూమేను ఎలా మెరుగుపరచాలి?"],
    unclear: "మీ మాట స్పష్టంగా అర్థం కాలేదు. మళ్లీ ప్రయత్నించండి లేదా టైప్ చేయండి.",
    fallback: "మీ బ్రౌజర్ వాయిస్ గుర్తింపును సపోర్ట్ చేయకపోవచ్చు. మీ ప్రశ్నను టైప్ చేయవచ్చు."
  }
};

const interviewQuestions = [
  "Tell me about yourself and your technical interests.",
  "Explain one project you have built and the problem it solves.",
  "What happens when you enter a URL in a browser?"
];

function getCareerReply(question, lang) {
  const q = question.toLowerCase();

  // Each response is written in the language selected by the user.
  // This prototype uses local response templates, not live AI translation.
  const replies = {
    "en-IN": {
      resume: "Keep your resume to one page if you are a fresher. Add your education, technical skills, two or three projects, internship experience and measurable outcomes. Use clear action verbs, check spelling, and tailor the skills to each job description.",
      interview: "Prepare a 60-second introduction, revise your project thoroughly, practise core programming and SQL questions, and use the STAR method for behavioural questions. Record yourself answering aloud and improve one thing each time.",
      skills: "Start with one programming language, data structures and algorithms, SQL, Git and basic web development. Build two small projects that you can explain clearly. Practise consistently and focus on understanding rather than memorising.",
      job: "For an entry-level software developer role, follow this plan: strengthen Java or Python fundamentals, practise arrays and strings, learn SQL and Git, and build a project you can demonstrate. Apply to internships and fresher roles, and practise explaining your code in simple language.",
      hello: "Hello! Tell me your course, skills and the kind of role you want. I can suggest a learning plan, help improve your resume, or start a mock interview.",
      general: "I can help with fresher job preparation, technical skills, resume improvement and interview practice. Tell me your education, the role you want, and one skill you already know so I can suggest a practical next step."
    },
    "kn-IN": {
      resume: "ನೀವು ಹೊಸಬರಾಗಿದ್ದರೆ ನಿಮ್ಮ ರೆಸ್ಯೂಮ್ ಅನ್ನು ಒಂದು ಪುಟಕ್ಕೆ ಸೀಮಿತಗೊಳಿಸಿ. ನಿಮ್ಮ ಶಿಕ್ಷಣ, ತಾಂತ್ರಿಕ ಕೌಶಲ್ಯಗಳು, ಎರಡು ಅಥವಾ ಮೂರು ಪ್ರಾಜೆಕ್ಟ್‌ಗಳು ಮತ್ತು ಇಂಟರ್ನ್‌ಶಿಪ್ ಅನುಭವವನ್ನು ಸೇರಿಸಿ. ಸರಳವಾದ ಪದಗಳನ್ನು ಬಳಸಿ, ಕಾಗುಣಿತವನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಕೆಲಸಕ್ಕೆ ತಕ್ಕಂತೆ ಕೌಶಲ್ಯಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
      interview: "ಒಂದು ನಿಮಿಷದ ಸ್ವ-ಪರಿಚಯವನ್ನು ಸಿದ್ಧಪಡಿಸಿ. ನಿಮ್ಮ ಪ್ರಾಜೆಕ್ಟ್ ಬಗ್ಗೆ ಚೆನ್ನಾಗಿ ತಿಳಿದುಕೊಳ್ಳಿ. ಪ್ರೋಗ್ರಾಮಿಂಗ್ ಮತ್ತು SQL ಪ್ರಶ್ನೆಗಳನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ. ನಿಮ್ಮ ಉತ್ತರಗಳನ್ನು ಧ್ವನಿಮುದ್ರಿಸಿ ಕೇಳಿ, ಪ್ರತಿಬಾರಿಯೂ ಒಂದು ವಿಷಯವನ್ನು ಸುಧಾರಿಸಿ.",
      skills: "ಮೊದಲು ಒಂದು ಪ್ರೋಗ್ರಾಮಿಂಗ್ ಭಾಷೆ, ಡೇಟಾ ಸ್ಟ್ರಕ್ಚರ್ಸ್ ಮತ್ತು ಅಲ್ಗಾರಿದಮ್ಸ್, SQL, Git ಹಾಗೂ ಮೂಲಭೂತ ವೆಬ್ ಡೆವಲಪ್‌ಮೆಂಟ್ ಕಲಿಯಿರಿ. ನೀವು ಸ್ಪಷ್ಟವಾಗಿ ವಿವರಿಸಬಹುದಾದ ಎರಡು ಸಣ್ಣ ಪ್ರಾಜೆಕ್ಟ್‌ಗಳನ್ನು ನಿರ್ಮಿಸಿ. ಕೇವಲ ಕಂಠಪಾಠ ಮಾಡುವುದಕ್ಕಿಂತ ವಿಷಯವನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಗಮನ ಕೊಡಿ.",
      job: "ಸಾಫ್ಟ್‌ವೇರ್ ಡೆವಲಪರ್ ಕೆಲಸಕ್ಕೆ ತಯಾರಾಗಲು Java ಅಥವಾ Python ಮೂಲಭೂತ ವಿಷಯಗಳನ್ನು ಬಲಪಡಿಸಿ. Arrays ಮತ್ತು Strings ಅಭ್ಯಾಸ ಮಾಡಿ, SQL ಮತ್ತು Git ಕಲಿಯಿರಿ ಹಾಗೂ ಪ್ರದರ್ಶಿಸಬಹುದಾದ ಒಂದು ಪ್ರಾಜೆಕ್ಟ್ ನಿರ್ಮಿಸಿ. ಇಂಟರ್ನ್‌ಶಿಪ್ ಮತ್ತು ಹೊಸಬರ ಹುದ್ದೆಗಳಿಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ. ನಿಮ್ಮ ಕೋಡ್ ಅನ್ನು ಸರಳ ಭಾಷೆಯಲ್ಲಿ ವಿವರಿಸುವುದನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ.",
      hello: "ನಮಸ್ಕಾರ! ನಿಮ್ಮ ಕೋರ್ಸ್, ಕೌಶಲ್ಯಗಳು ಮತ್ತು ನಿಮಗೆ ಬೇಕಾದ ಕೆಲಸದ ಬಗ್ಗೆ ತಿಳಿಸಿ. ಕಲಿಕೆಯ ಯೋಜನೆ ರೂಪಿಸಲು, ರೆಸ್ಯೂಮ್ ಸುಧಾರಿಸಲು ಅಥವಾ ಅಣಕು ಸಂದರ್ಶನ ಪ್ರಾರಂಭಿಸಲು ನಾನು ಸಹಾಯ ಮಾಡುತ್ತೇನೆ.",
      general: "ಹೊಸಬರ ಉದ್ಯೋಗ ತಯಾರಿ, ತಾಂತ್ರಿಕ ಕೌಶಲ್ಯಗಳು, ರೆಸ್ಯೂಮ್ ಸುಧಾರಣೆ ಮತ್ತು ಸಂದರ್ಶನ ಅಭ್ಯಾಸದಲ್ಲಿ ನಾನು ಸಹಾಯ ಮಾಡಬಹುದು. ನಿಮ್ಮ ಶಿಕ್ಷಣ, ನಿಮಗೆ ಬೇಕಾದ ಹುದ್ದೆ ಮತ್ತು ಈಗಾಗಲೇ ತಿಳಿದಿರುವ ಒಂದು ಕೌಶಲ್ಯದ ಬಗ್ಗೆ ತಿಳಿಸಿ. ಮುಂದಿನ ಪ್ರಾಯೋಗಿಕ ಹೆಜ್ಜೆಯನ್ನು ಸೂಚಿಸುತ್ತೇನೆ."
    },
    "hi-IN": {
      resume: "यदि आप फ्रेशर हैं, तो अपना रिज़्यूमे एक पेज का रखें। इसमें शिक्षा, तकनीकी कौशल, दो या तीन प्रोजेक्ट और इंटर्नशिप का अनुभव शामिल करें। स्पष्ट शब्दों का उपयोग करें, वर्तनी जाँचें और हर नौकरी के विवरण के अनुसार कौशल चुनें।",
      interview: "एक मिनट का परिचय तैयार करें। अपने प्रोजेक्ट को अच्छी तरह समझें। प्रोग्रामिंग और SQL के मुख्य प्रश्नों का अभ्यास करें। अपने जवाब रिकॉर्ड करें और हर बार एक चीज़ बेहतर बनाने की कोशिश करें।",
      skills: "एक प्रोग्रामिंग भाषा, डेटा स्ट्रक्चर और एल्गोरिदम, SQL, Git और बुनियादी वेब डेवलपमेंट से शुरुआत करें। ऐसे दो छोटे प्रोजेक्ट बनाएँ जिन्हें आप स्पष्ट रूप से समझा सकें। रटने के बजाय समझने पर ध्यान दें और नियमित अभ्यास करें।",
      job: "सॉफ्टवेयर डेवलपर की शुरुआती नौकरी के लिए Java या Python की बुनियाद मजबूत करें। Arrays और Strings का अभ्यास करें, SQL और Git सीखें और ऐसा प्रोजेक्ट बनाएँ जिसे आप दिखा सकें। इंटर्नशिप और फ्रेशर पदों के लिए आवेदन करें तथा अपना कोड सरल भाषा में समझाने का अभ्यास करें।",
      hello: "नमस्ते! अपना कोर्स, कौशल और जिस तरह की नौकरी आप चाहते हैं, उसके बारे में बताइए। मैं सीखने की योजना बनाने, रिज़्यूमे सुधारने या मॉक इंटरव्यू शुरू करने में मदद कर सकता हूँ।",
      general: "मैं फ्रेशर नौकरी की तैयारी, तकनीकी कौशल, रिज़्यूमे सुधार और इंटरव्यू अभ्यास में मदद कर सकता हूँ। अपनी शिक्षा, इच्छित नौकरी और एक ऐसा कौशल बताइए जिसे आप पहले से जानते हैं। मैं आपको अगला व्यावहारिक कदम सुझाऊँगा।"
    },
    "ta-IN": {
      resume: "நீங்கள் புதிய பட்டதாரியாக இருந்தால், உங்கள் ரெஸ்யூமை ஒரு பக்கத்திற்குள் வைத்துக்கொள்ளுங்கள். கல்வி, தொழில்நுட்பத் திறன்கள், இரண்டு அல்லது மூன்று திட்டங்கள் மற்றும் பயிற்சி அனுபவத்தைச் சேர்க்கவும். எழுத்துப் பிழைகளைச் சரிபார்த்து, ஒவ்வொரு வேலைக்கும் பொருத்தமான திறன்களை குறிப்பிடுங்கள்.",
      interview: "ஒரு நிமிட சுய அறிமுகத்தைத் தயாரிக்கவும். உங்கள் திட்டத்தை நன்றாகப் புரிந்துகொள்ளுங்கள். நிரலாக்கம் மற்றும் SQL கேள்விகளைப் பயிற்சி செய்யுங்கள். உங்கள் பதில்களைப் பதிவு செய்து கேட்டு, ஒவ்வொரு முறையும் ஒரு விஷயத்தை மேம்படுத்துங்கள்.",
      skills: "முதலில் ஒரு நிரலாக்க மொழி, தரவு அமைப்புகள் மற்றும் அல்காரிதம்கள், SQL, Git மற்றும் அடிப்படை வலை உருவாக்கத்தைக் கற்றுக்கொள்ளுங்கள். தெளிவாக விளக்கக்கூடிய இரண்டு சிறிய திட்டங்களை உருவாக்குங்கள். மனப்பாடம் செய்வதைவிட புரிந்துகொள்வதில் கவனம் செலுத்துங்கள்.",
      job: "தொடக்க நிலை மென்பொருள் உருவாக்குநர் பணிக்குத் தயாராக Java அல்லது Python அடிப்படைகளை வலுப்படுத்துங்கள். Arrays மற்றும் Strings பயிற்சி செய்யுங்கள், SQL மற்றும் Git கற்றுக்கொள்ளுங்கள், மேலும் விளக்கிக் காட்டக்கூடிய ஒரு திட்டத்தை உருவாக்குங்கள். பயிற்சி மற்றும் புதியவர்களுக்கான வேலைகளுக்கு விண்ணப்பித்து, உங்கள் குறியீட்டை எளிய மொழியில் விளக்கப் பழகுங்கள்.",
      hello: "வணக்கம்! உங்கள் படிப்பு, திறன்கள் மற்றும் நீங்கள் விரும்பும் வேலை பற்றி சொல்லுங்கள். கற்றல் திட்டம் அமைக்கவும், ரெஸ்யூமை மேம்படுத்தவும் அல்லது மாதிரி நேர்காணலைத் தொடங்கவும் உதவுகிறேன்.",
      general: "புதியவர்களுக்கான வேலைத் தயாரிப்பு, தொழில்நுட்பத் திறன்கள், ரெஸ்யூம் மேம்பாடு மற்றும் நேர்காணல் பயிற்சியில் உதவ முடியும். உங்கள் கல்வி, விரும்பும் வேலை மற்றும் ஏற்கனவே தெரிந்த ஒரு திறனைச் சொல்லுங்கள். அடுத்த நடைமுறைப் படியைப் பரிந்துரைக்கிறேன்."
    },
    "te-IN": {
      resume: "మీరు ఫ్రెషర్ అయితే మీ రెజ్యూమేను ఒక పేజీకి పరిమితం చేయండి. మీ విద్య, సాంకేతిక నైపుణ్యాలు, రెండు లేదా మూడు ప్రాజెక్టులు మరియు ఇంటర్న్‌షిప్ అనుభవాన్ని చేర్చండి. అక్షరదోషాలను సరిచూసి, ప్రతి ఉద్యోగానికి తగిన నైపుణ్యాలను పేర్కొనండి.",
      interview: "ఒక నిమిషం స్వీయ పరిచయాన్ని సిద్ధం చేసుకోండి. మీ ప్రాజెక్ట్ గురించి పూర్తిగా తెలుసుకోండి. ప్రోగ్రామింగ్ మరియు SQL ప్రశ్నలను అభ్యసించండి. మీ సమాధానాలను రికార్డ్ చేసి విని, ప్రతిసారీ ఒక విషయాన్ని మెరుగుపరచండి.",
      skills: "ముందుగా ఒక ప్రోగ్రామింగ్ భాష, డేటా స్ట్రక్చర్స్ మరియు అల్గారిథమ్స్, SQL, Git మరియు ప్రాథమిక వెబ్ డెవలప్‌మెంట్ నేర్చుకోండి. మీరు స్పష్టంగా వివరించగల రెండు చిన్న ప్రాజెక్టులను రూపొందించండి. కంఠస్థం చేయడం కంటే అర్థం చేసుకోవడంపై దృష్టి పెట్టండి.",
      job: "ప్రారంభ స్థాయి సాఫ్ట్‌వేర్ డెవలపర్ ఉద్యోగానికి Java లేదా Python పునాదులను బలపరచండి. Arrays మరియు Strings అభ్యసించండి, SQL మరియు Git నేర్చుకోండి, ప్రదర్శించగల ఒక ప్రాజెక్ట్ రూపొందించండి. ఇంటర్న్‌షిప్‌లు మరియు ఫ్రెషర్ ఉద్యోగాలకు దరఖాస్తు చేసి, మీ కోడ్‌ను సరళమైన భాషలో వివరించడం అభ్యసించండి.",
      hello: "నమస్కారం! మీ కోర్సు, నైపుణ్యాలు మరియు మీరు కోరుకునే ఉద్యోగం గురించి చెప్పండి. నేర్చుకునే ప్రణాళిక రూపొందించడంలో, రెజ్యూమే మెరుగుపరచడంలో లేదా మాక్ ఇంటర్వ్యూ ప్రారంభించడంలో సహాయం చేస్తాను.",
      general: "ఫ్రెషర్ ఉద్యోగాల సిద్ధత, సాంకేతిక నైపుణ్యాలు, రెజ్యూమే మెరుగుదల మరియు ఇంటర్వ్యూ అభ్యాసంలో సహాయం చేయగలను. మీ విద్య, మీరు కోరుకునే ఉద్యోగం మరియు మీకు ఇప్పటికే తెలిసిన ఒక నైపుణ్యం గురించి చెప్పండి. తదుపరి ఆచరణాత్మక అడుగును సూచిస్తాను."
    }
  };

  const response = replies[lang] || replies["en-IN"];

  if (/resume|cv|ರೆಸ್ಯೂಮ್|ರಿಸ್ಯೂಮ್|रिज़्यूमे|ரெஸ்யூம்|రెజ్యూమే/.test(q)) {
    return response.resume;
  }
  if (/interview|ಸಂದರ್ಶನ|ಇಂಟರ್ವ್ಯೂ|इंटरव्यू|நேர்காணல்|ఇంటర్వ్యూ/.test(q)) {
    return response.interview;
  }
  if (/skill|learn|ಕೌಶಲ್ಯ|ಕಲಿಯ|कौशल|सीख|திறன்|கற்க|నైపుణ్య|నేర్చ/.test(q)) {
    return response.skills;
  }
  if (/software|developer|job|ನೌಕರಿ|ಕೆಲಸ|ಕೆಲಸಕ್ಕೆ|नौकरी|வேலை|ఉద్యోగ/.test(q)) {
    return response.job;
  }
  if (/hello|hi|ನಮಸ್ಕಾರ|नमस्ते|வணக்கம்|నమస్కారం/.test(q)) {
    return response.hello;
  }
  return response.general;
}

function evaluateInterviewAnswer(question, answer) {
  const words = answer.trim().split(/\s+/).filter(Boolean);
  const lower = answer.toLowerCase();
  const tips = [];

  if (words.length < 25) {
    tips.push("Add more detail. Aim for about 45–90 seconds and include a specific example.");
  } else {
    tips.push("Good amount of detail. Keep your explanation structured and easy to follow.");
  }
  if (!/(i |my |we |built|developed|created|implemented|worked|designed|used)/i.test(answer)) {
    tips.push("Explain what you personally did, using phrases such as “I built”, “I used”, or “I learned”.");
  }
  if (!/(because|so that|result|improved|reduced|helped|solved|therefore)/i.test(lower)) {
    tips.push("Add the reason for your decisions and the result or benefit.");
  }

  let structure = "";
  if (question.includes("yourself")) {
    structure = "Suggested structure: your education → technical skills → one project → the role you are seeking.";
  } else if (question.includes("project")) {
    structure = "Suggested structure: problem → your solution → technologies used → your contribution → outcome.";
  } else {
    structure = "Suggested structure: explain the steps in order, mention the browser’s role, and finish with what the user sees.";
  }

  return `Thanks for your answer. Here is some practice feedback:\n\n${tips.map((tip, i) => `${i + 1}. ${tip}`).join("\n")}\n\n${structure}\n\nThis prototype uses simple local feedback rules; it is not an AI assessment or a hiring score.`;
}

function App() {
  const [language, setLanguage] = useState("en-IN");
  const [input, setInput] = useState("");
  const [transcript, setTranscript] = useState("");
  const [reply, setReply] = useState(copy["en-IN"].welcome);
  const [listening, setListening] = useState(false);
  const [status, setStatus] = useState("Ready when you are");
  const [tab, setTab] = useState("guidance");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [interviewAnswer, setInterviewAnswer] = useState("");
  const [interviewFeedback, setInterviewFeedback] = useState("");
  const [interviewStarted, setInterviewStarted] = useState(false);
  const recognitionRef = useRef(null);
  const audioRef = useRef(null);
  const audioUrlRef = useRef(null);
  const t = copy[language];

  useEffect(() => {
    setReply(copy[language].welcome);
    if (typeof window !== "undefined" && !("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) {
      setStatus("Voice recognition may not be supported in this browser. Try typing.");
    }
  }, [language]);

  useEffect(() => () => {
    if (recognitionRef.current) recognitionRef.current.stop();
    if (audioRef.current) audioRef.current.pause();
    if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
  }, []);

  async function speak(text) {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (audioUrlRef.current) {
      URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = null;
    }

    setStatus("Generating spoken response...");
    try {
      const response = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, languageCode: language })
      });

      if (!response.ok) {
        let message = "Could not generate speech.";
        try {
          const data = await response.json();
          if (data?.error) message = data.error;
        } catch {
          // Keep the generic message if the server did not return JSON.
        }
        throw new Error(message);
      }

      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);
      audioUrlRef.current = audioUrl;
      const audio = new Audio(audioUrl);
      audioRef.current = audio;
      audio.onended = () => {
        if (audioUrlRef.current === audioUrl) {
          URL.revokeObjectURL(audioUrl);
          audioUrlRef.current = null;
          audioRef.current = null;
        }
        setStatus("Ready when you are");
      };
      audio.onerror = () => {
        setStatus("Audio playback failed. Please try Play response again.");
      };
      await audio.play();
      setStatus("Speaking the response");
    } catch (error) {
      console.error("VoiceSathi speech playback error:", error);
      setStatus(error.message || "Speech playback failed. Check that the TTS server is running.");
    }
  }

  function startListening() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setStatus(t.fallback);
      return;
    }
    try {
      const recognition = new SpeechRecognition();
      recognition.lang = language;
      recognition.interimResults = true;
      recognition.continuous = false;
      recognition.maxAlternatives = 1;
      recognition.onstart = () => { setListening(true); setStatus(t.listening); };
      recognition.onresult = (event) => {
        let finalText = "";
        let interim = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const part = event.results[i][0].transcript;
          if (event.results[i].isFinal) finalText += part;
          else interim += part;
        }
        setTranscript(finalText || interim);
        if (finalText) setInput(finalText);
      };
      recognition.onerror = (event) => {
        setStatus(event.error === "not-allowed" ? "Microphone permission was blocked. Allow microphone access in Chrome site settings." : t.unclear);
        setListening(false);
      };
      recognition.onend = () => { setListening(false); setStatus("Voice capture finished. Review the text, then ask."); };
      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setStatus("Could not start the microphone. Check permission and try again.");
      setListening(false);
    }
  }

  function stopListening() {
    recognitionRef.current?.stop();
    setListening(false);
  }

  function submitQuestion(text = input) {
    const clean = text.trim();
    if (!clean) return;

    setTranscript(clean);

    if (tab === "interview") {
      const feedback = evaluateInterviewAnswer(interviewQuestions[questionIndex], clean);
      setInterviewAnswer(clean);
      setInterviewFeedback(feedback);
      setReply("Your answer has been reviewed. Read the feedback below, then continue when you are ready.");
      setInput("");
      setStatus("Interview answer reviewed");
      setInterviewStarted(false);
      if (audioRef.current) audioRef.current.pause();
      return;
    }

    const answer = getCareerReply(clean, language);
    setReply(answer);
    setInput("");
    setStatus("Answer ready");
    speak(answer);
  }

  function chooseExample(example) {
    setInput(example);
    setTab("guidance");
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="VoiceSathi home"><span className="brand-mark">V</span><span>Voice<span className="brand-accent">Sathi</span></span></a>
        <div className="top-right"><span className="online-dot"></span><span>Voice-first career support</span></div>
      </header>

      <main className="main-layout">
        <section className="hero">
          <div className="eyebrow"><span className="sparkle">✦</span> YOUR CAREER COMPANION</div>
          <h1>Your next career step<br/><span>starts with a conversation.</span></h1>
          <p className="hero-copy">{t.intro} Ask questions, practise interviews, and get practical guidance in a language you are comfortable with.</p>
          <div className="hero-pills"><span>● Regional languages</span><span>● Voice + text</span><span>● Fresher-friendly</span></div>
        </section>

        <section className="workspace">
          <div className="assistant-card">
            <div className="card-heading">
              <div className="avatar">VS</div>
              <div><h2>Talk to VoiceSathi</h2><p>Your friendly career guide</p></div>
              <div className="live-label"><span></span> READY</div>
            </div>

            <div className="language-row">
              <label htmlFor="language">Choose your language</label>
              <select id="language" value={language} onChange={e => setLanguage(e.target.value)}>
                {LANGUAGES.map(l => <option key={l.code} value={l.code}>{l.label}</option>)}
              </select>
            </div>

            <div className="conversation">
              <div className="bot-message">
                <div className="message-label">VOICESATHI</div>
                <p>{reply}</p>
                <button className="listen-reply" onClick={() => speak(reply)}>▶ Play response</button>
              </div>
              {tab === "interview" && interviewAnswer && (
                <div className="user-message">
                  <div className="message-label">YOUR INTERVIEW ANSWER</div>
                  <p>{interviewAnswer}</p>
                </div>
              )}
              {tab === "interview" && interviewFeedback && (
                <div className="bot-message">
                  <div className="message-label">VOICESATHI FEEDBACK</div>
                  <p style={{ whiteSpace: "pre-line" }}>{interviewFeedback}</p>
                </div>
              )}
              {tab !== "interview" && transcript && (
                <div className="user-message">
                  <div className="message-label">YOU SAID</div>
                  <p>{transcript}</p>
                </div>
              )}
            </div>

            <div className="mic-area">
              <button className={`mic-button ${listening ? "is-listening" : ""}`} onClick={listening ? stopListening : startListening} aria-label={listening ? t.stop : t.mic}>
                <span className="mic-icon">{listening ? "■" : "🎙"}</span>
              </button>
              <strong>{listening ? "Listening..." : (tab === "interview" ? "Speak your interview answer" : t.mic)}</strong>
              <span className="status-text">{status}</span>
            </div>

            <div className="input-row">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && submitQuestion()}
                placeholder={tab === "interview" ? "Type your interview answer here..." : t.placeholder}
                aria-label={tab === "interview" ? "Type your interview answer" : "Type your question"}
              />
              <button onClick={() => submitQuestion()} disabled={!input.trim()}>{t.send} <span>→</span></button>
            </div>
            <p className="privacy-note">Prototype note: use sample information only. Microphone permission is required for voice input.</p>
          </div>

          <aside className="side-panel">
            <div className="tab-switch">
              <button className={tab === "guidance" ? "active" : ""} onClick={() => setTab("guidance")}>Career help</button>
              <button className={tab === "interview" ? "active" : ""} onClick={() => {setTab("interview"); setInput(interviewQuestions[questionIndex]);}}>Mock interview</button>
            </div>
            {tab === "guidance" ? (
              <>
                <div className="side-title"><span>✦</span><div><h3>Explore your next step</h3><p>Choose a topic to get started.</p></div></div>
                <div className="topic-list">
                  <button onClick={() => chooseExample(t.examples[0])}><span className="topic-icon">↗</span><span><b>{t.guidance}</b><small>Find a practical learning path</small></span><span className="arrow">→</span></button>
                  <button onClick={() => chooseExample(t.examples[2])}><span className="topic-icon">▤</span><span><b>{t.resume}</b><small>Make your profile clearer</small></span><span className="arrow">→</span></button>
                  <button onClick={() => {setTab("interview"); setInput(interviewQuestions[questionIndex]);}}><span className="topic-icon">◉</span><span><b>{t.interview}</b><small>Practise speaking with confidence</small></span><span className="arrow">→</span></button>
                </div>
                <div className="examples">
                  <h4>{t.prompt}</h4>
                  {t.examples.map((ex, i) => <button key={i} onClick={() => chooseExample(ex)}>{ex}<span>↗</span></button>)}
                </div>
              </>
            ) : (
              <div className="interview-panel">
                <div className="side-title"><span>◉</span><div><h3>Mock interview</h3><p>Practise one question at a time.</p></div></div>
                <div className="question-number">QUESTION {questionIndex + 1} OF {interviewQuestions.length}</div>
                <p className="interview-question">{interviewQuestions[questionIndex]}</p>
<button
                  className="primary-wide"
                  onClick={() => {
                    setInput("");
                    setTranscript("");
                    setInterviewAnswer("");
                    setInterviewFeedback("");
                    setInterviewStarted(true);
                    setStatus("Speak using the microphone or type your answer below.");
                  }}
                >
                  {interviewStarted ? "Answering — use mic or type below" : "Start answering"}
                </button>
                <button
                  className="next-question"
                  onClick={() => {
                    const n = (questionIndex + 1) % interviewQuestions.length;
                    setQuestionIndex(n);
                    setInput("");
                    setTranscript("");
                    setInterviewAnswer("");
                    setInterviewFeedback("");
                    setInterviewStarted(false);
                    setReply(copy[language].welcome);
                    setStatus("Next question ready.");
                  }}
                >
                  Next question →
                </button>
                <p className="feedback-hint">Choose Start answering, then use the purple microphone or type in the box on the left. Submit with Ask VoiceSathi to receive feedback on your answer.</p>
              </div>
            )}
          </aside>
        </section>
        <footer><span>VoiceSathi</span> · Built for accessible career guidance in India <span className="footer-right">Prototype · 2026</span></footer>
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
