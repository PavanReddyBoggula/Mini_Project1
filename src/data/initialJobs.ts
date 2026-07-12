import { Job } from '../types';

export const initialJobs: Job[] = [
  {
    id: 'job-1',
    titleEn: 'D-Mart Store Assistant',
    titleHi: 'डी-मार्ट स्टोर सहायक',
    titleTe: 'డీ-మార్ట్ స్టోర్ సహాయకుడు',
    category: 'retail',
    salaryEn: '₹14,000 / month',
    salaryHi: '₹14,000 / महीना',
    salaryTe: 'నెలకి ₹14,000',
    locationEn: 'Kothapet, Hyderabad',
    locationHi: 'कोठापेट, हैदराबाद',
    locationTe: 'కొత్తపేట, హైదరాబాద్',
    descriptionEn: 'Arrange items on shelves, help customers find items, and maintain shelf cleanliness.',
    descriptionHi: 'अलमारियों पर सामान व्यवस्थित करना, ग्राहकों को सामान ढूंढने में मदद करना और सफाई बनाए रखना।',
    descriptionTe: 'షెల్ఫ్‌లలో వస్తువులను అమర్చడం, కస్టమర్లకు వస్తువులను కనుగొనడంలో సహాయం చేయడం మరియు శుభ్రతను కాపాడడం.',
    rulesEn: [
      'Wear the store uniform and name tag at all times.',
      'Be polite and greet customers with a smile.',
      'Always arrive 15 minutes before your shift starts.',
      'Do not use your mobile phone while on the store floor.'
    ],
    rulesHi: [
      'हमेशा स्टोर की यूनिफॉर्म और नेम टैग पहनें।',
      'विनम्र रहें और ग्राहकों का मुस्कान के साथ स्वागत करें।',
      'अपनी शिफ्ट शुरू होने से 15 मिनट पहले पहुंचें।',
      'स्टोर फ्लोर पर रहने के दौरान मोबाइल फोन का उपयोग न करें।'
    ],
    rulesTe: [
      'ఎల్లప్పుడూ స్టోర్ యూనిఫాం మరియు నేమ్ ట్యాగ్ ధరించాలి.',
      'మర్యాదగా వ్యవహరించండి మరియు చిరునవ్వుతో కస్టమర్లను ఆహ్వానించండి.',
      'మీ షిఫ్ట్ ప్రారంభానికి 15 నిమిషాల ముందే చేరుకోండి.',
      'స్టోర్ ఫ్లోర్‌లో ఉన్నప్పుడు మొబైల్ ఫోన్ ఉపయోగించవద్దు.'
    ],
    employerName: 'Ramesh Kumar (Store Manager)',
    employerPhone: '9876543210',
    postedDate: '2026-07-05'
  },
  {
    id: 'job-2',
    titleEn: 'Primary School Aaya / Helper',
    titleHi: 'प्राथमिक विद्यालय आया / सहायिका',
    titleTe: 'ప్రాథమిక పాఠశాల ఆయా / సహాయకురాలు',
    category: 'cleaning',
    salaryEn: '₹10,500 / month',
    salaryHi: '₹10,500 / महीना',
    salaryTe: 'నెలకి ₹10,500',
    locationEn: 'Gachibowli, Hyderabad',
    locationHi: 'गाचीबोवली, हैदराबाद',
    locationTe: 'గచ్చిబౌలి, హైదరాబాద్',
    descriptionEn: 'Take care of young children, escort them to restrooms, clean classrooms and dining areas.',
    descriptionHi: 'छोटे बच्चों की देखभाल करना, उन्हें शौचालय ले जाना, कक्षाओं और भोजन क्षेत्र की सफाई करना।',
    descriptionTe: 'చిన్న పిల్లలను జాగ్రత్తగా చూసుకోవడం, వారిని టాయిలెట్‌కి తీసుకువెళ్లడం, తరగతి గదులను శుభ్రం చేయడం.',
    rulesEn: [
      'Speak very softly and gently with the children.',
      'Maintain strict personal hygiene and wash hands frequently.',
      'Do not leave children unattended at any time.',
      'Report any child injury or issue to the teacher immediately.'
    ],
    rulesHi: [
      'बच्चों के साथ बहुत प्यार और शांति से बात करें।',
      'व्यक्तिगत स्वच्छता का ध्यान रखें और बार-बार हाथ धोएं।',
      'बच्चों को कभी भी अकेला न छोड़ें।',
      'बच्चों को चोट लगने पर तुरंत शिक्षक को सूचित करें।'
    ],
    rulesTe: [
      'పిల్లలతో చాలా నెమ్మదిగా, ప్రేమగా మాట్లాడండి.',
      'వ్యక్తిగత పరిశుభ్రతను ఖచ్చితంగా పాటించండి, తరచుగా చేతులు కడుక్కోండి.',
      'పిల్లలను ఎప్పుడూ ఒంటరిగా వదిలివేయకండి.',
      'పిల్లలకి ఏమైనా దెబ్బ తగిలితే వెంటనే టీచర్‌కి చెప్పండి.'
    ],
    employerName: 'Sujatha Reddy (Principal)',
    employerPhone: '9123456789',
    postedDate: '2026-07-06'
  },
  {
    id: 'job-3',
    titleEn: 'Retail Clothing Shop Worker',
    titleHi: 'कपड़े की दुकान का कर्मचारी',
    titleTe: 'బట్టల షాప్ సహాయకుడు',
    category: 'retail',
    salaryEn: '₹12,000 / month',
    salaryHi: '₹12,000 / महीना',
    salaryTe: 'నెలకి ₹12,000',
    locationEn: 'Ameerpet, Hyderabad',
    locationHi: 'अमीरपेट, हैदराबाद',
    locationTe: 'అమీర్‌పేట్, హైదరాబాద్',
    descriptionEn: 'Fold clothes, arrange display racks, help customers select dresses and sizes.',
    descriptionHi: 'कपड़ों को मोड़ना, डिस्प्ले रैक व्यवस्थित करना, ग्राहकों को कपड़े और आकार चुनने में मदद करना।',
    descriptionTe: 'బట్టలను మడతపెట్టడం, ప్రదర్శన రాక్‌లను అమర్చడం, కస్టమర్లకు సైజులు ఎంచుకోవడంలో సహాయపడటం.',
    rulesEn: [
      'Keep the display racks completely organized and folded.',
      'Always ask customers politely how you can help them.',
      'Do not sit down or look tired while customers are in the shop.',
      'Be honest and double check items during packing.'
    ],
    rulesHi: [
      'डिस्प्ले रैक को पूरी तरह से व्यवस्थित और मोड़कर रखें।',
      'ग्राहकों से हमेशा विनम्रता से पूछें कि आप उनकी क्या मदद कर सकते हैं।',
      'दुकान में ग्राहकों के होने पर न बैठें और न ही थके हुए दिखें।',
      'ईमानदार रहें और पैकिंग के दौरान कपड़ों की दोबारा जांच करें।'
    ],
    rulesTe: [
      'డిస్ప్లే రాక్‌లను ఎల్లప్పుడూ క్రమపద్ధతిలో అమర్చాలి.',
      'కస్టమర్లతో ఎల్లప్పుడూ మర్యాదగా సహాయం అవసరమా అని అడగండి.',
      'కస్టమర్లు షాపులో ఉన్నప్పుడు కూర్చోవడం లేదా అలసిపోయినట్లు కనిపించడం చేయవద్దు.',
      'ప్యాకింగ్ చేసేటప్పుడు వస్తువులను సరిగ్గా చూసుకోండి.'
    ],
    employerName: 'Mohammad Ali (Owner)',
    employerPhone: '9345678901',
    postedDate: '2026-07-04'
  },
  {
    id: 'job-4',
    titleEn: 'Bank Office Runner / Helper',
    titleHi: 'बैंक ऑफिस हेल्पर',
    titleTe: 'బ్యాంక్ ఆఫీస్ రన్నర్ / హెల్పర్',
    category: 'clerk',
    salaryEn: '₹15,000 / month',
    salaryHi: '₹15,000 / महीना',
    salaryTe: 'నెలకి ₹15,000',
    locationEn: 'Secunderabad, Hyderabad',
    locationHi: 'सिकंदराबाद, हैदराबाद',
    locationTe: 'సికింద్రాబాద్, హైదరాబాద్',
    descriptionEn: 'Move files between desks, serve water/tea to guests, help visitors find the right counter.',
    descriptionHi: 'डेस्कों के बीच फाइलें ले जाना, मेहमानों को पानी/चाय परोसना, आगंतुकों को सही काउंटर पर भेजना।',
    descriptionTe: 'ఫైళ్లను ఒక టేబుల్ నుండి మరొక టేబుల్‌కి తీసుకెళ్లడం, అతిథులకు నీరు/టీ అందించడం, కౌంటర్లను చూపించడం.',
    rulesEn: [
      'Always dress neatly with a collared shirt and shoes.',
      'Keep bank documents private and do not share outside the branch.',
      'Address bank managers and customers as Sir/Madam.',
      'Carry out instructions quickly and return to your desk immediately.'
    ],
    rulesHi: [
      'हमेशा कॉलर वाली शर्ट और जूते पहनकर साफ-सुथरे कपड़े पहनें।',
      'बैंक के दस्तावेजों को गुप्त रखें और शाखा से बाहर साझा न करें।',
      'बैंक प्रबंधकों और ग्राहकों को सर/मैडम कहकर संबोधित करें।',
      'दिए गए निर्देशों का तेजी से पालन करें और तुरंत अपनी जगह पर लौटें।'
    ],
    rulesTe: [
      'ఎల్లప్పుడూ కాలర్ ఉన్న షర్టు మరియు బూట్లు ధరించి శుభ్రంగా ఉండాలి.',
      'బ్యాంక్ పత్రాలను రహస్యంగా ఉంచాలి, బయట ఎవరితోనూ చెప్పకూడదు.',
      'బ్యాంక్ మేనేజర్లు మరియు కస్టమర్లను సార్/మేడం అని పిలవాలి.',
      'చెప్పిన పనిని త్వరగా పూర్తి చేసి వెంటనే తిరిగి రావాలి.'
    ],
    employerName: 'K. Srinivasan (Branch Manager)',
    employerPhone: '9456789012',
    postedDate: '2026-07-07'
  },
  {
    id: 'job-5',
    titleEn: 'Office Sweeper & Cleaner',
    titleHi: 'कार्यालय सफाईकर्मी (स्वीपर)',
    titleTe: 'ఆఫీస్ స్వీపర్ & క్లీనర్',
    category: 'cleaning',
    salaryEn: '₹11,000 / month',
    salaryHi: '₹11,000 / महीना',
    salaryTe: 'నెలకి ₹11,000',
    locationEn: 'Hitech City, Hyderabad',
    locationHi: 'हाईटेक सिटी, हैदराबाद',
    locationTe: 'హైటెక్ సిటీ, హైదరాబాద్',
    descriptionEn: 'Sweep and mop the office floors daily, empty dustbins, clean desks before office starts.',
    descriptionHi: 'रोजाना कार्यालय के फर्श पर झाड़ू और पोछा लगाना, डस्टबिन खाली करना, कार्यालय शुरू होने से पहले मेजें साफ करना।',
    descriptionTe: 'రోజూ ఆఫీస్ గదులను ఊడ్చడం, తుడవడం, డస్ట్‌బిన్‌లను ఖాళీ చేయడం, ఆఫీస్ ప్రారంభానికి ముందే టేబుల్స్ శుభ్రం చేయడం.',
    rulesEn: [
      'Complete cleaning before 8:30 AM before staff arrives.',
      'Ensure the floor is dry to prevent anyone from slipping.',
      'Dispose of waste bags only in designated community bins.',
      'Respect everyone in the office and do not touch private files.'
    ],
    rulesHi: [
      'कर्मचारियों के आने से पहले सुबह 8:30 बजे तक सफाई पूरी कर लें।',
      'सुनिश्चित करें कि फर्श सूखा हो ताकि कोई फिसले नहीं।',
      'कचरे के थैलों को केवल निर्धारित कचरा पेटियों में ही फेंकें।',
      'कार्यालय में सभी का सम्मान करें और निजी फाइलों को न छुएं।'
    ],
    rulesTe: [
      'సిబ్బంది రాకముందే ఉదయం 8:30 గంటలకల్లా శుభ్రత పూర్తి చేయాలి.',
      'ఎవరూ జారిపడకుండా ఫ్లోర్ పొడిగా ఉండేలా చూసుకోండి.',
      'చెత్తను నిర్దేశించిన చెత్త డబ్బాలలో మాత్రమే వేయాలి.',
      'ఆఫీస్‌లో అందరినీ గౌరవించండి, ఫైళ్లను తాకవద్దు.'
    ],
    employerName: 'Vikram Mehta (Admin Executive)',
    employerPhone: '9567890123',
    postedDate: '2026-07-07'
  },
  {
    id: 'job-6',
    titleEn: 'Apartment Security Guard',
    titleHi: 'अपार्टमेंट सुरक्षा गार्ड',
    titleTe: 'అపార్ట్‌మెంట్ సెక్యూరిటీ గార్డ్',
    category: 'security',
    salaryEn: '₹13,500 / month',
    salaryHi: '₹13,500 / महीना',
    salaryTe: 'నెలకి ₹13,500',
    locationEn: 'Madhapur, Hyderabad',
    locationHi: 'माधापुर, हैदराबाद',
    locationTe: 'మాధాపూర్, హైదరాబాద్',
    descriptionEn: 'Monitor the main gate, write visitor entries, and guide delivery vehicles for parking.',
    descriptionHi: 'मुख्य गेट की निगरानी करना, आगंतुकों की प्रविष्टि लिखना और डिलीवरी वाहनों को पार्किंग के लिए निर्देशित करना।',
    descriptionTe: 'మెయిన్ గేట్ వద్ద నిలబడి పర్యవేక్షించడం, విజిటర్ల వివరాలు రాయడం, డెలివరీ వాహనాలకు పార్కింగ్ చూపించడం.',
    rulesEn: [
      'Never sleep or leave your post during your shift hours.',
      'Greet residents politely and check visitors before allowing entry.',
      'Wear clean uniform and keep your whistle and torch ready.',
      'Immediately report suspicious activities to the association head.'
    ],
    rulesHi: [
      'अपनी शिफ्ट के दौरान कभी भी सोएं नहीं और अपनी जगह न छोड़ें।',
      'निवासियों का विनम्रता से स्वागत करें और प्रवेश देने से पहले आगंतुकों की जांच करें।',
      'साफ वर्दी पहनें और अपनी सीटी और टॉर्च तैयार रखें।',
      'किसी भी संदिग्ध गतिविधि की सूचना तुरंत एसोसिएशन प्रमुख को दें।'
    ],
    rulesTe: [
      'మీ షిఫ్ట్ సమయంలో ఎప్పుడూ నిద్రపోకూడదు లేదా గేట్ వదిలి వెళ్లకూడదు.',
      'నివాసితులను మర్యాదగా పలకరించండి, విజిటర్లను తనిఖీ చేసిన తర్వాతే లోపలికి అనుమతించండి.',
      'శుభ్రమైన యూనిఫాం ధరించండి, మీ విజిల్ మరియు టార్చ్ సిద్ధంగా ఉంచుకోండి.',
      'ఏదైనా అనుమానాస్పదంగా అనిపిస్తే వెంటనే కమిటీ సభ్యులకు చెప్పండి.'
    ],
    employerName: 'P. Venkat Rao (Society President)',
    employerPhone: '9678901234',
    postedDate: '2026-07-03'
  },
  {
    id: 'job-7',
    titleEn: 'Grocery Delivery Boy (No Vehicle Required)',
    titleHi: 'किराना डिलीवरी बॉय (वाहन की आवश्यकता नहीं)',
    titleTe: 'కిరాణా డెలివరీ బాయ్ (బండి అవసరం లేదు)',
    category: 'delivery',
    salaryEn: '₹15,000 / month + Incentives',
    salaryHi: '₹15,000 / महीना + इंसेंटिव',
    salaryTe: 'నెలకి ₹15,000 + అదనపు ప్రోత్సాహకాలు',
    locationEn: 'Kondapur, Hyderabad',
    locationHi: 'कोंडापुर, हैदराबाद',
    locationTe: 'కొండాపూర్, హైదరాబాద్',
    descriptionEn: 'Deliver fresh groceries to nearby apartments using a store-provided electric bicycle.',
    descriptionHi: 'स्टोर द्वारा प्रदान की गई इलेक्ट्रिक साइकिल का उपयोग करके पास के अपार्टमेंट में ताज़ा किराना सामान पहुँचाना।',
    descriptionTe: 'స్టోర్ ఇచ్చిన ఎలక్ట్రిక్ సైకిల్ ద్వారా దగ్గరలోని అపార్ట్‌మెంట్లకు కిరాణా సరుకులను డెలివరీ చేయడం.',
    rulesEn: [
      'Handle grocery packets gently so items like eggs or tomatoes do not break.',
      'Check the address twice and talk politely with customers at the door.',
      'Keep the electric bicycle locked when entering buildings.',
      'Return the cash collected from customers to the store counter immediately.'
    ],
    rulesHi: [
      'किराने के पैकेटों को सावधानी से संभालें ताकि अंडे या टमाटर जैसी चीजें न टूटें।',
      'पता दो बार जांचें और दरवाजे पर ग्राहकों से विनम्रता से बात करें।',
      'इमारतों में प्रवेश करते समय इलेक्ट्रिक साइकिल को हमेशा लॉक करें।',
      'ग्राहकों से लिया गया पैसा तुरंत स्टोर काउंटर पर जमा करें।'
    ],
    rulesTe: [
      'కూరగాయలు, గుడ్లు, టమోటాలు వంటివి పాడవకుండా జాగ్రత్తగా డెలివరీ చేయాలి.',
      'చిరునామాను సరిగ్గా చూసుకోండి మరియు కస్టమర్లతో తలుపు వద్ద మర్యాదగా మాట్లాడండి.',
      'భవనాలలోకి వెళ్లేటప్పుడు ఎలక్ట్రిక్ సైకిల్‌ను లాక్ చేయండి.',
      'కస్టమర్ల నుండి వసూలు చేసిన నగదును వెంటనే స్టోర్ కౌంటర్‌లో అప్పగించాలి.'
    ],
    employerName: 'Sanjay Rawat (Operations Lead)',
    employerPhone: '9789012345',
    postedDate: '2026-07-06'
  },
  {
    id: 'job-8',
    titleEn: 'Vegetable Market Helper',
    titleHi: 'सब्जी मंडी सहायक',
    titleTe: 'కూరగాయల మార్కెట్ సహాయకుడు',
    category: 'helper',
    salaryEn: '₹11,500 / month',
    salaryHi: '₹11,500 / महीना',
    salaryTe: 'నెలకి ₹11,500',
    locationEn: 'Bowenpally, Hyderabad',
    locationHi: 'बोवेनपल्ली, हैदराबाद',
    locationTe: 'బోయిన్‌పల్లి, హైదరాబాద్',
    descriptionEn: 'Unload vegetable sacks from trucks, sort vegetables, weigh them for customers.',
    descriptionHi: 'ट्रकों से सब्जी की बोरियां उतारना, सब्जियों को छांटना, ग्राहकों के लिए उनका वजन करना।',
    descriptionTe: 'ట్రక్కుల నుండి కూరగాయల బస్తాలను దించడం, కూరగాయలను వేరు చేయడం, కస్టమర్ల కోసం బరువు తూచడం.',
    rulesEn: [
      'Arrive early morning by 4:00 AM as market operations start early.',
      'Maintain honesty while weighing vegetables; do not cheat.',
      'Store wet vegetables in shade to keep them fresh.',
      'Be helpful and assist elders in carrying heavy bags to their vehicles.'
    ],
    rulesHi: [
      'सुबह 4:00 बजे जल्दी पहुंचें क्योंकि मंडी का काम जल्दी शुरू होता है।',
      'सब्जियों को तौलते समय ईमानदारी बरतें; धोखाधड़ी न करें।',
      'गीली सब्जियों को ताजा रखने के लिए छाया में रखें।',
      'मददगार बनें और बुजुर्गों के भारी थैलों को उनके वाहनों तक ले जाने में मदद करें।'
    ],
    rulesTe: [
      'మార్కెట్ పనులు త్వరగా ప్రారంభమవుతాయి కాబట్టి ఉదయం 4:00 గంటలకల్లా చేరుకోవాలి.',
      'కూరగాయలు తూచేటప్పుడు నిజాయితీగా ఉండండి, మోసం చేయవద్దు.',
      'కూరగాయలు తాజాగా ఉండటానికి తడి కూరగాయలను నీడలో ఉంచండి.',
      'పెద్దవారికి వారి బరువైన సంచులను వారి బండ్ల వద్దకు మోయడానికి సహాయం చేయండి.'
    ],
    employerName: 'Mallaiah Goud (Wholesale Merchant)',
    employerPhone: '9890123456',
    postedDate: '2026-07-05'
  },
  {
    id: 'job-9',
    titleEn: 'Restaurant Kitchen Helper',
    titleHi: 'रेस्टोरेंट रसोई सहायक',
    titleTe: 'రెస్టారెంట్ కిచెన్ హెల్పర్',
    category: 'kitchen',
    salaryEn: '₹12,500 / month + Free Food',
    salaryHi: '₹12,500 / महीना + मुफ्त भोजन',
    salaryTe: 'నెలకి ₹12,500 + ఉచిత భోజనం',
    locationEn: 'Jubilee Hills, Hyderabad',
    locationHi: 'जुबली हिल्स, हैदराबाद',
    locationTe: 'జుబ్లీహిల్స్, హైదరాబాద్',
    descriptionEn: 'Wash dishes, chop vegetables, clean tables and keep kitchen floor non-slippery.',
    descriptionHi: 'बर्तन धोना, सब्जियां काटना, टेबल साफ करना और रसोई के फर्श को सूखा रखना।',
    descriptionTe: 'గిన్నెలు కడగడం, కూరగాయలు కోయడం, టేబుల్స్ శుభ్రం చేయడం మరియు వంటగది నేలను జారకుండా ఉంచడం.',
    rulesEn: [
      'Always wash hands with soap before touching any food items.',
      'Be extremely careful while using sharp knives and hot stoves.',
      'Wear hairnets and clean aprons provided by the restaurant.',
      'Do not waste ingredients or food items.'
    ],
    rulesHi: [
      'खाद्य पदार्थों को छूने से पहले हमेशा हाथों को साबुन से धोएं।',
      'तेज चाकू और गर्म चूल्हे का उपयोग करते समय अत्यधिक सावधानी बरतें।',
      'रेस्टोरेंट द्वारा दिए गए हेयरनेट और साफ एप्रन पहनें।',
      'सामग्री या भोजन बर्बाद न करें।'
    ],
    rulesTe: [
      'ఆహార పదార్థాలను తాకే ముందు చేతులు సబ్బుతో బాగా కడుక్కోవాలి.',
      'కత్తులు మరియు వేడి స్టవ్‌లను ఉపయోగించేటప్పుడు చాలా జాగ్రత్తగా ఉండండి.',
      'హెయిర్ నెట్ మరియు శుభ్రమైన ఆప్రాన్ ధరించాలి.',
      'ఆహార పదార్థాలను వృధా చేయవద్దు.'
    ],
    employerName: 'Chef Prabhakar (Kitchen In-charge)',
    employerPhone: '9901234567',
    postedDate: '2026-07-06'
  },
  {
    id: 'job-10',
    titleEn: 'Society Garden Mali / Helper',
    titleHi: 'सोसाइटी गार्डन माली / सहायक',
    titleTe: 'సొసైటీ గార్డెన్ మాలీ / సహాయకుడు',
    category: 'gardener',
    salaryEn: '₹11,000 / month',
    salaryHi: '₹11,000 / महीना',
    salaryTe: 'నెలకి ₹11,000',
    locationEn: 'Banjara Hills, Hyderabad',
    locationHi: 'बंजारा हिल्स, हैदराबाद',
    locationTe: 'బంజారాహిల్స్, హైదరాబాద్',
    descriptionEn: 'Water the plants morning and evening, cut dry grass, clean dry leaves from pathways.',
    descriptionHi: 'सुबह और शाम पौधों को पानी देना, सूखी घास काटना, रास्तों से सूखे पत्ते साफ करना।',
    descriptionTe: 'ఉదయం మరియు సాయంత్రం మొక్కలకు నీరు పోయడం, ఎండిన గడ్డిని కత్తిరించడం, ఆకులను శుభ్రం చేయడం.',
    rulesEn: [
      'Do not waste water; use the hose pipe only as directed.',
      'Clean and keep gardening tools back in the lockroom every evening.',
      'Be polite to residents who walk in the garden.',
      'Do not pluck flowers or let kids damage delicate plants.'
    ],
    rulesHi: [
      'पानी बर्बाद न करें; निर्देशानुसार ही पाइप का उपयोग करें।',
      'हर शाम बागवानी के औजारों को साफ करके लॉकरूम में वापस रखें।',
      'बगीचे में टहलने वाले निवासियों के साथ विनम्र व्यवहार करें।',
      'फूल न तोड़ें और बच्चों को नाजुक पौधों को नुकसान न पहुँचाने दें।'
    ],
    rulesTe: [
      'నీటిని వృధా చేయవద్దు, చెప్పిన విధంగానే పైపును ఉపయోగించండి.',
      'ప్రతిరోజూ సాయంత్రం తోటపని పనిముట్లను శుభ్రం చేసి స్టోర్ రూమ్‌లో పెట్టాలి.',
      'తోటలోకి వచ్చే వారితో మర్యాదగా మాట్లాడండి.',
      'పూలను కోయవద్దు మరియు పిల్లలు మొక్కలను నాశనం చేయకుండా చూడండి.'
    ],
    employerName: 'Ananth Kumar (Society Manager)',
    employerPhone: '9012345678',
    postedDate: '2026-07-04'
  },
  {
    id: 'job-11',
    titleEn: 'Commercial Laundry Helper',
    titleHi: 'लॉन्ड्री सहायक',
    titleTe: 'లాండ్రీ సహాయకుడు',
    category: 'laundry',
    salaryEn: '₹12,000 / month',
    salaryHi: '₹12,000 / महीना',
    salaryTe: 'నెలకి ₹12,000',
    locationEn: 'Dilsukhnagar, Hyderabad',
    locationHi: 'दिलसुखनगर, हैदराबाद',
    locationTe: 'దిల్‌సుఖ్‌నగర్, హైదరాబాద్',
    descriptionEn: 'Sort clothes by color, put clothes in washing machines, dry them, and fold ironed clothes.',
    descriptionHi: 'कपड़ों को रंग के अनुसार अलग करना, वाशिंग मशीन में डालना, सुखाना और इस्त्री किए कपड़ों को मोड़ना।',
    descriptionTe: 'బట్టలను రంగుల వారీగా వేరు చేయడం, వాషింగ్ మెషీన్లలో వేయడం, ఆరబెట్టడం మరియు ఇస్త్రీ చేసిన బట్టలను మడతపెట్టడం.',
    rulesEn: [
      'Always double check pockets of clothes for money, keys or phones before washing.',
      'Do not mix white clothes with colored clothes under any condition.',
      'Handle ironed clothes carefully so they do not wrinkle.',
      'Be regular and do not take leaves without prior information.'
    ],
    rulesHi: [
      'धोने से पहले कपड़ों की जेबों में पैसे, चाबी या फोन की अच्छी तरह जांच कर लें।',
      'सफेद कपड़ों को रंगीन कपड़ों के साथ बिल्कुल न मिलाएं।',
      'इस्त्री किए हुए कपड़ों को सावधानी से संभालें ताकि उन पर सिलवटें न पड़ें।',
      'नियमित रहें और बिना पूर्व सूचना के छुट्टी न लें।'
    ],
    rulesTe: [
      'ఉతకడానికి ముందు బట్టల జేబులలో డబ్బులు, తాళాలు ఉన్నాయేమో తప్పకుండా చూసుకోండి.',
      'తెల్లటి బట్టలను రంగు బట్టలతో కలిపి ఎప్పుడూ ఉతకవద్దు.',
      'ఇస్త్రీ చేసిన బట్టలు నలిగిపోకుండా జాగ్రత్తగా అమర్చాలి.',
      'సరిగ్గా పనికి రావాలి, ముందుగా చెప్పకుండా సెలవులు తీసుకోకూడదు.'
    ],
    employerName: 'Satish Geller (Laundry Owner)',
    employerPhone: '9123456701',
    postedDate: '2026-07-05'
  },
  {
    id: 'job-12',
    titleEn: 'Home Maid / House Cleaner',
    titleHi: 'घरेलू कामगार / हाउस क्लीनर',
    titleTe: 'ఇంటి పనిమనిషి / క్లీనర్',
    category: 'cleaning',
    salaryEn: '₹9,000 / month (Part-Time)',
    salaryHi: '₹9,000 / महीना (अंशकालिक)',
    salaryTe: 'నెలకి ₹9,000 (పార్ట్-టైమ్)',
    locationEn: 'Tarnaka, Hyderabad',
    locationHi: 'तारनाका, हैदराबाद',
    locationTe: 'తార్నాక, హైదరాబాద్',
    descriptionEn: 'Sweep, mop, wash dishes and clean bathrooms daily for a family apartment.',
    descriptionHi: 'एक पारिवारिक अपार्टमेंट के लिए रोजाना झाड़ू, पोछा लगाना, बर्तन धोना और बाथरूम साफ करना।',
    descriptionTe: 'ఒక ఫ్యామిలీ అపార్ట్‌మెంట్‌లో రోజూ ఇల్లు ఊడ్చడం, తుడవడం, గిన్నెలు కడగడం మరియు బాత్రూమ్ శుభ్రం చేయడం.',
    rulesEn: [
      'Be extremely trustworthy and do not touch expensive items or cash in the house.',
      'Arrive exactly on time as scheduled by the family.',
      'Clean corners of rooms thoroughly; do not leave dust.',
      'If you cannot come, inform the house owner one day in advance.'
    ],
    rulesHi: [
      'अत्यंत विश्वसनीय बनें और घर में रखी महंगी चीजों या नकदी को न छुएं।',
      'परिवार द्वारा निर्धारित समय पर बिल्कुल समय से पहुंचें।',
      'कमरों के कोनों की अच्छी तरह सफाई करें; धूल न छोड़ें।',
      'यदि आप नहीं आ सकते हैं, तो एक दिन पहले घर के मालिक को सूचित करें।'
    ],
    rulesTe: [
      'నమ్మకంగా ఉండాలి, ఇంట్లో ఉన్న విలువైన వస్తువులు లేదా డబ్బు ముట్టుకోకూడదు.',
      'ఇంటి యజమానులు చెప్పిన సమయానికి ఖచ్చితంగా రావాలి.',
      'ఇంటి మూలలను కూడా శుభ్రంగా తుడవాలి, దుమ్ము లేకుండా చూడాలి.',
      'ఒకవేళ రావడం కుదరకపోతే ఒక రోజు ముందే యజమానికి సమాచారం ఇవ్వాలి.'
    ],
    employerName: 'Lakshmi Prasanna (Home Owner)',
    employerPhone: '9234567812',
    postedDate: '2026-07-06'
  },
  {
    id: 'job-13',
    titleEn: 'Construction Site Loader',
    titleHi: 'निर्माण स्थल लोडर',
    titleTe: 'భవన నిర్మాణ కార్మికుడు',
    category: 'construction',
    salaryEn: '₹16,000 / month',
    salaryHi: '₹16,000 / महीना',
    salaryTe: 'నెలకి ₹16,000',
    locationEn: 'Begumpet, Hyderabad',
    locationHi: 'बेगमपेट, हैदराबाद',
    locationTe: 'బేగంపేట, హైదరాబాద్',
    descriptionEn: 'Carry bricks, sand, cement bags, mix cement, clean debris from construction site floors.',
    descriptionHi: 'ईंटें, रेत, सीमेंट की बोरियां ढोना, सीमेंट मिलाना, निर्माण स्थल से मलबा साफ करना।',
    descriptionTe: 'ఇటుకలు, ఇసుక, సిమెంట్ బస్తాలను మోయడం, సిమెంట్ మిశ్రమాన్ని సిద్ధం చేయడం, వ్యర్థాలను శుభ్రం చేయడం.',
    rulesEn: [
      'Always wear your yellow safety helmet and steel-toed boots.',
      'Follow instructions of the supervisor very carefully.',
      'Do not smoke or consume tobacco on the construction site.',
      'Keep pathways clear of sharp nails and metal pieces.'
    ],
    rulesHi: [
      'हमेशा अपना पीला सुरक्षा हेलमेट और सुरक्षा जूते पहनें।',
      'सुपरवाइजर के निर्देशों का बहुत ध्यान से पालन करें।',
      'निर्माण स्थल पर धूम्रपान या तंबाकू का सेवन न करें।',
      'रास्तों को नुकीली कीलों और लोहे के टुकड़ों से मुक्त रखें।'
    ],
    rulesTe: [
      'ఎల్లప్పుడూ పసుపు రంగు సేఫ్టీ హెల్మెట్ మరియు బూట్లు ధరించాలి.',
      'సూపర్‌వైజర్ చెప్పిన సూచనలను చాలా జాగ్రత్తగా పాటించాలి.',
      'నిర్మాణ స్థలంలో ధూమపానం లేదా పొగాకు నమలడం చేయవద్దు.',
      'దారిలో మేకులు, పదునైన ఇనుప ముక్కలు లేకుండా చూసుకోవాలి.'
    ],
    employerName: 'Mahesh Reddy (Site Supervisor)',
    employerPhone: '9345678923',
    postedDate: '2026-07-04'
  },
  {
    id: 'job-14',
    titleEn: 'E-commerce Warehouse Packer',
    titleHi: 'वेयरहाउस पैकर',
    titleTe: 'వేర్‌హౌస్ ప్యాకర్',
    category: 'helper',
    salaryEn: '₹14,500 / month',
    salaryHi: '₹14,500 / महीना',
    salaryTe: 'నెలకి ₹14,500',
    locationEn: 'Uppal, Hyderabad',
    locationHi: 'उप्पल, हैदराबाद',
    locationTe: 'ఉప్పల్, హైదరాబాద్',
    descriptionEn: 'Pack ordered items into cardboard boxes, apply tape, stick barcodes, and arrange boxes in racks.',
    descriptionHi: 'ऑर्डर किए गए सामान को गत्ते के डिब्बों में पैक करना, टेप लगाना, बारकोड चिपकाना और बक्से रैक में रखना।',
    descriptionTe: 'ఆర్డర్ చేసిన వస్తువులను కార్డ్‌బోర్డ్ పెట్టెలలో ప్యాక్ చేయడం, టేప్ వేయడం, బార్‌కోడ్లు అంటించడం.',
    rulesEn: [
      'Double check that correct item is packed inside the correct box.',
      'Work quickly to meet daily warehouse packing counts.',
      'Keep your workstation clean and dispose of extra cardboard/tape roll waste.',
      'Report damaged or broken items to supervisor immediately.'
    ],
    rulesHi: [
      'दोबारा जांचें कि सही सामान सही डिब्बे के अंदर पैक किया गया है।',
      'दैनिक पैकिंग संख्या को पूरा करने के लिए तेजी से काम करें।',
      'अपने काम की जगह को साफ रखें और अतिरिक्त गत्ते या टेप के कचरे को फेंकें।',
      'क्षतिग्रस्त या टूटे हुए सामान की सूचना तुरंत सुपरवाइजर को दें।'
    ],
    rulesTe: [
      'సరైన పెట్టెలో సరైన వస్తువు ప్యాక్ చేయబడిందో లేదో సరిచూసుకోండి.',
      'రోజూ ఇచ్చిన ప్యాకింగ్ లక్ష్యాలను చేరుకోవడానికి త్వరగా పనిచేయాలి.',
      'మీ పని స్థలాన్ని శుభ్రంగా ఉంచుకోండి, వ్యర్థ కాగితాలను డబ్బాలలో వేయండి.',
      'పాడైపోయిన లేదా విరిగిపోయిన వస్తువుల గురించి వెంటనే సూపర్‌వైజర్‌కు చెప్పాలి.'
    ],
    employerName: 'Vinay Rao (Warehouse Manager)',
    employerPhone: '9456789034',
    postedDate: '2026-07-06'
  },
  {
    id: 'job-15',
    titleEn: 'Car Cleaning Assistant',
    titleHi: 'कार सफाई सहायक',
    titleTe: 'కార్ క్లీనింగ్ సహాయకుడు',
    category: 'cleaning',
    salaryEn: '₹11,500 / month',
    salaryHi: '₹11,500 / महीना',
    salaryTe: 'నెలకి ₹11,500',
    locationEn: 'Yousufguda, Hyderabad',
    locationHi: 'यूसुफगुड़ा, हैदराबाद',
    locationTe: 'యూసుఫ్‌గూడ, హైదరాబాద్',
    descriptionEn: 'Wash cars daily morning using microfiber clothes, vacuum car interiors and polish tires.',
    descriptionHi: 'माइक्रोफाइबर कपड़ों का उपयोग करके रोजाना सुबह कार धोना, वैक्यूम करना और टायर पॉलिश करना।',
    descriptionTe: 'రోజూ ఉదయం మైక్రోఫైబర్ క్లాత్‌లతో కార్లను కడగడం, లోపలి భాగాన్ని శుభ్రం చేయడం, టైర్లను పాలిష్ చేయడం.',
    rulesEn: [
      'Do not scratch the car surface; use only microfiber cloths.',
      'Ensure windows are completely closed before spraying water.',
      'Return the car keys to owners safely after completing interior cleaning.',
      'Report any existing scratch or damage to the owner before washing.'
    ],
    rulesHi: [
      'कार की सतह पर खरोंच न लगाएं; केवल माइक्रोफाइबर कपड़ों का उपयोग करें।',
      'पानी छिड़कने से पहले सुनिश्चित करें कि खिड़कियां पूरी तरह से बंद हों।',
      'सफाई पूरी करने के बाद कार की चाबी मालिकों को सुरक्षित वापस लौटाएं।',
      'धोने से पहले कार पर मौजूद किसी भी खरोंच या नुकसान की सूचना मालिक को दें।'
    ],
    rulesTe: [
      'కారుపై గీతలు పడకుండా చూడండి, మైక్రోఫైబర్ బట్టలను మాత్రమే ఉపయోగించండి.',
      'నీరు చల్లే ముందు కారు కిటికీలు పూర్తిగా మూసి ఉన్నాయో లేదో చూసుకోండి.',
      'లోపల శుభ్రం చేసిన తర్వాత కారు తాళాలను యజమానికి జాగ్రత్తగా ఇవ్వాలి.',
      'కడగడానికి ముందే కారుపై ఏమైనా గీతలు ఉంటే యజమానికి చూపించాలి.'
    ],
    employerName: 'Suresh Chandra (Agency Owner)',
    employerPhone: '9567890145',
    postedDate: '2026-07-05'
  },
  {
    id: 'job-16',
    titleEn: 'Mall Trolley Retriever',
    titleHi: 'मॉल ट्रॉली सहायक',
    titleTe: 'మాల్ ట్రాలీ సహాయకుడు',
    category: 'helper',
    salaryEn: '₹10,000 / month',
    salaryHi: '₹10,000 / महीना',
    salaryTe: 'నెలకి ₹10,000',
    locationEn: 'Kukatpally, Hyderabad',
    locationHi: 'कूकटपल्ली, हैदराबाद',
    locationTe: 'కూకట్‌పల్లి, హైదరాబాద్',
    descriptionEn: 'Collect scattered shopping trolleys from parking lots and floors, return them to the main gate.',
    descriptionHi: 'पार्किंग और मंजिलों से बिखरी हुई शॉपिंग ट्रॉलियों को इकट्ठा करना, उन्हें मुख्य गेट पर वापस लाना।',
    descriptionTe: 'మాల్ లోపల మరియు పార్కింగ్ ఏరియాలో ఉన్న షాపింగ్ ట్రాలీలను సేకరించి మెయిన్ గేట్ వద్దకు చేర్చడం.',
    rulesEn: [
      'Never hit any cars in the parking lot while moving a line of trolleys.',
      'Gently retrieve trolleys from customers without pushing or rushing.',
      'Arrange trolleys neatly in straight lines so they look disciplined.',
      'Wear high-visibility fluorescent jacket in the parking area.'
    ],
    rulesHi: [
      'ट्रॉलियों को ले जाते समय पार्किंग में किसी भी कार को न छुएं।',
      'जल्दबाजी या धक्का दिए बिना ग्राहकों से ट्रॉलियां विनम्रता से लें।',
      'ट्रॉलियों को सीधी रेखाओं में व्यवस्थित करें ताकि वे देखने में अच्छी लगें।',
      'पार्किंग क्षेत्र में उच्च-दृश्यता (चमकीली) जैकेट अवश्य पहनें।'
    ],
    rulesTe: [
      'ట్రాలీలను వరుసగా తీసుకెళ్లేటప్పుడు పార్కింగ్‌లోని కార్లకు తగలకుండా చూసుకోవాలి.',
      'కస్టమర్ల నుండి ట్రాలీలను నెమ్మదిగా, మర్యాదగా తీసుకోవాలి.',
      'ట్రాలీలను అందంగా ఒకే వరుసలో అమర్చాలి.',
      'పార్కింగ్ ఏరియాలో ఉన్నప్పుడు ప్రకాశవంతమైన సేఫ్టీ జాకెట్ ధరించాలి.'
    ],
    employerName: 'Ravi Teja (Mall Admin)',
    employerPhone: '9678901256',
    postedDate: '2026-07-06'
  },
  {
    id: 'job-17',
    titleEn: 'Tea Shop Boiler Helper',
    titleHi: 'चाय की दुकान का सहायक',
    titleTe: 'టీ షాప్ బాయిలర్ హెల్పర్',
    category: 'kitchen',
    salaryEn: '₹11,000 / month + Daily Tips',
    salaryHi: '₹11,000 / महीना + दैनिक टिप्स',
    salaryTe: 'నెలకి ₹11,000 + రోజువారీ టిప్స్',
    locationEn: 'Chandanagar, Hyderabad',
    locationHi: 'चंदा नगर, हैदराबाद',
    locationTe: 'చందానగర్, హైదరాబాద్',
    descriptionEn: 'Boil milk, wash glass cups, serve hot tea and snacks to tables, clean tables.',
    descriptionHi: 'दूध उबालना, कांच के कप धोना, टेबल पर गर्म चाय और स्नैक्स परोसना, टेबल साफ करना।',
    descriptionTe: 'పాలు వేడి చేయడం, గ్లాసులు కడగడం, టేబుల్స్‌పై టీ మరియు స్నాక్స్ అందించడం, టేబుల్స్ శుభ్రం చేయడం.',
    rulesEn: [
      'Do not slip or spill hot tea while serving; walk carefully.',
      'Keep tea glasses perfectly clean with hot water wash.',
      'Smile at regular customers and count cash change carefully.',
      'Keep the tea counter spotless and clean daily evening.'
    ],
    rulesTe: [
      'టీ ఇచ్చేటప్పుడు వలకకుండా జాగ్రత్తగా నడవాలి.',
      'గ్లాసులను వేడి నీటితో బాగా కడిగి శుభ్రంగా ఉంచాలి.',
      'కస్టమర్లతో చిరునవ్వుతో మాట్లాడండి, చిల్లర సరిగ్గా లెక్కబెట్టి ఇవ్వండి.',
      'టీ కౌంటర్ ఎల్లప్పుడూ దుమ్ము లేకుండా శుభ్రంగా ఉండాలి.'
    ],
    rulesHi: [
      'परोसते समय गर्म चाय न गिराएं; सावधानी से चलें।',
      'चाय के गिलासों को गर्म पानी से धोकर पूरी तरह साफ रखें।',
      'नियमित ग्राहकों को देखकर मुस्कुराएं और पैसे ध्यान से लें।',
      'चाय काउंटर को रोजाना शाम को अच्छी तरह साफ करें।'
    ],
    employerName: 'Prasad (Tea Stall Owner)',
    employerPhone: '9789012367',
    postedDate: '2026-07-07'
  },
  {
    id: 'job-18',
    titleEn: 'Hospital Ward Helper / Attendant',
    titleHi: 'अस्पताल वार्ड सहायक',
    titleTe: 'హాస్పిటల్ వార్డ్ హెల్పర్',
    category: 'cleaning',
    salaryEn: '₹13,000 / month',
    salaryHi: '₹13,000 / महीना',
    salaryTe: 'నెలకి ₹13,000',
    locationEn: 'LB Nagar, Hyderabad',
    locationHi: 'एलबी नगर, हैदराबाद',
    locationTe: 'ఎల్బీనగర్, హైదరాబాద్',
    descriptionEn: 'Help move patients on wheelchairs, bring medicine packets from shop, change ward bedsheets.',
    descriptionHi: 'मरीजों को व्हीलचेयर पर ले जाने में मदद करना, दुकान से दवाएं लाना, वार्ड की चादरें बदलना।',
    descriptionTe: 'రోగులను వీల్‌చైర్‌లపై తీసుకెళ్లడం, మందుల షాప్ నుండి మందులు తేవడం, వార్డు బెడ్‌షీట్లు మార్చడం.',
    rulesEn: [
      'Always wear medical mask and sanitise hands before and after touching any patient.',
      'Talk very softly to respect sick patients.',
      'Be extremely fast when nurses or doctors call for help.',
      'Follow hospital waste disposal rules; put red/blue plastics in separate bins.'
    ],
    rulesHi: [
      'मरीजों को छूने से पहले और बाद में हमेशा मास्क पहनें और हाथ साफ करें।',
      'बीमार मरीजों का सम्मान करने के लिए बहुत धीरे बात करें।',
      'नर्सों या डॉक्टरों द्वारा बुलाए जाने पर तुरंत काम करें।',
      'अस्पताल के कचरा निपटान नियमों का पालन करें; कचरा सही कूड़ेदान में डालें।'
    ],
    rulesTe: [
      'రోగులను ముట్టుకునే ముందు మరియు తర్వాత చేతులు శానిటైజ్ చేసుకోవాలి మరియు మాస్క్ ధరించాలి.',
      'రోగుల వద్ద చాలా నెమ్మదిగా మాట్లాడాలి.',
      'డాక్టర్లు లేదా నర్సులు పిలిచినప్పుడు చాలా చురుగ్గా పనిచేయాలి.',
      'హాస్పిటల్ రూల్స్ ప్రకారం వ్యర్థాలను వేరువేరు డబ్బాలలో వేయాలి.'
    ],
    employerName: 'Dr. Karunakar (Administrator)',
    employerPhone: '9890123478',
    postedDate: '2026-07-06'
  },
  {
    id: 'job-19',
    titleEn: 'Electrician Helper (No Skills Required)',
    titleHi: 'इलेक्ट्रीशियन सहायक (किसी कौशल की आवश्यकता नहीं)',
    titleTe: 'ఎలక్ట్రీషియన్ సహాయకుడు (అనుభవం అవసరం లేదు)',
    category: 'construction',
    salaryEn: '₹12,500 / month',
    salaryHi: '₹12,500 / महीना',
    salaryTe: 'నెలకి ₹12,500',
    locationEn: 'Charminar, Hyderabad',
    locationHi: 'चारमीनार, हैदराबाद',
    locationTe: 'చార్మినార్, హైదరాబాద్',
    descriptionEn: 'Carry wire rolls, hold the ladder, hand tools to main electrician, clean drilling waste.',
    descriptionHi: 'तार के बंडल ले जाना, सीढ़ी पकड़ना, मुख्य इलेक्ट्रीशियन को औजार देना, ड्रिलिंग का कचरा साफ करना।',
    descriptionTe: 'వైర్ రోల్స్ మోయడం, నిచ్చెన పట్టుకోవడం, మెయిన్ ఎలక్ట్రీషియన్‌కు పనిముట్లు అందించడం.',
    rulesEn: [
      'Never touch a live electric wire; always wear insulated rubber slippers.',
      'Hold the ladder steady with both hands so the main electrician is safe.',
      'Listen carefully and hand over the exact tool asked for (e.g., screwdriver, tester).',
      'Keep nails, screws, and tools neatly arranged in the tool bag.'
    ],
    rulesHi: [
      'कभी भी नंगे बिजली के तारों को न छुएं; हमेशा रबर की चप्पलें पहनें।',
      'सीढ़ी को दोनों हाथों से मजबूती से पकड़ें ताकि मुख्य इलेक्ट्रीशियन सुरक्षित रहे।',
      'ध्यान से सुनें और वही औजार दें जो मांगा गया है (जैसे स्क्रूड्राइवर, टेस्टर)।',
      'कीलें, पेच और औजारों को टूल बैग में व्यवस्थित रखें।'
    ],
    rulesTe: [
      'కరెంట్ వైర్లను ఎప్పుడూ చేత్తో ముట్టుకోవద్దు, రబ్బరు చెప్పులు తప్పకుండా ధరించాలి.',
      'మెయిన్ ఎలక్ట్రీషియన్ పడిపోకుండా నిచ్చెనను రెండు చేతులతో గట్టిగా పట్టుకోవాలి.',
      'చెప్పేది శ్రద్ధగా విని అడిగిన టూల్స్ (టెస్టర్, స్క్రూడ్రైవర్) అందించాలి.',
      'మేకులు, స్క్రూలను టూల్ బ్యాగ్‌లో పద్ధతిగా అమర్చాలి.'
    ],
    employerName: 'Anwar Bhai (Senior Electrician)',
    employerPhone: '9901234589',
    postedDate: '2026-07-07'
  },
  {
    id: 'job-20',
    titleEn: 'Gardening & Nursery Helper',
    titleHi: 'नर्सरी माली सहायक',
    titleTe: 'నర్సరీ మాలీ సహాయకుడు',
    category: 'gardener',
    salaryEn: '₹11,000 / month',
    salaryHi: '₹11,000 / महीना',
    salaryTe: 'నెలకి ₹11,000',
    locationEn: 'Mehdipatnam, Hyderabad',
    locationHi: 'मेहदीपट्टनम, हैदराबाद',
    locationTe: 'మెహదీపట్నం, హైదరాబాద్',
    descriptionEn: 'Fill soil in plastic bags, arrange flower pots, water baby saplings, load plants in autos.',
    descriptionHi: 'प्लास्टिक की थैलियों में मिट्टी भरना, गमलों को व्यवस्थित करना, छोटे पौधों को पानी देना।',
    descriptionTe: 'ప్లాస్టిక్ కవర్లలో మట్టి నింపడం, కుండీలను సర్దడం, చిన్న మొక్కలకు నీరు పోయడం.',
    rulesEn: [
      'Handle delicate flower pots carefully; do not break them.',
      'Do not keep plastic waste or dry leaves on nursery grounds.',
      'Greet nursery visitors and show them where flower sections are.',
      'Protect plants from excessive direct hot sun when directed.'
    ],
    rulesHi: [
      'नाजुक गमलों को सावधानी से संभालें; उन्हें तोड़े नहीं।',
      'नर्सरी के मैदान में प्लास्टिक कचरा या सूखे पत्ते न रखें।',
      'आने वाले लोगों का स्वागत करें और उन्हें फूलों के स्थान दिखाएं।',
      'निर्देशानुसार पौधों को बहुत तेज धूप से बचाएं।'
    ],
    rulesTe: [
      'మొక్కల కుండీలను చాలా జాగ్రత్తగా పట్టుకోవాలి, పగలగొట్టవద్దు.',
      'నర్సరీ ప్రాంగణంలో ప్లాస్టిక్ వ్యర్థాలు వేయవద్దు.',
      'నర్సరీకి వచ్చే కస్టమర్లను పలకరించి వారికి కావలసిన మొక్కలను చూపించాలి.',
      'మొక్కలను ఎండ తీవ్రత తగలకుండా నీడలో ఉంచాలి.'
    ],
    employerName: 'Krishna Murthy (Nursery Owner)',
    employerPhone: '9012345690',
    postedDate: '2026-07-07'
  }
];
