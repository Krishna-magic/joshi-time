
// ##########################################################################
// # इस फाइल में आप कोर्सेज की जानकारी और आंकड़े बदल सकते हैं।
// ##########################################################################

import { Course, Stat } from './types';

export const COURSES: Course[] = [
  {
    id: 1,
    icon: '🖥️',
    title: 'DCA - डिप्लोमा',
    details: 'कंप्यूटर फंडामेंटल्स, विंडोज, इंटरनेट, MS Office और टाइपिंग का संपूर्ण ज्ञान।',
    duration: '6 महीने',
    color: 'border-cyan-400'
  },
  {
    id: 2,
    icon: '🎓',
    title: 'PGDCA - पोस्ट ग्रेजुएट',
    details: 'एडवांस प्रोग्रामिंग (C, C++), डेटाबेस मैनेजमेंट और प्रोफेशनल वेब डिजाइनिंग।',
    duration: '1 वर्ष',
    color: 'border-purple-400'
  },
  {
    id: 3,
    icon: '📊',
    title: 'एडवांस MS OFFICE',
    details: 'MS Word (Mail Merge), Excel (VLOOKUP, Pivot), PowerPoint और Access।',
    duration: '3 महीने',
    color: 'border-blue-400'
  },
  {
    id: 4,
    icon: '📈',
    title: 'TALLY PRIME + GST',
    details: 'अकाउंटिंग, इन्वेंटरी, GST रिटर्न, E-Way Bill और बैंकिंग ट्रांजेक्शन।',
    duration: '4 महीने',
    color: 'border-yellow-400'
  },
  {
    id: 5,
    icon: '🎨',
    title: 'ग्राफिक डिजाइनिंग',
    details: 'Photoshop और CorelDRAW में लोगो, बैनर और वेडिंग कार्ड बनाना सीखें।',
    duration: '6 महीने',
    color: 'border-pink-400'
  },
  {
    id: 6,
    icon: '⌨️',
    title: 'बेसिक + टाइपिंग',
    details: 'कंप्यूटर का परिचय, पेंट, और हिंदी-अंग्रेजी टाइपिंग स्पीड में महारत।',
    duration: '2 महीने',
    color: 'border-green-400'
  }
];

export const STATS: Stat[] = [
  { label: 'छात्र प्रशिक्षित', target: 500, suffix: '+' },
  { label: 'प्रमाणित कोर्स', target: 15, suffix: '+' },
  { label: 'वर्षों का अनुभव', target: 8, suffix: '+' }
];
