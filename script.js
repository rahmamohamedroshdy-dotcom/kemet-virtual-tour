const $ = sel => document.querySelector(sel);
const $$ = sel => Array.from(document.querySelectorAll(sel));


let currentLang = 'ar';
let currentTheme = 'dark';
let activeSection = 'tourism';
let activeHeritageCategoryKey = null;


const splash = $('#splash'), settings = $('#settings'), login = $('#login'),
      choose = $('#choose'), dashboard = $('#dashboard'),
      toSettingsBtn = $('#toSettings'), splashMute = $('#splashMute'),
      saveSettings = $('#saveSettings'), langSelect = $('#langSelect'),
      themeSelect = $('#themeSelect'), bgMusic = $('#bgMusic'),
      loginBtn = $('#loginBtn'), guestBtn = $('#guestBtn'),
      togglePass = $('#togglePass'), emailInput = $('#email'), passwordInput = $('#password'),
      heritageCard = $('#heritageCard'), tourismCard = $('#tourismCard'),
      cardsContainer = $('#cardsContainer'), searchInput = $('#searchInput'),
      musicToggle = $('#musicToggle'), themeToggle = $('#themeToggle'),
      logoutBtn = $('#logout'), landmarkModal = $('#landmarkModal'),
      closeModal = $('#closeModal'), closeModalBottom = $('#closeModalBottom'),
      modalImg = $('#modalImg'), modalTitle = $('#modalTitle'),
      modalType = $('#modalType'), modalCategory = $('#modalCategory'),
      modalHistory = $('#modalHistory'), modalActivities = $('#modalActivities'),
      modalRestaurants = $('#modalRestaurants'), modalTickets = $('#modalTickets'),
      modalHours = $('#modalHours'), open360 = $('#open360'); 

const heritageCategoriesScreen = $('#heritage-categories');
const heritageCategoriesGrid = $('#heritageCategoriesGrid');
const backToChooseBtn = $('#backToChoose');
const heritageDashboard = $('#heritageDashboard');
const heritageSearchInput = $('#heritageSearchInput');
const heritageCardsContainer = $('#heritageCardsContainer');
const backToCategoriesBtn = $('#backToCategories');
const backToChooseFromTourismBtn = $('#backToChooseFromTourism');
const musicToggleHeritage = $('#musicToggleHeritage'); 
const heritageTitle = $('#heritageTitle'); 


// ===================================
// 2. بيانات الترجمة (I18N)
// ===================================

const I18N = {
  ar: {
    setup_title:"اختر إعدادات التطبيق", language_label:"اللغة / Language", theme_label:"المظهر / Theme",
    save_btn:"حفظ & متابعة", login_title:"تسجيل الدخول", choose_section:"اختر القسم الذي تود استكشافه",
    culture_title:"الثقافة & التراث", tourism_title:"المعالم السياحية", sub_welcome:"استكشف كنوز مصر",
    history_label:"التاريخ:", activities_label:"الأنشطة:", restaurants_label:"المطاعم:", ticket_label:"السعر:", hours_label:"المواعيد:",
    type_label: "النوع:", category_label: "الفئة:",
    heritage_choose_category: "اختر فئة التراث", back_btn: "العودة", close_btn: "إغلاق", 
    search_placeholder: "ابحث عن معلم...",
    sub_heritage_cat: "استكشف الكنوز الثقافية والتراثية",
    open_photo: "فتح الصورة" 
  },
  en: {
    setup_title:"Choose app settings", language_label:"Language", theme_label:"Theme",
    save_btn:"Save & Continue", login_title:"Login", choose_section:"Choose a section to explore",
    culture_title:"Culture & Heritage", tourism_title:"Tourist Landmarks", sub_welcome:"Explore Egypt's treasures",
    history_label:"History:", activities_label:"Activities:", restaurants_label:"Restaurants:", ticket_label:"Ticket:", hours_label:"Hours:",
    type_label: "Type:", category_label: "Category:",
    heritage_choose_category: "Choose Heritage Category", back_btn: "Back", close_btn: "Close", 
    search_placeholder: "Search for a landmark...",
    sub_heritage_cat: "Explore Cultural & Heritage Treasures",
    open_photo: "Open Photo" 
  },
  fr: {
    setup_title:"Choisissez les paramètres", language_label:"Langue", theme_label:"Thème",
    save_btn:"Enregistrer & Continuer", login_title:"Connexion", choose_section:"Choisissez une section",
    culture_title:"Culture & Patrimoine", tourism_title:"Sites touristiques", sub_welcome:"Explorez les trésors d'Égypte",
    history_label:"Histoire:", activities_label:"Activités:", restaurants_label:"Restaurants:", ticket_label:"Billet:", hours_label:"Horaires:",
    type_label: "Type:", category_label: "Catégorie:",
    heritage_choose_category: "Choisissez la catégorie", back_btn: "Retour", close_btn: "Fermer", 
    search_placeholder: "Recherchez un site...",
    sub_heritage_cat: "Explorez les trésors culturels et patrimoniaux",
    open_photo: "Ouvrir Photo" 
  },
  de: {
    setup_title:"Wähle Einstellungen", language_label:"Sprache", theme_label:"Theme",
    save_btn:"Speichern & Fortfahren", login_title:"Anmeldung", choose_section:"Wähle einen Bereich",
    culture_title:"Kultur & Erbe", tourism_title:"Sehenswürdigkeiten", sub_welcome:"Entdecke Ägyptens Schätze",
    history_label:"Geschichte:", activities_label:"Aktivitäten:", restaurants_label:"Restaurants:", ticket_label:"Eintritt:", hours_label:"Öffnungszeiten:",
    type_label: "Typ:", category_label: "Typ:",
    heritage_choose_category: "Wählen Sie die Kategorie", back_btn: "Zurück", close_btn: "Schließen", 
    search_placeholder: "Suche nach einem Wahrzeichen...",
    sub_heritage_cat: "Entdecken Sie kulturelle und historische Schätze",
    open_photo: "Foto öffnen" 
  }
};




const HERITAGE_CATEGORIES = [
    { key: 'crafts', title: {ar:'الحرف التقليدية', en:'Traditional Crafts', fr:'Artisanat Traditionnel', de:'Traditionelles Handwerk'}, image: 'Traditional Crafts.jfif' },
    { key: 'music', title: {ar:'الموسيقى & الأداء', en:'Music & Performance', fr:'Musique & Spectacle', de:'Musik & Aufführungen'}, image: 'Music & Performance.jfif' },
    { key: 'arts', title: {ar:'الفنون & المتاحف', en:'Arts & Museums', fr:'Arts & Musées', de:'Kunst & Museen'}, image: 'Arts & Museums.jfif' },
    { key: 'festival', title: {ar:'المهرجانات & الثقافة الشعبية', en:'Festivals & Folk Culture', fr:'Festivals & Culture Populaire', de:'Feste & Volkskultur'}, image: 'Festivals & Folk Culture.jfif' },
    { key: 'cuisine', title: {ar:'الأكل الشعبي', en:'Folk Cuisine', fr:'Cuisine Populaire', de:'Volksküche'}, image: 'cuisine.jfif' },
    { key: 'fashion', title: {ar:'الأزياء التراثية', en:'Heritage Fashion', fr:'Mode Patrimoniale', de:'Traditionelle Mode'}, image: 'Heritage.jfif' },
    { key: 'language', title: {ar:'اللغة الهيروغليفية', en:'Hieroglyphic Language', fr:'Langue Hiéroglyphe', de:'Hieroglyphische Sprache'}, image: 'hieroglyphs.jfif' },
    { key: 'architecture', title: {ar:'العمارة القديمة', en:'Ancient Architecture', fr:'Architecture Antique', de:'Antike Architektur'}, image: 'Ancient Architecture.jfif' }
];


const HERITAGE_DATA = [
  { id:'khayamiya', type:'heritage', category:'crafts', 
    title:{ar:'فن الخيامية',en:'Khayamiya Art', fr:'Art Khayamiya', de:'Khayamiya-Kunst'}, 
    image:'khayamiya.jfif', 
    history:{
      ar:'فن تطريز تراثي مصري باستخدام الأقمشة الملونة.', 
      en:'Traditional Egyptian textile art using colorful fabrics for appliqué.', 
      fr:'Art textile égyptien traditionnel utilisant des tissus colorés pour l\'appliqué.', 
      de:'Traditionelle ägyptische Textilkunst mit bunten Stoffen für Applikationen.'
    }, 
    activities:{
      ar:'ورش عمل في شارع الخيامية', 
      en:'Workshops in Khayamiya Street', 
      fr:'Ateliers dans la rue Khayamiya', 
      de:'Workshops in der Khayamiya-Straße'
    }, 
    tickets:{
      ar:'حسب الورشة', 
      en:'Depends on the workshop', 
      fr:'Selon l\'atelier', 
      de:'Abhängig vom Workshop'
    }, 
    hours:{
      ar:'8 ص - 8 م', 
      en:'8 AM - 8 PM', 
      fr:'8h - 20h', 
      de:'8:00 - 20:00'
    }
  },
  { id:'pottery', type:'heritage', category:'crafts', 
    title:{ar:'صناعة الفخار',en:'Pottery', fr:'Poterie', de:'Töpferei'}, 
    image:'pottery.jfif', 
    history:{
      ar:'حرفة قديمة جداً في مصر، وتتركز في قرية الفواخير.', 
      en:'A very ancient craft in Egypt, concentrated in the Al-Fawakhir village.', 
      fr:'A very ancient craft in Egypt, concentrated in the Al-Fawakhir village.', 
      de:'Ein sehr altes Handwerk in Ägypten, konzentriert im Dorf Al-Fawakhir.'
    }, 
    activities:{
      ar:'جولات مشاهدة الصناعة', 
      en:'Industry viewing tours', 
      fr:'Industry viewing tours', 
      de:'Besichtigungstouren der Herstellung'
    }, 
    tickets:{
      ar:'حسب الجولة', 
      en:'Depends on the tour', 
      fr:'Depends on the tour', 
      de:'Abhängig von der Tour'
    }, 
    hours:{
      ar:'10 ص - 6 م', 
      en:'10 AM - 6 PM', 
      fr:'10 AM - 6 PM', 
      de:'10:00 - 18:00'
    }
  },
  { id:'nubian_music', type:'heritage', category:'music', 
    title:{ar:'الموسيقى النوبية',en:'Nubian Music', fr:'Musique Nubienne', de:'Nubische Musik'}, 
    image:'nubian_music.jfif', 
    history:{
      ar:'موسيقى تعكس التراث النوبي الغني، وتستخدم فيها آلات مثل الطار.', 
      en:'Music reflecting rich Nubian heritage, using instruments like the Tar.', 
      fr:'Musique reflecting rich Nubian heritage, using instruments like the Tar.', 
      de:'Musik, die reiches nubisches Erbe widerspiegelt und Instrumente wie die Tar verwendet.'
    }, 
    activities:{
      ar:'حفلات في أسوان', 
      en:'Concerts in Aswan', 
      fr:'Concerts in Aswan', 
      de:'Konzerte in Assuan'
    }, 
    tickets:{
      ar:'حسب الحفل', 
      en:'Depends on the concert', 
      fr:'Depends on the concert', 
      de:'Abhängig vom Konzert'
    }, 
    hours:{
      ar:'مساءً', 
      en:'Evening', 
      fr:'Evening', 
      de:'Abends'
    }
  },
  { id:'saidi_dance', type:'heritage', category:'music', 
    title:{ar:'الرقص الصعيدي (العصا)',en:'Saidi Dance', fr:'Danse Saïdi (Bâton)', de:'Saidi-Tanz (Stock)'}, 
    image:'saidi_dance.jfif', 
    history:{
      ar:'رقصة شعبية تقليدية باستخدام العصا، تعبر عن الفتوه والرجولة.', 
      en:'A traditional folk dance using a stick, expressing chivalry and masculinity.', 
      fr:'A traditional folk dance using a stick, expressing chivalry and masculinity.', 
      de:'Ein traditioneller Volkstanz mit Stock, der Ritterlichkeit und Männlichkeit ausdrückt.'
    }, 
    activities:{
      ar:'عروض فنية في الأقصر', 
      en:'Artistic performances in Luxor', 
      fr:'Artistic performances in Luxor', 
      de:'Künstlerische Darbietungen in Luxor'
    }, 
    tickets:{
      ar:'حسب العرض', 
      en:'Depends on the show', 
      fr:'Depends on the show', 
      de:'Abhängig vom Show'
    }, 
    hours:{
      ar:'مساءً', 
      en:'Evening', 
      fr:'Evening', 
      de:'Abends'
    }
  },
  { id:'arabic_calligraphy', type:'heritage', category:'arts', 
    title:{ar:'الخط العربي (الكوفي)',en:'Arabic Calligraphy', fr:'Calligraphie Arabe', de:'Arabische Kalligraphie'}, 
    image:'arabic_calligraphy.jfif', 
    history:{
      ar:'فن كتابة عربي إسلامي قديم، وخط الكوفي هو الأقدم.', 
      en:'Ancient Islamic Arabic writing art, with Kufic script being the oldest.', 
      fr:'Ancient Islamic Arabic writing art, with Kufic script being the oldest.', 
      de:'Alte islamisch-arabische Schreibkunst, wobei die Kufi-Schrift die älteste ist.'
    }, 
    activities:{
      ar:'معارض فنية - دورات تدريبية', 
      en:'Art exhibitions - Training courses', 
      fr:'Art exhibitions - Training courses', 
      de:'Kunstausstellungen - Schulungen'
    }, 
    tickets:{
      ar:'حسب المعرض', 
      en:'Depends on the exhibition', 
      fr:'Depends on the exhibition', 
      de:'Abhängig von der Ausstellung'
    }, 
    hours:{
      ar:'10 ص - 6 م', 
      en:'10 AM - 6 PM', 
      fr:'10 AM - 6 PM', 
      de:'10:00 - 18:00'
    }
  },
  { id:'coptic_museum', type:'heritage', category:'arts', 
    title:{ar:'المتحف القبطي',en:'Coptic Museum', fr:'Musée Copte', de:'Koptisches Museum'}, 
    image:'coptic museum.jfif', 
    history:{
      ar:'يضم مجموعة من الآثار القبطية في مصر القديمة.', 
      en:'Houses a collection of Coptic artifacts from ancient Egypt.', 
      fr:'Houses a collection of Coptic artifacts from ancient Egypt.', 
      de:'Beherbergt eine Sammlung koptischer Artefakte aus dem alten Ägypten.'
    }, 
    activities:{
      ar:'جولات إرشادية', 
      en:'Guided tours', 
      fr:'Guided tours', 
      de:'Geführte Touren'
    }, 
    tickets:{
      ar:'5 USD', 
      en:'5 USD', 
      fr:'5 USD', 
      de:'5 USD'
    }, 
    hours:{
      ar:'9 ص - 5 م', 
      en:'9 AM - 5 PM', 
      fr:'9 AM - 5 PM', 
      de:'9:00 - 17:00'
    }
  },
  { id:'molids', type:'heritage', category:'festival', 
    title:{ar:'الموالد الشعبية',en:'Folk Molids', fr:'Moulids Populaires', de:'Volks-Moulids'}, 
    image:'الموالد الشعبيه.jfif', 
    history:{
      ar:'احتفالات دينية وشعبية لأولياء الله الصالحين، مثل مولد السيدة.', 
      en:'Religious and folk celebrations for saints, such as Sayyida Mawlid.', 
      fr:'Religious and folk celebrations for saints, such as Sayyida Mawlid.', 
      de:'Religiöse und volkstümliche Feste für Heilige, wie der Sayyida Mawlid.'
    }, 
    activities:{
      ar:'المشاركة في المولد', 
      en:'Participating in the Mawlid', 
      fr:'Participating in the Mawlid', 
      de:'Teilnahme am Mawlid'
    }, 
    tickets:{
      ar:'مجاني', 
      en:'Free', 
      fr:'Free', 
      de:'Kostenlos'
    }, 
    hours:{
      ar:'موسمي', 
      en:'Seasonal', 
      fr:'Seasonal', 
      de:'Saisonal'
    }
  },
  { id:'koshary', type:'heritage', category:'cuisine', 
    title:{ar:'الكشري',en:'Koshary', fr:'Koshary', de:'Kuschari'}, 
    image:'koshary.jfif', 
    history:{
      ar:'طبق مصري شعبي يجمع بين المعكرونة والأرز والعدس والحمص.', 
      en:'A popular Egyptian dish combining pasta, rice, lentils, and chickpeas.', 
      fr:'A popular Egyptian dish combining pasta, rice, lentils, and chickpeas.', 
      de:'Ein beliebtes ägyptisches Gericht aus Nudeln, Reis, Linsen und Kichererbsen.'
    }, 
    activities:{
      ar:'تناوله في أفضل المطاعم', 
      en:'Eating it at the best restaurants', 
      fr:'Eating it at the best restaurants', 
      de:'Essen Sie es in den besten Restaurants'
    }, 
    tickets:{
      ar:'ثمن الوجبة', 
      en:'Meal price', 
      fr:'Meal price', 
      de:'Mahlzeitpreis'
    }, 
    hours:{
      ar:'12 م - 12 ص', 
      en:'12 PM - 12 AM', 
      fr:'12 PM - 12 AM', 
      de:'12:00 - 00:00'
    }
  },
  { id:'foul_tamiya', type:'heritage', category:'cuisine', 
    title:{ar:'الفول والطعمية',en:'Ful & Ta\'meya', fr:'Foul & Ta\'meya', de:'Ful & Ta\'meya'}, 
    image:'ful_tamiya.jfif', 
    history:{
      ar:'وجبة الإفطار الشعبية والأساسية في مصر.', 
      en:'The popular and essential breakfast meal in Egypt.', 
      fr:'The popular and essential breakfast meal in Egypt.', 
      de:'Das beliebte und wichtigste Frühstück in Ägypten.'
    }, 
    activities:{
      ar:'تجربة عربة فول', 
      en:'Try a foul cart', 
      fr:'Try a foul cart', 
      de:'Probieren Sie einen Foul-Wagen aus'
    }, 
    tickets:{
      ar:'ثمن الوجبة', 
      en:'Meal price', 
      fr:'Meal price', 
      de:'Mahlzeitpreis'
    }, 
    hours:{
      ar:'صباحاً', 
      en:'Morning', 
      fr:'Morning', 
      de:'Morgens'
    }
  },
  { id:'saidi_galabeya', type:'heritage', category:'fashion', 
    title:{ar:'الجلابية الصعيدية',en:'Saidi Galabeya', fr:'Galabeya Saïdi', de:'Saidi Galabeya'}, 
    image:'saidi_galabeya.jfif', 
    history:{
      ar:'زي رجالي واسع تقليدي في صعيد مصر.', 
      en:'A traditional wide men\'s garment in Upper Egypt.', 
      fr:'A traditional wide men\'s garment in Upper Egypt.', 
      de:'Ein traditionelles weites Herrenkleidungsstück in Oberägypten.'
    }, 
    activities:{
      ar:'تسوق في الأسواق التقليدية', 
      en:'Shopping in traditional markets', 
      fr:'Shopping in traditional markets', 
      de:'Einkaufen auf traditionellen Märkten'
    }, 
    tickets:{
      ar:'ثمن الجلابية', 
      en:'Galabeya price', 
      fr:'Galabeya price', 
      de:'Galabeya-Preis'
    }, 
    hours:{
      ar:'أوقات عمل الأسواق', 
      en:'Market operating hours', 
      fr:'Market operating hours', 
      de:'Öffnungszeiten der Märkte'
    }
  },
  { id:'siwan_dress', type:'heritage', category:'fashion', 
    title:{ar:'الثوب السيوي',en:'Siwan Dress', fr:'Robe de Siwa', de:'Siwa-Kleid'}, 
    image:'siwan_dress.jfif', 
    history:{
      ar:'أزياء نسائية تراثية مزينة بالتطريز المميز لـواحة سيوة.', 
      en:'Traditional women\'s clothing decorated with distinctive Siwan embroidery.', 
      fr:'Traditional women\'s clothing decorated with distinctive Siwan embroidery.', 
      de:'Traditionelle Damenbekleidung, verziert mit der unverwechselbaren Siwa-Stickerei.'
    }, 
    activities:{
      ar:'زيارة متحف البيت السيوي', 
      en:'Visit the Siwan House Museum', 
      fr:'Visit the Siwan House Museum', 
      de:'Besuch des Siwan Hausmuseums'
    }, 
    tickets:{
      ar:'ثمن الثوب', 
      en:'Dress price', 
      fr:'Dress price', 
      de:'Kleid-Preis'
    }, 
    hours:{
      ar:'N/A', 
      en:'N/A', 
      fr:'N/A', 
      de:'N/A'
    }
  },
  { id:'hieroglyphs', type:'heritage', category:'language', 
    title:{ar:'الكتابة الهيروغليفية',en:'Hieroglyphs', fr:'Hiéroglyphes', de:'Hieroglyphen'}, 
    image:'hieroglyphs.jfif', 
    history:{
      ar:'نظام كتابة مصر القديمة، يعتمد على صور ورسوم.', 
      en:'Ancient Egyptian writing system, relying on images and drawings.', 
      fr:'Ancient Egyptian writing system, relying on images and drawings.', 
      de:'Altes ägyptisches Schriftsystem, basierend auf Bildern und Zeichnungen.'
    }, 
    activities:{
      ar:'محاضرات تفسيرية', 
      en:'Interpretive lectures', 
      fr:'Interpretive lectures', 
      de:'Interpretierende Vorträge'
    }, 
    tickets:{
      ar:'مشمول بالمعرض', 
      en:'Included with exhibition', 
      fr:'Included with exhibition', 
      de:'Im Eintritt zur Ausstellung enthalten'
    }, 
    hours:{
      ar:'10 ص - 6 م', 
      en:'10 AM - 6 PM', 
      fr:'10 AM - 6 PM', 
      de:'10:00 - 18:00'
    }
  },
  { id:'islamic_arch', type:'heritage', category:'architecture', 
    title:{ar:'العمارة الإسلامية',en:'Islamic Architecture', fr:'Architecture Islamique', de:'Islamische Architektur'}, 
    image:'islamic_arch.jfif', 
    history:{
      ar:'تتميز بالقباب والمآذن والزخارف الهندسية، وتظهر في القاهرة التاريخية.', 
      en:'Characterized by domes, minarets, and geometric decorations, prominent in Historic Cairo.', 
      fr:'Characterized by domes, minarets, and geometric decorations, prominent in Historic Cairo.', 
      de:'Gekennzeichnet durch Kuppeln, Minarette und geometrische Dekorationen, prominent im historischen Kairo.'
    }, 
    activities:{
      ar:'جولات في شارع المعز', 
      en:'Tours in Al-Mu\'izz Street', 
      fr:'Tours in Al-Mu\'izz Street', 
      de:'Touren in der Al-Mu\'izz-Straße'
    }, 
    tickets:{
      ar:'رسوم رمزية', 
      en:'Nominal fee', 
      fr:'Nominal fee', 
      de:'Nominale Gebühr'
    }, 
    hours:{
      ar:'10 ص - 6 م', 
      en:'10 AM - 6 PM', 
      fr:'10 AM - 6 PM', 
      de:'10:00 - 18:00'
    }
  }
];


const DATA = [
  { id:'pyramids', type:'landmark', 
    title:{ar:'أهرامات الجيزة', en:'Pyramids of Giza', fr:'Pyramides de Gizeh', de:'Pyramiden von Gizeh'}, 
    image:'pyramids.jfif', 
    history:{
      ar:'هذه الأهرامات الثلاثة الضخمة بنيت حوالي عام 2580 قبل الميلاد كجزء من مجمع جنائزي لملوك الأسرة الرابعة، وهي رمز لقوة الفراعنة وعبقريتهم الهندسية. تمثل خوفو وخفرع ومنقرع.', 
      en:'These three massive pyramids were built around 2580 BC as part of a funerary complex for the 4th Dynasty kings, symbolizing the Pharaohs\' power and engineering genius. They represent Khufu, Khafre, and Menkaure.', 
      fr:'Ces trois pyramides massives ont été construites vers 2580 av. J.-C. dans le cadre d\'un complexe funéraire pour les rois de la 4ème dynastie, symbolisant le pouvoir et le génie de l\'ingénierie des pharaons.', 
      de:'Diese drei massiven Pyramiden wurden um 2580 v. Chr. als Teil eines Bestattungskomplexes für die Könige der 4. Dynastie erbaut und symbolisieren die Macht und das Ingenieurgenie der Pharaonen.'
    }, 
    activities:{
      ar:'ركوب الجمال حول الأهرامات - دخول الهرم الأكبر (بتذكرة إضافية) - جولات غروب الشمس.', 
      en:'Camel rides around the pyramids - Entry to the Great Pyramid (extra ticket) - Sunset tours.', 
      fr:'Promenades à dos de chameau autour des pyramides - Entrée à la Grande Pyramide (billet supplémentaire) - Visites au coucher du soleil.', 
      de:'Kamelreiten um die Pyramiden - Eintritt in die Große Pyramide (zusätzliches Ticket) - Sonnenuntergangstouren.'
    }, 
    restaurants:{
      ar:'مطاعم محيطة ذات إطلالة بانورامية على الهضبة مثل مطعم 9 Pyramids Lounge.', 
      en:'Surrounding restaurants with a panoramic view of the plateau, such as 9 Pyramids Lounge.', 
      fr:'Restaurants environnants avec vue panoramique sur le plateau, tels que le 9 Pyramids Lounge.', 
      de:'Umliegende Restaurants mit Panoramablick auf das Plateau, wie die 9 Pyramids Lounge.'
    }, 
    tickets:{ar:'300 EGP / 20 USD', en:'300 EGP / 20 USD', fr:'20 USD', de:'20 USD'}, 
    hours:{ar:'8 ص - 5 م', en:'8 AM - 5 PM', fr:'8h - 17h', de:'8:00 - 17:00'}
  },
  { id:'siwa', type:'landmark', 
    title:{ar:'واحة سيوة', en:'Siwa Oasis', fr:'Oasis de Siwa', de:'Siwa-Oase'}, 
    image:'Siwa Oasis.jfif', 
    history:{
      ar:'واحة تقع في الصحراء الغربية تشتهر ببحيرات الملح وعيون المياه الطبيعية مثل عين كليوباترا، وتاريخها القديم بما في ذلك معبد الوحي (أمون).', 
      en:'An oasis located in the Western Desert famous for its salt lakes and natural springs like Cleopatra’s Bath, and its ancient history including the Temple of the Oracle (Amun).',
      fr:'Une oasis située dans le désert occidental célèbre pour ses lacs salés et ses sources naturelles comme le bain de Cléopâtre, et son histoire ancienne incluant le Temple de l\'Oracle (Amon).',
      de:'Eine Oase in der westlichen Wüste, berühmt für ihre Salzseen und natürlichen Quellen wie das Bad der Kleopatra, und ihre antike Geschichte, einschließlich des Orakeltempels (Amun).'
    }, 
    activities:{
      ar:'الاستحمام في عين كليوباترا - ركوب السفاري في بحر الرمال الأعظم - زيارة جبل الموت - الاسترخاء في بحيرات الملح.', 
      en:'Bathing in Cleopatra\'s Bath - Safari rides in the Great Sand Sea - Visiting Gebel el-Mawta (Mountain of the Dead) - Relaxing in the salt lakes.',
      fr:'Se baigner dans le bain de Cléopâtre - Excursions en safari dans la Grande Mer de Sable - Visiter Gebel el-Mawta - Se détendre dans les lacs salés.',
      de:'Baden in Kleopatras Bad - Safarifahrten in der Großen Sandsee - Besuch des Gebel el-Mawta - Entspannen in den Salzseen.'
    }, 
    restaurants:{
      ar:'مطاعم سيوية تقدم أطباقاً مثل مرقة الخضار وخبز التنور.', 
      en:'Siwan restaurants serving dishes like vegetable stew and Tanour bread.',
      fr:'Restaurants Siwan servant des plats comme le ragoût de légumes et le pain Tanour.',
      de:'Siwa-Restaurants, die Gerichte wie Gemüseeintopf und Tanour-Brot servieren.'
    }, 
    tickets:{ar:'رسوم دخول المواقع الأثرية فقط (رمزية)', en:'Entrance fees only for archaeological sites (nominal)', fr:'Frais d\'entrée pour les sites archéologiques uniquement (nominaux)', de:'Eintrittsgebühren nur für archäologische Stätten (nominal)'}, 
    hours:{ar:'مفتوحة دائماً', en:'Always open', fr:'Toujours ouvert', de:'Immer geöffnet'}
  },

  { id:'red_sea', type:'landmark', 
    title:{ar:'مدن البحر الأحمر (الغردقة/شرم الشيخ)', en:'Red Sea Cities (Hurghada/Sharm El Sheikh)', fr:'Villes de la Mer Rouge', de:'Rotes Meer Städte'}, 
    image:'Red Sea Diving.jfif', 
    history:{
      ar:'ساحل شهير عالمياً يشتهر بجمال الشعاب المرجانية، ومراكز الغوص والرياضات المائية المزدهرة. تعتبر وجهة شتوية رئيسية للسياحة الأوروبية.', 
      en:'A world-renowned coast famous for its stunning coral reefs, and thriving centers for diving and water sports. It is a major winter destination for European tourism.',
      fr:'Une côte de renommée mondiale célèbre pour ses superbes récifs coralliens et ses centres de plongée et de sports nautiques. C\'est une destination hivernale majeure pour le tourisme européen.',
      de:'Eine weltberühmte Küste, berühmt für ihre atemberaubenden Korallenriffe und florierenden Zentren für Tauchen und Wassersport. Es ist ein wichtiges Winterziel für den europäischen Tourismus.'
    }, 
    activities:{
      ar:'الغوص والسنوركلينج - رحلات السفاري البحرية - الاستمتاع بالشواطئ الرملية - ممارسة الأنشطة المائية.', 
      en:'Diving and snorkeling - Sea safari trips - Enjoying sandy beaches - Water activities.',
      fr:'Plongée et snorkeling - Excursions de safari en mer - Profiter des plages de sable - Activités nautiques.',
      de:'Tauchen und Schnorcheln - See-Safari-Ausflüge - Genießen der Sandstrände - Wasseraktivitäten.'
    }, 
    restaurants:{
      ar:'مطاعم المأكولات البحرية والمطاعم العالمية الفاخرة في المنتجعات.', 
      en:'Seafood restaurants and luxury international dining in the resorts.',
      fr:'Restaurants de fruits de mer et restauration internationale de luxe dans les stations balnéaires.',
      de:'Meeresfrüchte-Restaurants und luxuriöse internationale Küche in den Resorts.'
    }, 
    tickets:{ar:'حسب النشاط (غوص/جولات)', en:'Varies by activity (diving/tours)', fr:'Varie selon l\'activité (plongée/tours)', de:'Variiert je nach Aktivität (Tauchen/Touren)'}, 
    hours:{ar:'N/A', en:'N/A', fr:'N/A', de:'N/A'}
  },
  { id:'karnak', type:'landmark', 
    title:{ar:'معبد الكرنك', en:'Karnak Temple', fr:'Temple de Karnak', de:'Karnak-Tempel'}, 
    image:'Karnak Temple.jfif', 
    history:{
      ar:'معبد الكرنك هو مجمع ديني ضخم في الأقصر، وكان مركز عبادة آمون رع. استمر تطويره وبناؤه لأكثر من 2000 عام، وهو الأكبر في العالم.', 
      en:'Karnak Temple is a massive religious complex in Luxor, the center of the cult of Amun-Ra. Its development spanned over 2000 years, making it the largest in the world.', 
      fr:'Le temple de Karnak est un complexe religieux massif à Louxor, centre du culte d\'Amon-Rê. Son développement s\'est étalé sur plus de 2000 ans, ce qui en fait le plus grand du monde.', 
      de:'Der Karnak-Tempel ist ein riesiger religiöser Komplex in Luxor, das Zentrum des Amun-Ra-Kults. Seine Entwicklung erstreckte sich über 2000 Jahre und ist der größte der Welt.'
    }, 
    activities:{
      ar:'استكشاف قاعة الأعمدة الكبرى - عرض الصوت والضوء الساحر ليلاً.', 
      en:'Explore the Great Hypostyle Hall - Enjoy the enchanting Sound and Light show at night.', 
      fr:'Explorez la Grande Salle Hypostyle - Profitez du spectacle son et lumière enchanteur la nuit.', 
      de:'Erkunden Sie die Große Säulenhalle - Genießen Sie die bezaubernde Ton- und Lichtshow am Abend.'
    }, 
    restaurants:{
      ar:'مطعم صفرة للمأكولات المصرية التقليدية في الأقصر.', 
      en:'Sofra Restaurant for traditional Egyptian cuisine in Luxor.', 
      fr:'Restaurant Sofra pour la cuisine égyptienne traditionnelle à Louxor.', 
      de:'Sofra Restaurant für traditionelle ägyptische Küche in Luxor.'
    }, 
    tickets:{ar:'220 EGP / 10 USD', en:'220 EGP / 10 USD', fr:'10 USD', de:'10 USD'}, 
    hours:{ar:'6 ص - 5 م', en:'6 AM - 5 PM', fr:'6h - 17h', de:'6:00 - 17:00'}
  },
  { id:'luxor', type:'landmark', 
    title:{ar:'معبد الأقصر', en:'Luxor Temple', fr:'Temple de Louxor', de:'Luxor-Tempel'}, 
    image:'Luxor Temple.jfif', 
    history:{
      ar:'بُني المعبد بشكل أساسي من قبل أمنحتب الثالث ورمسيس الثاني، واستخدم للاحتفالات الدينية، ولا يزال جزء منه يستخدم كمسجد صغير.', 
      en:'The temple was primarily built by Amenhotep III and Ramses II, used for religious festivals, and part of it still functions as a small mosque.', 
      fr:'Le temple a été principalement construit par Aménophis III et Ramsès II, utilisé pour les fêtes religieuses, et une partie fonctionne toujours comme une petite mosquée.', 
      de:'Der Tempel wurde hauptsächlich von Amenophis III. und Ramses II. erbaut, für religiöse Feste genutzt und ein Teil davon dient immer noch als kleine Moschee.'
    }, 
    activities:{
      ar:'جولات مسائية لمشاهدة المعبد مضاءً بأضواء ساحرة - المشي في طريق الكباش.', 
      en:'Evening tours to see the temple illuminated with enchanting lights - Walking the Avenue of Sphinxes.', 
      fr:'Visites en soirée pour voir le temple illuminé - Marcher sur l\'Allée des Sphinx.', 
      de:'Abendführungen, um den Tempel beleuchtet zu sehen - Spaziergang auf der Allee der Sphinxe.'
    }, 
    restaurants:{
      ar:'الموديرة (فندق ومطعم تاريخي فاخر) على الضفة الغربية.', 
      en:'Al Moudira (a luxurious historic hotel and restaurant) on the West Bank.', 
      fr:'Al Moudira (un hôtel et restaurant historique de luxe) sur la Rive Ouest.', 
      de:'Al Moudira (ein luxuriöses historisches Hotel und Restaurant) am Westufer.'
    }, 
    tickets:{ar:'200 EGP / 10 USD', en:'200 EGP / 10 USD', fr:'10 USD', de:'10 USD'}, 
    hours:{ar:'6 ص - 9 م', en:'6 AM - 9 PM', fr:'6h - 21h', de:'6:00 - 21:00'}
  },
  { id:'abu_simbel', type:'landmark', 
    title:{ar:'أبو سمبل', en:'Abu Simbel', fr:'Abou Simbel', de:'Abu Simbel'}, 
    image:'Abu Simbel.jfif', 
    history:{
      ar:'معبدان ضخمان نحتهما رمسيس الثاني في الصخر. تم نقلهما بالكامل في الستينات لحمايتهما من مياه بحيرة ناصر بعد بناء السد العالي.', 
      en:'Two massive rock-cut temples built by Ramses II. They were completely relocated in the sixties to protect them from the waters of Lake Nasser after the High Dam construction.', 
      fr:'Deux temples massifs taillés dans la roche construits par Ramsès II. Ils ont été entièrement déplacés dans les années soixante pour les protéger des eaux du lac Nasser.', 
      de:'Zwei massive Felsentempel, die von Ramses II. erbaut wurden. Sie wurden in den Sechzigern komplett versetzt, um sie vor den Wassern des Nassersees zu schützen.'
    }, 
    activities:{
      ar:'جولة إرشادية في المعبدين - مشاهدة شروق الشمس فوق بحيرة ناصر.', 
      en:'Guided tour of the two temples - Watching the sunrise over Lake Nasser.', 
      fr:'Visite guidée des deux temples - Regarder le lever du soleil sur le lac Nasser.', 
      de:'Geführte Tour durch die beiden Tempel - Beobachtung des Sonnenaufgangs über dem Nassersee.'
    }, 
    restaurants:{
      ar:'مطاعم بسيطة في المنطقة المحيطة ووجبات من الفنادق القريبة.', 
      en:'Simple restaurants in the surrounding area and meals from nearby hotels.', 
      fr:'Restaurants simples dans la région environnante et repas des hôtels voisins.', 
      de:'Einfache Restaurants in der Umgebung und Mahlzeiten aus nahegelegenen Hotels.'
    }, 
    tickets:{ar:'320 EGP / 15 USD', en:'320 EGP / 15 USD', fr:'15 USD', de:'15 USD'}, 
    hours:{ar:'6 ص - 5 م', en:'6 AM - 5 PM', fr:'6h - 17h', de:'6:00 - 17:00'}
  },
  { id:'gem', type:'landmark', 
    title:{ar:'المتحف المصري الكبير', en:'Grand Egyptian Museum (GEM)', fr:'Grand Musée Égyptien', de:'Großes Ägyptisches Museum (GEM)'}, 
    image:'Egyptian Museum.jfif', 
    history:{
      ar:'أكبر متحف أثري في العالم، يقع بالقرب من أهرامات الجيزة. صمم لعرض كنوز توت عنخ آمون بالكامل لأول مرة ومعروضات ضخمة أخرى.', 
      en:'The world\'s largest archaeological museum, located near the Giza Pyramids. Designed to display the full treasures of Tutankhamun for the first time, along with other massive exhibits.', 
      fr:'Le plus grand musée archéologique du monde, situé près des pyramides de Gizeh. Conçu pour exposer l\'intégrالité des trésors de Toutankhamon pour la première fois.', 
      de:'Das größte archäologische Museum der Welt, in der Nähe der Gizeh-Pyramiden gelegen. Entworfen, um die gesamten Schätze Tutanchamuns zum ersten Mal auszustellen.'
    }, 
    activities:{
      ar:'قاعة توت عنخ آمون الرئيسية - تمثال رمسيس العظيم - جولات افتراضية.', 
      en:'Main Tutankhamun Hall - Great Ramses statue - Virtual tours.', 
      fr:'Salle principale de Toutankhamon - Statue du Grand Ramsès - Visites virtuelles.', 
      de:'Haupt-Tutanchamun-Halle - Große Ramses-Statue - Virtuelle Touren.'
    }, 
    restaurants:{
      ar:'مطاعم عالمية ومقاهي فاخرة داخل المتحف ومناطق الجلوس الخارجية.', 
      en:'International restaurants and luxury cafes inside the museum and outdoor seating areas.', 
      fr:'Restaurants internationaux et cafés de luxe à l\'intérieur et zones de sièges extérieures.', 
      de:'Internationale Restaurants und Luxus-Cafés im Inneren und Außenbereiche.'
    }, 
    tickets:{ar:'750 - 1000 EGP / 40 - 60 USD', en:'750 - 1000 EGP / 40 - 60 USD', fr:'40 - 60 USD', de:'40 - 60 USD'}, 
    hours:{ar:'9 ص - 7 م', en:'9 AM - 7 PM', fr:'9h - 19h', de:'9:00 - 19:00'}
  },
  { id:'djoser', type:'landmark', 
    title:{ar:'الهرم المدرج (سقارة)', en:'Djoser Pyramid (Saqqara)', fr:'Pyramide à degrés (Saqqarah)', de:'Stufenpyramide (Sakkara)'}, 
    image:'saqqara.jfif', 
    history:{
      ar:'أقدم مبنى حجري ضخم معروف في العالم، بني للملك زوسر في الأسرة الثالثة (حوالي 2670 ق.م)، وصممه الوزير والمهندس إيمحوتب.', 
      en:'The oldest known massive stone building in the world, built for King Djoser in the Third Dynasty (c. 2670 BC), designed by the vizier and architect Imhotep.', 
      fr:'Le plus ancien bâtiment en pierre massif connu au monde, construit pour le roi Djéser de la IIIe dynastie (env. 2670 av. J.-C.), conçu par le vizir et architecte Imhotep.', 
      de:'Das älteste bekannte massive Steingebäude der Welt, erbaut für König Djoser in der Dritten Dynastie (ca. 2670 v. Chr.), entworfen vom Wesir und Architekten Imhotep.'
    }, 
    activities:{
      ar:'استكشاف المجمع الجنائزي المحيط - زيارة مقبرة ميريروكا ومقابر أخرى.', 
      en:'Explore the surrounding funerary complex - Visit the tomb of Mereruka and other tombs.', 
      fr:'Explorer le complexe funéraire environnant - Visiter le tombeau de Mererouka et d\'autres tombes.', 
      de:'Erkundung des umliegenden Bestattungskomplexes - Besuch des Grabes von Mereruka und anderer Gräber.'
    }, 
    restaurants:{
      ar:'مقاهي بسيطة ومطاعم محلية صغيرة.', 
      en:'Simple cafes and small local restaurants.', 
      fr:'Cafés simples et petits restaurants locaux.', 
      de:'Einfache Cafés und kleine lokale Restaurants.'
    }, 
    tickets:{ar:'240 EGP / 15 USD', en:'240 EGP / 15 USD', fr:'15 USD', de:'15 USD'}, 
    hours:{ar:'8 ص - 4 م', en:'8 AM - 4 PM', fr:'8h - 16h', de:'8:00 - 16:00'}
  },
  { id:'tahrir_museum', type:'landmark', 
    title:{ar:'متحف التحرير (المصري)', en:'Egyptian Museum (Tahrir)', fr:'Musée Égyptien (Tahrir)', de:'Ägyptisches Museum (Tahrir)'}, 
    image:'Grand.jfif', 
    history:{
      ar:'بني المتحف في ميدان التحرير عام 1902، ويضم مجموعة مذهلة من الآثار المصرية القديمة، بما في ذلك المجموعة الذهبية لتوت عنخ آمون (قبل نقلها للـ GEM).', 
      en:'The museum was built in Tahrir Square in 1902, housing an astonishing collection of ancient Egyptian artifacts, including the golden collection of Tutankhamun (before its transfer to the GEM).', 
      fr:'Le musée a été construit sur la place Tahrir en 1902, abritant une collection étonnante d\'artefacts égyptiens anciens, y compris la collection dorée de Toutankhamon.', 
      de:'Das Museum wurde 1902 am Tahrir-Platz erbaut und beherbergt eine erstaunliche Sammlung altägyptischer Artefakte, einschließlich der goldenen Sammlung von Tutanchamun.'
    }, 
    activities:{
      ar:'جولات إرشادية حول المومياوات الملكية والمقتنيات النادرة.', 
      en:'Guided tours around the royal mummies and rare collections.', 
      fr:'Visites guidées autour des momies royales et des collections rares.', 
      de:'Geführte Touren rund um die königlichen Mumien und seltenen Sammlungen.'
    }, 
    restaurants:{
      ar:'مقاهي ومطاعم وسط البلد في محيط ميدان التحرير.', 
      en:'Downtown cafes and restaurants in the vicinity of Tahrir Square.', 
      fr:'Cafés et restaurants du centre-ville aux alentours de la place Tahrir.', 
      de:'Cafés und Restaurants in der Innenstadt in der Nähe des Tahrir-Platzes.'
    }, 
    tickets:{ar:'300 EGP / 20 USD', en:'300 EGP / 20 USD', fr:'20 USD', de:'20 USD'}, 
    hours:{ar:'9 ص - 5 م', en:'9 AM - 5 PM', fr:'9h - 17h', de:'9:00 - 17:00'}
  },
  { id:'library_alex', type:'landmark', 
    title:{ar:'مكتبة الإسكندرية', en:'Bibliotheca Alexandrina', fr:'Bibliothèque d\'Alexandrie', de:'Bibliotheca Alexandrina'}, 
    image:'Bibliotheca Alexandrina.jfif', 
    history:{
      ar:'تمثل إحياء للمكتبة القديمة الشهيرة، وهي مركز ثقافي ومعماري حديث افتتح عام 2002 على ضفاف البحر المتوسط.', 
      en:'It represents a revival of the famous ancient library, a modern cultural and architectural center opened in 2002 on the Mediterranean coast.', 
      fr:'Elle représente une renaissance de la célèbre bibliothèque antique, un centre culturel et architectural moderne ouvert en 2002 sur la côte méditerranéenne.', 
      de:'Sie stellt eine Wiederbelebung der berühmten antiken Bibliothek dar, ein modernes Kultur- und Architekturzentrum, das 2002 an der Mittelmeerküste eröffnet wurde.'
    }, 
    activities:{
      ar:'زيارة المتاحف الداخلية المتعددة - قاعة القراءة الرئيسية - القبة السماوية.', 
      en:'Visit the multiple internal museums - The main reading hall - Planetarium.', 
      fr:'Visiter les multiples musées internes - La salle de lecture principale - Planétarium.', 
      de:'Besuch der verschiedenen internen Museen - Der Hauptlesesaal - Planetarium.'
    }, 
    restaurants:{
      ar:'مطاعم ومقاهي المكتبة المطلة على البحر.', 
      en:'Library restaurants and cafes overlooking the sea.', 
      fr:'Restaurants et cafés de la bibliothèque donnant sur la mer.', 
      de:'Restaurants und Cafés der Bibliothek mit Blick auf das Meer.'
    }, 
    tickets:{ar:'100 EGP / 5 USD', en:'100 EGP / 5 USD', fr:'5 USD', de:'5 USD'}, 
    hours:{ar:'10 ص - 7 م', en:'10 AM - 7 PM', fr:'10h - 19h', de:'10:00 - 19:00'}
  },
  { id:'st_catherine', type:'landmark', 
    title:{ar:'دير سانت كاترين', en:'St. Catherine\'s Monastery', fr:'Monastère Sainte-Catherine', de:'Katharinenkloster'}, 
    image:'StCatherine.jfif', 
    history:{
      ar:'يقع في قلب سيناء، ويعتبر أقدم دير مسيحي مأهول باستمرار في العالم، ويضم مكتبة نادرة وكنيسة العليقة المشتعلة.', 
      en:'Located in the heart of Sinai, it is the oldest continually inhabited Christian monastery in the world, housing a rare library and the Chapel of the Burning Bush.', 
      fr:'Situé au cœur du Sinaï, c\'est le plus ancien monastère chrétien habité sans interruption au monde, abritant une bibliothèque rare et la chapelle du Buisson Ardent.', 
      de:'Im Herzen des Sinai gelegen, ist es das älteste kontinuierlich bewohnte christliche Kloster der Welt und beherbergt eine seltene Bibliothek und die Kapelle des Brennenden Dornbuschs.'
    }, 
    activities:{
      ar:'صعود جبل موسى (جبل سيناء) فجراً - زيارة كنيسة الدير والمتحف.', 
      en:'Ascending Mount Sinai (Mount Moses) at dawn - Visiting the monastery church and museum.', 
      fr:'Ascension du Mont Sinaï (Mont Moïse) à l\'aube - Visite de l\'église et du musée du monastère.', 
      de:'Besteigung des Mosesbergs (Berg Sinai) in der Morgendämmerung - Besuch der Klosterkirche und des Museums.'
    }, 
    restaurants:{
      ar:'لا توجد مطاعم رسمية؛ يعتمد على الوجبات الخفيفة والوجبات المعبأة.', 
      en:'No formal restaurants; relies on snacks and packaged meals.', 
      fr:'Pas de restaurants formels ; se repose sur des collations et des repas emballés.', 
      de:'Keine formellen Restaurants; Verpflegung durch Snacks und verpackte Mahlzeiten.'
    }, 
    tickets:{ar:'60 EGP / 3 USD', en:'60 EGP / 3 USD', fr:'3 USD', de:'3 USD'}, 
    hours:{ar:'9 ص - 12 م', en:'9 AM - 12 PM', fr:'9h - 12h', de:'9:00 - 12:00'}
  },
  { id:'citadel', type:'landmark', 
    title:{ar:'قلعة صلاح الدين', en:'Citadel of Saladin', fr:'Citadelle de Saladin', de:'Saladin-Zitadelle'}, 
    image:'citadel.jfif', 
    history:{
      ar:'حصن دفاعي بناه القائد صلاح الدين الأيوبي عام 1176 لحماية القاهرة من الصليبيين. تضم اليوم مسجد محمد علي الشهير.', 
      en:'A defensive fortress built by Saladin in 1176 to protect Cairo from the Crusaders. Today, it houses the famous Mosque of Muhammad Ali.', 
      fr:'Une forteresse défensive construite par Saladin en 1176 pour protéger le Caire des Croisés. Elle abrite aujourd\'hui la célèbre Mosquée de Muhammad Ali.', 
      de:'Eine von Saladin im Jahr 1176 erbaute Verteidigungsfestung zum Schutz Kairos vor den Kreuzfahrern. Heute beherbergt sie die berühmte Muhammad-Ali-Moschee.'
    }, 
    activities:{
      ar:'زيارة مسجد محمد علي المرمر - مشاهدة إطلالة بانورامية على القاهرة - استكشاف المتاحف الحربية والشرطية.', 
      en:'Visit the Alabaster Mosque of Muhammad Ali - Enjoy panoramic views of Cairo - Explore the Military and Police Museums.', 
      fr:'Visiter la Mosquée d\'Albâtre de Muhammad Ali - Profiter de vues panoramiques du Caire - Explorer les musées militaires et de la police.', 
      de:'Besuch der Alabaster-Moschee von Muhammad Ali - Panoramablick auf Kairo genießen - Erkundung der Militär- und Polizeimuseen.'
    }, 
    restaurants:{
      ar:'N/A', 
      en:'N/A', 
      fr:'N/A', 
      de:'N/A'
    }, 
    tickets:{ar:'200 EGP / 10 USD', en:'200 EGP / 10 USD', fr:'10 USD', de:'10 USD'}, 
    hours:{ar:'8 ص - 4 م', en:'8 AM - 4 PM', fr:'8h - 16h', de:'8:00 - 16:00'}
  },
  { id:'hatshepsut', type:'landmark', 
    title:{ar:'معبد حتشبسوت', en:'Temple of Hatshepsut', fr:'Temple d\'Hatchepsout', de:'Hatschepsut-Tempel'}, 
    image:'hatshepsut.jfif', 
    history:{
      ar:'معبد جنائزي للملكة حتشبسوت، يتميز بتصميمه المعماري الفريد المنحوت في جرف صخري في الدير البحري، الأقصر.', 
      en:'A mortuary temple for Queen Hatshepsut, notable for its unique architectural design carved into a cliff face at Deir el-Bahari, Luxor.', 
      fr:'Un temple funéraire pour la reine Hatchepsout, remarquable pour son design architectural unique sculpté dans une falaise à Deir el-Bahari, Louxor.', 
      de:'Ein Totentempel für Königin Hatschepsut, bekannt für sein einzigartiges architektonisches Design, das in eine Felswand in Deir el-Bahari, Luxor, gehauen wurde.'
    }, 
    activities:{
      ar:'جولة إرشادية لاستكشاف المدرجات والمصليات، والتصوير عند الواجهة المتميزة.', 
      en:'Guided tour to explore the terraces and chapels, and photography at the distinctive facade.', 
      fr:'Visite guidée pour explorer les terrasses et les chapelles, et photographie à la façade distinctive.', 
      de:'Geführte Tour zur Erkundung der Terrassen und Kapellen sowie Fotografie an der markanten Fassade.'
    }, 
    restaurants:{
      ar:'مقاهي بسيطة ومتاجر هدايا في محيط المعبد.', 
      en:'Simple cafes and gift shops around the temple.', 
      fr:'Cafés simples et boutiques de cadeaux autour du temple.', 
      de:'Einfache Cafés und Souvenirläden rund um den Tempel.'
    }, 
    tickets:{ar:'240 EGP / 15 USD', en:'240 EGP / 15 USD', fr:'15 USD', de:'15 USD'}, 
    hours:{ar:'6 ص - 5 م', en:'6 AM - 5 PM', fr:'6h - 17h', de:'6:00 - 17:00'}
  }
];

function applyTranslations() {
    const elements = $$('[data-i18]');
    const translations = I18N[currentLang];
    elements.forEach(el => {
        const key = el.getAttribute('data-i18');
        if (translations[key]) {
            if (el.tagName === 'INPUT' && el.hasAttribute('placeholder')) {
                el.placeholder = translations[key];
            } else {
                el.textContent = translations[key];
            }
        }
    });

    open360.textContent = I18N[currentLang].open_photo || 'Open Photo';
}

function switchScreen(newScreenId) {
    $$('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    $(`#${newScreenId}`).classList.add('active');
}


function applyTheme(theme) {
    document.body.classList.remove('dark', 'light');
    document.body.classList.add(theme);
    currentTheme = theme;
}


function toggleMusic() {
    const musicToggleHeritage = $('#musicToggleHeritage'); 

    if (bgMusic.paused) {
        bgMusic.play().catch(e => console.log("Music play blocked:", e));
        splashMute.textContent = '🔊';
        musicToggle.textContent = '🔊';
        if (musicToggleHeritage) musicToggleHeritage.textContent = '🔊';
    } else {
        bgMusic.pause();
        splashMute.textContent = '🔇';
        musicToggle.textContent = '🔇';
        if (musicToggleHeritage) musicToggleHeritage.textContent = '🔇';
    }
}

function renderLandmarkCards(data, container) {
    container.innerHTML = '';
    data.forEach(item => {
        const card = document.createElement('article');
        card.className = 'cardItem';
        card.setAttribute('data-id', item.id);
        card.setAttribute('data-type', 'landmark'); 
        card.innerHTML = `
            <img src="${item.image}" alt="${item.title[currentLang]}">
            <div>
                <h4>${item.title[currentLang]}</h4>
                <p>${item.history[currentLang].substring(0, 80)}...</p>
            </div>
        `;
        card.addEventListener('click', () => openModal(item));
        container.appendChild(card);
    });
}


function renderHeritageCards(categoryKey) {
    activeHeritageCategoryKey = categoryKey;
    const filteredData = HERITAGE_DATA.filter(item => item.category === categoryKey);
    heritageCardsContainer.innerHTML = '';

    filteredData.forEach(item => {
        const card = document.createElement('article');
        card.className = 'cardItem';
        card.setAttribute('data-id', item.id);
        card.setAttribute('data-type', 'heritage'); 
        card.innerHTML = `
            <img src="${item.image}" alt="${item.title[currentLang]}">
            <div>
                <h4>${item.title[currentLang]}</h4>
                <p>${item.history[currentLang].substring(0, 80)}...</p>
            </div>
        `;
        card.addEventListener('click', () => openModal(item));
        heritageCardsContainer.appendChild(card);
    });
    

    const categoryInfo = HERITAGE_CATEGORIES.find(c => c.key === categoryKey);
    if (categoryInfo) {
        heritageTitle.textContent = categoryInfo.title[currentLang]; 
        $('#heritageSubTitle').textContent = I18N[currentLang].sub_heritage_cat;
    }
    
    switchScreen('heritageDashboard');
}

function openModal(item) {
    modalTitle.textContent = item.title[currentLang];
    
    modalImg.style.backgroundImage = `url(${item.image})`;
    
    modalType.textContent = item.type; 
    modalHistory.textContent = item.history[currentLang];
    modalActivities.textContent = item.activities[currentLang];

    if (item.type === 'landmark') {
        modalCategory.closest('p').style.display = 'none'; 
        modalRestaurants.closest('p').style.display = 'block';
        modalTickets.closest('p').style.display = 'block';
        modalHours.closest('p').style.display = 'block';
        
        modalRestaurants.textContent = item.restaurants ? item.restaurants[currentLang] : 'N/A';
        modalTickets.textContent = item.tickets[currentLang];
        modalHours.textContent = item.hours[currentLang];
        
        open360.textContent = I18N[currentLang].open_photo; 
    } else {
        modalCategory.closest('p').style.display = 'block'; 
        modalRestaurants.closest('p').style.display = 'none';
        modalTickets.closest('p').style.display = 'none';
        modalHours.closest('p').style.display = 'none';

        const categoryKey = item.category;
        const categoryInfo = HERITAGE_CATEGORIES.find(c => c.key === categoryKey);
        modalCategory.textContent = categoryInfo ? categoryInfo.title[currentLang] : I18N[currentLang].culture_title; 


        open360.textContent = I18N[currentLang].open_photo; 
    }
    
    landmarkModal.classList.add('active');
}

function closeModalFunc() {
    landmarkModal.classList.remove('active');
}

toSettingsBtn.addEventListener('click', () => switchScreen('settings'));
splashMute.addEventListener('click', toggleMusic);
bgMusic.addEventListener('canplaythrough', () => {

    bgMusic.play().catch(e => console.log("Auto-play blocked, wait for user action."));
});

saveSettings.addEventListener('click', () => {
    currentLang = langSelect.value;
    currentTheme = themeSelect.value;
    applyTheme(currentTheme);
    applyTranslations();
    switchScreen('login');
});

togglePass.addEventListener('click', () => {
    const type = passwordInput.type === 'password' ? 'text' : 'password';
    passwordInput.type = type;
    togglePass.textContent = type === 'password' ? '👁️' : '🔒';
});

loginBtn.addEventListener('click', () => {
    switchScreen('choose');
});
guestBtn.addEventListener('click', () => switchScreen('choose'));


heritageCard.addEventListener('click', () => {
    renderHeritageCategories();
    switchScreen('heritage-categories');
});

tourismCard.addEventListener('click', () => {
    renderLandmarkCards(DATA, cardsContainer);
    switchScreen('dashboard');
});

function renderHeritageCategories() {
    heritageCategoriesGrid.innerHTML = '';
    HERITAGE_CATEGORIES.forEach(cat => {
        const card = document.createElement('article');
        card.className = 'bigCard';
        card.innerHTML = `
            <div class="imgWrap"><img src="${cat.image}" alt="${cat.title[currentLang]}"></div>
            <h3>${cat.title[currentLang]}</h3>
        `;
        card.addEventListener('click', () => renderHeritageCards(cat.key));
        heritageCategoriesGrid.appendChild(card);
    });
}
backToChooseBtn.addEventListener('click', () => switchScreen('choose'));


backToCategoriesBtn.addEventListener('click', () => switchScreen('heritage-categories'));
if (musicToggleHeritage) musicToggleHeritage.addEventListener('click', toggleMusic); 

backToChooseFromTourismBtn.addEventListener('click', () => switchScreen('choose'));

musicToggle.addEventListener('click', toggleMusic);
themeToggle.addEventListener('click', () => {
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(newTheme);
});
logoutBtn.addEventListener('click', () => {
    switchScreen('login');
});

closeModal.addEventListener('click', closeModalFunc);
closeModalBottom.addEventListener('click', closeModalFunc); 

open360.addEventListener('click', () => {
    alert(`سيتم فتح صورة ${modalTitle.textContent} الكبيرة.`);
});

window.addEventListener('load', () => {
    applyTheme(currentTheme);
    applyTranslations();
});