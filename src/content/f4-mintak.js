export default {
  id: 'f4',
  title: 'F4 – Tervezési minták',
  short: 'Kifejtős (UML + pszeudokód)',
  points: 20,
  intro: 'Ez a tétel tipikusan hosszú, ezért itt a fókusz: felismerés → szerepek → kódváz. Előbb nézd át a gyors választót, utána a kódmagyarázatos mintavázlatokat, végül menj a gyakorlásra.',
  study: [
    { type: 'warn', text: 'A tervezési minta feladat KÉTFÉLE lehet: (A) megnevezett minta részletes kifejtése, vagy (B) felismerés – egy szöveges helyzet alapján kell kiválasztani a jó mintát. A megoldásban általában cél + szerepek + UML/gondolati váz + rövid pszeudokód kell.' },
    { type: 'note', text: 'A lényeg nem az, hogy szó szerint bemagold a példát, hanem hogy tudd: milyen problémára való a minta, kik a szereplők, és a kódban hol látszik a minta magja.' },

    { type: 'h', text: 'Vizsgastratégia – 4 lépés' },
    { type: 'checklist', items: [
      { step: '1', title: 'Azonosítsd a problémát', text: 'Keresd a kulcsszavakat: `undo`, `lazy`, `rész-egész`, `értesítés`, `cserélhető algoritmus`, `termékcsalád`.' },
      { step: '2', title: 'Mondd ki a minta célját', text: 'Egy rövid mondatban fogalmazd meg, mire jó a minta: pl. „egységesen kezel egyszerű és összetett elemeket”.' },
      { step: '3', title: 'Sorold fel a szerepeket', text: 'Legalább a fő interfészt és a 2–3 kulcsszereplőt nevezd meg: pl. `Component`, `Leaf`, `Composite`.' },
      { step: '4', title: 'Írj rövid kódvázat', text: 'Nem teljes program kell, hanem a minta váza: interfész, mezők/kapcsolatok, 1-2 jellegzetes metódus, és 1 sor magyarázat arról, ki kinek delegál.' },
    ]},

    { type: 'h', text: 'Gyors mintaválasztó' },
    { type: 'pattern-grid', items: [
      {
        name: 'Composite',
        tag: 'fa / rész-egész',
        summary: 'Akkor kell, ha egy elemet és egy elemekből álló csoportot ugyanazzal a művelettel akarsz kezelni.',
        clue: '`fa`, `csoport`, `rekurzív szerkezet`, `ugyanúgy hívd meg az elemet és a csoportot`',
        roles: '`Component`, `Leaf`, `Composite`',
        exam: 'Közös interfész + gyereklista + a `Composite` végighívja a gyerekek `Operation()` metódusát.'
      },
      {
        name: 'Proxy',
        tag: 'lazy / védelem',
        summary: 'Helyettesítő objektum, ami szabályozza a hozzáférést az igazi objektumhoz.',
        clue: '`lazy betöltés`, `jogosultság`, `drága objektum`, `távoli objektum`',
        roles: '`Subject`, `RealSubject`, `Proxy`',
        exam: 'A proxy ugyanazt az interfészt adja, de közben ellenőriz / késleltet / naplóz.'
      },
      {
        name: 'Adapter',
        tag: 'illesztés',
        summary: 'Két inkompatibilis interfészt köt össze úgy, hogy a kliens a megszokott felületet kapja.',
        clue: '`régi osztály`, `más nevű metódus`, `nem passzol az interfész`',
        roles: '`Target`, `Adapter`, `Adaptee`',
        exam: 'Az adapter belül meghívja az adaptee saját metódusát, kívül pedig a kliens által várt interfészt mutatja.'
      },
      {
        name: 'Observer',
        tag: 'értesítés',
        summary: 'Több objektum automatikusan reagál egy másik objektum állapotváltozására, laza csatolással.',
        clue: '`feliratkozás`, `esemény`, `frissüljön több nézet`, `Notify`',
        roles: '`Subject`, `Observer`',
        exam: 'A Subject listát tart a figyelőkről, állapotváltozáskor `Notify()`-jal végigszól nekik.'
      },
      {
        name: 'Command / Command Processor',
        tag: 'undo / queue',
        summary: 'A műveletet objektummá csomagolod, így sorba tehető, naplózható és visszavonható.',
        clue: '`undo`, `redo`, `history`, `gombnyomás műveletté alakítása`',
        roles: '`Command`, `ConcreteCommand`, `Invoker/Processor`, `Receiver`',
        exam: 'A processor stackre teszi a végrehajtott parancsokat, visszavonáskor `Pop()` + `Undo()`.'
      },
      {
        name: 'Dependency Injection',
        tag: 'laza csatolás',
        summary: 'Az osztály nem maga példányosítja a függőségeit, hanem kívülről kapja meg őket.',
        clue: '`tesztelhetőség`, `mock`, `ne legyen new belül`, `interfész függőség`',
        roles: 'fogyasztó osztály + interfész + konkrét implementáció + composition root',
        exam: 'Mutasd meg, hogy a konstruktor paraméterben kap egy `ILogger`-t, és azt használja.'
      },
      {
        name: 'Abstract Factory',
        tag: 'termékcsalád',
        summary: 'Egymáshoz tartozó objektumcsaládokat gyártasz konkrét típusok ismerete nélkül.',
        clue: '`korszakok`, `platformfüggő widgetek`, `összetartozó elemek`',
        roles: '`AbstractFactory`, `ConcreteFactory`, `AbstractProduct`',
        exam: 'A kliens csak az absztrakt gyárat ismeri, a konkrét gyár dönti el, milyen ajtó/ablak/fal készül.'
      },
    ]},

    { type: 'h', text: 'FELISMERÉS – kulcsszavak → minta (B típusú feladathoz)' },
    { type: 'list', items: [
      { text: '"visszavonás / undo / parancsok naplózása, sorba állítása" → Command (állapotmenthez Memento).', why: 'Az `undo` kulcsa, hogy a művelet önálló objektum legyen `Execute()` és `Undo()` metódussal. Ha állapotot is menteni kell, akkor jöhet mellé `Memento`.' },
      { text: '"fástruktúra / rész-egész / egységesen kezelni egyszerű és összetett elemet" → Composite.', why: 'A kliens ugyanúgy hívja az `Operation()` / `Draw()` műveletet egy levélre és egy csoportra is. A csoport belül végighívja a gyerekeit.' },
      { text: '"inkompatibilis interfész összeillesztése / régi osztály új interfészhez" → Adapter.', why: 'A probléma itt nem a viselkedés szabályozása, hanem a felület átfordítása: a kliens `Request()`-et vár, a régi osztály viszont mást tud.' },
      { text: '"hozzáférés szabályozása / lazy betöltés / jogosultság / távoli objektum" → Proxy.', why: 'A proxy ugyanazt az interfészt kínálja, mint az igazi objektum, de közben eldönti, mikor és hogyan delegáljon tovább.' },
      { text: '"értesítés állapotváltozásról / feliratkozás / esemény / MVC / Document-View" → Observer.', why: 'A forrásobjektum nem hivatkozik közvetlenül a nézetekre; csak `Notify()`-t hív, és a figyelők frissítenek.' },
      { text: '"kicserélhető algoritmus / stratégia választás futásidőben" → Strategy.', why: 'Ha ugyanaz a feladat többféle algoritmussal oldható meg, és ezeket cserélni akarod, akkor külön stratégiaobjektumok kellenek.' },
      { text: '"egyetlen példány / globális hozzáférés" → Singleton.', why: 'A hangsúly azon van, hogy pontosan egy példány létezzen, és mindenki ugyanonnan érje el.' },
      { text: '"termékcsaládok / korszakonként más elemkészlet / platformfüggő elemek együtt" → Abstract Factory.', why: 'Nem egyetlen objektum létrehozása a gond, hanem több, egymáshoz illő objektumé. Ezt adja a gyár családonként.' },
      { text: '"a példányosítást a leszármazott dönti el / virtuális konstruktor" → Factory Method.', why: 'Az ősosztály a folyamatot ismeri, de a konkrét terméket a leszármazott választja ki.' },
      { text: '"algoritmusváz rögzített, néhány lépés a leszármazottban" → Template Method.', why: 'Az algoritmus sorrendje fix az ősben, csak bizonyos lépések felülírhatók.' },
      { text: '"a függőséget kívülről kapja, nem maga példányosítja (laza csatolás, tesztelhetőség)" → Dependency Injection.', why: 'Ha a példában fontos a cserélhetőség, interfész, mockolás, akkor tipikusan DI-ról van szó.' },
      { text: '"parancsok végrehajtása + visszavonás (undo/redo), parancsok kezelése egy helyen" → Command Processor (Command + stack).', why: 'A mintamag nem csak a `Command`, hanem az is, hogy egy központi vezérlő tárolja az előzményeket és vissza tudjon lépni.' },
    ]},

    { type: 'h', text: 'Mit írj le, ha a mintát név szerint kérik?' },
    { type: 'checklist', items: [
      { step: 'A', title: 'Cél 1 mondatban', text: 'Mondd ki, milyen problémát old meg a minta.' },
      { step: 'B', title: 'Szerepek', text: 'Sorold fel az interfészt és a kulcsszereplőket, pl. `Subject` / `Observer`.' },
      { step: 'C', title: 'Kapcsolatok', text: 'Írd le, ki kit tartalmaz, ki kit hív, hol van delegálás vagy feliratkozás.' },
      { step: 'D', title: 'Kódváz', text: 'Adj 8–15 sor pszeudokódot vagy C#-szerű vázat a minta lényegéről.' },
      { step: 'E', title: '1 mondat működés', text: 'Zárd azzal, hogy futás közben mi történik: pl. „a `Composite` végighívja a gyerekek `Operation()` metódusát”.' },
    ]},

    { type: 'h', text: 'Minta-katalógus (cél + szerepek)' },
    { type: 'list', items: [
      { text: 'Composite: Rész-egész fastruktúra, egyszerű és összetett elem EGYSÉGES kezelése. Szerepek: Component, Leaf, Composite.', why: 'A `Composite` tipikusan gyereklistát tárol, és a műveleteket rekurzívan továbbadja. Klasszikus példa: fájlrendszer, rajzolóprogram csoportjai.' },
      { text: 'Proxy: Helyettesítő, ami SZABÁLYOZZA a hozzáférést (lazy load, jogosultság). Szerepek: Subject, RealSubject, Proxy.', why: 'A proxy és a valódi objektum azonos interfészt mutat. Ettől tud a kliens észrevétlenül a proxyval dolgozni.' },
      { text: 'Adapter (object): Inkompatibilis interfészt a kliens által VÁRT interfészre konvertál. Szerepek: Target, Adapter, Adaptee.', why: 'Object adapternél az adapter tartalmazza az `Adaptee` példányt, és a kliensnek megfelelő metódusban delegál neki.' },
      { text: 'Observer: Objektumok értesítik egymást állapotváltozásról, LAZÁN csatolva. Szerepek: Subject (Attach/Notify), Observer (Update).', why: 'A Subject csak az absztrakt Observer interfészt ismeri, ezért tetszőleges számú nézetet lehet rákötni.' },
      { text: 'Strategy: Algoritmusok KICSERÉLHETŐVÉ tétele egységbe zárva. Szerepek: Context, Strategy, ConcreteStrategy.', why: 'A Context ugyanazt az interfészt hívja, de a mögötte lévő algoritmus cserélhető futásidőben.' },
      { text: 'Factory Method: Példányosítást a LESZÁRMAZOTTRA bízza. Szerepek: Creator, ConcreteCreator, Product.', why: 'A Creator nem `new ConcreteProduct()`-ot ír fixen, hanem egy felülírható gyármetódust használ.' },
      { text: 'Abstract Factory: TERMÉKCSALÁDOK létrehozása konkrét típus ismerete nélkül. Szerepek: AbstractFactory, ConcreteFactory, AbstractProduct.', why: 'A kliens ugyanazzal a kóddal dolgozhat, miközben a teljes objektumcsalád cserélődik a gyárral együtt.' },
      { text: 'Singleton: Egyetlen példány + globális elérés. Privát konstruktor + statikus `Instance`.', why: 'Vizsgán ezt általában röviden elég leírni, de érdemes megjegyezni: túlhasználva rejtett globális állapotot okozhat.' },
      { text: 'Command: Kérés OBJEKTUMKÉNT (sorba állítás, naplózás, undo). Szerepek: Command(Execute/Undo), ConcreteCommand, Invoker, Receiver.', why: 'A `Receiver` végzi a valódi munkát, a `Command` csak becsomagolja, hogyan kell meghívni.' },
      { text: 'Memento: Belső állapot mentése/visszaállítása egységbezárás SÉRTÉSE NÉLKÜL. Szerepek: Originator, Memento, Caretaker.', why: 'Gyakran `Command` mellé kerül, amikor nemcsak a műveletet, hanem a korábbi állapotot is meg kell őrizni.' },
      { text: 'Template Method: Algoritmusváz az ősben, lépések a leszármazottban. Szerepek: AbstractClass, ConcreteClass.', why: 'A metódussorrend fix marad, így a variálhatóság korlátozott, de az algoritmus szerkezete egységes.' },
      { text: 'Dependency Injection: a függőségeit az osztály NEM maga példányosítja, hanem kívülről kapja. Eredmény: laza csatolás, cserélhetőség, tesztelhetőség.', why: 'A legkönnyebb felismerési jel: a konstruktor interfészt vár, és a konkrét implementációt valaki kívül adja át.' },
      { text: 'Command Processor: a Command minta kiterjesztése. A Processor központilag végrehajtja a parancsokat és stacken tárolja őket az `Undo`-hoz.', why: 'Ha a feladat explicit visszavonó gépezetet kér, ne állj meg a sima Commandnál; írd le a history stacket is.' },
    ]},

    { type: 'h', text: 'Kódmagyarázatos mintavázlatok' },
    {
      type: 'code',
      lang: 'csharp',
      title: 'Composite – pszeudokód',
      lead: 'Itt azt kell látnod, hogy a `Composite` ugyanazt az interfészt valósítja meg, mint a `Leaf`, ezért a kliens egységesen tud velük dolgozni.',
      text:
`interface Component { void Operation(); }

class Leaf : Component {
    public void Operation() { /* tényleges munka */ }
}

class Composite : Component {
    List<Component> children = new List<Component>();
    public void Add(Component c) { children.Add(c); }
    public void Operation() {
        foreach (var c in children) c.Operation();
    }
}`,
      explain: [
        'A `Component` a közös belépési pont: a kliens csak ezt az interfészt kell ismerje.',
        'A `Leaf` a végpont, nála történik a valódi munka.',
        'A `Composite` is `Component`, tehát egy csoport ugyanúgy kezelhető, mint egy levél.',
        'A kulcsmomentum a `children` lista és a `foreach`, mert ebből látszik a rész-egész rekurzió.'
      ],
      tip: 'Vizsgán elég ennyi: közös interfész + gyereklista + delegálás a gyerekeknek.'
    },
    {
      type: 'code',
      lang: 'csharp',
      title: 'Proxy – pszeudokód',
      lead: 'A proxy ereje az, hogy kifelé ugyanúgy néz ki, mint a valódi objektum, de belül eldöntheti, mikor engedi tovább a kérést.',
      text:
`interface ISubject { void Request(); }

class RealSubject : ISubject {
    public void Request() { /* drága művelet */ }
}

class Proxy : ISubject {
    private RealSubject real;

    public void Request() {
        if (real == null) real = new RealSubject();
        real.Request();
    }
}`,
      explain: [
        'Az `ISubject` biztosítja, hogy a kliensnek mindegy legyen: proxyval vagy a valódi objektummal beszél.',
        'A `RealSubject` csak a tényleges műveletet tudja.',
        'A `Proxy` tárol egy hivatkozást a valódi objektumra, és csak igény esetén hozza létre (`lazy load`).',
        'Ugyanitt lehetne jogosultságot ellenőrizni, naplózni vagy távoli hívást elrejteni.'
      ],
      tip: 'Ha a feladatban az szerepel, hogy „még ne töltsük be”, „védjük le”, „helyettesítsük”, akkor jó eséllyel Proxy.'
    },
    {
      type: 'code',
      lang: 'csharp',
      title: 'Adapter (object adapter) – pszeudokód',
      lead: 'Az adapter nem plusz logikát ad, hanem átfordítja a kliens által elvárt hívást a régi osztály nyelvére.',
      text:
`interface ITarget { void Request(); }

class Adaptee {
    public void SpecificRequest() { /* régi interfész */ }
}

class Adapter : ITarget {
    private Adaptee adaptee = new Adaptee();

    public void Request() {
        adaptee.SpecificRequest();
    }
}`,
      explain: [
        'A kliens az `ITarget`-ot várja, ezért az adapter ezt valósítja meg.',
        'A régi osztály (`Adaptee`) nem kompatibilis, de a meglévő működését meg akarjuk tartani.',
        'A `Request()` belül meghívja az `Adaptee` saját metódusát, vagyis a két interfész között hidat képez.',
        'Object adapterről beszélünk, mert az adapter tartalmazza az `Adaptee` példányt.'
      ],
      tip: 'Vizsgán írd le azt a mondatot, hogy „a kliens által várt interfészre konvertálja a meglévő osztály felületét”.'
    },
    {
      type: 'code',
      lang: 'csharp',
      title: 'Command Processor – pszeudokód (undo)',
      lead: 'Itt az `undo` miatt fontos, hogy a művelet ne csak lefuthasson, hanem vissza is vonható legyen.',
      text:
`interface ICommand {
    void Execute();
    void Undo();
}

class CommandProcessor {
    private Stack<ICommand> history = new Stack<ICommand>();

    public void Do(ICommand c) {
        c.Execute();
        history.Push(c);
    }

    public void Undo() {
        if (history.Count > 0)
            history.Pop().Undo();
    }
}`,
      explain: [
        'A `Command` interfész két műveletet mutat: végrehajtás és visszavonás.',
        'A `CommandProcessor` nem tudja, milyen konkrét műveletet hajt végre, csak a közös interfészt használja.',
        'A `history` stack az előzmények miatt kell: ebből tudjuk visszafelé bontani a műveleteket.',
        'A `Pop().Undo()` sor a minta esszenciája, ezt érdemes külön kiemelni szóban is.'
      ],
      tip: 'Ha a tanár `undo/redo`-t kér, írd le külön a history stacket is, ne csak a sima `Command` interfészt.'
    },
    {
      type: 'code',
      lang: 'csharp',
      title: 'Dependency Injection – pszeudokód (constructor injection)',
      lead: 'A kódrészletből annak kell látszania, hogy az osztály nem függ egy konkrét implementációtól, hanem egy absztrakciót kap kívülről.',
      text:
`interface ILogger { void Log(string msg); }

class FileLogger : ILogger {
    public void Log(string m) { /* fájlba ír */ }
}

class OrderService {
    private readonly ILogger logger;

    public OrderService(ILogger logger) {
        this.logger = logger;
    }

    public void Place() {
        logger.Log("Megrendelés rögzítve");
    }
}

ILogger log = new FileLogger();
var service = new OrderService(log);`,
      explain: [
        'Az `OrderService` nem `new FileLogger()`-t ír, hanem `ILogger`-t kap a konstruktorban.',
        'Ez azért jó, mert később más logger vagy tesztben mock logger is átadható.',
        'A legfontosabb vizsgamondat: a függőség kívülről érkezik, nem az osztály hozza létre magának.',
        'Az utolsó két sor mutatja meg a composition rootot, vagyis hol történik az összedrótozás.'
      ],
      tip: 'Ha a feladat a tesztelhetőséget és cserélhetőséget hangsúlyozza, mindenképp emeld ki az interfész-alapú konstruktorparamétert.'
    },

    { type: 'note', text: 'IMSc minták: (1) `Command Processor` / `undo`: `Command` + `Execute()` / `Undo()` + history stack. (2) korszakos épületgenerálás: `Abstract Factory`, mert ugyanazokból a szerepkörökből több, egymáshoz illő objektumcsalád készül.' },
  ],
  exercises: [
    { id: 'f4q1', type: 'mc', points: 2, prompt: 'Melyik minta célja "rész-egész viszonyban álló objektumok fastruktúrába rendezése, hogy a kliens egységesen kezelje az egyszerű és összetett elemeket"?',
      options: ['Strategy', 'Composite', 'Proxy', 'Observer'], answer: 1,
      explain: 'Composite. Szerepek: Component (közös interfész), Leaf (levél), Composite (gyermekeket tartalmaz, delegálja a műveletet).' },
    { id: 'f4q2', type: 'mc', points: 2, prompt: 'Melyik minta "egy osztály interfészét a kliens által várt interfészre konvertálja, lehetővé téve inkompatibilis osztályok együttműködését"?',
      options: ['Bridge', 'Facade', 'Adapter', 'Strategy'], answer: 2,
      explain: 'Adapter (wrapper). Object adapter változatban az Adapter tartalmazza az Adapteet és delegál neki.' },
    { id: 'f4q3', type: 'short', points: 1, prompt: 'A Proxy mintában hogy hívják az "igazi" objektumot, amit a proxy helyettesít?',
      accept: ['realsubject', 'real subject', 'subject'], canonical: 'RealSubject',
      explain: 'Subject = közös interfész; RealSubject = igazi objektum; Proxy = helyettesítő, ami a RealSubjectre hivatkozik.' },
    { id: 'f4q4', type: 'mc', points: 2, prompt: 'Egy különböző korszakokban (ókor/középkor/újkor) játszódó játék épületeit ugyanazokból az elemekből (ajtó, ablak, fal), de korszakonként más típusból kell generálni. Melyik minta a legjobb?',
      options: ['Singleton', 'Abstract Factory', 'Adapter', 'Memento'], answer: 1,
      explain: 'Abstract Factory: termékcsaládok (korszakonkénti elemkészlet) létrehozása konkrét típus ismerete nélkül; korszakonként egy ConcreteFactory.' },
    { id: 'f4q5', type: 'short', points: 1, prompt: 'Az "undo" (visszavonás) megvalósításához melyik minta tárolja egy stacken a végrehajtott parancsokat (Execute/Undo)?',
      accept: ['command', 'command pattern', 'commandprocessor', 'parancs'], canonical: 'Command',
      explain: 'Command: a kérés objektum (Execute + Undo); az Invoker/Processor stacken tárolja, undo = pop + Undo(). (Állapotmentéshez: Memento.)' },
    { id: 'f4rec1', type: 'mc', points: 2, prompt: 'FELISMERÉS: "Egy rajzolóprogram külön alakzatokból és csoportokból építkezik. Egy csoport tartalmazhat alakzatokat és további csoportokat is. A rajzolást (Draw) ugyanúgy kell tudni hívni egy elemre, mint egy egész csoportra." Melyik mintát alkalmaznod?',
      options: ['Strategy', 'Composite', 'Adapter', 'Singleton'], answer: 1,
      explain: 'Rész-egész fástruktúra + egységes kezelés (elem és csoport ugyanúgy Draw-olható) → Composite. A Composite.Draw() végighívja a gyermekek Draw()-ját.' },
    { id: 'f4rec2', type: 'mc', points: 2, prompt: 'FELISMERÉS: "Egy szövegszerkesztő nagy méretű képeket tartalmaz, de betöltéskor nem akarjuk mindet azonnal memóriába olvasni – csak amikor ténylegesen láthatóvá válik." Melyik minta?',
      options: ['Singleton', 'Observer', 'Proxy', 'Composite'], answer: 2,
      explain: 'Hozzáférés szabályozása + lazy betöltés (a kép helyett egy helyettesítő, ami csak igény esetén tölt) → Proxy (virtual proxy).' },
    { id: 'f4rec4', type: 'mc', points: 2, prompt: 'FELISMERÉS: "Egy rajzolóprogramban minden szerkesztő művelet (rajzolás, törlés, mozgatás) visszavonható és újra végrehajtható legyen (undo/redo)." Melyik mintát alkalmaznád?',
      options: ['Command Processor (Command + stack)', 'Adapter', 'Singleton', 'Template Method'], answer: 0,
      explain: 'Minden műveletet ICommand-ként (Execute/Undo) zársz be, és egy CommandProcessor egy stacken tárolja a végrehajtott parancsokat → undo = pop + Undo().' },
    { id: 'f4rec5', type: 'mc', points: 2, prompt: 'FELISMERÉS: "Egy OrderService osztálynak naplóznia kell. Nem akarjuk, hogy maga példányosítsa a konkrét logger osztályt – legyen cserélhető és tesztelhető (mockolható)." Melyik elv/minta?',
      options: ['Singleton', 'Dependency Injection', 'Proxy', 'Composite'], answer: 1,
      explain: 'A függőséget (ILogger) kívülről, konstruktor-paraméterben, interfész típusként adjuk át → Dependency Injection. Így laza a csatolás és tesztben mock logger adható.' },
    { id: 'f4rec3', type: 'mc', points: 2, prompt: 'FELISMERÉS: "Több nézet (táblázat, diagram) jeleníti meg ugyanazt az adatot, és mindegyiknek automatikusan frissülnie kell, ha az adat változik – de az adatmodell ne függjön a konkrét nézetektől." Melyik minta?',
      options: ['Observer', 'Adapter', 'Factory Method', 'Memento'], answer: 0,
      explain: 'Értesítés állapotváltozásról + laza csatolás (a Subject nem ismeri a konkrét Observereket) → Observer. Ez a Document-View / MVC alapja.' },
    { id: 'f4code', type: 'code', points: 4, prompt: 'Vázold fel C#-ban a Composite minta lényegét: egy közös Component interfész egy Operation() metódussal, egy Leaf, és egy Composite, ami gyermekeket tartalmaz és továbbhívja rajtuk az Operation()-t.',
      checks: [
        { label: 'Component interfész/absztrakt', test: /interface\s+\w+|abstract\s+class\s+\w+/i },
        { label: 'Operation metódus', test: /Operation\s*\(/i },
        { label: 'Leaf osztály', test: /class\s+Leaf/i },
        { label: 'Composite osztály', test: /class\s+Composite/i },
        { label: 'Gyermekek gyűjteménye (List)', test: /List<\w+>/i },
        { label: 'Iterálás + delegálás (foreach + Operation)', test: /foreach[\s\S]*Operation\s*\(/i },
      ],
      solution:
`interface Component { void Operation(); }

class Leaf : Component {
    public void Operation() { Console.WriteLine("Leaf"); }
}

class Composite : Component {
    private List<Component> children = new List<Component>();
    public void Add(Component c) { children.Add(c); }
    public void Operation() {
        foreach (var c in children)
            c.Operation();
    }
}` },
  ],
}
