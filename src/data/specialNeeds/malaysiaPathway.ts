import type { MalaysiaPathwayGuide } from './types';

export const MALAYSIA_PATHWAY: MalaysiaPathwayGuide = {
  title: {
    en: 'Malaysia Diagnosis, Rights & Support Pathway',
    bm: 'Laluan Diagnosis, Hak & Sokongan di Malaysia',
  },
  subtitle: {
    en: 'Your clear 5-step roadmap through KKM, JKM, KPM, and trusted NGOs, plus Kad OKU truths, warm responses to stigma, doctor-visit prep, and a parent burnout shield.',
    bm: 'Peta jalan 5 langkah yang jelas melalui KKM, JKM, KPM, dan NGO sahih, disertai fakta sebenar Kad OKU, skrip menjawab stigma, persediaan jumpa doktor, dan perisai keletihan ibu bapa.',
  },
  intro: {
    en: 'Walking the diagnosis and school pathway in Malaysia can feel overwhelming when relatives whisper different advice. You do not have to climb every step in one week. Take one calm step at a time: an accurate assessment and Kad OKU are not labels that shrink your child, they are keys that unlock free healthcare, monthly education allowance, specialized therapies, tax relief, and dignity-first accommodations.',
    bm: 'Menempuh laluan diagnosis dan persekolahan di Malaysia boleh terasa berat apabila orang sekeliling memberi pelbagai pandangan. Anda tidak perlu menyelesaikan semuanya dalam seminggu. Ambil satu langkah tenang pada satu masa: penilaian tepat dan Kad OKU bukan label yang mengecilkan masa depan anak, sebaliknya kunci kepada rawatan percuma, elaun pendidikan bulanan, terapi khusus, pelepasan cukai, dan sokongan pembelajaran yang bermaruah.',
  },
  clinicalDisclaimer: {
    en: 'This roadmap is educational and based on publicly documented Malaysian agency guidelines (KKM, JKM, KPM, LHDN). Policy rates, forms, and budget updates (such as EMK allowance adjustments) may change; always confirm current eligibility directly with your doctor, school, JKM office, or LHDN e-Filing guide.',
    bm: 'Peta jalan ini bersifat pendidikan berdasarkan panduan rasmi agensi Malaysia (KKM, JKM, KPM, LHDN). Kadar bantuan, borang, dan kemas kini belanjawan (termasuk semakan kadar EMK) boleh berubah dari semasa ke semasa; sentiasa sahkan kelayakan terkini bersama doktor, pihak sekolah, pejabat JKM, atau panduan e-Filing LHDN.',
  },
  steps: [
    {
      stepNumber: 1,
      agency: 'KKM (Klinik Kesihatan)',
      title: {
        en: 'Start at Your Nearest Klinik Kesihatan (M-CHAT & Developmental Check)',
        bm: 'Mula di Klinik Kesihatan Terdekat (Saringan M-CHAT & Perkembangan)',
      },
      whatHappens: {
        en: 'Visit the Maternal & Child Health (Klinik Kesihatan Ibu dan Anak) clinic with your child. Request a developmental review and M-CHAT autism screening (routinely offered at 18 and 24 months in Buku Biru/Merah Jambu and via MySejahtera, or any age if concerned). The Medical Officer will evaluate hearing, vision, speech, motor, and behavior, then issue a referral letter to a government hospital specialist.',
        bm: 'Kunjungi Klinik Kesihatan Ibu dan Anak terdekat bersama anak. Mohon semakan perkembangan dan saringan autisme M-CHAT (disediakan pada usia 18 dan 24 bulan dalam Buku Biru/Merah Jambu serta MySejahtera, atau bila-bila masa jika bimbang). Pegawai Perubatan akan menilai pendengaran, penglihatan, pertuturan, motor, dan tingkah laku sebelum mengeluarkan surat rujukan ke pakar hospital kerajaan.',
      },
      documentsToBring: [
        {
          en: 'Child’s MyKid / birth certificate and parent’s MyKad.',
          bm: 'MyKid atau sijil kelahiran anak serta MyKad ibu bapa.',
        },
        {
          en: 'KKM Child Health Record Book (Buku Biru / Merah Jambu).',
          bm: 'Buku Rekod Kesihatan Bayi dan Kanak-Kanak KKM (Buku Biru / Merah Jambu).',
        },
        {
          en: 'Brief 1-page note of observed behaviors plus 2 or 3 short phone video clips of everyday moments.',
          bm: 'Nota ringkas 1 muka surat mengenai pemerhatian tingkah laku serta 2 atau 3 klip video pendek situasi harian.',
        },
      ],
      keyBenefitsOrNotes: [
        {
          en: 'Very affordable government access (RM1 outpatient registration fee for Malaysian citizens).',
          bm: 'Akses kerajaan yang sangat mampu milik (yuran pendaftaran pesakit luar RM1 untuk warganegara Malaysia).',
        },
        {
          en: 'Ask politely for parallel referrals (ENT/Audiology, Occupational Therapy, Speech Therapy) early because waiting lists vary by hospital.',
          bm: 'Mohon rujukan selari (ENT/Audiologi, Terapi Cara Kerja, Terapi Pertuturan) lebih awal kerana tempoh menunggu berbeza mengikut hospital.',
        },
      ],
    },
    {
      stepNumber: 2,
      agency: 'Pakar Pediatrik / Psikiatri (Hospital Kerajaan atau Swasta)',
      title: {
        en: 'Formal Specialist Assessment & Medical Certification',
        bm: 'Penilaian Pakar Rasmi & Pengesahan Perubatan',
      },
      whatHappens: {
        en: 'A Pediatrician (or Developmental Pediatrician), Child Psychiatrist, or registered Clinical Psychologist conducts structured interviews, observation, and standardized assessments. If a condition meets clinical criteria, the doctor signs the official JKM Medical Certification form (Borang Permohonan Pendaftaran OKU) so you can access support and therapies.',
        bm: 'Pakar Pediatrik (atau Pakar Pediatrik Perkembangan), Pakar Psikiatri Kanak-Kanak, atau Ahli Psikologi Klinikal berdaftar menjalankan temu bual berstruktur, pemerhatian, dan penilaian piawai. Jika memenuhi kriteria klinikal, doktor menandatangani Borang Permohonan Pendaftaran OKU JKM agar anak dapat mengakses sokongan dan terapi rasmi.',
      },
      documentsToBring: [
        {
          en: 'KKM referral letter and Buku Biru / Merah Jambu.',
          bm: 'Surat rujukan KKM dan Buku Biru / Merah Jambu.',
        },
        {
          en: 'Previous school/tadika teacher observations, report cards, or sample handwriting/drawings.',
          bm: 'Catatan pemerhatian guru tadika atau sekolah, laporan akademik, atau contoh tulisan tangan anak.',
        },
        {
          en: 'Printed JKM BPPOKU registration form (available at jkm.gov.my or hospital social work unit).',
          bm: 'Borang BPPOKU JKM (boleh dimuat turun di jkm.gov.my atau diperoleh di unit kerja sosial hospital).',
        },
      ],
      keyBenefitsOrNotes: [
        {
          en: 'Private specialist reports can also support JKM OKU registration if signed by a recognized specialist (check current JKM verification rules).',
          bm: 'Laporan pakar swasta yang diiktiraf juga boleh digunakan untuk pendaftaran OKU JKM (tertakluk kepada semakan pengesahan semasa JKM).',
        },
        {
          en: 'Request a clear written summary recommending specific classroom accommodations (extra time, seating, sensory breaks, RPI).',
          bm: 'Mohon ringkasan bertulis yang mencadangkan penyesuaian bilik darjah spesifik (masa tambahan, kedudukan meja, rehat sensori, RPI).',
        },
      ],
    },
    {
      stepNumber: 3,
      agency: 'JKM (Jabatan Kebajikan Masyarakat)',
      title: {
        en: 'Apply for Kad OKU (Kategori Masalah Pembelajaran)',
        bm: 'Daftar Kad OKU (Kategori Masalah Pembelajaran)',
      },
      whatHappens: {
        en: 'Submit your doctor-certified BPPOKU form online via the JKM e-OKU / MyDaftarOKU portal or at your nearest District Social Welfare Office (PKMD / JKM Daerah). Most neurodevelopmental conditions (ADHD, Autism, Dyslexia, GDD, Down Syndrome, Speech/Language disorders meeting criteria) fall under Kategori Masalah Pembelajaran.',
        bm: 'Hantar borang BPPOKU yang telah disahkan doktor secara dalam talian melalui portal e-OKU / MyDaftarOKU JKM atau di Pejabat Kebajikan Masyarakat Daerah (PKMD) terdekat. Kebanyakan perbezaan perkembangan saraf (ADHD, Autisme, Disleksia, GDD, Sindrom Down) diletakkan di bawah Kategori Masalah Pembelajaran.',
      },
      documentsToBring: [
        {
          en: 'Completed BPPOKU form signed and stamped by the verifying medical officer/specialist.',
          bm: 'Borang BPPOKU lengkap dengan tandatangan dan cop rasmi doktor pakar/pegawai perubatan.',
        },
        {
          en: 'Copy of child’s MyKid / birth certificate and parent’s MyKad.',
          bm: 'Salinan MyKid atau sijil kelahiran anak serta MyKad ibu bapa.',
        },
        {
          en: 'Recent passport-sized photo of the child (blue background).',
          bm: 'Gambar berukuran pasport terkini anak (latar belakang biru).',
        },
      ],
      keyBenefitsOrNotes: [
        {
          en: 'Registration is completely FREE and voluntary, yet essential for EMK school allowance, KKM hospital fee exemptions (outpatient & Class 3 ward), and LHDN tax reliefs.',
          bm: 'Pendaftaran adalah PERCUMA dan sukarela, namun amat penting untuk kelayakan elaun EMK sekolah, pengecualian caj hospital KKM (pesakit luar & wad Kelas 3), serta pelepasan cukai LHDN.',
        },
        {
          en: 'Keep digital photos of the Kad OKU card and approval slip safely in your phone.',
          bm: 'Simpan salinan gambar digital Kad OKU dan surat kelulusan dengan selamat di dalam telefon.',
        },
      ],
    },
    {
      stepNumber: 4,
      agency: 'KPM (PPKI / PPI / 3PK / PERMATA Kurnia / EMK)',
      title: {
        en: 'Activate Education Placement, 3PK Therapy & EMK Allowance',
        bm: 'Aktifkan Penempatan Sekolah, Sokongan 3PK & Elaun EMK',
      },
      whatHappens: {
        en: 'With your specialist certification and Kad OKU, work with your school, PPD (Pejabat Pendidikan Daerah), or JPN to choose the right fit: Program Pendidikan Khas Integrasi (PPKI), inclusive mainstream placement (PPI), or Pemulihan Khas. Eligible kids with autism (ages 2 to 6) can apply to PERMATA Kurnia. Schools process Elaun Murid Berkeperluan Khas (EMK) for eligible students automatically once registered as MBPK.',
        bm: 'Dengan pengesahan pakar dan Kad OKU, bekerjasama dengan sekolah, PPD, atau JPN bagi memilih laluan terbaik: Program Pendidikan Khas Integrasi (PPKI), Program Pendidikan Inklusif (PPI), atau Pemulihan Khas. Anak autisme berumur 2 hingga 6 tahun boleh memohon PERMATA Kurnia. Pihak sekolah menguruskan permohonan Elaun Murid Berkeperluan Khas (EMK) setelah anak didaftarkan sebagai MBPK.',
      },
      documentsToBring: [
        {
          en: 'Kad OKU copy, specialist medical report, and school enrollment records.',
          bm: 'Salinan Kad OKU, laporan pakar perubatan, dan rekod pendaftaran sekolah.',
        },
        {
          en: 'Student bank account statement (BSN or approved bank required for EMK disbursement).',
          bm: 'Penyata akaun bank murid (biasanya BSN atau bank diluluskan bagi penyaluran elaun EMK).',
        },
      ],
      keyBenefitsOrNotes: [
        {
          en: 'EMK rate is RM150/month (note: check current KPM announcements for any budget-approved increases to RM200/month), paid for eligible months to students not receiving other government scholarships.',
          bm: 'Kadar semasa EMK ialah RM150 sebulan (semak pengumuman rasmi KPM terkini sekiranya kenaikan belanjawan kepada RM200 sebulan telah berkuat kuasa) bagi murid MBPK yang tidak menerima biasiswa lain.',
        },
        {
          en: 'Pusat Perkhidmatan Pendidikan Khas (3PK) under KPM provides multidisciplinary audiology, speech therapy, OT, and psychology support starting from age 4 (at-risk or MBPK).',
          bm: 'Pusat Perkhidmatan Pendidikan Khas (3PK) di bawah KPM menawarkan sokongan pelbagai disiplin meliputi audiologi, pertuturan, OT, dan psikologi seawal usia 4 tahun.',
        },
      ],
    },
    {
      stepNumber: 5,
      agency: 'PDK & NGO Sahih',
      title: {
        en: 'Build Your Local Village: PDK & Trusted Condition NGOs',
        bm: 'Bina Kampung Sokongan Anda: PDK & NGO Sahih',
      },
      whatHappens: {
        en: 'Pair hospital and school support with community strength. Local PDK (Program Pemulihan Dalam Komuniti) centers offer daily living training, early rehab, and vocational skills near home. Condition-specific NGOs (NASOM, Persatuan Disleksia Malaysia, Kiwanis Down Syndrome Foundation) provide specialized early intervention, parent workshops, and warm peer families who truly understand your journey.',
        bm: 'Gandingkan sokongan hospital dan sekolah dengan kekuatan komuniti. Pusat PDK (Program Pemulihan Dalam Komuniti) menawarkan latihan hidup harian, pemulihan awal, dan kemahiran vokasional berdekatan rumah. NGO khusus (NASOM, Persatuan Disleksia Malaysia, Kiwanis Down Syndrome Foundation) pula menyediakan intervensi awal khusus, bengkel ibu bapa, dan rakan keluarga yang benar-benar memahami perjalanan anda.',
      },
      documentsToBring: [
        {
          en: 'Kad OKU copy (required for PDK; some NGOs accept specialist letters while Kad OKU is pending).',
          bm: 'Salinan Kad OKU (diperlukan untuk PDK; sesetengah NGO menerima surat pakar sementara Kad OKU diproses).',
        },
        {
          en: 'Any recent OT, SLP, or IEP/RPI goals to share for smooth teamwork.',
          bm: 'Salinan matlamat terapi OT, SLP, atau RPI terkini untuk penyelarasan berpasukan.',
        },
      ],
      keyBenefitsOrNotes: [
        {
          en: 'Never rely solely on unverified miracle-cure ads on social media; always confirm therapists hold valid credentials (e.g., MAHPC / KKM / registered psychologist).',
          bm: 'Jangan sesekali bergantung pada iklan ubat ajaib tidak sahih di media sosial; sentiasa semak kelayakan pengamal terapi (contoh: pendaftaran MAHPC, KKM, atau psikologi bertauliah).',
        },
        {
          en: 'A single trusted parent WhatsApp support circle can cut caregiver loneliness in half.',
          bm: 'Satu kumpulan sokongan ibu bapa yang saling menyokong sudah cukup untuk mengurangkan separuh rasa kesunyian penjaga.',
        },
      ],
    },
  ],
  kadOkuMyths: [
    {
      myth: {
        en: 'Getting a Kad OKU permanently ruins my child’s future or stops them from going to university and getting a job.',
        bm: 'Membuat Kad OKU akan merosakkan masa depan anak dan menghalang mereka masuk universiti atau bekerja.',
      },
      reality: {
        en: 'Kad OKU is confidential protection, not a public brand. Universities and public employers offer dedicated inclusive quotas, scholarships, and reasonable accommodations, and children who later no longer require classification may request review/update.',
        bm: 'Kad OKU ialah perlindungan rasmi yang sulit, bukan cop malu di khalayak. Universiti dan majikan turut menyediakan kuota inklusif, biasiswa, dan penyesuaian kerja yang munasabah, malah status boleh disemak semula sekiranya anak tidak lagi memerlukannya.',
      },
    },
    {
      myth: {
        en: 'Kad OKU is only for children who use wheelchairs or have severe physical disabilities.',
        bm: 'Kad OKU hanya untuk kanak-kanak berkerusi roda atau kecacatan fizikal yang berat.',
      },
      reality: {
        en: 'JKM officially recognizes 7 OKU categories, including Kategori Masalah Pembelajaran (covering qualifying autism, ADHD, dyslexia, GDD, Down syndrome, and speech/language disorders).',
        bm: 'JKM mengiktiraf 7 kategori OKU secara rasmi, termasuk Kategori Masalah Pembelajaran (merangkumi autisme, ADHD, disleksia, GDD, Sindrom Down, dan gangguan pembelajaran lain yang memenuhi kriteria).',
      },
    },
    {
      myth: {
        en: 'There are no real financial benefits, so registering is just paperwork.',
        bm: 'Tiada manfaat kewangan yang nyata, jadi daftar Kad OKU cuma kerja leceh.',
      },
      reality: {
        en: 'Registered OKU students and families unlock EMK RM150/month school allowance (subject to KPM eligibility/budget updates), free KKM outpatient and Class 3 hospital ward treatment, and substantial LHDN income tax reliefs: up to RM10,000 for learning-disability diagnosis/early intervention/rehab (under age 18), RM6,000 for basic support equipment, and RM8,000 OKU child relief (plus RM8,000 extra in higher education).',
        bm: 'Keluarga berdaftar layak menikmati elaun sekolah EMK RM150 sebulan (tertakluk kepada syarat dan semakan belanjawan KPM), pengecualian caj rawatan pesakit luar dan wad Kelas 3 hospital KKM, serta pelepasan cukai LHDN yang besar: sehingga RM10,000 bagi diagnosis, intervensi awal dan pemulihan masalah pembelajaran (bawah 18 tahun), RM6,000 peralatan sokongan asas, dan RM8,000 pelepasan anak OKU (tambah RM8,000 lagi jika di pengajian tinggi).',
      },
    },
    {
      myth: {
        en: 'Once a child gets Kad OKU, they are locked into a separate class forever.',
        bm: 'Bila ada Kad OKU, anak terus dikunci di dalam kelas khas selama-lamanya.',
      },
      reality: {
        en: 'Not true. Many Kad OKU holders learn happily inside mainstream classrooms through KPM’s Program Pendidikan Inklusif (PPI), receiving exam accommodations (extra time) while graduating alongside peers.',
        bm: 'Tidak benar. Ramai pemegang Kad OKU belajar dengan cemerlang dalam kelas arus perdana melalui Program Pendidikan Inklusif (PPI) KPM serta menerima penyesuaian peperiksaan seperti masa tambahan.',
      },
    },
    {
      myth: {
        en: 'My child might feel ashamed, so it is kinder to hide the diagnosis.',
        bm: 'Anak mungkin rasa malu, jadi lebih baik kita sembunyikan diagnosis.',
      },
      reality: {
        en: 'Children already know something feels harder for them. Without an accurate name and fair tools, they secretly blame themselves as "stupid" or "bad". Honest, compassionate framing protects self-worth.',
        bm: 'Anak sebenarnya sudah sedar ada perkara yang terasa lebih sukar buat mereka. Tanpa penerangan yang tepat dan alat bantuan adil, mereka akan menyalahkan diri sendiri sebagai bodoh atau nakal. Penjelasan jujur dan penyayang melindungi harga diri mereka.',
      },
    },
  ],
  supportOrganizations: [
    {
      name: 'Kementerian Kesihatan Malaysia (KKM / Klinik Kesihatan)',
      focus: {
        en: 'National screening, specialist diagnosis, hospital therapies & fee exemptions',
        bm: 'Saringan kebangsaan, diagnosis pakar, terapi hospital & pengecualian caj',
      },
      services: {
        en: 'M-CHAT autism screening (18 & 24 months, Buku Biru/Merah Jambu & MySejahtera), Pediatric/Psychiatry assessment, ENT/Audiology, OT, SLP, Physiotherapy, and outpatient/Class 3 ward fee exemptions for OKU holders.',
        bm: 'Saringan autisme M-CHAT (18 & 24 bulan, Buku Biru/Merah Jambu & MySejahtera), penilaian pakar Pediatrik/Psikiatri, ENT/Audiologi, OT, SLP, Fisioterapi, serta pengecualian caj pesakit luar dan wad Kelas 3 bagi pemegang Kad OKU.',
      },
      accessNote: {
        en: 'Walk in to your nearest Klinik Kesihatan Ibu dan Anak (KKIA) with Buku Biru / Merah Jambu.',
        bm: 'Hadir terus ke Klinik Kesihatan Ibu dan Anak (KKIA) terdekat bersama Buku Biru atau Merah Jambu.',
      },
    },
    {
      name: 'Jabatan Kebajikan Masyarakat (JKM)',
      focus: {
        en: 'Kad OKU registration, welfare aid & community rights',
        bm: 'Pendaftaran Kad OKU, bantuan kebajikan & hak komuniti',
      },
      services: {
        en: 'Issues official Kad OKU (including Kategori Masalah Pembelajaran), oversees PDK centers, caregiver/OKU allowances (subject to eligibility), and links families to national concessions.',
        bm: 'Mengeluarkan Kad OKU rasmi (termasuk Kategori Masalah Pembelajaran), menyelia pusat PDK, mengurus bantuan elaun penjaga/OKU (mengikut kelayakan), dan kemudahan kebajikan negara.',
      },
      accessNote: {
        en: 'Apply via MyDaftarOKU / jkm.gov.my or District Social Welfare Office (PKMD).',
        bm: 'Mohon melalui portal MyDaftarOKU / jkm.gov.my atau Pejabat Kebajikan Masyarakat Daerah (PKMD).',
      },
    },
    {
      name: 'PERMATA Kurnia (KPM)',
      focus: {
        en: 'Government early intervention center for autism (ages 2 to 6)',
        bm: 'Pusat intervensi awal kerajaan untuk autisme (umur 2 hingga 6 tahun)',
      },
      services: {
        en: 'Comprehensive early intervention programs preparing Malaysian children with autism for mainstream or PPKI schooling, plus structured parent training and community awareness.',
        bm: 'Program intervensi awal menyeluruh bagi menyediakan kanak-kanak autisme warganegara ke sekolah arus perdana atau PPKI, bersama latihan ibu bapa berstruktur.',
      },
      accessNote: {
        en: 'Check eligibility and admission cycles at moe.gov.my / PERMATA Kurnia portal (Kad OKU required).',
        bm: 'Semak kelayakan dan jadual pengambilan melalui portal KPM / PERMATA Kurnia (memerlukan Kad OKU).',
      },
    },
    {
      name: 'Pusat Perkhidmatan Pendidikan Khas (3PK KPM)',
      focus: {
        en: 'One-stop multidisciplinary education support hub',
        bm: 'Pusat sokongan pendidikan pelbagai disiplin sehenti',
      },
      services: {
        en: 'Audiology, Speech-Language Therapy, Occupational Therapy, Clinical/Educational Psychology, Physiotherapy, and consultation for teachers and parents.',
        bm: 'Audiologi, Terapi Pertuturan-Bahasa, Terapi Cara Kerja, Psikologi Klinikal/Pendidikan, Fisioterapi, serta konsultasi guru dan ibu bapa.',
      },
      accessNote: {
        en: 'State-level 3PK hubs under JPN / Bahagian Pendidikan Khas KPM; serves MBPK and at-risk children from age 4.',
        bm: 'Pusat 3PK peringkat negeri di bawah JPN / Bahagian Pendidikan Khas KPM; membantu MBPK dan kanak-kanak berisiko dari umur 4 tahun.',
      },
    },
    {
      name: 'NASOM (National Autism Society of Malaysia)',
      focus: {
        en: 'Long-standing NGO supporting autism across childhood to adulthood',
        bm: 'NGO autisme tertua yang menyokong kanak-kanak hingga dewasa',
      },
      services: {
        en: 'Early intervention programs, specialized classrooms, vocational training, independent living skills, diagnostic guidance, and parent support circles nationwide.',
        bm: 'Program intervensi awal, kelas pendidikan khas, latihan vokasional, kemahiran hidup berdikari, panduan penilaian, dan kumpulan sokongan ibu bapa di seluruh negara.',
      },
      accessNote: {
        en: 'Visit nasom.org.my to locate centers across Peninsular Malaysia and East Malaysia.',
        bm: 'Layari nasom.org.my untuk semakan cawangan di Semenanjung, Sabah, dan Sarawak.',
      },
    },
    {
      name: 'Persatuan Disleksia Malaysia (PDM)',
      focus: {
        en: 'Specialized NGO for dyslexia, dyscalculia & specific learning differences',
        bm: 'NGO khusus bagi disleksia, diskalkulia & perbezaan pembelajaran spesifik',
      },
      services: {
        en: 'Diagnostic screenings, structured multisensory remedial programs (Orton-Gillingham style), teacher training, and advocacy for school accommodations.',
        bm: 'Saringan diagnostik, program pemulihan multisensori berstruktur, latihan guru, dan advokasi penyesuaian peperiksaan sekolah.',
      },
      accessNote: {
        en: 'HQ in Kuala Lumpur with regional centers; contact PDM directly for screening slots.',
        bm: 'Ibu pejabat di Kuala Lumpur dengan beberapa cawangan negeri; hubungi PDM untuk slot saringan.',
      },
    },
    {
      name: 'Kiwanis Down Syndrome Foundation (KDSF)',
      focus: {
        en: 'Dedicated early intervention & family support for Down syndrome',
        bm: 'Intervensi awal & sokongan keluarga khusus bagi Sindrom Down',
      },
      services: {
        en: 'Early intervention from infancy to age 6, motor/speech/cognitive readiness classes, allied health guidance, and compassionate parent counseling.',
        bm: 'Intervensi awal dari bayi hingga umur 6 tahun, kelas kesediaan motor/pertuturan/kognitif, panduan terapi, dan kaunseling ibu bapa yang prihatin.',
      },
      accessNote: {
        en: 'Centers in multiple states; see kdsf.org.my for branches and waiting lists.',
        bm: 'Cawangan di pelbagai negeri; layari kdsf.org.my untuk maklumat pendaftaran.',
      },
    },
    {
      name: 'Program Pemulihan Dalam Komuniti (PDK)',
      focus: {
        en: 'Neighborhood-based rehabilitation under JKM for all OKU categories',
        bm: 'Pemulihan berasaskan kejiranan di bawah JKM untuk semua kategori OKU',
      },
      services: {
        en: 'Center-based and home-based daily living skills, basic therapy exercises, socialization, and vocational pathways for children, teens, and adults.',
        bm: 'Latihan pengurusan diri di pusat dan lawatan rumah, asas senaman pemulihan, sosialisasi, dan laluan vokasional bagi kanak-kanak, remaja, serta dewasa.',
      },
      accessNote: {
        en: 'Enquire at your District Social Welfare Office (PKMD) for the nearest PDK center.',
        bm: 'Dapatkan senarai pusat PDK terdekat melalui Pejabat Kebajikan Masyarakat Daerah (PKMD).',
      },
    },
  ],
  stigmaScripts: [
    {
      situation: {
        en: 'During Raya open house when a relative says "He is just spoiled and needs more rotan"',
        bm: 'Ketika rumah terbuka Raya apabila saudara berkata "Dia ini cuma manja, kurang rotan"',
      },
      insteadOf: {
        en: 'We do rotan him sometimes, it just does not work!',
        bm: 'Kami ada juga rotan kadang-kadang, tetapi memang tidak jalan!',
      },
      trySaying: {
        en: 'Actually his doctor confirmed his brain processes noise and transitions differently. Rotan only triggers fear and makes it harder for him to calm down. We are using calm structure now and seeing steady progress.',
        bm: 'Sebenarnya doktor sudah sahkan otaknya memproses bunyi dan peralihan dengan cara berbeza. Rotan cuma mencetuskan takut dan menyukarkannya bertenang. Kami guna struktur tenang sekarang dan nampak kemajuan yang baik.',
      },
      whyItWorks: {
        en: 'Uses calm medical authority to close harsh advice gracefully while protecting your child from being called naughty in public.',
        bm: 'Menggunakan fakta perubatan dengan tenang untuk menghentikan nasihat kasar serta melindungi maruah anak di hadapan orang ramai.',
      },
      ageStages: ['toddler', 'early', 'middle'],
    },
    {
      situation: {
        en: 'At a crowded kenduri when elders say "Your child is quiet/hyper because of too much phone"',
        bm: 'Di majlis kenduri apabila saudara berusia berkata "Anak kamu jadi begini sebab terlebih bagi telefon"',
      },
      insteadOf: {
        en: 'Stay silent and cry inside all the way home in the car.',
        bm: 'Berdiam diri lalu menangis sendiri sepanjang perjalanan pulang di dalam kereta.',
      },
      trySaying: {
        en: 'We definitely keep screen limits at home, and our pediatrician also checked that this is how he is wired, not caused by gadgets. Please pray for his health and ease, that helps us the most.',
        bm: 'Kami memang mengawal masa skrin di rumah, dan pakar pediatrik juga mengesahkan ini adalah cara otak anak berfungsi, bukan berpunca daripada gajet. Doakan kemudahan dan kesihatannya ya, itu paling membantu kami.',
      },
      whyItWorks: {
        en: 'Declines unearned guilt kindly and redirects the conversation toward prayer and blessing.',
        bm: 'Menolak rasa bersalah yang tidak adil dengan berhemah dan mengalihkan perbualan kepada doa yang baik.',
      },
      ageStages: ['toddler', 'early', 'middle'],
    },
    {
      situation: {
        en: 'In a family WhatsApp group when someone forwards an unproven miracle cure or blaming post',
        bm: 'Dalam kumpulan WhatsApp keluarga apabila ada yang menghantar iklan ubat ajaib atau hantaran menyalahkan',
      },
      insteadOf: {
        en: 'Write an angry essay attacking the sender or leave the group in panic.',
        bm: 'Menulis karangan marah menyerang penghantar atau terus keluar kumpulan kerana emosi.',
      },
      trySaying: {
        en: 'Thank you for thinking of our family. We follow our specialist and registered therapists’ evidence-based plan closely, so we will skip unverified supplements for now. Appreciate your warm duas.',
        bm: 'Terima kasih kerana mengingati keluarga kami. Kami mengikut pelan rawatan berasaskan bukti bersama pakar dan ahli terapi bertauliah, jadi kami tangguhkan dahulu produk luar. Terima kasih atas doa kalian.',
      },
      whyItWorks: {
        en: 'Maintains family adab while drawing a crystal-clear safety boundary against unverified treatments.',
        bm: 'Menjaga adab silaturahim sambil melukis sempadan keselamatan yang tegas terhadap rawatan tidak sahih.',
      },
      ageStages: ['toddler', 'early', 'middle', 'teen'],
    },
    {
      situation: {
        en: 'When someone warns you not to register Kad OKU because "People will talk"',
        bm: 'Apabila seseorang menghalang pendaftaran Kad OKU kerana "Nanti orang mengata"',
      },
      insteadOf: {
        en: 'Delay registration for years and quietly pay exhausting bills alone.',
        bm: 'Menangguh pendaftaran bertahun-tahun dan menanggung kos rawatan seorang diri dengan penat.',
      },
      trySaying: {
        en: 'People will talk either way, but people do not pay his therapy bills or sit inside his exam hall. Kad OKU is confidential and protects his school rights, EMK, and hospital access. As his parents, his future comes before gossip.',
        bm: 'Orang akan bercakap apa jua keadaan, tetapi bukan mereka yang membayar bil terapi atau duduk di dalam dewan peperiksaannya. Kad OKU ini sulit dan melindungi hak sekolah, EMK, serta rawatan hospitalnya. Bagi kami, masa depan anak jauh lebih penting daripada cakap orang.',
      },
      whyItWorks: {
        en: 'Grounds parental leadership firmly in love, wisdom, and responsibility rather than neighborhood anxiety.',
        bm: 'Meneguhkan kepimpinan ibu bapa atas dasar kasih, hikmah, dan tanggungjawab, bukan ketakutan pada kata orang.',
      },
      ageStages: ['toddler', 'early', 'middle', 'teen'],
    },
    {
      situation: {
        en: 'When your child has a meltdown in public and strangers stare',
        bm: 'Apabila anak mengalami ledakan emosi di khalayak ramai dan orang sekeliling memandang tajam',
      },
      insteadOf: {
        en: 'Snap harshly at the child just to prove to strangers you are a strict parent.',
        bm: 'Memarahi anak dengan kasar semata-mata untuk membuktikan kepada orang ramai bahawa kita ibu bapa yang tegas.',
      },
      trySaying: {
        en: 'To your child, softly: I am right here, you are safe, let us step somewhere quiet together. To a staring stranger, only if needed: Thank you for giving us a little space, he is overwhelmed right now.',
        bm: 'Kepada anak, dengan lembut: Saya ada di sini, kamu selamat, mari kita ke sudut yang tenang. Kepada orang sekeliling jika perlu: Terima kasih kerana beri ruang sedikit, anak saya sedang terbeban deria sekarang.',
      },
      whyItWorks: {
        en: 'Keeps your eyes on your child’s nervous system instead of performing for strangers.',
        bm: 'Memastikan fokus anda kekal pada ketenangan sistem saraf anak, bukannya lakonan demi pandangan orang asing.',
      },
      ageStages: ['toddler', 'early', 'middle'],
    },
  ],
  parentBurnoutShield: [
    {
      title: {
        en: 'Honor Grief Waves Without Shame',
        bm: 'Raikan Gelombang Kesedihan Tanpa Rasa Malu',
      },
      detail: {
        en: 'Loving your child fiercely AND occasionally grieving the easier path you pictured can coexist honestly in the same heart. Grief resurfaces around school milestones or Raya photos; letting tears pass prevents bitterness.',
        bm: 'Menyayangi anak sepenuh jiwa DAN kadangkala bersedih mengenangkan jalan mudah yang pernah dibayangkan boleh wujud serentak dalam hati. Kesedihan boleh timbul semula ketika musim sekolah atau gambar Raya; membenarkan diri menangis seketika mengelakkan hati mengeras.',
      },
      dailyMicroHabit: {
        en: 'Name one honest feeling before sleep: "Today felt heavy, and I showed up with mercy anyway."',
        bm: 'Namakan satu perasaan jujur sebelum tidur: "Hari ini terasa berat, namun saya tetap hadir dengan penuh rahmah."',
      },
    },
    {
      title: {
        en: 'Zero Guilt Over "Good Enough" Days',
        bm: 'Sifar Rasa Bersalah pada Hari yang Sekadar Cukup',
      },
      detail: {
        en: 'You do not have to run five therapy flashcards every evening. A regulated, rested parent who hugs warmly does far more for neurodevelopment than an exhausted perfectionist running drills through tears.',
        bm: 'Anda tidak wajib menjalankan lima aktiviti terapi setiap malam. Ibu bapa yang tenang dan cukup rehat sambil memeluk erat jauh lebih membantu perkembangan otak anak berbanding ibu bapa yang keletihan memaksa latih tubi sambil menangis.',
      },
      dailyMicroHabit: {
        en: 'Pick just ONE tiny win per day (10 minutes of play OR one calm bedtime story) and release the rest.',
        bm: 'Pilih SATU sahaja kemenangan kecil sehari (10 minit bermain bersama ATAU satu cerita tidur tenang) dan lepaskan bakinya.',
      },
    },
    {
      title: {
        en: 'Couple Alignment & Shared Mental Load',
        bm: 'Kesepaduan Pasangan & Perkongsian Beban Mental',
      },
      detail: {
        en: 'Special-needs parenting strains marriages most when one parent carries every appointment, WhatsApp group, and therapy bill in silence while the other avoids or minimizes. Review calendars together weekly.',
        bm: 'Membesarkan anak berkeperluan khas paling menguji rumah tangga apabila seorang pasangan memikul semua janji temu, kumpulan WhatsApp, dan bil terapi sendirian manakala seorang lagi menjauh. Semak jadual bersama setiap minggu.',
      },
      dailyMicroHabit: {
        en: 'Hold a 10-minute Sunday coffee check-in: divide next week’s appointments and trade one 1-hour solo break each.',
        bm: 'Adakan sembang ringkas 10 minit setiap Ahad: bahagikan janji temu minggu depan dan bertukar giliran rehat peribadi sejam seorang.',
      },
    },
    {
      title: {
        en: 'Planned Respite Is Not Selfishness',
        bm: 'Rehat Terancang Bukan Sikap Mementingkan Diri',
      },
      detail: {
        en: 'An empty cup pours nothing. Train one trusted aunt, grandparent, trained sitter, or local respite caregiver with your child’s visual calm guide so you can rest, pray deeply, attend checkups, or breathe together.',
        bm: 'Cawan yang kosong tidak mampu menuang air. Latih seorang ahli keluarga terdekat atau pengasuh terlatih menggunakan panduan tenang visual anak supaya anda dapat berehat, solat dengan khusyuk, atau bernafas lega.',
      },
      dailyMicroHabit: {
        en: 'Schedule one protected 30-minute recharge block per week on the calendar before emergencies choose it for you.',
        bm: 'Jadualkan sekurang-kurangnya satu slot rehat 30 minit seminggu di kalendar sebelum keletihan memaksa anda tumbang.',
      },
    },
    {
      title: {
        en: 'Tawakkal + Ikhtiar (Effort Without Carrying the Outcome)',
        bm: 'Tawakal + Ikhtiar (Usaha Maksimum Tanpa Memikul Takdir)',
      },
      detail: {
        en: 'Islam separates our duty (sincere ikhtiar: screening, therapy, advocacy, warm love) from Allah’s domain (outcomes and timing). You are rewarded for every drive to clinic, every repeated word, and every quiet sigh held back.',
        bm: 'Islam memisahkan tanggungjawab kita (ikhtiar ikhlas: saringan, terapi, advokasi, kasih sayang) daripada urusan Allah (hasil dan masa). Anda sudah pun diberi pahala bagi setiap perjalanan ke klinik, setiap ulangan kata, dan setiap keluhan yang ditahan.',
      },
      dailyMicroHabit: {
        en: 'Recite Hasbunallahu wa ni-mal wakeel once with a long exhale whenever future worries flood in.',
        bm: 'Lafazkan Hasbunallahu wa ni-mal wakeel bersama hembusan nafas panjang setiap kali kebimbangan masa depan melanda.',
      },
    },
  ],
  doctorVisitChecklist: [
    {
      id: 'dv-01',
      category: { en: 'Documents', bm: 'Dokumen' },
      item: {
        en: 'KKM Child Health Record Book (Buku Biru / Merah Jambu)',
        bm: 'Buku Rekod Kesihatan Bayi dan Kanak-Kanak KKM (Buku Biru / Merah Jambu)',
      },
      whyItHelps: {
        en: 'Shows growth curves, immunizations, and past 18/24-month M-CHAT or milestone checks.',
        bm: 'Memaparkan graf pertumbuhan, imunisasi, dan rekod saringan M-CHAT atau pencapaian terdahulu.',
      },
    },
    {
      id: 'dv-02',
      category: { en: 'Documents', bm: 'Dokumen' },
      item: {
        en: 'Child’s MyKid / birth certificate & parents’ MyKad',
        bm: 'MyKid atau sijil kelahiran anak serta MyKad ibu bapa',
      },
      whyItHelps: {
        en: 'Needed immediately for registration, referrals, and JKM certification forms.',
        bm: 'Diperlukan untuk pendaftaran klinik, surat rujukan, dan pengesahan borang JKM.',
      },
    },
    {
      id: 'dv-03',
      category: { en: 'Documents', bm: 'Dokumen' },
      item: {
        en: 'Previous reports (hearing, vision, blood tests, private OT/SLP/psych)',
        bm: 'Laporan terdahulu (telinga, mata, darah, atau laporan OT/SLP/psikologi swasta)',
      },
      whyItHelps: {
        en: 'Avoids repeating tests and helps specialists spot patterns faster.',
        bm: 'Mengelakkan ujian berulang dan mempercepat pakar mengenal pasti corak perkembangan.',
      },
    },
    {
      id: 'dv-04',
      category: { en: 'Evidence', bm: 'Bukti Pemerhatian' },
      item: {
        en: '3 short phone videos (30-60 seconds each) of daily behaviors',
        bm: '3 klip video pendek telefon (30-60 saat) situasi harian sebenar',
      },
      whyItHelps: {
        en: 'Children often mask or act differently in a 10-minute clinic room; videos show real life.',
        bm: 'Anak sering bertindak berbeza dalam bilik doktor yang singkat; video memaparkan keadaan sebenar.',
      },
    },
    {
      id: 'dv-05',
      category: { en: 'Evidence', bm: 'Bukti Pemerhatian' },
      item: {
        en: '1-page milestone & behavior snapshot (wins + daily challenges)',
        bm: 'Nota ringkas 1 muka surat pencapaian & cabaran harian (kekuatan + kesukaran)',
      },
      whyItHelps: {
        en: 'Prevents forgetting vital points when clinic visits feel rushed or emotional.',
        bm: 'Mengelakkan terlupa maklumat penting ketika sesi konsultasi terasa singkat atau beremosi.',
      },
    },
    {
      id: 'dv-06',
      category: { en: 'Evidence', bm: 'Bukti Pemerhatian' },
      item: {
        en: 'Teacher or caregiver note (tadika, taska, or class teacher)',
        bm: 'Catatan guru tadika, taska, atau guru kelas',
      },
      whyItHelps: {
        en: 'Clinicians look for patterns across TWO settings (home AND school/care).',
        bm: 'Pakar memerlukan bukti corak tingkah laku merentasi DUA persekitaran (rumah DAN sekolah).',
      },
    },
    {
      id: 'dv-07',
      category: { en: 'Health History', bm: 'Sejarah Kesihatan' },
      item: {
        en: 'Exact count of words across ALL languages combined & any skill regression',
        bm: 'Jumlah tepat perkataan merentas SEMUA bahasa & sebarang kemerosotan kemahiran',
      },
      whyItHelps: {
        en: 'Distinguishes healthy bilingual development from genuine language delay or regression.',
        bm: 'Membezakan perkembangan dwibahasa yang sihat daripada kelewatan bahasa atau regresi sebenar.',
      },
    },
    {
      id: 'dv-08',
      category: { en: 'Health History', bm: 'Sejarah Kesihatan' },
      item: {
        en: 'Sleep, snoring, feeding textures, ear infections & family learning history',
        bm: 'Rekod tidur, dengkuran, tekstur makan, jangkitan telinga & sejarah pembelajaran keluarga',
      },
      whyItHelps: {
        en: 'Hidden medical drivers (apnea, glue ear, iron/thyroid, inherited dyslexia/ADHD) shape treatment.',
        bm: 'Faktor perubatan tersembunyi (apnea, cecair telinga, tiroid, genetik) menentukan pelan rawatan tepat.',
      },
    },
    {
      id: 'dv-09',
      category: { en: 'Questions to Ask', bm: 'Soalan untuk Doktor' },
      item: {
        en: 'Ask: "Should we rule out hearing, vision, thyroid, or iron issues right now?"',
        bm: 'Tanya: "Perlukah kita semak pendengaran, penglihatan, tiroid, atau zat besi sekarang?"',
      },
      whyItHelps: {
        en: 'Ensures reversible physical barriers are never overlooked.',
        bm: 'Memastikan halangan fizikal yang boleh dirawat tidak terlepas pandang.',
      },
    },
    {
      id: 'dv-10',
      category: { en: 'Questions to Ask', bm: 'Soalan untuk Doktor' },
      item: {
        en: 'Ask for written referrals to OT, SLP, Audiology, and/or BPPOKU certification',
        bm: 'Mohon surat rujukan bertulis ke OT, SLP, Audiologi, dan/atau borang BPPOKU',
      },
      whyItHelps: {
        en: 'Gets you onto hospital therapy queues and support eligibility without extra wait cycles.',
        bm: 'Membolehkan anda masuk senarai menunggu terapi hospital tanpa kitaran menunggu tambahan.',
      },
    },
    {
      id: 'dv-11',
      category: { en: 'Child Comfort', bm: 'Keselesaan Anak' },
      item: {
        en: 'Comfort bag: favorite snack, water, quiet fidget/book, headphones & spare clothes',
        bm: 'Beg selesa: snek kegemaran, air, mainan senyap/buku, fon telinga & baju ganti',
      },
      whyItHelps: {
        en: 'Waiting rooms are bright and loud; comfort tools keep your child regulated.',
        bm: 'Bilik menunggu selalunya terang dan bising; alat selesa membantu anak kekal tenang.',
      },
    },
    {
      id: 'dv-12',
      category: { en: 'Parent Support', bm: 'Sokongan Ibu Bapa' },
      item: {
        en: 'Bring a spouse/trusted ally or ask to record notes right after the appointment',
        bm: 'Bawa pasangan/rakan dipercayai atau catat ringkasan segera sebaik tamat sesi',
      },
      whyItHelps: {
        en: 'Big news triggers adrenaline; a second pair of ears catches next steps and dates accurately.',
        bm: 'Berita besar boleh mengaburkan ingatan; teman kedua membantu mencatat tarikh dan langkah seterusnya dengan tepat.',
      },
    },
  ],
  relatedBookNumbers: [3, 4, 20, 25, 26, 36, 40, 48],
  verifiedSources: [
    'Kementerian Kesihatan Malaysia (KKM): M-CHAT Screening & OKU Hospital Fee Exemption Policy',
    'Jabatan Kebajikan Masyarakat (JKM): Pendaftaran OKU (Kategori Masalah Pembelajaran) & PDK',
    'Kementerian Pendidikan Malaysia (KPM): PPKI, PPI, 3PK, PERMATA Kurnia & Elaun Murid Berkeperluan Khas (EMK RM150/bulan)',
    'Lembaga Hasil Dalam Negeri (LHDN): Pelepasan Cukai Individu Anak OKU & Pembelajaran (RM10,000 / RM8,000 / RM6,000)',
    'NASOM, Persatuan Disleksia Malaysia (PDM) & Kiwanis Down Syndrome Foundation (KDSF)',
  ],
};
