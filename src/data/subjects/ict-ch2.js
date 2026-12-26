/* ICT (የኢንፎርሜሽን ቴክኖሎጂ) — ክፍል 2፡ የኮምፒውተር ሀርድዌር — ውጫዊና ውስጣዊ (Computer Hardware — External & Internal) — ሙሉ ኖት እና ሙሉ ፈተና */
(function () {
  const s = window.G3_SUBJECTS["ict"];
  s.chapters.push({
  "id": "ict-ch2",
  "number": 2,
  "title": "ክፍል 2፡ የኮምፒውተር ሀርድዌር — ውጫዊና ውስጣዊ (Computer Hardware — External & Internal)",
  "subtitle": "1. የኮምፒውተር ሀርድዌር ምንነትና ከሶፍትዌር ጋር ያለው ግንኙነት • 2. ውጫዊ ሀርድዌር (External Hardware — Input, Output & Flash Drive)",
  "pages": "የጥናት ኖት ምዕራፍ 2 (Study Note Chapter 2)",
  "sections": [
    {
      "heading": "🎯 የምዕራፉ ዓላማዎችና ቁልፍ ቃላት",
      "callouts": [
        {
          "type": "mint",
          "title": "🔑 Computer Hardware (የኮምፒውተር ሀርድዌር)",
          "text": "የኮምፒውተሩ አካላዊ ገፅታ ሲሆን በዓይን የምናየውና በእጅ የምንነካው ነው። ያለ ሶፍትዌር ብቻውን ስራ መስራት አይችልም።"
        },
        {
          "type": "mint",
          "title": "🔑 External Hardware (ውጫዊ ሀርድዌር)",
          "text": "ከሲስተም ዩኒት ውጪ የሚገኙ ሀርድዌሮች ናቸው (Keyboard, Mouse, Monitor, Printer, Scanner, Projector, Speaker, Flash Drive)።"
        },
        {
          "type": "mint",
          "title": "🔑 Internal Hardware (ውስጣዊ ሀርድዌር)",
          "text": "በሲስተም ዩኒት ውስጥ የሚገኙ ሀርድዌሮች ናቸው (Power Supply, Motherboard, CPU, Hard Disk, RAM)።"
        },
        {
          "type": "mint",
          "title": "🔑 System Unit (ሲስተም ዩኒት)",
          "text": "የውስጣዊ አካላት መያዣ ሳጥን ነው።"
        },
        {
          "type": "mint",
          "title": "🔑 Power Supply (ፓወር ሳፕላይ)",
          "text": "የኤሌክትሪክ ኃይልን ተቀብሎ ለእያንዳንዱ የኮምፒውተር አካል አስፈላጊውን የኃይል መጠን የሚያደርስ (የሚያከፋፍል) ክፍል ነው።"
        },
        {
          "type": "mint",
          "title": "🔑 Motherboard (ማዘርቦርድ)",
          "text": "በሲስተም ዩኒት ውስጥ የሚገኝ ትልቁ ቦርድ ሲሆን ሀርድ ዲስክን፣ RAMን፣ CPUን በአንድ ላይ የሚይዝና የሚያገናኝ «የኮምፒውተር ልብ» ይባላል።"
        },
        {
          "type": "mint",
          "title": "🔑 CPU — Central Processing Unit (ሲፒዩ)",
          "text": "የኮምፒውተሩ ዋና የአዕምሮ ክፍል (የሂደት መሳሪያ) ነው። ሌሎች ስሞቹ፦ የኮምፒውተር አዕምሮ፣ ቺፕ (Chip) እና ማይክሮ ፕሮሰሰር (MP)።"
        },
        {
          "type": "mint",
          "title": "🔑 ALU (Arithmetic Logic Unit)",
          "text": "የሂሳብና የሎጂክ ስራዎችን የሚሰራ የCPU ክፍል ነው።"
        },
        {
          "type": "mint",
          "title": "🔑 CU (Control Unit)",
          "text": "የኮምፒውተሩን አጠቃላይ ስራና ትዕዛዞች የሚቆጣጠር የCPU ክፍል ነው።"
        },
        {
          "type": "mint",
          "title": "🔑 MU (Memory Unit)",
          "text": "በሂደት ላይ ያሉ መረጃዎችን የሚያስታውስ/የሚይዝ የCPU ክፍል ነው።"
        },
        {
          "type": "mint",
          "title": "🔑 Hard Disk (ሀርድ ዲስክ)",
          "text": "የኮምፒውተር መረጃዎችን በቋሚነት ለማስቀመጥ የሚያገለግል ሀርድዌር ነው።"
        },
        {
          "type": "mint",
          "title": "🔑 RAM — Random Access Memory (ራም)",
          "text": "መረጃን በጊዜያዊነት የሚይዝ ፈጣን የኮምፒውተር ክፍል ነው። ኮምፒውተሩ ሲጠፋ በራም ላይ ያለው መረጃ አብሮ ይጠፋል።"
        },
        {
          "type": "mint",
          "title": "🔑 Cooling System (የኮምፒውተር ማቀዝቀዣ)",
          "text": "ከፍተኛ ሙቀት ከሚያመነጨው CPU ለመጠበቅ የሚያገለግል ነው። 3 አይነት፦ Water Cooling፣ Air Cooling/Fan፣ Heat Sink።"
        }
      ],
      "qa": [],
      "bullets": [
        "የኮምፒውተር ሀርድዌር ምን እንደሆነና ከሶፍትዌር ጋር እንዴት እንደሚሰራ መግለጽ።",
        "ውጫዊ (External) እና ውስጣዊ (Internal) ሀርድዌርን ከምሳሌዎቻቸው መለየት።",
        "ዋና ውስጣዊ ሀርድዌር አካላትን (Power Supply, Motherboard, CPU, Hard Disk, RAM, Cooling) ተግባራቸውን መግለጽ።",
        "የCPUን 3 ክፍሎች (ALU, CU, MU) እና የRAMና የHard Diskን ልዩነት መለየት።"
      ]
    },
    {
      "heading": "1. የኮምፒውተር ሀርድዌር ምንነት (Computer Hardware Nature)",
      "callouts": [
        {
          "type": "mint",
          "title": "Computer Hardware (የኮምፒውተር ሀርድዌር)",
          "text": "የኮምፒውተር ሀርድዌር ማለት የኮምፒውተሩ አካላዊ ገፅታ ሲሆን፣ በዓይናችን የምናየው፣ በእጃችን ልንዳስሰውና ልንጨብጠው የምንችለው የኮምፒውተር የሂደት፣ የመረጃና የመልዕክት መሳሪያዎችን የያዘ አካል ነው።"
        },
        {
          "type": "blue",
          "title": "ተጠንቀቅ!",
          "text": "የኮምፒውተር ቫይረስ የኮምፒውተር ችግር (አጥፊ ፕሮግራም) እንጂ የኮምፒውተር መልካም ባህሪ አይደለም።"
        }
      ],
      "qa": [],
      "bullets": [
        "📌 ሀርድዌርና ሶፍትዌር",
        "ሀርድዌር ያለ ሶፍትዌር (መተግበሪያ) ብቻውን ስራ መስራት አይችልም።",
        "ሀርድዌር ከሶፍትዌር ጋር በመቀናጀት ኮምፒውተሩ ስራ እንዲሰራ ያግዛል፤ ሶፍትዌር ለኮምፒውተሩ «ህይወት» ይሰጠዋል።",
        "የኮምፒውተር ሀርድዌር በሁለት ይከፈላል፦ (a) ውጫዊ ሀርድዌር (External Hardware) እና (b) ውስጣዊ ሀርድዌር (Internal Hardware)።"
      ]
    },
    {
      "heading": "2. ውጫዊ የኮምፒውተር ሀርድዌር (External Hardware)",
      "callouts": [
        {
          "type": "mint",
          "title": "External Hardware (ውጫዊ ሀርድዌር)",
          "text": "ከሲስተም ዩኒት (System Unit) ውጪ የሚገኙ የኮምፒውተር ሀርድዌር አካላት ወይም መረጃ አስተላላፊ ሀርድዌሮች ውጫዊ የኮምፒውተር ሀርድዌር ይባላሉ። እነዚህ መሳሪያዎች መረጃን ወደ ኮምፒውተር ለማስገባት (Input) እና የተሰራውን ውጤት ለማሳየት (Output) ያገለግላሉ።"
        }
      ],
      "qa": [],
      "bullets": [
        "ዓይነት (Type) | መሳሪያዎች (Devices)",
        "የመረጃ መቀበያ መሳሪያዎች (Input Devices) | ማውስ (Mouse)፣ ኪቦርድ (Keyboard)፣ ስካነር (Scanner)፣ ጆይስቲክ (Joystick)፣ ማይክሮፎን (Microphone)፣ ካሜራ (Camera)",
        "የውጤት ማሳያ / ማውጫ መሳሪያዎች (Output Devices) | ሞኒተር (Monitor)፣ ፕሪንተር (Printer)፣ ፕሮጀክተር (Projector)፣ ስፒከር (Speaker)",
        "ተጨማሪ ውጫዊ መሳሪያ (Additional External Device) | ፍላሽ ዲስክ (Flash Drive)"
      ],
      "bilingual": [
        {
          "en": "Mouse (ማውስ) — Input Device",
          "am": "በስክሪኑ ላይ ያሉ ነገሮችን ለመምረጥና ለመጠቆም የሚያገለግል መረጃ መቀበያ ነው።"
        },
        {
          "en": "Keyboard (ኪቦርድ) — Input Device",
          "am": "ፊደላትን፣ ቁጥሮችንና ትዕዛዞችን በመተየብ ወደ ኮምፒውተር የሚያስገባ መረጃ መቀበያ ነው።"
        },
        {
          "en": "Scanner (ስካነር) — Input Device",
          "am": "በወረቀት ላይ ያለን መረጃ ወደ ኮምፒውተር የሚያስገባ ነው።"
        },
        {
          "en": "Joystick (ጆይስቲክ) — Input Device",
          "am": "በጨዋታና በሌሎች ትዕዛዞች ላይ ለመቆጣጠር የሚያገለግል መረጃ መቀበያ ነው።"
        },
        {
          "en": "Microphone (ማይክሮፎን) — Input Device",
          "am": "ድምፅን ወደ ኮምፒውተር የሚያስገባ ነው።"
        },
        {
          "en": "Camera (ካሜራ) — Input Device",
          "am": "ምስልን ወደ ኮምፒውተር የሚያስገባ ነው።"
        },
        {
          "en": "Monitor (ሞኒተር) — Output Device",
          "am": "ውጤቱን በስክሪን ላይ የሚያሳይ ነው።"
        },
        {
          "en": "Printer (ፕሪንተር) — Output Device",
          "am": "ውጤቱን በወረቀት ላይ የሚያትመው ነው።"
        },
        {
          "en": "Projector (ፕሮጀክተር) — Output Device",
          "am": "ውጤቱን በትልቅ ስክሪን/ግድግዳ ላይ የሚያሳይ ነው።"
        },
        {
          "en": "Speaker (ስፒከር) — Output Device",
          "am": "ድምፅን ወደ ውጭ የሚያወጣ ነው።"
        },
        {
          "en": "Flash Drive (ፍላሽ ዲስክ) — Additional External Device",
          "am": "መረጃን አስቀምጦ ለማንቀሳቀስ የሚያገለግል ተጨማሪ ውጫዊ መሳሪያ ነው።"
        }
      ]
    },
    {
      "heading": "3. ውስጣዊ የኮምፒውተር ሀርድዌር (Internal Hardware)",
      "callouts": [
        {
          "type": "mint",
          "title": "Internal Hardware (ውስጣዊ ሀርድዌር)",
          "text": "በሲስተም ዩኒት (System Unit) ውስጥ የሚገኙ አካላት ውስጣዊ የኮምፒውተር ሀርድዌር ይባላሉ። ሲስተም ዩኒት የውስጣዊ አካላት መያዣ ሳጥን ነው። ውስጣዊ ሀርድዌሮች ዋና ውስጣዊ ሀርድዌር እና መለስተኛ ውስጣዊ ሀርድዌር ተብለው በሁለት ይከፈላሉ።"
        },
        {
          "type": "blue",
          "title": "የCPU ሌሎች መጠሪያ ስሞች",
          "text": "የኮምፒውተር አዕምሮ፣ ቺፕ (Chip) እና ማይክሮ ፕሮሰሰር (Microprocessor — MP) ናቸው።"
        }
      ],
      "qa": [],
      "bullets": [
        "📊 ዋና ውስጣዊ የኮምፒውተር ሀርድዌር አካላት",
        "አካል (Part) | ተግባሩ (Function)",
        "1. ፓወር ሳፕላይ (Power Supply) | የኤሌክትሪክ ኃይልን ተቀብሎ ለእያንዳንዱ የኮምፒውተር አካል አስፈላጊውን የኃይል መጠን የሚያደርስ (የሚያከፋፍል) ክፍል ነው።",
        "2. ማዘርቦርድ (Motherboard) | በሲስተም ዩኒት ውስጥ የሚገኝ ትልቁ ቦርድ ሲሆን ሀርድ ዲስክን፣ RAMን፣ CPUን በአንድ ላይ የሚይዝና እርስ በርስ መረጃ እንዲለዋወጡ የሚያገናኝ ክፍል ስለሆነ «የኮምፒውተር ልብ» ይባላል።",
        "3. ሲፒዩ (CPU — Central Processing Unit) | የኮምፒውተሩ ዋና የአዕምሮ ክፍል (የሂደት መሳሪያ) ነው። መረጃን ያቀናብራል፣ የሂሳብ ስሌቶችን ይሰራል፣ ትዕዛዞችን ይፈጽማል፣ የኮምፒውተር መሳሪያዎችንም ይቆጣጠራል።",
        "4. ሀርድ ዲስክ (Hard Disk) | የኮምፒውተር መረጃዎችን በቋሚነት ለማስቀመጥ የሚያገለግል ሲሆን በኤሌክትሮኒክስ ገመድ አማካኝነት ከማዘርቦርድ ጋር ይገናኛል።",
        "5. ራም (RAM — Random Access Memory) | መረጃን በጊዜያዊነት የሚይዝ ወይም የሚያስቀምጥ ፈጣን የኮምፒውተር ክፍል ነው። በራም ላይ የሚቀመጡ መረጃዎች ኮምፒውተሩ ሲጠፋ አብረው ይጠፋሉ።",
        "6. የኮምፒውተር ማቀዝቀዣ (Cooling System) | ከፍተኛ ሙቀት የሚያመነጨው ሀርድዌር CPU ስለሆነ ይህንን ሙቀት ለመቆጣጠርና ኮምፒውተሩን ከጉዳት ለመጠበቅ ማቀዝቀዣ ያስፈልጋል።"
      ]
    },
    {
      "heading": "4. የCPU 3 ዋና ክፍሎች (CPU Parts: ALU, CU, MU)",
      "callouts": [],
      "qa": [],
      "bullets": [
        "የCPU ክፍል (Part) | ተግባሩ (Function)",
        "ALU (Arithmetic Logic Unit) | የሂሳብ ስሌት ክፍል — የሂሳብና የሎጂክ ስራዎችን ይሰራል።",
        "CU (Control Unit) | የቁጥጥር ክፍል — የኮምፒውተሩን አጠቃላይ ስራና ትዕዛዞች ይቆጣጠራል።",
        "MU (Memory Unit) | የማስታወሻ ክፍል — በሂደት ላይ ያሉ መረጃዎችን ያስታውሳል/ይይዛል።"
      ]
    },
    {
      "heading": "5. የራም እና የሀርድ ዲስክ ልዩነት (RAM vs Hard Disk)",
      "callouts": [
        {
          "type": "blue",
          "title": "አንድነት (Similarity)",
          "text": "ሁለቱም መረጃን ለማስቀመጥ ያገለግላሉ፣ ሁለቱም ውስጣዊ ሀርድዌር ናቸው (በሲስተም ዩኒት ውስጥ ይገኛሉ)፣ እንዲሁም ከማዘርቦርድ ጋር ይገናኛሉ።"
        }
      ],
      "qa": [],
      "bullets": [
        "መስፈርት (Criteria) | ራም (RAM) | ሀርድ ዲስክ (Hard Disk)",
        "የመረጃ አያያዝ (Data handling) | መረጃን በጊዜያዊነት ያስቀምጣል። | መረጃን በቋሚነት ያስቀምጣል።",
        "ኮምፒውተሩ ሲጠፋ (When computer is off) | በውስጡ ያለው መረጃ አብሮ ይጠፋል። | በውስጡ ያለው መረጃ አይጠፋም።",
        "ፍጥነት (Speed) | ከሀርድ ዲስክ በተለየ በጣም ፈጣን ነው። | ከራም አንፃር ፍጥነቱ ዝቅተኛ ነው።"
      ]
    },
    {
      "heading": "6. የኮምፒውተር ማቀዝቀዣ (Cooling System)",
      "callouts": [
        {
          "type": "mint",
          "title": "Cooling System (ማቀዝቀዣ)",
          "text": "በኮምፒውተር ውስጥ ከፍተኛ ሙቀት የሚያመነጨው ሀርድዌር CPU ስለሆነ፣ ይህንን ሙቀት ለመቆጣጠርና ኮምፒውተሩን ከጉዳት ለመጠበቅ ማቀዝቀዣ ያስፈልጋል።"
        }
      ],
      "qa": [],
      "bullets": [
        "📌 3ቱ የኮምፒውተር ማቀዝቀዣ አይነቶች",
        "የውሀ ማቀዝቀዣ (Water Cooling) — ከፍተኛ ሙቀት የሚያመነጩ ከፍተኛ ኮምፒውተሮች ይጠቀሙታል።",
        "የአየር ማቀዝቀዣ (Air Cooling / Fan)።",
        "የሙቀት መምጠጫ (Heat Sink)።"
      ]
    },
    {
      "heading": "📌 በፈተና የሚመጡ ዋና ነጥቦችና የክለሳ ጥያቄዎች",
      "callouts": [
        {
          "type": "blue",
          "title": "በፈተና የሚመጡ ዋና ነጥቦች",
          "text": "ሀርድዌር ያለ ሶፍትዌር ብቻውን ስራ መስራት አይችልም፤ ሶፍትዌር ለኮምፒውተሩ «ህይወት» ይሰጠዋል። • የኮምፒውተር ቫይረስ የኮምፒውተር አጥፊ ፕሮግራም/ችግር እንጂ መልካም ባህሪ አይደለም። • ውጫዊ ሀርድዌር፦ Input (Mouse, Keyboard, Scanner, Joystick, Microphone, Camera)፣ Output (Monitor, Printer, Projector, Speaker)፣ Flash Drive። • ውስጣዊ ሀርድዌር፦ Power Supply፣ Motherboard (የኮምፒውተር ልብ)፣ CPU (የኮምፒውተር አዕምሮ)፣ Hard Disk፣ RAM። • ከፍተኛ ሙቀት የሚያመነጨው CPU ስለሆነ ማቀዝቀዣ ያስፈልገዋል፤ 3 አይነት፦ Water Cooling፣ Air Cooling/Fan፣ Heat Sink። • RAM በጊዜያዊነት ያስቀምጣል (ሲጠፋ ይጠፋል)፤ Hard Disk በቋሚነት ያስቀምጣል (አይጠፋም)። RAM ከHard Disk በጣም ፈጣን ነው። • የCPU ሌሎች ስሞች፦ የኮምፒውተር አዕምሮ፣ ቺፕ (Chip)፣ ማይክሮ ፕሮሰሰር (MP)።"
        }
      ],
      "qa": [],
      "bullets": []
    }
  ],
  "exam": {
    "trueFalse": [
      {
        "q": "Computer hardware can work alone without software.",
        "answer": false,
        "explanation": "ሐሰት ነው፤ ሀርድዌር ያለ ሶፍትዌር ብቻውን ስራ መስራት አይችልም።"
      },
      {
        "q": "The CPU is the main internal hardware found inside the system unit.",
        "answer": true,
        "explanation": "እውነት ነው፤ CPU በሲስተም ዩኒት ውስጥ የሚገኝ ዋና ውስጣዊ ሀርድዌር ነው።"
      },
      {
        "q": "A computer virus is a good feature of a computer.",
        "answer": false,
        "explanation": "ሐሰት ነው፤ ቫይረስ የኮምፒውተር አጥፊ ፕሮግራም/ችግር እንጂ መልካም ባህሪ አይደለም።"
      },
      {
        "q": "RAM stores data temporarily, and its data disappears when the computer is turned off.",
        "answer": true,
        "explanation": "እውነት ነው፤ በራም ላይ የሚቀመጡ መረጃዎች ኮምፒውተሩ ሲጠፋ አብረው ይጠፋሉ።"
      },
      {
        "q": "The system unit is the box that holds the internal parts of the computer.",
        "answer": true,
        "explanation": "እውነት ነው፤ ሲስተም ዩኒት የውስጣዊ አካላት መያዣ ሳጥን ነው።"
      }
    ],
    "mcq": [
      {
        "q": "Which of the following is an Input Device?",
        "options": [
          "A) Printer (ፕሪንተር)",
          "B) Scanner (ስካነር)",
          "C) Monitor (ሞኒተር)",
          "D) Projector (ፕሮጀክተር)"
        ],
        "answer": 1,
        "explanation": "ስካነር (Scanner) መረጃን ወደ ኮምፒውተር የሚያስገባ Input Device ነው። Printer፣ Monitor እና Projector ደግሞ Output Devices ናቸው።"
      },
      {
        "q": "Which of the following is an Output Device?",
        "options": [
          "A) Mouse (ማውስ)",
          "B) Keyboard (ኪቦርድ)",
          "C) Projector (ፕሮጀክተር)",
          "D) Microphone (ማይክሮፎን)"
        ],
        "answer": 2,
        "explanation": "ፕሮጀክተር (Projector) ውጤቱን በትልቅ ስክሪን/ግድግዳ ላይ የሚያሳይ Output Device ነው። Mouse፣ Keyboard እና Microphone Input Devices ናቸው።"
      },
      {
        "q": "Which part of the computer produces high heat and needs a cooling system?",
        "options": [
          "A) Keyboard (ኪቦርድ)",
          "B) Mouse (ማውስ)",
          "C) CPU (ሲፒዩ)",
          "D) Monitor (ሞኒተር)"
        ],
        "answer": 2,
        "explanation": "ከፍተኛ ሙቀት የሚያመነጨው ሀርድዌር CPU ስለሆነ ማቀዝቀዣ ያስፈልገዋል።"
      },
      {
        "q": "Which of the following is an internal hardware part?",
        "options": [
          "A) Monitor (ሞኒተር)",
          "B) Printer (ፕሪንተር)",
          "C) Motherboard (ማዘርቦርድ)",
          "D) Scanner (ስካነር)"
        ],
        "answer": 2,
        "explanation": "ማዘርቦርድ (Motherboard) በሲስተም ዩኒት ውስጥ የሚገኝ ውስጣዊ ሀርድዌር ነው። Monitor፣ Printer እና Scanner ውጫዊ ሀርድዌሮች ናቸው።"
      },
      {
        "q": "Which of the following is an external hardware part?",
        "options": [
          "A) RAM (ራም)",
          "B) Power Supply (ፓወር ሳፕላይ)",
          "C) Printer (ፕሪንተር)",
          "D) Motherboard (ማዘርቦርድ)"
        ],
        "answer": 2,
        "explanation": "ፕሪንተር (Printer) ከሲስተም ዩኒት ውጪ የሚገኝ ውጫዊ ሀርድዌር ነው። RAM፣ Power Supply እና Motherboard ውስጣዊ ሀርድዌሮች ናቸው።"
      },
      {
        "q": "Which of the following is NOT an Output Device?",
        "options": [
          "A) Projector (ፕሮጀክተር)",
          "B) Monitor (ሞኒተር)",
          "C) Joystick (ጆይስቲክ)",
          "D) Speaker (ስፒከር)"
        ],
        "answer": 2,
        "explanation": "ጆይስቲክ (Joystick) መረጃ መቀበያ (Input) መሳሪያ እንጂ Output Device አይደለም።"
      },
      {
        "q": "Which of the following is another name for the CPU?",
        "options": [
          "A) Hard Disk (ሀርድ ዲስክ)",
          "B) Microprocessor (ማይክሮ ፕሮሰሰር)",
          "C) Motherboard (ማዘርቦርድ)",
          "D) Power Supply (ፓወር ሳፕላይ)"
        ],
        "answer": 1,
        "explanation": "የCPU ሌሎች መጠሪያ ስሞች የኮምፒውተር አዕምሮ፣ ቺፕ (Chip) እና ማይክሮ ፕሮሰሰር (Microprocessor — MP) ናቸው።"
      },
      {
        "q": "Which storage part keeps data permanently even when the computer is turned off?",
        "options": [
          "A) RAM (ራም)",
          "B) Hard Disk (ሀርድ ዲስክ)",
          "C) CPU (ሲፒዩ)",
          "D) Monitor (ሞኒተር)"
        ],
        "answer": 1,
        "explanation": "ሀርድ ዲስክ (Hard Disk) መረጃን በቋሚነት ያስቀምጣል፤ ኮምፒውተሩ ሲጠፋ መረጃው አይጠፋም።"
      },
      {
        "q": "Which cooling type is used by high-performance computers that produce a lot of heat?",
        "options": [
          "A) Water Cooling (የውሀ ማቀዝቀዣ)",
          "B) Air Cooling / Fan (የአየር ማቀዝቀዣ)",
          "C) Heat Sink (የሙቀት መምጠጫ)",
          "D) Flash Cooling (ፍላሽ ማቀዝቀዣ)"
        ],
        "answer": 0,
        "explanation": "ከፍተኛ ሙቀት የሚያመነጩ ከፍተኛ ኮምፒውተሮች የውሀ ማቀዝቀዣ (Water Cooling) ይጠቀማሉ።"
      }
    ],
    "matching": {
      "items": [
        {
          "left": "ALU (Arithmetic Logic Unit)",
          "answer": "ሐ",
          "explanation": ""
        },
        {
          "left": "CU (Control Unit)",
          "answer": "መ",
          "explanation": ""
        },
        {
          "left": "MU (Memory Unit)",
          "answer": "ሠ",
          "explanation": ""
        },
        {
          "left": "Power Supply (ፓወር ሳፕላይ)",
          "answer": "ለ",
          "explanation": ""
        },
        {
          "left": "Motherboard (ማዘርቦርድ)",
          "answer": "ሀ",
          "explanation": ""
        }
      ],
      "choices": [
        {
          "key": "ሀ",
          "text": "Holds computer parts together and connects them (heart of the computer)"
        },
        {
          "key": "ለ",
          "text": "Distributes electric power to each computer part"
        },
        {
          "key": "ሐ",
          "text": "Performs math and logic operations"
        },
        {
          "key": "መ",
          "text": "Controls the overall work and commands of the computer"
        },
        {
          "key": "ሠ",
          "text": "Remembers/holds data that is in process"
        }
      ],
      "explanation": "ALU → የሂሳብና የሎጂክ ስራ | CU → አጠቃላይ ስራና ትዕዛዝ መቆጣጠር | MU → በሂደት ላይ ያለ መረጃ ማስታወስ | Power Supply → ኃይል ማከፋፈል | Motherboard → አካላትን በአንድ ላይ ማያዝ።"
    },
    "fillBlank": [
      {
        "q": "List three examples of Input Devices and three examples of Output Devices.",
        "answer": [
          "Input: Keyboard, Mouse, Scanner (or Joystick, Microphone, Camera) | Output: Monitor, Printer, Speaker (or Projector)"
        ],
        "explanation": "Keyboard፣ Mouse፣ Scanner፣ Joystick፣ Microphone እና Camera Input ሲሆኑ Monitor፣ Printer፣ Projector እና Speaker Output ናቸው።"
      },
      {
        "q": "Write the 3 types of computer cooling systems.",
        "answer": [
          "1. Water Cooling (የውሀ ማቀዝቀዣ) 2. Air Cooling / Fan (የአየር ማቀዝቀዣ) 3. Heat Sink (የሙቀት መምጠጫ)"
        ],
        "explanation": "ከፍተኛ ሙቀት ከሚያመነጨው CPU ለመጠበቅ እነዚህ 3 የማቀዝቀዣ አይነቶች ያገለግላሉ።"
      },
      {
        "q": "________ is the physical part of the computer, and ________ gives the computer \"life\".",
        "answer": [
          "Hardware (ሀርድዌር) | Software (ሶፍትዌር)"
        ],
        "explanation": "ሀርድዌር አካላዊ ገፅታው ሲሆን ሶፍትዌር ደግሞ ለኮምፒውተሩ «ህይወት» ይሰጠዋል።"
      }
    ],
    "conceptual": []
  }
});
})();
