export default {
  id: 'f3',
  title: 'F3 – Szálkezelés',
  short: 'lock / Interlocked / ResetEvent',
  points: 20,
  intro: 'Konzol alkalmazás. Két visszatérő típus: (A) közös Stack producer/consumer, (B) közös számláló + WaitForZero. MINDIG: hatékony várakozás (NE aktív/üres ciklus!), a fő szál várja be a munkaszálakat.',
  study: [
    { type: 'warn', text: '⚠️ 2026-TÓL TILOS a Monitor.Wait / Monitor.Pulse / Monitor.PulseAll, mert ezek a tárgy keretében NEM kerültek oktatásra! Olyan elemet nem használhatsz, ami nem szerepelt az anyagban. Hatékony várakozáshoz használj AutoResetEvent / ManualResetEvent-et (vagy ManualResetEventSlim-et).' },
    { type: 'note', text: 'Engedélyezett kulcseszközök: lock, Interlocked.Increment/Decrement, AutoResetEvent (1 szálat enged), ManualResetEvent (mindet enged tovább), Thread, .Join(), IsBackground. "Hatékony várakozás" = ResetEvent (WaitOne/Set), NEM while(true){} pörgetés és NEM Thread.Sleep-es polling.' },
    { type: 'h', text: 'Típus A: közös Stack (producer/consumer)' },
    { type: 'code', lang: 'csharp', text:
`static Stack<int> stack = new Stack<int>();
static object locker = new object();
static int finishedWorkers = 0;
static AutoResetEvent dataReady = new AutoResetEvent(false);

static void Worker()
{
    Random r = new Random();
    while (true)
    {
        int n = r.Next(100);          // 0..99
        lock (locker) { stack.Push(n); }
        dataReady.Set();              // jelzés a fő szálnak
        if (n == 99) break;           // kilépési feltétel
    }
    Interlocked.Increment(ref finishedWorkers);
    dataReady.Set();
}

static void Main()
{
    Thread t1 = new Thread(Worker);
    Thread t2 = new Thread(Worker);
    t1.Start(); t2.Start();

    while (true)
    {
        dataReady.WaitOne();          // HATÉKONY várakozás (nem aktív!)
        lock (locker)
        {
            while (stack.Count > 0)
                Console.WriteLine(stack.Pop());
        }
        if (finishedWorkers == 2 && stack.Count == 0) break;
    }
    t1.Join(); t2.Join();
}` },
    { type: 'h', text: 'Típus B: közös számláló + WaitForZero (Monitor NÉLKÜL!)' },
    { type: 'list', items: [
      'Decrement(): szálbiztosan csökkenti a számlálót → Interlocked.Decrement (lock nem is kell hozzá).',
      'WaitForZero(): blokkol, amíg a számláló el nem éri 0-t (hatékonyan!), majd kiír "Zero reached", és EGY várakozó szál visszaállítja 5-re.',
      'Hatékony várakozás ENGEDÉLYEZETT eszközzel: ManualResetEvent (mindet értesíti, ha elértük a 0-t). ⚠️ Monitor.Wait/Pulse TILOS 2026-tól!',
      '"Csak egy szál állítson vissza 5-re": Interlocked.Exchange / egy lock-olt szakasz egy boollal védi, hogy csak az első ébredő csinálja.',
      'A munkaszálak ne ragadjanak be háttérben → t.IsBackground = true; (vagy Join a végén).',
    ]},
    { type: 'code', lang: 'csharp', text:
`static int counter = 5;
static object resetLock = new object();
static ManualResetEvent zeroReached = new ManualResetEvent(false);

// Szálbiztos csökkentés lock nélkül, atomi művelettel:
static void Decrement()
{
    int v = Interlocked.Decrement(ref counter);
    if (v == 0)
        zeroReached.Set();            // ENGEDÉLYEZETT jelzés (Monitor helyett!)
}

static void WaitForZero()
{
    zeroReached.WaitOne();            // hatékony, blokkoló várakozás (nem aktív!)
    // csak EGY szál állítson vissza 5-re, akár többen is ébredtek:
    lock (resetLock)
    {
        if (counter == 0)
        {
            Console.WriteLine("Zero reached");
            counter = 5;
            zeroReached.Reset();      // újra blokkolhatóvá tesszük
        }
    }
}` },
  ],
  exercises: [
    { id: 'f3q1', type: 'short', points: 1, prompt: 'Melyik szinkronizációs objektum enged tovább EGYETLEN várakozó szálat egy Set() hívásra?',
      accept: ['autoresetevent'], canonical: 'AutoResetEvent',
      explain: 'AutoResetEvent: Set() egy szálat enged, majd automatikusan visszaáll. ManualResetEvent mindet engedi.' },
    { id: 'f3q0', type: 'mc', points: 2, prompt: '2026-tól melyik elemet NEM használhatod a szálkezelés feladatban (mert nem volt oktatva)?',
      options: [
        'AutoResetEvent',
        'Interlocked.Decrement',
        'Monitor.Wait / Monitor.Pulse / Monitor.PulseAll',
        'lock',
      ], answer: 2,
      explain: 'A hivatalos leírás szerint 2026-tól a Monitor.Wait/Pulse/PulseAll TILOS. Hatékony várakozáshoz AutoResetEvent / ManualResetEvent használható.' },
    { id: 'f3q2', type: 'mc', points: 2, prompt: 'Mit jelent a "kerülje az aktív várakozást"?',
      options: [
        'Használj while(true){} ciklust, ami folyton ellenőriz.',
        'Használj Thread.Sleep(1)-et a ciklusban.',
        'Használj blokkoló várakozást (AutoResetEvent.WaitOne), ami nem pörgeti a CPU-t.',
        'Indíts több szálat.',
      ], answer: 2,
      explain: 'Aktív (busy) várakozás = CPU pörgetése feleslegesen. Helyette blokkoló primitív: AutoResetEvent/ManualResetEvent WaitOne() felfüggeszti a szálat. (Monitor.Wait 2026-tól tilos!)' },
    { id: 'f3q3', type: 'short', points: 1, prompt: 'Hogyan növelsz egy int változót (counter) szálbiztosan, lock nélkül, egy hívással? (Interlocked...)',
      accept: ['interlocked.increment(ref counter)', 'interlocked.increment', 'increment'], canonical: 'Interlocked.Increment(ref counter)',
      explain: 'Az Interlocked.Increment atomi műveletet végez, nem kell köré lock.' },
    { id: 'f3q4', type: 'mc', points: 2, prompt: 'Hogyan biztosítod, hogy a munkaszálak ne ragadjanak be a háttérben a program végén (legegyszerűbb módon)?',
      options: [
        'Végtelen ciklusba teszed őket.',
        't.IsBackground = true; beállítással (a folyamat kilépéskor nem várja be őket).',
        'Megnöveled a prioritásukat.',
        'Nem indítod el őket.',
      ], answer: 1,
      explain: 'IsBackground=true: a folyamat kilépésekor a background szálak automatikusan megszűnnek. Alternatíva: Join() a fő szálban.' },
    { id: 'f3code', type: 'code', points: 6, prompt: 'Írd meg a fő szál + 1 munkaszál vázát: a munkaszál ciklusban 0..99 véletlen számokat tesz egy KÖZÖS Stack<int>-be lock alatt, és kilép ha 99-et generál. A fő szál hatékonyan (AutoResetEvent) várja az adatot és kiolvassa. Használj lock-ot a közös stackhez.',
      checks: [
        { label: 'Stack<int> közös gyűjtemény', test: /Stack<int>/i },
        { label: 'lock használata', test: /lock\s*\(/i },
        { label: 'Random + Next', test: /new\s+Random|\.Next\s*\(/i },
        { label: 'AutoResetEvent (hatékony várakozás)', test: /AutoResetEvent/i },
        { label: 'Set() jelzés', test: /\.Set\s*\(/i },
        { label: 'WaitOne() várakozás', test: /\.WaitOne\s*\(/i },
        { label: 'Thread létrehozás/indítás', test: /new\s+Thread|\.Start\s*\(/i },
        { label: 'Kilépési feltétel (99)', test: /99/ },
        { label: '⚠️ NINCS tiltott Monitor.Wait/Pulse (2026-tól)', test: (s) => !/Monitor\s*\.\s*(Wait|Pulse)/i.test(s) && /\S/.test(s) },
      ],
      solution:
`static Stack<int> stack = new Stack<int>();
static object locker = new object();
static AutoResetEvent dataReady = new AutoResetEvent(false);
static bool done = false;

static void Worker()
{
    Random r = new Random();
    while (true)
    {
        int n = r.Next(100);
        lock (locker) { stack.Push(n); }
        dataReady.Set();
        if (n == 99) break;
    }
    done = true;
    dataReady.Set();
}

static void Main()
{
    Thread t = new Thread(Worker);
    t.Start();
    while (true)
    {
        dataReady.WaitOne();
        lock (locker)
        {
            while (stack.Count > 0)
                Console.WriteLine(stack.Pop());
        }
        if (done && stack.Count == 0) break;
    }
    t.Join();
}` },
  ],
}
