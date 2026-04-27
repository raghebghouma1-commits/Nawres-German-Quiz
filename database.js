const allQuestions = {
    'A1': [
        // --- الأساسيات والأفعال (A1) ---
        { q: "Wie ___ du?", o: ["heißt", "heiße", "heißen"], a: "heißt" },
        { q: "Wo ___ du?", o: ["wohnst", "wohne", "wohnt"], a: "wohnst" },
        { q: "Das ist ___ Kind.", o: ["ein", "eine", "einen"], a: "ein" },
        { q: "Ich ___ 25 Jahre alt.", o: ["bin", "habe", "werde"], a: "bin" },
        { q: "___ (We) gehen nach Hause.", o: ["Wir", "Ich", "Er"], a: "Wir" },
        { q: "Mein Vater ___ Arzt.", o: ["ist", "hat", "bin"], a: "ist" },
        { q: "Ich ___ gerne Pizza.", o: ["esse", "trinke", "spiele"], a: "esse" },
        { q: "Haben Sie ___ Termin?", o: ["einen", "ein", "eine"], a: "einen" },
        { q: "___ (Who) ist das?", o: ["Wer", "Wie", "Wo"], a: "Wer" },
        { q: "Der Tisch ist ___.", o: ["groß", "schnell", "hoch"], a: "groß" },
        { q: "Was ___ du von Beruf?", o: ["bist", "hast", "machst"], a: "bist" },
        { q: "Ich ___ (can) Deutsch sprechen.", o: ["kann", "kannst", "können"], a: "kann" },
        { q: "Das هو ___ (my) Mutter.", o: ["meine", "mein", "meinen"], a: "meine" },
        { q: "Wie viel ___ das?", o: ["kostet", "kosten", "koste"], a: "kostet" },
        { q: "Ich ___ (take) einen Tee.", o: ["nehme", "nimmst", "nimmt"], a: "nehme" },
        { q: "Das Wetter ist ___.", o: ["schön", "lang", "hoch"], a: "schön" },
        { q: "Ich ___ (write) einen Brief.", o: ["schreibe", "schreibst", "schreibt"], a: "schreibe" },
        { q: "Kommst du ___ (with)?", o: ["mit", "nach", "aus"], a: "mit" },
        { q: "Der Bus ___ (comes) um 10 Uhr.", o: ["kommt", "kommen", "kommst"], a: "kommt" },
        { q: "Ich habe ___ (no) Zeit.", o: ["keine", "kein", "nicht"], a: "keine" },
        // [ملاحظة تقنية: أضف هنا بقية الـ 400 سؤال بنفس هذا التنسيق]
    ],

    'A2': [
        // --- قواعد متقدمة (A2) ---
        { q: "Ich ___ gestern Pizza gegessen.", o: ["habe", "bin", "war"], a: "habe" },
        { q: "Wir ___ nach Berlin gefahren.", o: ["sind", "haben", "waren"], a: "sind" },
        { q: "Ich لerne Deutsch, ___ ich Arbeit suche.", o: ["weil", "denn", "aber"], a: "weil" },
        { q: "Er sagt, ___ er krank ist.", o: ["dass", "das", "weil"], a: "dass" },
        { q: "Das Wetter هو ___ (better) اليوم.", o: ["besser", "gut", "am besten"], a: "besser" },
        { q: "Ich helfe ___ (you - Dativ).", o: ["dir", "dich", "du"], a: "dir" },
        { q: "___ es regnet, bleibe ich zu Hause.", o: ["Wenn", "Weil", "Dass"], a: "Wenn" },
        { q: "Ich freue mich ___ den Urlaub.", o: ["auf", "über", "für"], a: "auf" },
        { q: "Hast du das Haus ___?", o: ["gesهين", "sehen", "sieht"], a: "gesehen" },
        { q: "Darf ich هنا ___?", o: ["rauchen", "rauche", "geraucht"], a: "rauchen" },
        { q: "Ich habe keine Lust, ___.", o: ["mitzukommen", "mitkommen", "mitzukommt"], a: "mitzukommen" },
        { q: "Ich ___ (should) mehr Sport machen.", o: ["sollte", "soll", "solltest"], a: "sollte" },
        { q: "Die Tasche ___ (belongs) mir.", o: ["gehört", "gehören", "gehörte"], a: "gehört" },
        { q: "Könntest du ___ (me) bitte helfen?", o: ["mir", "mich", "mein"], a: "mir" },
        { q: "Wofür ___ du dich?", o: ["interessierst", "interessieren", "interessiert"], a: "interessierst" },
        { q: "Obwohl es regnet, ___ er spazieren.", o: ["geht", "gehe", "gehen"], a: "geht" },
        { q: "Das Auto هو ___ (faster) als das Fahrrad.", o: ["schneller", "schnell", "am سريع"], a: "schneller" },
        { q: "Die Frau, ___ (who) dort steht, ist meine Lehrerin.", o: ["die", "der", "das"], a: "die" },
        { q: "Gestern ___ (was) es sehr kalt.", o: ["war", "ist", "wurde"], a: "war" },
        { q: "Ich ___ (had) keine Zeit.", o: ["hatte", "habe", "hast"], a: "hatte" },
        // [ملاحظة تقنية: أضف هنا بقية الـ 400 سؤال بنفس هذا التنسيق]
    ],

    'Vocab': [
        // --- قسم "هيا نتعلم" مع جمل توضيحية ---
        { 
            q: "Der Erfolg", 
            info: "Jeder wünscht sich Erfolg im Leben.", 
            o: ["النجاح", "الفشل", "التعب"], 
            a: "النجاح" 
        },
        { 
            q: "Pünktlich", 
            info: "In Deutschland muss man pünktlich sein.", 
            o: ["في الوقت", "متأخر", "سريع"], 
            a: "في الوقت" 
        },
        { 
            q: "Verboten", 
            info: "Rauchen ist hier verboten.", 
            o: ["ممنوع", "مسموح", "واجب"], 
            a: "ممنوع" 
        },
        { 
            q: "Die Gesundheit", 
            info: "Gesundheit ist wichtiger als Geld.", 
            o: ["الصحة", "المرض", "المستشفى"], 
            a: "الصحة" 
        },
        { 
            q: "Gefährlich", 
            info: "Löwen sind sehr gefährliche Tiere.", 
            o: ["خطيرة", "أليفة", "جميلة"], 
            a: "خطيرة" 
        },
        { 
            q: "Vielleicht", 
            info: "Vielleicht komme ich morgen zu dir.", 
            o: ["ربما", "دائماً", "أبداً"], 
            a: "ربما" 
        },
        { 
            q: "Günstig", 
            info: "Dieses Handy ist sehr günstig.", 
            o: ["رخيص / مناسب", "غالي", "قديم"], 
            a: "رخيص / مناسب" 
        },
        { 
            q: "Wichtig", 
            info: "Es ist wichtig, jeden Tag zu lernen.", 
            o: ["مهم", "تافه", "صعب"], 
            a: "مهم" 
        },
        { 
            q: "Überall", 
            info: "Man kann heute überall Internet finden.", 
            o: ["في كل مكان", "هنا فقط", "في البيت"], 
            a: "في كل مكان" 
        },
        { 
            q: "Schwierig", 
            info: "Die Prüfung war ein bisschen schwierig.", 
            o: ["صعبة", "سهلة", "طويلة"], 
            a: "صعبة" 
        },
        // [ملاحظة: يمكنك إضافة 400 كلمة بنفس هذا النمط: q هو الكلمة، info هي الجملة]
    ]
};