/* ICT (የኢንፎርሜሽን ቴክኖሎጂ) — ክፍል 3፡ የኮምፒውተር ሃርድዌርና የኪቦርድ ቁልፎች (Computer Hardware & Keyboard Keys) — ሙሉ ኖት እና ሙሉ ፈተና */
(function () {
  const s = window.G3_SUBJECTS["ict"];
  s.chapters.push({
  "id": "ict-ch3",
  "number": 3,
  "title": "ክፍል 3፡ የኮምፒውተር ሃርድዌርና የኪቦርድ ቁልፎች (Computer Hardware & Keyboard Keys)",
  "subtitle": "1. Computer Hardware & Its 4 Main Parts (የኮምፒውተር ሃርድዌርና 4ቱ ዋና ክፍሎቹ) • 2. Input, Processing, Output & Storage Devices (መረጃ መቀበያ፣ ማቀነባበሪያ፣ ውጤት መግለጫና ማከማቻ አካላት)",
  "pages": "የ1ኛ መንፈቅ ፈተናዎች (ኅዳርና ታኅሣሥ)",
  "sections": [
    {
      "heading": "🎯 የምዕራፉ ዓላማዎችና ቁልፍ ቃላት",
      "callouts": [
        {
          "type": "mint",
          "title": "🔑 Hardware (ሃርድዌር)",
          "text": "በዓይን የሚታዩና በእጅ የሚዳሰሱ የኮምፒውተር አካላት ናቸው (በ4 ዋና ክፍሎች ይከፈላሉ፦ Input, Processing, Output, Storage)።"
        },
        {
          "type": "mint",
          "title": "🔑 Input Devices (መረጃ መቀበያ አካላት)",
          "text": "ወደ ኮምፒውተራችን የተለያዩ መረጃዎችን (ጽሑፍ፣ ምስል፣ ድምፅ) ለማስገባት የሚያገለግሉ የሃርድዌር ክፍሎች (Keyboard, Mouse, Scanner, Microphone) ናቸው።"
        },
        {
          "type": "mint",
          "title": "🔑 Scanner (እስካነር)",
          "text": "በወረቀት ላይ ያለን መረጃ (ጽሑፍ ወይም ፎቶ) ወደ ኮምፒውተር ለማስገባት የሚጠቅም የመረጃ መቀበያ (Input) ሃርድዌር ነው።"
        },
        {
          "type": "mint",
          "title": "🔑 CPU — Central Processing Unit (ሲፒዩ)",
          "text": "የኮምፒውተር አንጎልና ትእዛዝ መፈጸሚያ / መረጃ ማቀነባበሪያ (Processing Unit) ክፍል ነው።"
        },
        {
          "type": "mint",
          "title": "🔑 Output Devices (ውጤት መግለጫ አካላት)",
          "text": "በኮምፒውተር የተቀነባበረውን ውጤት ለተጠቃሚው የሚያሳዩ ወይም የሚያሰሙ ክፍሎች (Monitor, Printer, Speaker) ናቸው።"
        },
        {
          "type": "mint",
          "title": "🔑 Function Keys (የፋንክሽን ቁልፎች)",
          "text": "በኪቦርድ አናት ላይ ከ F1 እስከ F12 (F1–F12) ተደርድረው የሚገኙ 12 ቁልፎች ናቸው።"
        },
        {
          "type": "mint",
          "title": "🔑 Arrow Keys (አሮው / ቀስት ቁልፎች)",
          "text": "ጠቋሚውን (Cursor) ወደ ላይ (↑)፣ ወደ ታች (↓)፣ ወደ ግራ (←) እና ወደ ቀኝ (→) ለማንቀሳቀስ የሚያገለግሉ 4 ቁልፎች ናቸው።"
        },
        {
          "type": "mint",
          "title": "🔑 Special Keys (ልዩ ቁልፎች)",
          "text": "ልዩ ትእዛዞችን የሚፈጽሙ የኪቦርድ ቁልፎች (Esc, Caps Lock, Windows Key, Enter, Alt, Ctrl, Shift, Spacebar, Backspace, Delete) ናቸው።"
        }
      ],
      "qa": [],
      "bullets": [
        "Computer Hardware (የኮምፒውተር ሃርድዌር) ምን እንደሆነ እና በስንት ዋና ክፍሎች (4 ክፍሎች) እንደሚከፈል መግለጽ።",
        "Input Devices (መረጃ መቀበያ አካላት)፣ Processing Unit (መረጃ ማቀነባበሪያ / ትእዛዝ መፈጸሚያ — CPU)፣ Output Devices (ውጤት መግለጫ አካላት) እና Storage Devices (መረጃ ማከማቻ አካላት)ን ከነምሳሌዎቻቸው መለየት።",
        "የኪቦርድ (Keyboard) ዋና ዋና የቁልፍ ቡድኖችን (Letter Keys, Number Keys, Function Keys F1–F12, Arrow Keys, Special Keys) በቅርጻቸውና በቦታቸው መለየት።",
        "የልዩ ቁልፎችን (Special Keys: Esc, Caps Lock, Windows Key, Enter, Alt) ትክክለኛ ተግባር ማብራራት።"
      ]
    },
    {
      "heading": "1. Computer Hardware & Its 4 Main Parts (የኮምፒውተር ሃርድዌርና 4ቱ ዋና ክፍሎቹ)",
      "callouts": [
        {
          "type": "mint",
          "title": "Computer Hardware (የኮምፒውተር ሃርድዌር)",
          "text": "Computer Hardware (ሃርድዌር) ማለት በዓይናችን ማየትና በእጃችን መንካት (መዳሰስ) የምንችላቸው አካላዊ የኮምፒውተር ክፍሎች ናቸው። የኮምፒውተር ሃርድዌር በ4 ዋና ዋና ክፍሎች ይከፈላል፦ (1) Input Devices (መረጃ መቀበያ አካላት)፣ (2) Processing Unit (መረጃ ማቀነባበሪያ / ትእዛዝ መፈጸሚያ)፣ (3) Output Devices (ውጤት መግለጫ አካላት) እና (4) Storage Devices (መረጃ ማከማቻ አካላት)።"
        }
      ],
      "qa": [],
      "bullets": [
        "Hardware Category (የሃርድዌር ክፍል) | Amharic Name (የአማርኛ ስም) | Function (ተግባሩ) | Examples (ምሳሌዎች)",
        "1. Input Devices | መረጃ መቀበያ አካላት | ለኮምፒውተራችን የተለያዩ መረጃዎችን (ጽሑፍ፣ ድምፅ፣ ምስል፣ ትእዛዝ) ለማስገባት ያገለግላሉ። | Keyboard (ኪቦርድ), Mouse (ማውዝ), Scanner (እስካነር), Microphone (ማይክሮፎን)",
        "2. Processing Unit | ትእዛዝ መፈጸሚያ / ማቀነባበሪያ | የገባውን መረጃ ያቀነባብራል፤ ሁሉንም የኮምፒውተር ትእዛዞች ይፈጽማል። | CPU — Central Processing Unit (ሲፒዩ)",
        "3. Output Devices | ውጤት መግለጫ አካላት | የተቀነባበረውን መረጃ (ውጤት) በስክሪን፣ በወረቀት ወይም በድምፅ ለተጠቃሚው ያሳያሉ። | Monitor (ሞኒተር), Printer (ፕሪንተር), Speaker (እስፒከር)",
        "4. Storage Devices | መረጃ ማከማቻ አካላት | መረጃዎችንና ፋይሎችን ለወደፊት አገልግሎት አስቀምጦ ለማቆየት ያገለግላሉ። | Hard Disk (ሃርድ ዲስክ), Flash Disk (ፍላሽ ዲስክ), CD/DVD"
      ],
      "bilingual": [
        {
          "en": "Keyboard (ኪቦርድ) — Input Device",
          "am": "ፊደላትን፣ ቁጥሮችንና ትእዛዞችን በመተየብ ወደ ኮምፒውተር የምናስገባበት መረጃ መቀበያ አካል ነው።"
        },
        {
          "en": "Mouse (ማውዝ) — Input Device",
          "am": "በስክሪኑ ላይ ያሉ ነገሮችን ለመምረጥ፣ ለመጠቆምና ለመክፈት (Click/Double-Click) የሚያገለግል መረጃ መቀበያ ነው።"
        },
        {
          "en": "Scanner (እስካነር) — Input Device",
          "am": "በወረቀት ላይ ያለን ጽሑፍ ወይም ምስል ወደ ኮምፒውተር ውስጥ ለማስገባት የሚጠቅም መረጃ መቀበያ ሃርድዌር ነው።"
        },
        {
          "en": "Microphone (ማይክሮፎን) — Input Device",
          "am": "ድምፅን ወደ ኮምፒውተር ለማስገባት የሚያገለግል መረጃ መቀበያ ሃርድዌር ነው።"
        },
        {
          "en": "Monitor (ሞኒተር) — Output Device",
          "am": "ጽሑፍን፣ ሥዕልንና ቪዲዮን በስክሪን ላይ የሚያሳይ ውጤት መግለጫ አካል ነው (ትእዛዝ መፈጸሚያ አይደለም!)።"
        },
        {
          "en": "Printer (ፕሪንተር) — Output Device",
          "am": "በኮምፒውተር ውስጥ ያለን መረጃ በወረቀት ላይ አትሞ የሚያወጣ ውጤት መግለጫ ሃርድዌር ነው።"
        },
        {
          "en": "Speaker (እስፒከር) — Output Device",
          "am": "ከኮምፒውተር የሚወጣን ድምፅ (ሙዚቃ፣ ንግግር) የሚያሰማ ውጤት መግለጫ አካል ነው።"
        }
      ]
    },
    {
      "heading": "2. Keyboard Key Groups (የኪቦርድ ቁልፍ ቡድኖች)",
      "callouts": [
        {
          "type": "mint",
          "title": "ማብራሪያ",
          "text": "ኪቦርድ (Keyboard) ዋናው የመረጃ ማስገቢያ መሣሪያ ሲሆን በላዩ ላይ ያሉት ቁልፎች በ5 ዋና ዋና ቡድኖች ይከፈላሉ፦ Letter Keys, Number Keys, Function Keys, Arrow Keys እና Special Keys።"
        },
        {
          "type": "blue",
          "title": "በፈተና ላይ የሚያሳስቱ 2 ነጥቦች!",
          "text": "(1) Number Keys (የቁጥር ቁልፎች) በኪቦርድ ላይ በ2 ቦታዎች ይገኛሉ — ከፊደሎቹ በላይ (1–0) እና በቀኝ በኩል (Numeric Keypad)! በሥዕል ቀለም ሲቀባ ሁለቱም መቀባት አለባቸው። (2) F1–F12 «Function Keys» እንጂ «Special Keys» አይደሉም!"
        }
      ],
      "qa": [],
      "bullets": [],
      "bilingual": [
        {
          "en": "1. Letter Keys / Alphabet Keys (የፊደል ቁልፎች — A to Z)",
          "am": "በኪቦርዱ መካከል ላይ በ3 መስመር (QWERTY..., ASDF..., ZXCV...) ተደርድረው የሚገኙ 26 የእንግሊዝኛ ፊደላት ቁልፎች ናቸው። ቃላትንና ዓረፍተ ነገሮችን ለመጻፍ ያገለግላሉ።"
        },
        {
          "en": "2. Number Keys (የቁጥር ቁልፎች — 0 to 9)",
          "am": "ከ0 እስከ 9 ያሉትን ቁጥሮች ለመጻፍ ያገለግላሉ። በኪቦርዱ ላይ በሁለት ቦታ ይገኛሉ፦ (ሀ) ከፊደል ቁልፎች በላይ ባለው አግድም መስመር (1–0) እና (ለ) በኪቦርዱ በስተቀኝ በኩል ባለው የቁጥር ሰሌዳ (Numeric Keypad) ላይ።"
        },
        {
          "en": "3. Function Keys (የፋንክሽን ቁልፎች — F1 to F12)",
          "am": "በኪቦርዱ ከፍተኛው (የላይኛው) መስመር ላይ ከ F1 እስከ F12 ተደርድረው የሚገኙ 12 ቁልፎች ናቸው። እያንዳንዳቸው እንደ ፕሮግራሙ የተለያዩ ፈጣን ትእዛዞችን ይፈጽማሉ።"
        },
        {
          "en": "4. Arrow Keys / Navigation Keys (አሮው ቁልፎች — ↑ ↓ ← →)",
          "am": "ወደ ላይ (Up)፣ ወደ ታች (Down)፣ ወደ ግራ (Left) እና ወደ ቀኝ (Right) የሚያመለክቱ 4 የቀስት ቁልፎች ናቸው። በጽሑፍ ወይም በገጽ ውስጥ ጠቋሚውን (Cursor) ለማንቀሳቀስ ያገለግላሉ።"
        },
        {
          "en": "5. Special Keys (ልዩ ቁልፎች)",
          "am": "ፊደል ወይም ቁጥር ሳይሆኑ ልዩ ተግባር የሚፈጽሙ ቁልፎች ናቸው፦ Esc, Caps Lock, Windows Key, Enter, Alt, Ctrl, Shift, Tab, Spacebar, Backspace, Delete።"
        }
      ]
    },
    {
      "heading": "3. Important Special Keys & Their Functions (የዋና ዋና ልዩ ቁልፎች ተግባራት)",
      "callouts": [],
      "qa": [],
      "bullets": [
        "Special Key (ልዩ ቁልፍ) | Amharic Name | Exact Function (ተግባሩ — ለፈተና ወሳኝ!)",
        "Esc (Escape Key) | እስኬፕ ቁልፍ | በስራ ላይ ያለን መመሪያ ወይም ፕሮግራም ለማስቆም (ለመሰረዝ) ይረዳል። (Stops/cancels a running command or program)",
        "Caps Lock Key | ካፕስሎክ ቁልፍ | ፊደልን በካፒታል (በአቢይ ፊደል — ABC) ለመጻፍ ያገለግላል። (Used to type letters in CAPITAL)",
        "Windows Key | ዊንዶ ቁልፍ | Start menu (ስታርት ሜኑ) ለመክፈት ይረዳል። (Opens the Start menu)",
        "Enter Key | ኢንተር ቁልፍ | በጽሑፍ ሥራ ወቅት አዲስ መስመር ለመጀመር (እንዲሁም ትእዛዝ ለማረጋገጥ) ይረዳል። (Starts a new line while typing)",
        "Alt (Alternate Key) | አልት ቁልፍ | ከሌሎች የኪቦርድ ቁልፎች ጋር በማጣመር (በጥምረት) የተለያዩ አቋራጭ ትእዛዞችን ለመፈጸም እንጠቀምበታለን። (Used in combination with other keys)",
        "Spacebar | ስፔስባር | በኪቦርድ ላይ ረጅሙ ቁልፍ ሲሆን በቃላት መካከል ክፍተት (Space) ለመተው ያገለግላል።",
        "Backspace / Delete | ባክስፔስ / ዲሊት | የተሳሳቱ ፊደላትን ወይም ጽሑፎችን ለማጥፋት (ለመሰረዝ) ያገለግላሉ።"
      ]
    },
    {
      "heading": "📌 በፈተና የሚመጡ ዋና ነጥቦችና የክለሳ ጥያቄዎች",
      "callouts": [
        {
          "type": "blue",
          "title": "በፈተና የሚመጡ ዋና ነጥቦች",
          "text": "የኮምፒውተር ሃርድዌር (Computer Hardware) በ4 ዋና ክፍሎች ይከፈላል (በ6 ይከፈላል የሚለው «ሐሰት» ነው!)፦ Input, Processing, Output, Storage። • Input Devices (መረጃ መቀበያ)፦ Keyboard (ኪቦርድ)፣ Mouse (ማውዝ)፣ Scanner (እስካነር — በወረቀት ላይ ያለን መረጃ ወደ ኮምፒውተር ያስገባል)፣ Microphone (ማይክሮፎን)። • Output Devices (ውጤት መግለጫ)፦ Monitor (ሞኒተር — ትእዛዝ መፈጸሚያ አይደለም! ውጤት መግለጫ ነው)፣ Printer (ፕሪንተር — በወረቀት ያትማል)፣ Speaker (እስፒከር — ድምፅ ያወጣል)። • Processing Unit (ትእዛዝ መፈጸሚያ)፦ CPU (ሲፒዩ)። • የ4ቱ ልዩ ቁልፎች ዋና ተግባር (በፈተና በተደጋጋሚ የመጣ!)፦ Esc → በስራ ላይ ያለን መመሪያ/ፕሮግራም ለማስቆም | Caps Lock → ፊደልን በካፒታል ለመጻፍ | Windows Key → Start menu ለመክፈት | Enter → በጽሑፍ ሥራ ወቅት አዲስ መስመር ለመጀመር። • Alt Key (አልት ቁልፍ) ከሌሎች የኪቦርድ ቁልፎች ጋር በማጣመር መጠቀም የምንችለው ልዩ ቁልፍ ነው (እውነት!)። • ከ F1 እስከ F12 ያሉት ቁልፎች Function Keys (የፋንክሽን ቁልፎች) እንጂ Special Keys (ልዩ ቁልፎች) አይደሉም!"
        }
      ],
      "qa": [
        {
          "q": "1. የኮምፒውተር ሃርድዌር በስንት ዋና ክፍሎች ይከፈላል? ዘርዝራቸው።",
          "a": "በ4 ዋና ክፍሎች ይከፈላል (በ6 አይደለም!)፦ (1) Input Devices (መረጃ መቀበያ)፣ (2) Processing Unit / CPU (መረጃ ማቀነባበሪያ / ትእዛዝ መፈጸሚያ)፣ (3) Output Devices (ውጤት መግለጫ) እና (4) Storage Devices (መረጃ ማከማቻ)።"
        },
        {
          "q": "2. እነዚህን 4 የኪቦርድ ቁልፎች ከተግባራቸው ጋር አብራራ፦ Esc, Caps Lock, Windows Key, Enter።",
          "a": "Esc → በስራ ላይ ያለን መመሪያ ወይም ፕሮግራም ለማስቆም | Caps Lock → ፊደልን በካፒታል ለመጻፍ | Windows Key → Start menu ለመክፈት | Enter → በጽሑፍ ሥራ ወቅት አዲስ መስመር ለመጀመር።"
        },
        {
          "q": "3. «Monitor የኮምፒውተር ትእዛዝ መፈጸሚያ ክፍል ነው» እና «በወረቀት ላይ ያለን መረጃ ወደ ኮምፒውተር የሚያስገባው የቱ ነው?» ለሚሉት ጥያቄዎች መልስ ስጥ።",
          "a": "Monitor ትእዛዝ መፈጸሚያ አይደለም (ሐሰት!) — Monitor ውጤት መግለጫ (Output Device) ነው፤ ትእዛዝ መፈጸሚያው CPU ነው። በወረቀት ላይ ያለን መረጃ ወደ ኮምፒውተር የሚያስገባው ሃርድዌር Scanner (እስካነር) ነው።"
        }
      ],
      "bullets": []
    }
  ],
  "exam": {
    "trueFalse": [
      {
        "q": "Input devices are hardware parts used to enter different data into our computer.",
        "answer": true,
        "explanation": "እውነት ነው፤ Input devices (Keyboard, Mouse, Scanner, Microphone) መረጃን ወደ ኮምፒውተር ለማስገባት ያገለግላሉ።"
      },
      {
        "q": "Computer hardware components are divided into 6 main parts.",
        "answer": false,
        "explanation": "ሐሰት ነው፤ የኮምፒውተር ሃርድዌር በ4 ዋና ክፍሎች (Input, Processing, Output, Storage) ይከፈላል እንጂ በ6 አይደለም።"
      },
      {
        "q": "We can use the Alt key in combination with other keyboard keys.",
        "answer": true,
        "explanation": "እውነት ነው፤ Alt key ከሌሎች ቁልፎች ጋር በጥምረት (ለምሳሌ Alt + F4) የሚሠራ ልዩ ቁልፍ ነው።"
      },
      {
        "q": "Special keys are the keys arranged from F1 to F12.",
        "answer": false,
        "explanation": "ሐሰት ነው፤ ከ F1 እስከ F12 የተደረደሩት ቁልፎች Function Keys (የፋንክሽን ቁልፎች) እንጂ Special Keys አይደሉም።"
      },
      {
        "q": "The Monitor is the command-executing (processing) unit of a computer.",
        "answer": false,
        "explanation": "ሐሰት ነው፤ ሞኒተር ውጤት መግለጫ አካል (Output Device) ነው። ትእዛዝ መፈጸሚያ/ማቀነባበሪያ ክፍሉ CPU (ሲፒዩ) ነው።"
      }
    ],
    "mcq": [
      {
        "q": "Which hardware device is used to enter data into a computer (Input Device)?",
        "options": [
          "A) Keyboard (ኪቦርድ)",
          "B) Mouse (ማውዝ)",
          "C) Scanner (እስካነር)",
          "D) All of the above (ሁሉም)"
        ],
        "answer": 3,
        "explanation": "ኪቦርድ፣ ማውዝ እና እስካነር ሦስቱም መረጃን ወደ ኮምፒውተር የሚያስገቡ Input Devices ስለሆኑ መልሱ «ሁሉም (All)» ነው።"
      },
      {
        "q": "Which of the following computer hardware parts is an Output Device?",
        "options": [
          "A) Microphone (ማይክሮፎን)",
          "B) CPU (ሲፒዩ)",
          "C) Scanner (እስካነር)",
          "D) Printer (ፕሪንተር)"
        ],
        "answer": 3,
        "explanation": "ፕሪንተር (Printer) መረጃን በወረቀት ላይ አትሞ የሚያወጣ ውጤት መግለጫ (Output Device) ነው። Microphone እና Scanner Input ሲሆኑ CPU ደግሞ Processing unit ነው።"
      },
      {
        "q": "Which hardware device is used to enter information from paper into a computer?",
        "options": [
          "A) Speaker (እስፒከር)",
          "B) Scanner (እስካነር)",
          "C) Printer (ፕሪንተር)",
          "D) Monitor (ሞኒተር)"
        ],
        "answer": 1,
        "explanation": "እስካነር (Scanner) በወረቀት ላይ ያለን ጽሑፍ ወይም ፎቶ አንብቦ ወደ ኮምፒውተር ውስጥ የሚያስገባ መሣሪያ ነው።"
      },
      {
        "q": "The keys labelled F1 through F12 at the top of the keyboard are called ________.",
        "options": [
          "A) Letter Keys (የፊደል ቁልፎች)",
          "B) Number Keys (የቁጥር ቁልፎች)",
          "C) Function Keys (የፋንክሽን ቁልፎች)",
          "D) Arrow Keys (አሮው ቁልፎች)"
        ],
        "answer": 2,
        "explanation": "ከ F1 እስከ F12 ያሉት 12 ቁልፎች Function Keys (የፋንክሽን ቁልፎች) ይባላሉ።"
      },
      {
        "q": "Which key is used to type English letters in CAPITAL (uppercase)?",
        "options": [
          "A) Esc Key",
          "B) Caps Lock Key",
          "C) Enter Key",
          "D) Windows Key"
        ],
        "answer": 1,
        "explanation": "Caps Lock ቁልፍን ስንጫን የምንጽፋቸው ፊደላት ሁሉ በካፒታል (A, B, C...) ይጻፋሉ።"
      },
      {
        "q": "Which key helps us open the Start Menu on the computer?",
        "options": [
          "A) Windows Key",
          "B) Spacebar",
          "C) Esc Key",
          "D) Backspace"
        ],
        "answer": 0,
        "explanation": "Windows Key (ዊንዶ ቁልፍ) Start menu ለመክፈት ያገለግላል።"
      },
      {
        "q": "Which part of the computer is the Processing (command-executing) Unit?",
        "options": [
          "A) Monitor",
          "B) Printer",
          "C) CPU",
          "D) Mouse"
        ],
        "answer": 2,
        "explanation": "CPU (Central Processing Unit) የኮምፒውተር አንጎልና ትእዛዝ መፈጸሚያ ክፍል ነው።"
      },
      {
        "q": "Which of the following is an Output Device that produces sound?",
        "options": [
          "A) Microphone",
          "B) Speaker",
          "C) Keyboard",
          "D) Scanner"
        ],
        "answer": 1,
        "explanation": "Speaker (እስፒከር) ድምፅን ወደ ውጭ የሚያወጣ Output Device ነው። Microphone ደግሞ ድምፅ የሚያስገባ Input Device ነው።"
      },
      {
        "q": "Where are the Number Keys (0–9) located on a standard desktop keyboard?",
        "options": [
          "A) Only above the letter keys",
          "B) Only on the right numeric keypad",
          "C) Both above the letter keys AND on the right numeric keypad",
          "D) At the bottom row"
        ],
        "answer": 2,
        "explanation": "የቁጥር ቁልፎች በሁለት ቦታ ይገኛሉ፦ ከፊደሎቹ በላይ ባለው መስመር እና በቀኝ በኩል ባለው Numeric Keypad ላይ!"
      },
      {
        "q": "Which key stops or cancels a running command or program?",
        "options": [
          "A) Enter Key",
          "B) Esc Key",
          "C) Caps Lock Key",
          "D) Spacebar"
        ],
        "answer": 1,
        "explanation": "Esc (Escape) ቁልፍ በስራ ላይ ያለን መመሪያ ወይም ፕሮግራም ለማስቆም ይረዳል።"
      },
      {
        "q": "Which key is used to start a new line while typing text?",
        "options": [
          "A) Enter Key",
          "B) Esc Key",
          "C) Alt Key",
          "D) Windows Key"
        ],
        "answer": 0,
        "explanation": "Enter (ኢንተር) ቁልፍ በጽሑፍ ሥራ ወቅት ወደ አዲስ መስመር ለመውረድ ያገለግላል።"
      },
      {
        "q": "Which of the following is NOT an Output Device?",
        "options": [
          "A) Monitor",
          "B) Printer",
          "C) Speaker",
          "D) Mouse"
        ],
        "answer": 3,
        "explanation": "Mouse (ማውዝ) መረጃ መቀበያ (Input Device) እንጂ Output Device አይደለም።"
      }
    ],
    "matching": {
      "items": [
        {
          "left": "Esc Key (እስኬፕ ቁልፍ)",
          "answer": "ሐ",
          "explanation": ""
        },
        {
          "left": "Caps Lock Key (ካፕስሎክ ቁልፍ)",
          "answer": "ለ",
          "explanation": ""
        },
        {
          "left": "Windows Key (ዊንዶ ቁልፍ)",
          "answer": "ሀ",
          "explanation": ""
        },
        {
          "left": "Enter Key (ኢንተር ቁልፍ)",
          "answer": "መ",
          "explanation": ""
        },
        {
          "left": "Arrow Keys (አሮው ቁልፎች)",
          "answer": "ሠ",
          "explanation": ""
        }
      ],
      "choices": [
        {
          "key": "ሀ",
          "text": "Opens the Start menu (Start menu ለመክፈት ይረዳል)"
        },
        {
          "key": "ለ",
          "text": "Types letters in CAPITAL (ፊደልን በካፒታል ለመጻፍ ያገለግላል)"
        },
        {
          "key": "ሐ",
          "text": "Stops a running command or program (በስራ ላይ ያለን መመሪያ/ፕሮግራም ለማስቆም)"
        },
        {
          "key": "መ",
          "text": "Starts a new line while typing (በጽሑፍ ሥራ ወቅት አዲስ መስመር ለመጀመር)"
        },
        {
          "key": "ሠ",
          "text": "Moves the cursor Up, Down, Left, Right (ጠቋሚውን ወደ 4 አቅጣጫ ያንቀሳቅሳል)"
        }
      ],
      "explanation": "Esc → ፕሮግራም/መመሪያ ማስቆም | Caps Lock → በካፒታል መጻፍ | Windows Key → Start menu መክፈት | Enter → አዲስ መስመር መጀመር | Arrow Keys → ወደ ላይ/ታች/ግራ/ቀኝ ማንቀሳቀስ።"
    },
    "fillBlank": [
      {
        "q": "List the 4 main categories of Computer Hardware.",
        "answer": [
          "1. Input Devices (መረጃ መቀበያ) 2. Processing Unit / CPU (መረጃ ማቀነባበሪያ) 3. Output Devices (ውጤት መግለጫ) 4. Storage Devices (መረጃ ማከማቻ)"
        ],
        "explanation": "የኮምፒውተር ሃርድዌር በእነዚህ 4 ዋና ክፍሎች ይመደባል።"
      },
      {
        "q": "The four directional keys (↑, ↓, ←, →) on a keyboard are called ________ keys, and the keys from A to Z are called ________ keys.",
        "answer": [
          "Arrow (አሮው) | Letter / Alphabet (የፊደል)"
        ],
        "explanation": "↑ ↓ ← → Arrow keys ሲባሉ A–Z ደግሞ Letter keys (የፊደል ቁልፎች) ይባላሉ።"
      },
      {
        "q": "Give 3 examples of Input Devices and 2 examples of Output Devices.",
        "answer": [
          "Input: Keyboard, Mouse, Scanner (or Microphone) | Output: Monitor, Printer (or Speaker)"
        ],
        "explanation": "Keyboard, Mouse, Scanner, Microphone Input ሲሆኑ Monitor, Printer, Speaker Output ናቸው።"
      }
    ],
    "conceptual": []
  }
});
})();
