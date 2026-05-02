/**
 * translations.js
 * All UI strings for English (en) and Hindi (hi).
 * Usage: import { T } from '../data/translations'
 *        const txt = T[lang].chat.placeholder
 */

export const T = {
  /* ════════════════════════════════════════
     ENGLISH
  ════════════════════════════════════════ */
  en: {
    /* ── Nav labels ── */
    nav: {
      chat:       'AI Assistant',
      voting:     'How to Vote',
      timeline:   'Election Timeline',
      firstvoter: 'First-Time Voter',
      schemes:    'Gov. Schemes',
      parties:    'Political Parties',
      subtitle:   'AI Election Assistant · India',
    },

    /* ── Header / sidebar ── */
    header: {
      aiOnline:     'Gemini Live',
      poweredBy:    'AI-Powered · Free to use',
      neutral:      '100% Neutral · Educational use only',
      version:      'v2.0.0 · Groq AI',
      navigation:   'Navigation',
      langToggle:   'हिंदी',
    },

    /* ── Chat section ── */
    chat: {
      title:       'AI Election Assistant',
      subtitle:    'Powered by Groq · Llama 3.3 · 100% neutral',
      simple:      'Simple',
      detailed:    'Detailed',
      clearTitle:  'Clear chat',
      welcomeTitle:'Welcome to Election Assistant',
      welcomeSub:  'Your neutral, AI-powered guide to Indian elections, voting rights, and civic awareness.',
      placeholder: 'Ask about elections, voting, EVM, schemes…',
      thinking:    'Thinking…',
      footer:      'For educational purposes only · Verify with',
      errorKey:    'VITE_GROQ_API_KEY',
      errorEnv:    '.env',
      errHint:     '⚠️ Connection failed. Please check that `VITE_GROQ_API_KEY` is set correctly in your `.env` file.\n\nGet a free key at: https://console.groq.com/keys',
    },

    /* ── Voting section ── */
    voting: {
      badge:    'Step-by-step guide',
      title:    'How to Vote in India 🗳️',
      subtitle: 'Tap any step to expand the full details and pro tips.',
      resources: '🏛️ Official Resources',
    },

    /* ── Timeline section ── */
    timeline: {
      badge:    '8 phases',
      title:    'Election Timeline 📅',
      subtitle: 'Click any phase to explore what happens at each stage.',
      keyEvents:'Key Events in This Phase',
      phase:    'Phase',
      of:       'of',
      prev:     'Previous',
      next:     'Next',
    },

    /* ── First voter section ── */
    firstvoter: {
      badge:        'FIRST-TIME VOTER GUIDE',
      title:        'Voting for the First Time? 🌟',
      subtitle:     'Everything you need to register and cast your very first vote with confidence.',
      eligTitle:    '🎂 Am I Eligible?',
      eligDesc:     'You can register to vote if you are 18 years or older as of January 1st of the current year, are an Indian citizen, and reside in the constituency where you want to register.',
      tab_docs:     '📄 Documents',
      tab_steps:    '🪜 Process',
      tab_tips:     '💡 Tips & Mistakes',
      required:     'Required',
      optional:     'Optional',
      doThis:       '✅ Do This',
      avoid:        '⚠️ Avoid These Mistakes',
      applyAt:      '📲 Apply at:',
      applyLinks:   '· Voter Helpline App · Your nearest BLO Office · Form 6 (offline)',
    },

    /* ── Schemes section ── */
    schemes: {
      badge:      '🏛️ Central Government Schemes',
      title:      'Government Schemes 🏛️',
      subtitle:   'Key central government welfare initiatives — tap any card to see eligibility and benefits.',
      eligLabel:  'Eligibility',
      benefLabel: 'Key Benefits',
      disclaimer: 'Information sourced from official government portals. Scheme terms, eligibility, and benefits may be updated — always verify at the official website before applying.',
      since:      'Since',
    },

    /* ── Parties section ── */
    parties: {
      badge:       '100% Neutral · Factual Only',
      title:       'Political Parties 🏛️',
      subtitle:    'Factual, unbiased overview based on publicly available information. No opinions or endorsements expressed.',
      foundedLbl:  'Founded',
      symbolLbl:   'Symbol',
      leaderLbl:   'Leadership',
      policyLbl:   'Key Policy Positions (official manifesto)',
      policyNote:  '* Policy positions are based on publicly available official manifestos and party statements. No editorial judgement is implied or expressed.',
      disclaimer:  '⚖️ Neutrality Notice: This section presents factual information about Indian political parties sourced from official public records, election results, and party manifestos. This platform does not endorse, support, or oppose any political party or ideology.',
    },
  },

  /* ════════════════════════════════════════
     HINDI
  ════════════════════════════════════════ */
  hi: {
    nav: {
      chat:       'AI सहायक',
      voting:     'वोट कैसे करें',
      timeline:   'चुनाव समय-रेखा',
      firstvoter: 'पहली बार मतदान',
      schemes:    'सरकारी योजनाएं',
      parties:    'राजनीतिक दल',
      subtitle:   'AI चुनाव सहायक · भारत',
    },

    header: {
      aiOnline:   'Gemini लाइव',
      poweredBy:  'AI-संचालित · निःशुल्क उपयोग',
      neutral:    '100% तटस्थ · केवल शैक्षिक उद्देश्य',
      version:    'v2.0.0 · Groq AI',
      navigation: 'नेविगेशन',
      langToggle: 'English',
    },

    chat: {
      title:       'AI चुनाव सहायक',
      subtitle:    'Groq · Llama 3.3 द्वारा संचालित · 100% तटस्थ',
      simple:      'सरल',
      detailed:    'विस्तृत',
      clearTitle:  'चैट साफ़ करें',
      welcomeTitle:'चुनाव सहायक में आपका स्वागत है',
      welcomeSub:  'भारतीय चुनावों, मतदान अधिकारों और नागरिक जागरूकता के लिए आपका तटस्थ, AI-संचालित मार्गदर्शक।',
      placeholder: 'चुनाव, EVM, मतदान, योजनाओं के बारे में पूछें…',
      thinking:    'सोच रहा हूँ…',
      footer:      'केवल शैक्षिक उद्देश्यों के लिए · सत्यापन करें',
      errorKey:    'VITE_GROQ_API_KEY',
      errorEnv:    '.env',
      errHint:     '⚠️ कनेक्शन विफल। कृपया जाँचें कि आपकी `.env` फ़ाइल में `VITE_GROQ_API_KEY` सही तरीके से सेट है।\n\nनिःशुल्क कुंजी प्राप्त करें: https://console.groq.com/keys',
    },

    voting: {
      badge:    'चरण-दर-चरण मार्गदर्शिका',
      title:    'भारत में वोट कैसे करें 🗳️',
      subtitle: 'पूरी जानकारी और सुझावों के लिए किसी भी चरण पर टैप करें।',
      resources:'🏛️ आधिकारिक संसाधन',
    },

    timeline: {
      badge:    '8 चरण',
      title:    'चुनाव समय-रेखा 📅',
      subtitle: 'प्रत्येक चरण में क्या होता है, यह जानने के लिए किसी भी चरण पर क्लिक करें।',
      keyEvents:'इस चरण की प्रमुख घटनाएं',
      phase:    'चरण',
      of:       'में से',
      prev:     'पिछला',
      next:     'अगला',
    },

    firstvoter: {
      badge:        'पहली बार मतदाता मार्गदर्शिका',
      title:        'पहली बार वोट दे रहे हैं? 🌟',
      subtitle:     'अपना पहला वोट आत्मविश्वास के साथ डालने के लिए आपको जो कुछ चाहिए।',
      eligTitle:    '🎂 क्या मैं पात्र हूँ?',
      eligDesc:     'यदि आप चालू वर्ष की 1 जनवरी को 18 वर्ष या उससे अधिक आयु के हैं, भारतीय नागरिक हैं और जिस निर्वाचन क्षेत्र में पंजीकरण कराना चाहते हैं, वहाँ निवास करते हैं — तो आप मतदाता के रूप में पंजीकरण करा सकते हैं।',
      tab_docs:     '📄 दस्तावेज़',
      tab_steps:    '🪜 प्रक्रिया',
      tab_tips:     '💡 सुझाव और गलतियाँ',
      required:     'अनिवार्य',
      optional:     'वैकल्पिक',
      doThis:       '✅ यह करें',
      avoid:        '⚠️ इन गलतियों से बचें',
      applyAt:      '📲 आवेदन करें:',
      applyLinks:   '· वोटर हेल्पलाइन ऐप · निकटतम BLO कार्यालय · फॉर्म 6 (ऑफलाइन)',
    },

    schemes: {
      badge:      '🏛️ केंद्रीय सरकारी योजनाएं',
      title:      'सरकारी योजनाएं 🏛️',
      subtitle:   'प्रमुख केंद्रीय सरकारी कल्याण योजनाएं — पात्रता और लाभ देखने के लिए किसी भी कार्ड पर टैप करें।',
      eligLabel:  'पात्रता',
      benefLabel: 'प्रमुख लाभ',
      disclaimer: 'जानकारी आधिकारिक सरकारी पोर्टलों से ली गई है। आवेदन करने से पहले आधिकारिक वेबसाइट पर सत्यापित करें।',
      since:      'शुरुआत',
    },

    parties: {
      badge:       '100% तटस्थ · केवल तथ्यात्मक जानकारी',
      title:       'राजनीतिक दल 🏛️',
      subtitle:    'सार्वजनिक रूप से उपलब्ध जानकारी पर आधारित तथ्यात्मक, निष्पक्ष अवलोकन। कोई राय या समर्थन व्यक्त नहीं किया गया है।',
      foundedLbl:  'स्थापना',
      symbolLbl:   'चुनाव चिह्न',
      leaderLbl:   'नेतृत्व',
      policyLbl:   'प्रमुख नीति स्थितियाँ (आधिकारिक घोषणापत्र)',
      policyNote:  '* नीति स्थितियाँ सार्वजनिक रूप से उपलब्ध आधिकारिक घोषणापत्रों पर आधारित हैं। कोई संपादकीय निर्णय व्यक्त नहीं किया गया है।',
      disclaimer:  '⚖️ तटस्थता सूचना: यह अनुभाग भारतीय राजनीतिक दलों के बारे में तथ्यात्मक जानकारी प्रस्तुत करता है। यह प्लेटफ़ॉर्म किसी भी राजनीतिक दल का समर्थन नहीं करता।',
    },
  },
}

/** Shorthand helper — returns strings for given lang */
export function useT(lang) {
  return T[lang] || T.en
}
