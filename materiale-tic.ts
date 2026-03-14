import { Material } from '../types';

export const MATERIALE_TIC: Material[] = [
  // ── SUBIECTE ──
  {
    id: 'tic-ix-s-2024-j',
    olimpiada: 'tic', clasa: 'IX', tip: 'subiect', an: 2024, faza: 'Județeană',
    titlu: 'Subiect TIC IX — Faza Județeană 2024',
    continut: `
      <div class="doc-header">
        <div class="ministry">Ministerul Educației · Olimpiada de Tehnologia Informației și a Comunicațiilor</div>
        <div class="olimp-title">Clasa a IX-a · Faza Județeană · 14 Martie 2024</div>
        <div class="doc-meta">Timp de lucru: 3 ore · Se acordă 10 puncte din oficiu · Total: 100 puncte</div>
      </div>
      <div class="note">Toate subiectele sunt obligatorii. Nu se admit foi suplimentare decât cele distribuite. Răspundeți clar și complet.</div>

      <h2>Subiectul I — Noțiuni de bază TIC <span class="pct">30p</span></h2>
      <h3>I.1. Alegeți răspunsul corect (câte 3 puncte fiecare): <span class="pct">15p</span></h3>
      <ol>
        <li>Care dintre următoarele reprezintă o unitate de stocare permanentă a datelor?<br/>
        a) CPU &nbsp;&nbsp; b) RAM &nbsp;&nbsp; <strong>c) HDD</strong> &nbsp;&nbsp; d) GPU</li>
        <li>Câți biți are un octet?<br/>
        a) 4 &nbsp;&nbsp; <strong>b) 8</strong> &nbsp;&nbsp; c) 16 &nbsp;&nbsp; d) 32</li>
        <li>Care protocol este utilizat pentru transferul paginilor web?<br/>
        <strong>a) HTTP</strong> &nbsp;&nbsp; b) FTP &nbsp;&nbsp; c) SMTP &nbsp;&nbsp; d) SSH</li>
        <li>Ce tip de rețea conectează calculatoarele dintr-o singură clădire?<br/>
        a) WAN &nbsp;&nbsp; <strong>b) LAN</strong> &nbsp;&nbsp; c) MAN &nbsp;&nbsp; d) PAN</li>
        <li>Care este extensia implicită a fișierelor Microsoft Excel 2019+?<br/>
        a) .doc &nbsp;&nbsp; b) .ppt &nbsp;&nbsp; <strong>c) .xlsx</strong> &nbsp;&nbsp; d) .pdf</li>
      </ol>

      <h3>I.2. Completați spațiile libere (câte 5 puncte fiecare): <span class="pct">15p</span></h3>
      <ol>
        <li>Un ______________ este un program care permite navigarea pe internet. <em>(5p)</em></li>
        <li>Memoria ______________ stochează datele temporar și se pierde la oprirea calculatorului. <em>(5p)</em></li>
        <li>O adresă IP versiunea 4 este formată din ______________ grupuri de cifre separate prin puncte. <em>(5p)</em></li>
      </ol>

      <h2>Subiectul II — Microsoft Excel <span class="pct">35p</span></h2>
      <p>Se dă următorul tabel cu rezultatele elevilor la 3 materii (date introduse în celulele B2:D4):</p>
      <table>
        <thead><tr><th>Elev (col. A)</th><th>Matematică (B)</th><th>Română (C)</th><th>Informatică (D)</th><th>Medie (E)</th></tr></thead>
        <tbody>
          <tr><td>Ionescu Alexandru</td><td>8</td><td>9</td><td>10</td><td>?</td></tr>
          <tr><td>Popescu Bianca</td><td>7</td><td>8</td><td>9</td><td>?</td></tr>
          <tr><td>Dumitrescu Cosmin</td><td>9</td><td>10</td><td>8</td><td>?</td></tr>
        </tbody>
      </table>
      <ol>
        <li>Scrieți formula Excel pentru calculul mediei primului elev în celula E2. <em>(10p)</em></li>
        <li>Scrieți formula care calculează media maximă din coloana E (E2:E4). <em>(8p)</em></li>
        <li>Scrieți o formulă IF care afișează "Premiu" dacă media ≥ 9.50, altfel afișează "—". <em>(9p)</em></li>
        <li>Descrieți pașii necesari pentru a crea un grafic de tip coloană (Column Chart) cu notele celor 3 elevi. <em>(8p)</em></li>
      </ol>

      <h2>Subiectul III — HTML și Web <span class="pct">25p</span></h2>
      <p>Creați o pagină HTML completă, cu structură corectă, care să conțină:</p>
      <ol>
        <li>Titlul paginii (în tag-ul &lt;title&gt;): <em>"Olimpiada TIC 2024"</em> <em>(5p)</em></li>
        <li>Un titlu principal &lt;h1&gt; cu textul <em>"Bun venit la Olimpiada TIC!"</em> <em>(5p)</em></li>
        <li>Un paragraf cu o scurtă descriere a olimpiadei <em>(5p)</em></li>
        <li>O listă neordonată (&lt;ul&gt;) cu cel puțin 3 materii de olimpiadă <em>(5p)</em></li>
        <li>Un hyperlink (&lt;a&gt;) către www.edu.ro cu textul "Ministerul Educației" <em>(5p)</em></li>
      </ol>
      <div class="score-total">Total: 90 puncte + 10 puncte din oficiu = <strong>100 puncte</strong></div>
    `,
  },
  {
    id: 'tic-ix-s-2023-j',
    olimpiada: 'tic', clasa: 'IX', tip: 'subiect', an: 2023, faza: 'Județeană',
    titlu: 'Subiect TIC IX — Faza Județeană 2023',
    continut: `
      <div class="doc-header">
        <div class="ministry">Ministerul Educației · Olimpiada de Tehnologia Informației și a Comunicațiilor</div>
        <div class="olimp-title">Clasa a IX-a · Faza Județeană · 11 Martie 2023</div>
        <div class="doc-meta">Timp de lucru: 3 ore · Se acordă 10 puncte din oficiu · Total: 100 puncte</div>
      </div>
      <h2>Subiectul I — Sisteme de calcul <span class="pct">30p</span></h2>
      <ol>
        <li>Enumerați și descrieți funcția a 4 componente principale ale unui calculator personal. <em>(12p — 3p per componentă)</em></li>
        <li>Explicați diferența dintre software de sistem și software aplicativ. Dați câte 2 exemple pentru fiecare. <em>(10p)</em></li>
        <li>Convertiți numărul zecimal 45 în sistemul binar. Arătați pașii de calcul. <em>(8p)</em></li>
      </ol>
      <h2>Subiectul II — Procesare text și calcul tabelar <span class="pct">40p</span></h2>
      <ol>
        <li>În Microsoft Word, descrieți pașii pentru a insera un tabel cu 3 coloane și 5 rânduri, apoi adăugați un rând nou la final. <em>(10p)</em></li>
        <li>Într-un fișier Excel cu date numerice în A1:A10, scrieți formulele pentru: suma totală, media aritmetică, valoarea maximă și valoarea minimă. <em>(16p — 4p per formulă)</em></li>
        <li>Explicați ce este funcția VLOOKUP, sintaxa sa și dați un exemplu concret de utilizare. <em>(14p)</em></li>
      </ol>
      <h2>Subiectul III — Internet și securitate informatică <span class="pct">20p</span></h2>
      <ol>
        <li>Enumerați și explicați pe scurt 3 tipuri de amenințări informatice (malware). <em>(12p — 4p per tip)</em></li>
        <li>Ce este un firewall? Descrieți rolul său în securitatea rețelei. <em>(8p)</em></li>
      </ol>
      <div class="score-total">Total: 90 puncte + 10 puncte din oficiu = <strong>100 puncte</strong></div>
    `,
  },
  {
    id: 'tic-ix-s-2022-j',
    olimpiada: 'tic', clasa: 'IX', tip: 'subiect', an: 2022, faza: 'Județeană',
    titlu: 'Subiect TIC IX — Faza Județeană 2022',
    continut: `
      <div class="doc-header">
        <div class="ministry">Ministerul Educației · Olimpiada de Tehnologia Informației și a Comunicațiilor</div>
        <div class="olimp-title">Clasa a IX-a · Faza Județeană · 12 Martie 2022</div>
        <div class="doc-meta">Timp de lucru: 3 ore · Se acordă 10 puncte din oficiu · Total: 100 puncte</div>
      </div>
      <h2>Subiectul I — Arhitectura calculatoarelor <span class="pct">25p</span></h2>
      <ol>
        <li>Descrieți arhitectura Von Neumann: componentele principale și rolul fiecăreia. <em>(10p)</em></li>
        <li>Explicați diferența dintre memoria RAM și memoria ROM. <em>(8p)</em></li>
        <li>Ce este un sistem de operare? Enumerați 3 exemple și specificați tipul fiecăruia. <em>(7p)</em></li>
      </ol>
      <h2>Subiectul II — Algoritmi și date <span class="pct">35p</span></h2>
      <ol>
        <li>Scrieți un algoritm în pseudocod care citește 10 numere și afișează suma și media lor. <em>(12p)</em></li>
        <li>Descrieți algoritmul de sortare prin selecție și exemplificați-l pe șirul: 5, 2, 8, 1, 9. Arătați fiecare pas. <em>(15p)</em></li>
        <li>Ce este o bază de date relațională? Creați schema unui tabel ELEVI cu minim 4 câmpuri și tipuri de date. <em>(8p)</em></li>
      </ol>
      <h2>Subiectul III — HTML și CSS <span class="pct">30p</span></h2>
      <ol>
        <li>Scrieți codul HTML pentru o pagină ce conține: titlu, 2 paragrafe și o imagine cu atribut alt. <em>(15p)</em></li>
        <li>Scrieți regulile CSS pentru: fundal albastru (#1B4FD8), text alb (#FFFFFF), dimensiune font 16px, padding 20px. <em>(8p)</em></li>
        <li>Explicați diferența dintre selectorul de clasă (.clasa) și selectorul de ID (#id) în CSS. <em>(7p)</em></li>
      </ol>
      <div class="score-total">Total: 90 puncte + 10 puncte din oficiu = <strong>100 puncte</strong></div>
    `,
  },
  {
    id: 'tic-ix-s-2021-j',
    olimpiada: 'tic', clasa: 'IX', tip: 'subiect', an: 2021, faza: 'Județeană',
    titlu: 'Subiect TIC IX — Faza Județeană 2021',
    continut: `
      <div class="doc-header">
        <div class="ministry">Ministerul Educației · Olimpiada de Tehnologia Informației și a Comunicațiilor</div>
        <div class="olimp-title">Clasa a IX-a · Faza Județeană · 13 Martie 2021</div>
        <div class="doc-meta">Timp de lucru: 3 ore · Se acordă 10 puncte din oficiu · Total: 100 puncte</div>
      </div>
      <div class="note">Ediție desfășurată în format online, conform reglementărilor în vigoare.</div>
      <h2>Subiectul I — Rețele de calculatoare <span class="pct">30p</span></h2>
      <ol>
        <li>Prezentați modelul OSI cu cele 7 niveluri: denumire, funcție principală, protocol reprezentativ. <em>(14p)</em></li>
        <li>Ce este o adresă MAC și cum diferă de adresa IP? Dați exemple. <em>(8p)</em></li>
        <li>Descrieți și comparați topologiile de rețea: stea, inel și magistrală. <em>(8p)</em></li>
      </ol>
      <h2>Subiectul II — Baze de date relaționale <span class="pct">35p</span></h2>
      <ol>
        <li>Scrieți o interogare SQL care selectează toți elevii cu media mai mare decât 8 dintr-un tabel ELEVI(id, nume, medie). <em>(12p)</em></li>
        <li>Explicați conceptele: cheie primară (PRIMARY KEY), cheie externă (FOREIGN KEY) și relație 1-N. Dați exemple. <em>(13p)</em></li>
        <li>Creați schema unui tabel PRODUSE cu minim 5 câmpuri, specificând tipul de date și constrângerile. <em>(10p)</em></li>
      </ol>
      <h2>Subiectul III — Securitate informatică <span class="pct">25p</span></h2>
      <ol>
        <li>Descrieți 4 tipuri de malware (virus, troian, ransomware, spyware) și metodele de protecție corespunzătoare. <em>(16p)</em></li>
        <li>Ce este criptarea datelor? Explicați diferența dintre criptarea simetrică și cea asimetrică, cu exemple de algoritmi. <em>(9p)</em></li>
      </ol>
      <div class="score-total">Total: 90 puncte + 10 puncte din oficiu = <strong>100 puncte</strong></div>
    `,
  },
  {
    id: 'tic-ix-s-2020-j',
    olimpiada: 'tic', clasa: 'IX', tip: 'subiect', an: 2020, faza: 'Județeană',
    titlu: 'Subiect TIC IX — Faza Județeană 2020',
    continut: `
      <div class="doc-header">
        <div class="ministry">Ministerul Educației · Olimpiada de Tehnologia Informației și a Comunicațiilor</div>
        <div class="olimp-title">Clasa a IX-a · Faza Județeană · 7 Martie 2020</div>
        <div class="doc-meta">Timp de lucru: 3 ore · Se acordă 10 puncte din oficiu · Total: 100 puncte</div>
      </div>
      <h2>Subiectul I — Sisteme de numerație <span class="pct">20p</span></h2>
      <ol>
        <li>Convertiți numărul zecimal 255 în: binar, octal și hexazecimal. Arătați calculul complet. <em>(12p — 4p per conversie)</em></li>
        <li>Efectuați adunarea în binar: 10110101 + 01001011. Verificați rezultatul prin conversie în zecimal. <em>(8p)</em></li>
      </ol>
      <h2>Subiectul II — Procesare avansată <span class="pct">40p</span></h2>
      <ol>
        <li>Descrieți 5 funcții avansate din Microsoft Word (stiluri, cuprins automat, comentarii, Track Changes, Mail Merge) cu exemple de utilizare practică. <em>(20p — 4p per funcție)</em></li>
        <li>Descrieți pașii pentru crearea unui grafic Pie Chart în Excel cu datele: Română 25%, Matematică 30%, Informatică 45%. <em>(12p)</em></li>
        <li>Scrieți formula Excel pentru a număra câte celule din A1:A20 conțin valori strict mai mari decât 7. <em>(8p)</em></li>
      </ol>
      <h2>Subiectul III — Internet avansat <span class="pct">30p</span></h2>
      <ol>
        <li>Explicați mecanismul de funcționare al DNS-ului: ierarhie, tipuri de servere, procesul de rezoluție. <em>(10p)</em></li>
        <li>Ce este un cookie? Tipuri de cookies (session, persistent, third-party) și implicațiile GDPR. <em>(12p)</em></li>
        <li>Scrieți un formular HTML complet cu: câmp text (nume), email, parolă, checkbox și buton submit. <em>(8p)</em></li>
      </ol>
      <div class="score-total">Total: 90 puncte + 10 puncte din oficiu = <strong>100 puncte</strong></div>
    `,
  },
  // ── BAREME ──
  {
    id: 'tic-ix-b-2024-j',
    olimpiada: 'tic', clasa: 'IX', tip: 'barem', an: 2024, faza: 'Județeană',
    titlu: 'Barem TIC IX — Faza Județeană 2024',
    continut: `
      <div class="doc-header">
        <div class="ministry">Ministerul Educației · Barem de evaluare și notare</div>
        <div class="olimp-title">Olimpiada TIC · Clasa a IX-a · Faza Județeană · 2024</div>
        <div class="doc-meta">Se acordă 10 puncte din oficiu. Orice altă modalitate de rezolvare corectă se punctează integral.</div>
      </div>
      <h2>Subiectul I — 30 puncte</h2>
      <h3>I.1. Grile (câte 3 puncte = 15p)</h3>
      <table>
        <thead><tr><th>Nr.</th><th>Răspuns corect</th><th>Punctaj</th></tr></thead>
        <tbody>
          <tr><td>1</td><td><strong>c) HDD</strong> — unitate de stocare permanentă</td><td>3p</td></tr>
          <tr><td>2</td><td><strong>b) 8</strong> — 1 octet = 8 biți</td><td>3p</td></tr>
          <tr><td>3</td><td><strong>a) HTTP</strong> — HyperText Transfer Protocol</td><td>3p</td></tr>
          <tr><td>4</td><td><strong>b) LAN</strong> — Local Area Network</td><td>3p</td></tr>
          <tr><td>5</td><td><strong>c) .xlsx</strong> — Excel Workbook</td><td>3p</td></tr>
        </tbody>
      </table>
      <h3>I.2. Completare (câte 5 puncte = 15p)</h3>
      <ol>
        <li><strong>browser</strong> (se acceptă: navigator web, web browser) — 5p</li>
        <li><strong>RAM</strong> (Random Access Memory) — 5p</li>
        <li><strong>4</strong> (patru grupuri) — 5p</li>
      </ol>
      <h2>Subiectul II — 35 puncte</h2>
      <ol>
        <li>Formula corectă: <strong>=AVERAGE(B2:D2)</strong> sau <strong>=(B2+C2+D2)/3</strong> — 10p<br/><em>Se acordă 5p dacă formula este parțial corectă (ex: suma corectă, împărțire greșită)</em></li>
        <li>Formula corectă: <strong>=MAX(E2:E4)</strong> — 8p</li>
        <li>Formula corectă: <strong>=IF(E2&gt;=9.5,"Premiu","—")</strong> — 9p<br/><em>Se acordă 5p dacă structura IF este corectă dar cu erori minore de sintaxă</em></li>
        <li>Pași corecți: Insert → Charts → Column → selectare date (A1:D4) → confirmare → adăugare titlu — 8p (2p per pas corect)</li>
      </ol>
      <h2>Subiectul III — 25 puncte</h2>
      <table>
        <thead><tr><th>Cerință</th><th>Răspuns așteptat</th><th>Punctaj</th></tr></thead>
        <tbody>
          <tr><td>Titlu pagină</td><td>&lt;title&gt;Olimpiada TIC 2024&lt;/title&gt;</td><td>5p</td></tr>
          <tr><td>Titlu h1</td><td>&lt;h1&gt;Bun venit la Olimpiada TIC!&lt;/h1&gt;</td><td>5p</td></tr>
          <tr><td>Paragraf</td><td>&lt;p&gt;text descriptiv&lt;/p&gt;</td><td>5p</td></tr>
          <tr><td>Listă neordonată</td><td>&lt;ul&gt; cu minim 3 &lt;li&gt;</td><td>5p</td></tr>
          <tr><td>Hyperlink</td><td>&lt;a href="https://www.edu.ro"&gt;Ministerul Educației&lt;/a&gt;</td><td>5p</td></tr>
        </tbody>
      </table>
      <div class="score-total">Total bareme: 90p + 10p din oficiu = <strong>100 puncte</strong></div>
    `,
  },
  {
    id: 'tic-ix-b-2023-j',
    olimpiada: 'tic', clasa: 'IX', tip: 'barem', an: 2023, faza: 'Județeană',
    titlu: 'Barem TIC IX — Faza Județeană 2023',
    continut: `
      <div class="doc-header">
        <div class="ministry">Ministerul Educației · Barem de evaluare și notare</div>
        <div class="olimp-title">Olimpiada TIC · Clasa a IX-a · Faza Județeană · 2023</div>
        <div class="doc-meta">Se acordă 10 puncte din oficiu. Orice soluție corectă alternativă se punctează integral.</div>
      </div>
      <h2>Subiectul I — 30 puncte</h2>
      <ol>
        <li>Componente (câte 3p): CPU — procesare instrucțiuni; RAM — memorie temporară; HDD/SSD — stocare permanentă; Placa de bază — interconectarea componentelor — 12p</li>
        <li>Software sistem (SO): gestionează hardware-ul (Windows, Linux, macOS) vs. Software aplicativ: rulează pe SO pentru sarcini specifice (Word, Chrome, Photoshop) — 10p (5p definiție + 5p exemple)</li>
        <li>45 în binar: 45 = 32+8+4+1 → <strong>00101101</strong> — 8p (4p calcul + 4p răspuns)</li>
      </ol>
      <h2>Subiectul II — 40 puncte</h2>
      <ol>
        <li>Insert → Table → selectare 3 col/5 rânduri → OK → click dreapta pe ultimul rând → Insert Row Below — 10p</li>
        <li>=SUM(A1:A10) — 4p; =AVERAGE(A1:A10) — 4p; =MAX(A1:A10) — 4p; =MIN(A1:A10) — 4p — total 16p</li>
        <li>VLOOKUP(valoare_căutată; tabel; număr_coloană; FALSE/0) — 14p (4p sintaxă + 5p explicație + 5p exemplu concret)</li>
      </ol>
      <h2>Subiectul III — 20 puncte</h2>
      <ol>
        <li>Virus — se atașează la fișiere, se auto-reproduce; Troian — deghizat în software legitim; Ransomware — criptează date, cere răscumpărare. Protecție: antivirus, update-uri, backup. — 12p (4p per tip: 2p descriere + 2p protecție)</li>
        <li>Firewall = sistem de filtrare a traficului de rețea după reguli prestabilite; protejează împotriva accesului neautorizat — 8p</li>
      </ol>
      <div class="score-total">Total: 90p + 10p din oficiu = <strong>100 puncte</strong></div>
    `,
  },
  {
    id: 'tic-ix-b-2022-j',
    olimpiada: 'tic', clasa: 'IX', tip: 'barem', an: 2022, faza: 'Județeană',
    titlu: 'Barem TIC IX — Faza Județeană 2022',
    continut: `
      <div class="doc-header">
        <div class="ministry">Ministerul Educației · Barem de evaluare și notare</div>
        <div class="olimp-title">Olimpiada TIC · Clasa a IX-a · Faza Județeană · 2022</div>
      </div>
      <h2>Subiectul I — 25 puncte</h2>
      <ol>
        <li>Von Neumann: UC (decodifică instrucțiuni), UAL (operații aritmetice/logice), Memorie (stochează date), I/O (intrare/ieșire) — 10p (2.5p per componentă)</li>
        <li>RAM = volatilă, temporară, pierde datele la oprire; ROM = nevolatilă, permanentă, conținut fix (BIOS) — 8p</li>
        <li>SO: Windows (desktop/server), Linux (open-source), macOS (Apple) — 7p (1p definiție + 2p per exemplu)</li>
      </ol>
      <h2>Subiectul II — 35 puncte</h2>
      <ol>
        <li>Pseudocod corect: START, citire buclă (for/while), acumulare în variabilă sumă, calculul mediei = suma/n, afișare — 12p (3p per element corect)</li>
        <li>Sortare prin selecție: pasul 1: minim=1→ [1,2,5,8,9]; pasul 2: minim=2→ [1,2,5,8,9]; etc. Rezultat final: [1,2,5,8,9] — 15p (3p per pas)</li>
        <li>BD relațională + tabel ELEVI(id INT PK, nume VARCHAR(50), prenume VARCHAR(50), medie DECIMAL(4,2)) — 8p</li>
      </ol>
      <h2>Subiectul III — 30 puncte</h2>
      <ol>
        <li>HTML complet și corect cu toate elementele cerute — 15p (3p per element)</li>
        <li>CSS: body { background-color: #1B4FD8; color: #FFFFFF; font-size: 16px; padding: 20px; } — 8p (2p per proprietate)</li>
        <li>.clasa = poate fi aplicat mai multor elemente; #id = unic în pagină — 7p</li>
      </ol>
      <div class="score-total">Total: 90p + 10p din oficiu = <strong>100 puncte</strong></div>
    `,
  },
  {
    id: 'tic-ix-b-2021-j',
    olimpiada: 'tic', clasa: 'IX', tip: 'barem', an: 2021, faza: 'Județeană',
    titlu: 'Barem TIC IX — Faza Județeană 2021',
    continut: `
      <div class="doc-header">
        <div class="ministry">Ministerul Educației · Barem de evaluare și notare</div>
        <div class="olimp-title">Olimpiada TIC · Clasa a IX-a · Faza Județeană · 2021</div>
      </div>
      <h2>Subiectul I — 30 puncte</h2>
      <ol>
        <li>OSI (2p per nivel): 7-Aplicație (HTTP/FTP), 6-Prezentare (criptare), 5-Sesiune (gestionare conexiuni), 4-Transport (TCP/UDP), 3-Rețea (IP/rutare), 2-Legătură date (MAC/Ethernet), 1-Fizic (cabluri/semnale) — 14p</li>
        <li>MAC = adresă fizică a plăcii de rețea (ex: 00:1A:2B:3C:4D:5E), permanentă; IP = adresă logică (ex: 192.168.1.1), poate fi schimbată — 8p</li>
        <li>Stea: hub central, ușor de administrat, un nod cade nu afectează rețeaua; Inel: date circulă unidirec., un nod cade blochează; Magistrală: un cablu comun, simplă dar greu de depanat — 8p</li>
      </ol>
      <h2>Subiectul II — 35 puncte</h2>
      <ol>
        <li>SELECT * FROM ELEVI WHERE medie > 8; sau SELECT id, nume, medie FROM ELEVI WHERE medie > 8; — 12p</li>
        <li>PK = identificator unic al înregistrărilor (ex: id INT PRIMARY KEY); FK = referință la PK din altă tabelă; 1-N = o înregistrare în tabela A corespunde mai multor în B — 13p</li>
        <li>PRODUSE(id INT PK, denumire VARCHAR(100), pret DECIMAL(10,2), stoc INT, categorie_id INT FK) — 10p</li>
      </ol>
      <h2>Subiectul III — 25 puncte</h2>
      <ol>
        <li>Virus (infectează fișiere) + antivirus; Troian (acces neautorizat) + firewall; Ransomware (criptare date) + backup regulat; Spyware (furt date) + anti-spyware, actualizări — 16p (4p per tip)</li>
        <li>Criptare simetrică: aceeași cheie pt. criptare/decriptare (AES, DES) — rapidă; Asimetrică: pereche cheie publică/privată (RSA) — mai sigură pt. schimb de chei — 9p</li>
      </ol>
      <div class="score-total">Total: 90p + 10p din oficiu = <strong>100 puncte</strong></div>
    `,
  },
  {
    id: 'tic-ix-b-2020-j',
    olimpiada: 'tic', clasa: 'IX', tip: 'barem', an: 2020, faza: 'Județeană',
    titlu: 'Barem TIC IX — Faza Județeană 2020',
    continut: `
      <div class="doc-header">
        <div class="ministry">Ministerul Educației · Barem de evaluare și notare</div>
        <div class="olimp-title">Olimpiada TIC · Clasa a IX-a · Faza Județeană · 2020</div>
      </div>
      <h2>Subiectul I — 20 puncte</h2>
      <ol>
        <li>255 → binar: <strong>11111111</strong> (255=128+64+32+16+8+4+2+1); octal: <strong>377</strong>; hex: <strong>FF</strong> — 12p (4p per conversie)</li>
        <li>10110101 + 01001011 = <strong>100000000</strong> (256 zecimal); verificare: 181+75=256 ✓ — 8p</li>
      </ol>
      <h2>Subiectul II — 40 puncte</h2>
      <ol>
        <li>5 funcții Word: Stiluri (formatare consistentă), Cuprins automat (din stiluri Heading), Track Changes (urmărire modificări), Mail Merge (scrisori personalizate), Macro (automatizare acțiuni) — 20p (4p per funcție)</li>
        <li>Insert → Charts → Pie → OK → selectare date (etichetă+valoare) → Layout → etichete de date → titlu grafic — 12p (2p per pas)</li>
        <li>=COUNTIF(A1:A20,"&gt;7") — 8p (5p formulă + 3p sintaxă corectă)</li>
      </ol>
      <h2>Subiectul III — 30 puncte</h2>
      <ol>
        <li>DNS: translatează domenii în IP; ierarhie: root servers → TLD (.ro, .com) → authoritative servers; cache local reduce traficul — 10p</li>
        <li>Cookie = fișier text mic stocat de browser; Session (expiră la închidere), Persistent (dată expirare), Third-party (alt domeniu, tracking); GDPR: consimțământ explicit, drept la ștergere — 12p</li>
        <li>&lt;form&gt; cu input type=text (name=""), type=email, type=password, type=checkbox cu label, button type="submit" — 8p (1.6p per element)</li>
      </ol>
      <div class="score-total">Total: 90p + 10p din oficiu = <strong>100 puncte</strong></div>
    `,
  },
  // ── MATERIALE ──
  {
    id: 'tic-ix-m-html-css',
    olimpiada: 'tic', clasa: 'IX', tip: 'material', an: null, faza: null,
    titlu: 'HTML & CSS — Ghid complet pentru olimpiadă',
    continut: `
      <div class="doc-header">
        <div class="ministry">OlimPeak · Material de studiu · TIC Clasa IX</div>
        <div class="olimp-title">HTML & CSS — Ghid complet pentru olimpiadă</div>
        <div class="doc-meta">Acoperă toate cerințele pentru fazele județeană și națională</div>
      </div>
      <h2>1. Structura de bază HTML5</h2>
      <pre>&lt;!DOCTYPE html&gt;
&lt;html lang="ro"&gt;
&lt;head&gt;
  &lt;meta charset="UTF-8"&gt;
  &lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;
  &lt;title&gt;Titlul paginii&lt;/title&gt;
  &lt;link rel="stylesheet" href="style.css"&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;!-- Conținutul paginii --&gt;
&lt;/body&gt;
&lt;/html&gt;</pre>
      <h2>2. Elementele HTML esențiale</h2>
      <table>
        <thead><tr><th>Element</th><th>Utilizare</th><th>Exemplu</th></tr></thead>
        <tbody>
          <tr><td>&lt;h1&gt;–&lt;h6&gt;</td><td>Titluri (importanță descrescătoare)</td><td>&lt;h1&gt;Titlu principal&lt;/h1&gt;</td></tr>
          <tr><td>&lt;p&gt;</td><td>Paragrafe de text</td><td>&lt;p&gt;Text&lt;/p&gt;</td></tr>
          <tr><td>&lt;a&gt;</td><td>Hyperlinkuri</td><td>&lt;a href="url" target="_blank"&gt;text&lt;/a&gt;</td></tr>
          <tr><td>&lt;img&gt;</td><td>Imagini</td><td>&lt;img src="img.jpg" alt="descriere"&gt;</td></tr>
          <tr><td>&lt;ul&gt; / &lt;ol&gt;</td><td>Liste neordonate / ordonate</td><td>&lt;ul&gt;&lt;li&gt;item&lt;/li&gt;&lt;/ul&gt;</td></tr>
          <tr><td>&lt;table&gt;</td><td>Tabele de date</td><td>&lt;table&gt;&lt;tr&gt;&lt;td&gt;...&lt;/td&gt;&lt;/tr&gt;&lt;/table&gt;</td></tr>
          <tr><td>&lt;form&gt;</td><td>Formulare interactive</td><td>&lt;form action="" method="post"&gt;</td></tr>
          <tr><td>&lt;div&gt;</td><td>Container bloc</td><td>&lt;div class="container"&gt;&lt;/div&gt;</td></tr>
          <tr><td>&lt;span&gt;</td><td>Container inline</td><td>&lt;span style="color:red"&gt;text&lt;/span&gt;</td></tr>
          <tr><td>&lt;header&gt;, &lt;nav&gt;, &lt;main&gt;, &lt;footer&gt;</td><td>Elemente semantice HTML5</td><td>&lt;header&gt;logo + nav&lt;/header&gt;</td></tr>
        </tbody>
      </table>
      <h2>3. CSS — Proprietăți esențiale</h2>
      <table>
        <thead><tr><th>Proprietate</th><th>Descriere</th><th>Exemplu</th></tr></thead>
        <tbody>
          <tr><td>color</td><td>Culoarea textului</td><td>color: #333333;</td></tr>
          <tr><td>background-color</td><td>Culoare de fundal</td><td>background-color: #1B4FD8;</td></tr>
          <tr><td>font-size</td><td>Mărimea fontului</td><td>font-size: 16px;</td></tr>
          <tr><td>font-weight</td><td>Grosimea fontului</td><td>font-weight: bold; / font-weight: 700;</td></tr>
          <tr><td>font-family</td><td>Tipul fontului</td><td>font-family: Arial, sans-serif;</td></tr>
          <tr><td>margin</td><td>Spațiu exterior elementului</td><td>margin: 10px 20px;</td></tr>
          <tr><td>padding</td><td>Spațiu interior elementului</td><td>padding: 10px;</td></tr>
          <tr><td>border</td><td>Bordură</td><td>border: 1px solid #000;</td></tr>
          <tr><td>width / height</td><td>Dimensiuni</td><td>width: 100%; height: 200px;</td></tr>
          <tr><td>display</td><td>Mod de afișare</td><td>display: flex; / display: block;</td></tr>
          <tr><td>text-align</td><td>Aliniere text</td><td>text-align: center;</td></tr>
          <tr><td>border-radius</td><td>Colțuri rotunjite</td><td>border-radius: 8px;</td></tr>
        </tbody>
      </table>
      <h2>4. Selectori CSS</h2>
      <pre>/* Element */
p { color: red; }

/* Clasă (se poate aplica la mai multe elemente) */
.titlu { font-size: 24px; font-weight: bold; }

/* ID (unic în pagină) */
#header { background-color: #1B4FD8; }

/* Descendent */
div p { margin: 0; }

/* Pseudo-clasă */
a:hover { color: blue; text-decoration: underline; }

/* Combinat */
.card:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.1); }</pre>
      <h2>5. Formulare HTML — esențial la olimpiadă</h2>
      <pre>&lt;form action="proceseaza.php" method="post"&gt;
  &lt;label for="nume"&gt;Nume:&lt;/label&gt;
  &lt;input type="text" id="nume" name="nume" required&gt;

  &lt;label for="email"&gt;Email:&lt;/label&gt;
  &lt;input type="email" id="email" name="email"&gt;

  &lt;label for="parola"&gt;Parolă:&lt;/label&gt;
  &lt;input type="password" id="parola" name="parola"&gt;

  &lt;label for="clasa"&gt;Clasa:&lt;/label&gt;
  &lt;select id="clasa" name="clasa"&gt;
    &lt;option value="ix"&gt;IX&lt;/option&gt;
    &lt;option value="x"&gt;X&lt;/option&gt;
  &lt;/select&gt;

  &lt;label&gt;
    &lt;input type="checkbox" name="acord" value="da"&gt;
    Sunt de acord cu termenii
  &lt;/label&gt;

  &lt;textarea name="mesaj" rows="4"&gt;&lt;/textarea&gt;

  &lt;button type="submit"&gt;Trimite&lt;/button&gt;
  &lt;button type="reset"&gt;Resetează&lt;/button&gt;
&lt;/form&gt;</pre>
      <div class="note">La olimpiadă sunt frecvent cerute: structura corectă HTML5, CSS inline vs extern, formulare complete, tabele cu thead/tbody, linkuri cu target="_blank". Exersați toate aceste elemente!</div>
    `,
  },
  {
    id: 'tic-ix-m-excel',
    olimpiada: 'tic', clasa: 'IX', tip: 'material', an: null, faza: null,
    titlu: 'Microsoft Excel — Formule și funcții pentru olimpiadă',
    continut: `
      <div class="doc-header">
        <div class="ministry">OlimPeak · Material de studiu · TIC Clasa IX</div>
        <div class="olimp-title">Microsoft Excel — Formule și funcții esențiale</div>
      </div>
      <h2>1. Funcții matematice și statistice</h2>
      <table>
        <thead><tr><th>Funcție</th><th>Sintaxă</th><th>Descriere</th></tr></thead>
        <tbody>
          <tr><td>SUM</td><td>=SUM(A1:A10)</td><td>Suma valorilor dintr-un interval</td></tr>
          <tr><td>AVERAGE</td><td>=AVERAGE(A1:A10)</td><td>Media aritmetică</td></tr>
          <tr><td>MAX</td><td>=MAX(A1:A10)</td><td>Valoarea maximă</td></tr>
          <tr><td>MIN</td><td>=MIN(A1:A10)</td><td>Valoarea minimă</td></tr>
          <tr><td>COUNT</td><td>=COUNT(A1:A10)</td><td>Numără celulele cu numere</td></tr>
          <tr><td>COUNTA</td><td>=COUNTA(A1:A10)</td><td>Numără celulele nevide</td></tr>
          <tr><td>COUNTIF</td><td>=COUNTIF(A1:A10,"&gt;5")</td><td>Numără cu condiție</td></tr>
          <tr><td>SUMIF</td><td>=SUMIF(A:A,"&gt;5",B:B)</td><td>Sumă condiționată</td></tr>
          <tr><td>ROUND</td><td>=ROUND(A1,2)</td><td>Rotunjire la 2 zecimale</td></tr>
          <tr><td>INT</td><td>=INT(A1)</td><td>Parte întreagă</td></tr>
          <tr><td>MOD</td><td>=MOD(A1,3)</td><td>Rest împărțire la 3</td></tr>
          <tr><td>POWER</td><td>=POWER(A1,2)</td><td>A1 la puterea 2</td></tr>
        </tbody>
      </table>
      <h2>2. Funcții logice</h2>
      <table>
        <thead><tr><th>Funcție</th><th>Exemplu</th><th>Descriere</th></tr></thead>
        <tbody>
          <tr><td>IF simplu</td><td>=IF(A1&gt;5,"Promovat","Respins")</td><td>Condiție simplă</td></tr>
          <tr><td>IF imbricat</td><td>=IF(A1&gt;=9,"FB",IF(A1&gt;=7,"Bine","Suf."))</td><td>Condiții multiple</td></tr>
          <tr><td>AND</td><td>=AND(A1&gt;5,B1&gt;5)</td><td>Toate condițiile adevărate</td></tr>
          <tr><td>OR</td><td>=OR(A1&gt;9,B1&gt;9)</td><td>Cel puțin una adevărată</td></tr>
          <tr><td>NOT</td><td>=NOT(A1&gt;5)</td><td>Negare condiție</td></tr>
          <tr><td>IFS</td><td>=IFS(A1&gt;=9,"FB",A1&gt;=7,"Bine",TRUE,"Suf.")</td><td>Multiple condiții (Excel 2019+)</td></tr>
        </tbody>
      </table>
      <h2>3. Funcții de căutare</h2>
      <p><strong>VLOOKUP</strong> — caută o valoare în prima coloană a unui tabel și returnează valoarea din altă coloană specificată:</p>
      <pre>=VLOOKUP(valoare_cautata; tabel; numar_coloana; FALSE)
// Exemplu: caută nota unui elev după ID
=VLOOKUP(A2; $D$2:$F$100; 3; FALSE)</pre>
      <p><strong>HLOOKUP</strong> — similar, dar caută pe orizontală (rânduri).</p>
      <p><strong>INDEX + MATCH</strong> — combinație mai flexibilă:</p>
      <pre>=INDEX(D:D; MATCH(A2; B:B; 0))</pre>
      <h2>4. Funcții text</h2>
      <table>
        <thead><tr><th>Funcție</th><th>Exemplu</th><th>Rezultat</th></tr></thead>
        <tbody>
          <tr><td>LEN</td><td>=LEN("olimpiada")</td><td>9</td></tr>
          <tr><td>LEFT</td><td>=LEFT("olimpiada",5)</td><td>"olimp"</td></tr>
          <tr><td>RIGHT</td><td>=RIGHT("olimpiada",3)</td><td>"ada"</td></tr>
          <tr><td>MID</td><td>=MID("olimpiada",2,4)</td><td>"limp"</td></tr>
          <tr><td>UPPER</td><td>=UPPER("olimp")</td><td>"OLIMP"</td></tr>
          <tr><td>LOWER</td><td>=LOWER("OLIMP")</td><td>"olimp"</td></tr>
          <tr><td>TRIM</td><td>=TRIM("  olimp  ")</td><td>"olimp"</td></tr>
          <tr><td>CONCATENATE / &amp;</td><td>=A1&amp;" "&amp;B1</td><td>"Ion Popescu"</td></tr>
        </tbody>
      </table>
      <div class="note">Funcțiile cel mai frecvente la olimpiadă: IF (inclusiv imbricat), VLOOKUP, COUNTIF, SUMIF, grafice. Exersați cu seturi de date reale, nu doar teoretic!</div>
    `,
  },
  {
    id: 'tic-ix-m-retele',
    olimpiada: 'tic', clasa: 'IX', tip: 'material', an: null, faza: null,
    titlu: 'Rețele și Internet — Material complet',
    continut: `
      <div class="doc-header">
        <div class="ministry">OlimPeak · Material de studiu · TIC Clasa IX</div>
        <div class="olimp-title">Rețele de calculatoare și Internet — Material complet</div>
      </div>
      <h2>1. Clasificarea rețelelor</h2>
      <table>
        <thead><tr><th>Tip</th><th>Denumire</th><th>Acoperire</th><th>Exemplu</th></tr></thead>
        <tbody>
          <tr><td>LAN</td><td>Local Area Network</td><td>Cameră / clădire</td><td>Rețeaua școlii</td></tr>
          <tr><td>MAN</td><td>Metropolitan Area Network</td><td>Oraș</td><td>Rețeaua unui campus</td></tr>
          <tr><td>WAN</td><td>Wide Area Network</td><td>Țară / continent</td><td>Internetul</td></tr>
          <tr><td>PAN</td><td>Personal Area Network</td><td>Câțiva metri</td><td>Bluetooth</td></tr>
        </tbody>
      </table>
      <h2>2. Modelul OSI — 7 niveluri</h2>
      <table>
        <thead><tr><th>Nivel</th><th>Denumire</th><th>Funcție</th><th>Protocol</th></tr></thead>
        <tbody>
          <tr><td>7</td><td>Aplicație</td><td>Interfața cu utilizatorul</td><td>HTTP, FTP, SMTP, DNS</td></tr>
          <tr><td>6</td><td>Prezentare</td><td>Formatare, criptare, compresie</td><td>SSL/TLS</td></tr>
          <tr><td>5</td><td>Sesiune</td><td>Gestionare sesiuni de comunicare</td><td>NetBIOS</td></tr>
          <tr><td>4</td><td>Transport</td><td>Transmisie end-to-end, segmentare</td><td>TCP, UDP</td></tr>
          <tr><td>3</td><td>Rețea</td><td>Rutare, adresare logică</td><td>IP, ICMP</td></tr>
          <tr><td>2</td><td>Legătură date</td><td>Adresare fizică, detectare erori</td><td>Ethernet, MAC</td></tr>
          <tr><td>1</td><td>Fizic</td><td>Transmisie biți, mediu fizic</td><td>Cabluri, Wi-Fi</td></tr>
        </tbody>
      </table>
      <h2>3. Protocoale esențiale</h2>
      <table>
        <thead><tr><th>Protocol</th><th>Port</th><th>Utilizare</th></tr></thead>
        <tbody>
          <tr><td>HTTP</td><td>80</td><td>Transfer pagini web</td></tr>
          <tr><td>HTTPS</td><td>443</td><td>HTTP securizat (criptat)</td></tr>
          <tr><td>FTP</td><td>21</td><td>Transfer fișiere</td></tr>
          <tr><td>SMTP</td><td>25</td><td>Trimitere email</td></tr>
          <tr><td>POP3</td><td>110</td><td>Primire email (descărcare)</td></tr>
          <tr><td>IMAP</td><td>143</td><td>Primire email (sincronizare)</td></tr>
          <tr><td>DNS</td><td>53</td><td>Rezoluție domeniu → IP</td></tr>
          <tr><td>SSH</td><td>22</td><td>Acces securizat la distanță</td></tr>
        </tbody>
      </table>
      <h2>4. Adresare IP</h2>
      <ul>
        <li><strong>IPv4</strong>: 4 octeți, ex: 192.168.1.100 (max 4.3 miliarde adrese)</li>
        <li><strong>IPv6</strong>: 128 biți, ex: 2001:0db8:85a3::8a2e:0370:7334</li>
        <li><strong>IP privat</strong>: 192.168.x.x, 10.x.x.x, 172.16-31.x.x</li>
        <li><strong>IP public</strong>: unic pe internet, atribuit de ISP</li>
        <li><strong>Mască de subrețea</strong>: separă partea de rețea de cea de host (ex: 255.255.255.0)</li>
        <li><strong>Gateway implicit</strong>: routerul care face legătura cu exteriorul</li>
        <li><strong>DNS</strong>: traduce www.google.com în 142.250.185.78</li>
      </ul>
    `,
  },
  // ── REZUMATE ──
  {
    id: 'tic-ix-r-algoritmi',
    olimpiada: 'tic', clasa: 'IX', tip: 'rezumat', an: null, faza: null,
    titlu: 'Rezumat — Algoritmi și structuri de date',
    continut: `
      <div class="doc-header">
        <div class="ministry">OlimPeak · Rezumat · TIC Clasa IX</div>
        <div class="olimp-title">Algoritmi · Structuri de date · Complexitate</div>
      </div>
      <h2>1. Algoritmi — definiții și proprietăți</h2>
      <ul>
        <li><strong>Algoritm</strong> = secvență finită, ordonată de pași bine definiți pentru rezolvarea unei probleme</li>
        <li><strong>Proprietăți</strong>: finitudine, determinism, intrări, ieșiri, eficiență</li>
        <li><strong>Pseudocod</strong> = limbaj informal pentru descrierea algoritmilor</li>
        <li><strong>Organigramă</strong> = reprezentare grafică (dreptunghiuri=operații, romburi=decizii)</li>
      </ul>
      <h2>2. Algoritmi de sortare — comparație</h2>
      <table>
        <thead><tr><th>Algoritm</th><th>Complexitate medie</th><th>Complexitate worst</th><th>Principiu</th></tr></thead>
        <tbody>
          <tr><td>Selecție (Selection Sort)</td><td>O(n²)</td><td>O(n²)</td><td>Selectează minimul și îl pune la loc</td></tr>
          <tr><td>Inserție (Insertion Sort)</td><td>O(n²)</td><td>O(n²)</td><td>Inserează fiecare element la locul corect</td></tr>
          <tr><td>Bubble Sort</td><td>O(n²)</td><td>O(n²)</td><td>Compară și schimbă elemente adiacente</td></tr>
          <tr><td>Merge Sort</td><td>O(n log n)</td><td>O(n log n)</td><td>Divide et impera, interclasare</td></tr>
          <tr><td>Quick Sort</td><td>O(n log n)</td><td>O(n²)</td><td>Pivot, partiționare recursivă</td></tr>
        </tbody>
      </table>
      <h2>3. Structuri de date fundamentale</h2>
      <ul>
        <li><strong>Array (tablou)</strong>: elemente de același tip, acces aleator O(1), inserare O(n)</li>
        <li><strong>Stack (stivă)</strong>: LIFO (Last In First Out), operații push/pop</li>
        <li><strong>Queue (coadă)</strong>: FIFO (First In First Out), operații enqueue/dequeue</li>
        <li><strong>Linked List (listă înlănțuită)</strong>: noduri cu pointer la următor, inserare O(1)</li>
        <li><strong>Binary Tree (arbore binar)</strong>: fiecare nod are maxim 2 copii</li>
        <li><strong>Hash Table</strong>: acces O(1) prin funcție hash</li>
      </ul>
      <h2>4. Sisteme de operare — concepte cheie</h2>
      <ul>
        <li><strong>Proces</strong> = program în execuție; are stări: New, Running, Waiting, Ready, Terminated</li>
        <li><strong>Thread</strong> = fir de execuție în cadrul unui proces</li>
        <li><strong>Multitasking</strong> = execuție aparent simultană prin time-sharing</li>
        <li><strong>Sistem de fișiere</strong>: NTFS (Windows), ext4 (Linux), APFS (macOS)</li>
        <li><strong>Drepturi utilizatori</strong>: citire (r), scriere (w), executare (x)</li>
      </ul>
      <h2>5. Securitate informatică — rezumat rapid</h2>
      <table>
        <thead><tr><th>Amenințare</th><th>Descriere</th><th>Protecție</th></tr></thead>
        <tbody>
          <tr><td>Virus</td><td>Se atașează la fișiere, se reproduce</td><td>Antivirus, scan regulat</td></tr>
          <tr><td>Troian</td><td>Deghizat în software legitim</td><td>Surse de încredere, firewall</td></tr>
          <tr><td>Ransomware</td><td>Criptează date, cere răscumpărare</td><td>Backup regulat, no click spam</td></tr>
          <tr><td>Phishing</td><td>Fraudă prin email/site-uri false</td><td>Verificare URL, 2FA</td></tr>
          <tr><td>DDoS</td><td>Supraîncărcare server cu cereri</td><td>Rate limiting, CDN</td></tr>
          <tr><td>SQL Injection</td><td>Cod malițios în câmpuri de input</td><td>Prepared statements, validare</td></tr>
        </tbody>
      </table>
    `,
  },
  {
    id: 'tic-ix-r-sisteme',
    olimpiada: 'tic', clasa: 'IX', tip: 'rezumat', an: null, faza: null,
    titlu: 'Rezumat — Sisteme de numerație și arhitectura calculatoarelor',
    continut: `
      <div class="doc-header">
        <div class="ministry">OlimPeak · Rezumat · TIC Clasa IX</div>
        <div class="olimp-title">Sisteme de numerație · Arhitectura calculatoarelor · Componente</div>
      </div>
      <h2>1. Sisteme de numerație</h2>
      <table>
        <thead><tr><th>Sistem</th><th>Baza</th><th>Cifre</th><th>Prefix</th></tr></thead>
        <tbody>
          <tr><td>Zecimal</td><td>10</td><td>0–9</td><td>—</td></tr>
          <tr><td>Binar</td><td>2</td><td>0, 1</td><td>0b</td></tr>
          <tr><td>Octal</td><td>8</td><td>0–7</td><td>0o</td></tr>
          <tr><td>Hexazecimal</td><td>16</td><td>0–9, A–F</td><td>0x</td></tr>
        </tbody>
      </table>
      <h3>Conversii rapide:</h3>
      <ul>
        <li><strong>Zecimal → Binar</strong>: împărțiri succesive la 2, citim resturile de jos în sus</li>
        <li><strong>Binar → Zecimal</strong>: suma puterii lui 2 × cifra corespunzătoare</li>
        <li><strong>Binar → Hex</strong>: grupuri de 4 biți (0000=0, 1111=F)</li>
        <li><strong>Exemple</strong>: 10=1010, 255=11111111=FF=377</li>
      </ul>
      <h2>2. Unități de măsură</h2>
      <table>
        <thead><tr><th>Unitate</th><th>Valoare</th><th>Prescurtare</th></tr></thead>
        <tbody>
          <tr><td>Bit</td><td>0 sau 1</td><td>b</td></tr>
          <tr><td>Byte (Octet)</td><td>8 biți</td><td>B</td></tr>
          <tr><td>Kilobyte</td><td>1024 B</td><td>KB</td></tr>
          <tr><td>Megabyte</td><td>1024 KB</td><td>MB</td></tr>
          <tr><td>Gigabyte</td><td>1024 MB</td><td>GB</td></tr>
          <tr><td>Terabyte</td><td>1024 GB</td><td>TB</td></tr>
        </tbody>
      </table>
      <h2>3. Componentele calculatorului</h2>
      <table>
        <thead><tr><th>Componentă</th><th>Funcție</th><th>Tip</th></tr></thead>
        <tbody>
          <tr><td>CPU (procesor)</td><td>Execută instrucțiunile programelor</td><td>Hardware esențial</td></tr>
          <tr><td>RAM</td><td>Memorie temporară de lucru (volatilă)</td><td>Hardware esențial</td></tr>
          <tr><td>HDD / SSD</td><td>Stocare permanentă (nevolatilă)</td><td>Hardware stocare</td></tr>
          <tr><td>Placa de bază</td><td>Interconectează toate componentele</td><td>Hardware esențial</td></tr>
          <tr><td>GPU</td><td>Procesare grafică și paralelă</td><td>Hardware specializat</td></tr>
          <tr><td>ROM / BIOS</td><td>Firmware, pornire sistem</td><td>Memorie nevolatilă</td></tr>
          <tr><td>Monitor, Tastatură, Mouse</td><td>Dispozitive I/O</td><td>Periferice</td></tr>
        </tbody>
      </table>
    `,
  },
];
