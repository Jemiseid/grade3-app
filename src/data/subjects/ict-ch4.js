/* ICT (የኢንፎርሜሽን ቴክኖሎጂ) — ክፍል 4፡ ሶፍትዌርና የማይክሮሶፍት ኦፊስ ፕሮግራሞች (Software & MS Office Programs) — ሙሉ ኖት እና ሙሉ ፈተና */
(function () {
  const s = window.G3_SUBJECTS["ict"];
  s.chapters.push({
  "id": "ict-ch4",
  "number": 4,
  "title": "ክፍል 4፡ ሶፍትዌርና የማይክሮሶፍት ኦፊስ ፕሮግራሞች (Software & MS Office Programs)",
  "subtitle": "1. System Software vs. Application Software (ሲስተም ሶፍትዌር እና አፕሊኬሽን ሶፍትዌር) • 2. The 4 Main Microsoft Office Programs (4ቱ ዋና የማይክሮሶፍት ኦፊስ ፕሮግራሞች — Word, PowerPoint, Excel, Access)",
  "pages": "የ2ኛ መንፈቅ ፈተናዎች (የካቲትና መጋቢት)",
  "sections": [
    {
      "heading": "🎯 የምዕራፉ ዓላማዎችና ቁልፍ ቃላት",
      "callouts": [
        {
          "type": "mint",
          "title": "🔑 Software (ሶፍትዌር)",
          "text": "ሃርድዌርን የሚያንቀሳቅሱና የተለያዩ ሥራዎችን የምንሠራባቸው በእጅ የማይዳሰሱ የኮምፒውተር ፕሮግራሞች ናቸው።"
        },
        {
          "type": "mint",
          "title": "🔑 System Software (ሲስተም ሶፍትዌር)",
          "text": "ኮምፒውተርን ለሥራ ዝግጁ ለማድረግ (ለማስነሳትና ለመቆጣጠር) የምንጠቀምበት ሶፍትዌር ነው (ምሳሌ፦ Windows Vista, Windows 10)።"
        },
        {
          "type": "mint",
          "title": "🔑 Application Software (አፕሊኬሽን ሶፍትዌር)",
          "text": "ኮምፒውተር ለሥራ ዝግጁ ከሆነ በኋላ የተለያዩ ሥራዎችን (ጽሑፍ፣ ሂሳብ፣ አቀራረብ) ለመሥራት የምንጠቀምበት ሶፍትዌር ነው (ምሳሌ፦ MS Word, PowerPoint, Excel, Access)።"
        },
        {
          "type": "mint",
          "title": "🔑 Microsoft Office Word",
          "text": "የጽሑፍ አቀናባሪና የሕትመት ሥራ ፕሮግራም (Word Processing Program) — በጽሑፍ ላይ የተመሠረቱ መረጃዎችን ለማዘጋጀትና ለማስተካከል ያገለግላል።"
        },
        {
          "type": "mint",
          "title": "🔑 Microsoft Office PowerPoint",
          "text": "የአቀራረብ ፕሮግራም (Presentation Program) — መረጃን በአንድ ጊዜ ለብዙ ሰዎች ለማቅረብ ያገለግላል።"
        },
        {
          "type": "mint",
          "title": "🔑 Microsoft Office Excel",
          "text": "የቀመር ፕሮግራም (Spreadsheet Program) — ሂሳባዊ ስሌቶችን ለመተግበርና አኃዛዊ መረጃን ወደ ግራፍ ለመለወጥ ያገለግላል።"
        },
        {
          "type": "mint",
          "title": "🔑 Microsoft Office Access",
          "text": "የዳታ ቤዝ ፕሮግራም (Database Program) — መረጃን በተቀናጀ መልኩ ለማስቀመጥ፣ ተራ ለማስያዝ (Sort) እና ለመፈለግ (Search) ያገለግላል።"
        },
        {
          "type": "mint",
          "title": "🔑 Save As (ሴቭ አዝ)",
          "text": "መረጃን (ፋይልን) ለመጀመሪያ ጊዜ ስምና ቦታ ሰጥቶ ለማስቀመጥ የሚረዳ ትእዛዝ ነው።"
        },
        {
          "type": "mint",
          "title": "🔑 Save / Ctrl + S (ሴቭ)",
          "text": "ቀድሞ በተቀመጠ ፋይል ላይ ማሻሻያ የተደረገበትን መረጃ ለወደፊት ለማስቀመጥ የሚረዳ ትእዛዝ ነው።"
        }
      ],
      "qa": [],
      "bullets": [
        "Software (ሶፍትዌር) ምን እንደሆነና በ2ቱ ዋና ዓይነቶቹ (System Software እና Application Software) መካከል ያለውን ልዩነት በግልጽ መለየት።",
        "የSystem Software (ሲስተም ሶፍትዌር — ለምሳሌ Windows Vista, Windows 7/10) እና የApplication Software (አፕሊኬሽን ሶፍትዌር — MS Word, PowerPoint, Excel, Access) ምሳሌዎችንና ጥቅማቸውን መዘርዘር።",
        "4ቱን ዋና የMicrosoft Office ፕሮግራሞች (MS Word, MS PowerPoint, MS Excel, MS Access) ከትክክለኛ የአማርኛ ስማቸውና ተግባራቸው ጋር ማዛመድ።",
        "Microsoft Office Wordን የመክፈቻ 4 ደረጃዎች (Start → All Programs → Microsoft Office → Microsoft Office Word) በቅደም ተከተል መጻፍ።",
        "በSave እና Save As መካከል ያለውን ልዩነት እና ማሻሻያ የተደረገበትን ፋይል በኪቦርድ የማስቀመጫ አቋራጭ ትእዛዝ (Ctrl + S) መለየት።"
      ]
    },
    {
      "heading": "1. System Software vs. Application Software (ሲስተም ሶፍትዌር እና አፕሊኬሽን ሶፍትዌር)",
      "callouts": [
        {
          "type": "mint",
          "title": "Computer Software (የኮምፒውተር ሶፍትዌር)",
          "text": "Software (ሶፍትዌር) ማለት ኮምፒውተሩ ምን መሥራት እንዳለበት የሚነግሩት ፕሮግራሞችና መመሪያዎች ስብስብ ነው። ሶፍትዌር በ2 ዋና ዋና ክፍሎች ይከፈላል፦ System Software (ሲስተም ሶፍትዌር) እና Application Software (አፕሊኬሽን ሶፍትዌር)።"
        },
        {
          "type": "blue",
          "title": "የእውነት/ሐሰት ወጥመድ — ተጠንቀቅ!",
          "text": "በፈተና ላይ፦ «አፕሊኬሽን ሶፍትዌር ኮምፒውተርን ለሥራ ዝግጁ ለማድረግ ያገለግላል» ቢል ሐሰት ነው! «ሲስተም ሶፍትዌር ኮምፒውተር ለሥራ ዝግጁ ከሆነ በኋላ እንጠቀምበታለን» ቢልም ሐሰት ነው! ትክክለኛው፦ System Software = ለሥራ ዝግጁ የሚያደርግ | Application Software = ለሥራ ዝግጁ ከሆነ በኋላ የምንጠቀመው!"
        }
      ],
      "qa": [],
      "bullets": [
        "Software Type (የሶፍትዌር ዓይነት) | Amharic Name | When & Why We Use It (መቼና ለምን እንጠቀመዋለን?) | Examples (ምሳሌዎች)",
        "System Software | ሲስተም ሶፍትዌር | ኮምፒውተርን ለሥራ ዝግጁ ለማድረግ (ለማስነሳትና ሃርድዌሩን ለመቆጣጠር) እንጠቀምበታለን። | Windows Vista (ዊንዶ ቪስታ), Windows XP, Windows 7, Windows 10, Windows 11, Linux",
        "Application Software | አፕሊኬሽን ሶፍትዌር | ኮምፒውተር ለሥራ ዝግጁ ከሆነ በኋላ የተለያዩ የዕለት ተዕለት ሥራዎችን ለመሥራት እንጠቀምበታለን። | Microsoft Office Word, Microsoft Office PowerPoint, Microsoft Office Excel, Microsoft Office Access"
      ]
    },
    {
      "heading": "2. The 4 Main Microsoft Office Programs (4ቱ ዋና የማይክሮሶፍት ኦፊስ ፕሮግራሞች)",
      "callouts": [
        {
          "type": "mint",
          "title": "ማብራሪያ",
          "text": "የMicrosoft Office ፕሮግራሞች ሁሉም ከApplication Software (አፕሊኬሽን ሶፍትዌር) ውስጥ ይመደባሉ። እያንዳንዳቸው የራሳቸው የተለየ የአማርኛ ስያሜና ዋና ተግባር አላቸው፦"
        }
      ],
      "qa": [],
      "bullets": [
        "Program Name (English) | Amharic Category Name (የአማርኛ ስም) | Key Functions (ዋና ዋና ጥቅሞቹ — ለፈተና ወሳኝ!)",
        "Microsoft Office Word | የጽሑፍ አቀናባሪና የሕትመት ሥራ ፕሮግራም (Word Processing) | • በጽሑፍ ላይ የተመሠረቱ ሥራዎችንና መረጃዎችን ለማዘጋጀትና ለማስተካከል (ደብዳቤ፣ ኖት፣ ፈተና፣ መጽሐፍ) እንጠቀምበታለን።",
        "Microsoft Office PowerPoint | የአቀራረብ ፕሮግራም (Presentation Program) | • መረጃዎችን በአንድ ጊዜ ለብዙ ሰዎች በስላይድ መልክ ለማቅረብ እንጠቀምበታለን።",
        "Microsoft Office Excel | የቀመር ፕሮግራም (Spreadsheet Program) | • ሂሳባዊ ስሌቶችን (መደመር፣ መቀነስ፣ ማባዛት፣ አማካይ) ለመተግበር ይረዳል። • አኃዛዊ (የቁጥር) መረጃን ወደ ግራፍ (Graph/Chart) ለመለወጥ እንጠቀምበታለን።",
        "Microsoft Office Access | የዳታ ቤዝ ፕሮግራም (Database Program) | • መረጃን በተቀናጀ መልኩ ለማስቀመጥ ይረዳል። • መረጃን ተራ ለማስያዝ (Sort) እንዲሁም በፍጥነት ለመፈለግ (Search) እንጠቀምበታለን።"
      ]
    },
    {
      "heading": "3. Steps to Open Microsoft Office Word (MS Word የአከፋፈት ቅደም ተከተል)",
      "callouts": [
        {
          "type": "blue",
          "title": "አጭር የፈተና አጻጻፍ (4ቱን ደረጃዎች በቅደም ተከተል)",
          "text": "Start → All Programs → Microsoft Office → Microsoft Office Word። ይህ ጥያቄ በ2ኛ መንፈቅ የካቲት ፈተና ላይ በአጭር መልስ (2 ነጥብ) የመጣ ወሳኝ ጥያቄ ነው!"
        }
      ],
      "qa": [],
      "bullets": [
        "Step 1: Click Start (በስክሪኑ ግራ-ታች የሚገኘውን Start ቁልፍ መጫን)።",
        "Step 2: Click All Programs (ከተከፈተው ዝርዝር All Programs የሚለውን መምረጥ)።",
        "Step 3: Click Microsoft Office (ከፕሮግራሞቹ ውስጥ Microsoft Office የሚለውን መምረጥ)።",
        "Step 4: Click Microsoft Office Word (Microsoft Office Word የሚለውን በመጫን መክፈት)።"
      ]
    },
    {
      "heading": "4. Saving Files: Save vs. Save As & Ctrl + S (ፋይል ማስቀመጥ — Save፣ Save As እና Ctrl + S)",
      "callouts": [],
      "qa": [],
      "bullets": [],
      "bilingual": [
        {
          "en": "Save As (ሴቭ አዝ — For the FIRST time)",
          "am": "አዲስ የሠራነውን መረጃ ለመጀመሪያ ጊዜ (ስም ሰጥተንና የሚቀመጥበትን ቦታ መርጠን) ለማስቀመጥ የሚረዳ ትእዛዝ ነው።"
        },
        {
          "en": "Save (ሴቭ — For an EDITED/UPDATED file)",
          "am": "ቀድሞ በተቀመጠ መረጃ ላይ ማሻሻያ (ለውጥ) የተደረገበትን መረጃ ለወደፊት ለማስቀመጥ የሚረዳ ትእዛዝ ነው።"
        },
        {
          "en": "Ctrl + S (Keyboard Shortcut for Save)",
          "am": "ኪቦርድን በመጠቀም ማሻሻያ የተደረገበትን መረጃ ለወደፊት በፍጥነት ለማስቀመጥ የሚረዳ የኪቦርድ አቋራጭ ትእዛዝ ነው።"
        },
        {
          "en": "Other Shortcuts (ለልዩነት ማወቂያ)",
          "am": "Ctrl + A = ሁሉንም መምረጥ (Select All) | Ctrl + Z = ወደ ኋላ መመለስ (Undo) | Ctrl + X = ቆርጦ ማንሳት (Cut)።"
        }
      ]
    },
    {
      "heading": "📌 በፈተና የሚመጡ ዋና ነጥቦችና የክለሳ ጥያቄዎች",
      "callouts": [
        {
          "type": "blue",
          "title": "በፈተና የሚመጡ ዋና ነጥቦች",
          "text": "ጥንቃቄ (በፈተና ላይ በግልባጭ ይጠየቃል!)፦ ኮምፒውተርን ለሥራ ዝግጁ የሚያደርገው System Software (ለምሳሌ Windows Vista) ነው፤ ኮምፒውተር ለሥራ ዝግጁ ከሆነ በኋላ የምንጠቀመው Application Software (MS Word, PowerPoint, Excel, Access) ነው! • 4ቱ የMS Office ፕሮግራሞች፦ Word = የጽሑፍ አቀናባሪ (ጽሑፍ ማዘጋጀት/ማስተካከል) | PowerPoint = የአቀራረብ ፕሮግራም (በአንድ ጊዜ ለብዙ ሰዎች ማቅረብ) | Excel = የቀመር ፕሮግራም (ሂሳባዊ ስሌት + አኃዛዊ መረጃን ወደ ግራፍ መለወጥ) | Access = የዳታ ቤዝ ፕሮግራም (መረጃን በተቀናጀ መልኩ ማስቀመጥ + ተራ ማስያዝ + መፈለግ)። • MS Word የአከፋፈት 4 ደረጃዎች፦ 1. Start → 2. All Programs → 3. Microsoft Office → 4. Microsoft Office Word። • ጥንቃቄ (Save vs Save As በፈተና በግልባጭ ይጠየቃል!)፦ Save As → መረጃን ለመጀመሪያ ጊዜ ለማስቀመጥ | Save (Ctrl + S) → ማሻሻያ የተደረገበትን መረጃ ለማስቀመጥ! • የኪቦርድ አቋራጭ ትእዛዝ፦ Ctrl + S = Save (ማሻሻያ የተደረገበትን መረጃ በኪቦርድ ለማስቀመጥ)። (Ctrl + A = Select All, Ctrl + Z = Undo, Ctrl + X = Cut)"
        }
      ],
      "qa": [
        {
          "q": "1. በSystem Software እና Application Software መካከል ያለውን ልዩነት ከነምሳሌው ግለጽ።",
          "a": "System Software (ለምሳሌ Windows Vista, Windows 10) ኮምፒውተርን ለሥራ ዝግጁ ለማድረግ ያገለግላል። Application Software (ለምሳሌ MS Word, PowerPoint, Excel, Access) ደግሞ ኮምፒውተር ለሥራ ዝግጁ ከሆነ በኋላ የተለያዩ ሥራዎችን ለመሥራት ያገለግላል።"
        },
        {
          "q": "2. የጽሑፍ አቀናባሪና የሕትመት ሥራ ፕሮግራምን (Microsoft Office Word) የአከፋፈት ቅደም ተከተል ጻፍ።",
          "a": "1. Start → 2. All Programs → 3. Microsoft Office → 4. Microsoft Office Word።"
        },
        {
          "q": "3. በSave እና Save As መካከል ያለው ልዩነት ምንድን ነው? ማሻሻያ የተደረገበትን መረጃ በኪቦርድ ለማስቀመጥ የምንጠቀመው ትእዛዝ ምንድን ነው?",
          "a": "Save As መረጃን ለመጀመሪያ ጊዜ ለማስቀመጥ ሲያገለግል፣ Save ደግሞ ማሻሻያ የተደረገበትን መረጃ ለማስቀመጥ ያገለግላል። የኪቦርድ አቋራጭ ትእዛዙ Ctrl + S ነው።"
        }
      ],
      "bullets": []
    }
  ],
  "exam": {
    "trueFalse": [
      {
        "q": "We use Application Software to make a computer ready for work.",
        "answer": false,
        "explanation": "ሐሰት ነው፤ ኮምፒውተርን ለሥራ ዝግጁ የሚያደርገው System Software (ሲስተም ሶፍትዌር) ነው።"
      },
      {
        "q": "We use System Software after the computer is already ready for work.",
        "answer": false,
        "explanation": "ሐሰት ነው፤ ኮምፒውተር ለሥራ ዝግጁ ከሆነ በኋላ የምንጠቀመው Application Software (አፕሊኬሽን ሶፍትዌር) ነው።"
      },
      {
        "q": "\"Save\" is the command used to save a document for the very first time.",
        "answer": false,
        "explanation": "ሐሰት ነው፤ መረጃን ለመጀመሪያ ጊዜ ለማስቀመጥ የሚረዳው «Save As» ሲሆን «Save» ማሻሻያ የተደረገበትን መረጃ ለማስቀመጥ ነው።"
      },
      {
        "q": "\"Save As\" is the command used to save an edited/updated existing file.",
        "answer": false,
        "explanation": "ሐሰት ነው፤ ማሻሻያ የተደረገበትን መረጃ ለማስቀመጥ የሚረዳው «Save» (Ctrl + S) ነው። «Save As» ለመጀመሪያ ጊዜ (ወይም በአዲስ ስም) ለማስቀመጥ ነው።"
      },
      {
        "q": "We can save an edited document using the keyboard.",
        "answer": true,
        "explanation": "እውነት ነው፤ በኪቦርድ ላይ «Ctrl + S»ን በመጫን ማሻሻያ የተደረገበትን መረጃ ማስቀመጥ እንችላለን።"
      }
    ],
    "mcq": [
      {
        "q": "Which of the following is classified under System Software?",
        "options": [
          "A) Microsoft Office PowerPoint",
          "B) Microsoft Office Word",
          "C) Windows Vista",
          "D) All of the above"
        ],
        "answer": 2,
        "explanation": "Windows Vista (ዊንዶ ቪስታ) ኮምፒውተርን ለሥራ ዝግጁ የሚያደርግ System Software ነው። MS Word እና PowerPoint Application Software ናቸው።"
      },
      {
        "q": "Which program do we use to prepare and edit text-based works?",
        "options": [
          "A) Spreadsheet Program (የቀመር ፕሮግራም)",
          "B) Word Processing & Publishing Program (የጽሑፍ አቀናባሪና የሕትመት ሥራ ፕሮግራም)",
          "C) Presentation Program (የአቀራረብ ፕሮግራም)",
          "D) All of the above"
        ],
        "answer": 1,
        "explanation": "የጽሑፍ አቀናባሪና የሕትመት ሥራ ፕሮግራም (Microsoft Office Word) በጽሑፍ ላይ የተመሠረቱ ሥራዎችን ለማዘጋጀትና ለማስተካከል ያገለግላል።"
      },
      {
        "q": "Which program do we use to present information to many people at once?",
        "options": [
          "A) Presentation Program (የአቀራረብ ፕሮግራም — PowerPoint)",
          "B) Word Processing Program (የጽሑፍ አቀናባሪ — Word)",
          "C) Spreadsheet Program (የቀመር ፕሮግራም — Excel)",
          "D) All of the above"
        ],
        "answer": 0,
        "explanation": "የአቀራረብ ፕሮግራም (Microsoft Office PowerPoint) መረጃን በአንድ ጊዜ ለብዙ ሰዎች ለማቅረብ ያገለግላል።"
      },
      {
        "q": "Which of the following is classified under Application Software?",
        "options": [
          "A) Microsoft Office PowerPoint",
          "B) Microsoft Office Word",
          "C) Microsoft Office Excel",
          "D) All of the above (ሁሉም)"
        ],
        "answer": 3,
        "explanation": "PowerPoint፣ Word እና Excel ሦስቱም Application Software ስለሆኑ መልሱ «ሁሉም (All)» ነው።"
      },
      {
        "q": "Which keyboard shortcut is used to save an edited document for future use?",
        "options": [
          "A) Ctrl + S",
          "B) Ctrl + A",
          "C) Ctrl + Z",
          "D) Ctrl + X"
        ],
        "answer": 0,
        "explanation": "«Ctrl + S» ማሻሻያ የተደረገበትን መረጃ ለማስቀመጥ (Save) የሚረዳ የኪቦርድ አቋራጭ ትእዛዝ ነው።"
      },
      {
        "q": "Which program do we use to convert numerical data into a graph (chart)?",
        "options": [
          "A) Presentation Program (የአቀራረብ ፕሮግራም)",
          "B) Spreadsheet Program (የቀመር ፕሮግራም — MS Excel)",
          "C) Database Program (የዳታ ቤዝ ፕሮግራም — MS Access)",
          "D) All of the above"
        ],
        "answer": 1,
        "explanation": "የቀመር ፕሮግራም (Microsoft Office Excel) ሂሳባዊ ስሌቶችን ለመሥራትና አኃዛዊ መረጃን ወደ ግራፍ ለመለወጥ ያገለግላል።"
      },
      {
        "q": "Which program allows us to sort (order) and search information easily?",
        "options": [
          "A) Spreadsheet Program (የቀመር ፕሮግራም)",
          "B) Presentation Program (የአቀራረብ ፕሮግራም)",
          "C) Database Program (የዳታ ቤዝ ፕሮግራም — MS Access)",
          "D) All of the above"
        ],
        "answer": 2,
        "explanation": "የዳታ ቤዝ ፕሮግራም (Microsoft Office Access) መረጃን በተቀናጀ መልኩ ለማስቀመጥ፣ ተራ ለማስያዝና ለመፈለግ ያገለግላል።"
      },
      {
        "q": "What is the FIRST step when opening Microsoft Office Word via the Start menu?",
        "options": [
          "A) Click Start",
          "B) Click Microsoft Office",
          "C) Click All Programs",
          "D) Press Ctrl + S"
        ],
        "answer": 0,
        "explanation": "ቅደም ተከተሉ 1. Start → 2. All Programs → 3. Microsoft Office → 4. Microsoft Office Word ስለሆነ የመጀመሪያው እርምጃ Start ነው።"
      },
      {
        "q": "Which command should we choose when saving a brand-new file for the FIRST time?",
        "options": [
          "A) Save As",
          "B) Ctrl + X",
          "C) Ctrl + Z",
          "D) Esc"
        ],
        "answer": 0,
        "explanation": "ፋይልን ለመጀመሪያ ጊዜ ስምና ቦታ ሰጥተን ለማስቀመጥ «Save As» እንጠቀማለን።"
      },
      {
        "q": "Which Microsoft Office program is known as the \"Word Processing & Publishing Program\"?",
        "options": [
          "A) Microsoft Office Excel",
          "B) Microsoft Office Access",
          "C) Microsoft Office Word",
          "D) Microsoft Office PowerPoint"
        ],
        "answer": 2,
        "explanation": "Microsoft Office Word የጽሑፍ አቀናባሪና የሕትመት ሥራ ፕሮግራም ይባላል።"
      },
      {
        "q": "Which Microsoft Office program is used mainly for mathematical calculations?",
        "options": [
          "A) Microsoft Office Word",
          "B) Microsoft Office PowerPoint",
          "C) Microsoft Office Excel",
          "D) Windows Vista"
        ],
        "answer": 2,
        "explanation": "Microsoft Office Excel (የቀመር ፕሮግራም) ሂሳባዊ ስሌቶችን ለመተግበርና ግራፍ ለመሥራት ያገለግላል።"
      },
      {
        "q": "What is the THIRD step in opening Microsoft Office Word?",
        "options": [
          "A) Start",
          "B) All Programs",
          "C) Microsoft Office",
          "D) Microsoft Office Word"
        ],
        "answer": 2,
        "explanation": "ቅደም ተከተሉ 1. Start → 2. All Programs → 3. Microsoft Office → 4. Microsoft Office Word ነው።"
      }
    ],
    "matching": {
      "items": [
        {
          "left": "Microsoft Office Word",
          "answer": "ሐ",
          "explanation": ""
        },
        {
          "left": "Microsoft Office PowerPoint",
          "answer": "ሀ",
          "explanation": ""
        },
        {
          "left": "Microsoft Office Excel",
          "answer": "መ",
          "explanation": ""
        },
        {
          "left": "Microsoft Office Access",
          "answer": "ለ",
          "explanation": ""
        },
        {
          "left": "Windows Vista",
          "answer": "ሠ",
          "explanation": ""
        }
      ],
      "choices": [
        {
          "key": "ሀ",
          "text": "Presents information to many people at once (በአንድ ጊዜ ለብዙ ሰዎች መረጃ ለማቅረብ)"
        },
        {
          "key": "ለ",
          "text": "Stores information in an organized way (መረጃን በተቀናጀ መልኩ ለማስቀመጥ)"
        },
        {
          "key": "ሐ",
          "text": "Prepares text-based documents (በጽሑፍ ላይ የተመሠረቱ መረጃዎችን ለማዘጋጀት)"
        },
        {
          "key": "መ",
          "text": "Performs mathematical calculations (ሂሳባዊ ስሌቶችን ለመተግበር)"
        },
        {
          "key": "ሠ",
          "text": "System software that prepares the computer for work (ኮምፒውተርን ለሥራ ዝግጁ የሚያደርግ ሲስተም ሶፍትዌር)"
        }
      ],
      "explanation": "Word → ጽሑፍ ማዘጋጀት | PowerPoint → ለብዙ ሰዎች ማቅረብ | Excel → ሂሳባዊ ስሌት | Access → በተቀናጀ መልኩ ማስቀመጥ | Windows Vista → ሲስተም ሶፍትዌር።"
    },
    "fillBlank": [
      {
        "q": "Write the 4 steps to open Microsoft Office Word in the correct order.",
        "answer": [
          "1. Start → 2. All Programs → 3. Microsoft Office → 4. Microsoft Office Word"
        ],
        "explanation": "እነዚህ 4 ደረጃዎች በቅደም ተከተል ሲከናወኑ Microsoft Office Word ይከፈታል።"
      },
      {
        "q": "________ software prepares the computer for work (e.g., Windows Vista), whereas ________ software is used after the computer is ready for work (e.g., MS Word).",
        "answer": [
          "System (ሲስተም) | Application (አፕሊኬሽን)"
        ],
        "explanation": "System Software ኮምፒውተርን ለሥራ ዝግጁ ያደርጋል፤ Application Software ደግሞ ከዚያ በኋላ ሥራ ለመሥራት ያገለግላል።"
      },
      {
        "q": "Explain the difference between Save and Save As, and state the keyboard shortcut for Save.",
        "answer": [
          "Save As saves a document for the FIRST time (with name/location); Save saves an EDITED/UPDATED document. Keyboard shortcut for Save: Ctrl + S."
        ],
        "explanation": "Save As ለመጀመሪያ ጊዜ ለማስቀመጥ፣ Save (Ctrl + S) ደግሞ ማሻሻያ የተደረገበትን ለማስቀመጥ ያገለግላል።"
      }
    ],
    "conceptual": []
  }
});
})();
