export default {
  id: 'f1',
  title: 'F1 – Nyelvi eszközök',
  short: 'Event + delegate',
  points: 15,
  intro: 'Saját event + delegate osztály. A beépített EventHandler/Func/Action TILOS! Egy belső számot tárol property-n keresztül, egy művelet módosítja, és feltétel teljesülésekor eseményt süt el paraméterrel.',
  study: [
    { type: 'note', text: 'A feladat MINDIG ugyanaz a váz: Aggregate(IsOdd), Kitten(Stroke/Feed→Purr), Craft(Velocity/Iterate→ObjectDetected), SpeedLimiter, Calculator(Square). Csak a nevek változnak. Ezt a sablont magold be fejből!' },
    { type: 'h', text: 'Kész sablon (cseréld a neveket)' },
    { type: 'code', lang: 'csharp', text:
`// 1) SAJÁT delegate – a paraméter típusa az, amit az esemény átad
public delegate void IsOddHandler(int count);

public class Aggregate
{
    private int sum = 0;
    private int callCount = 0;

    // property: csak BEÁLLÍTHATÓ (set), lekérdezni nem lehet + kivétel 6000 felett
    public int Sum
    {
        set
        {
            if (value > 6000) throw new ArgumentException("Túl nagy érték!");
            sum = value;
        }
    }

    // SAJÁT esemény a saját delegate típussal
    public event IsOddHandler IsOdd;

    public void IncludeValue(int x)
    {
        sum += x;
        callCount++;
        if (sum % 2 != 0)              // feltétel: páratlan lett
            IsOdd?.Invoke(callCount);  // esemény elsütése + paraméter
    }
}

class Program
{
    static void Main()
    {
        Aggregate a = new Aggregate();
        a.IsOdd += OnIsOdd;            // feliratkozás
        a.IncludeValue(3);
        a.IncludeValue(2);
    }
    static void OnIsOdd(int count) => Console.WriteLine(count); // eseménykezelő
}` },
    { type: 'h', text: 'Pontszerző checklist' },
    { type: 'list', items: [
      'Saját delegate típus deklarálva (public delegate void ...).',
      'event kulcsszó az esemény mezőnél.',
      'Property set ágában a feltétel + throw kivétel.',
      'Esemény elsütése null-ellenőrzéssel: esemeny?.Invoke(param).',
      'Példaprogram: példányosítás, feliratkozás +=, eseménykezelő metódus.',
      'NEM használ EventHandler/Func/Action-t!',
    ]},
  ],
  exercises: [
    { id: 'f1q1', type: 'mc', points: 2, prompt: 'Miért TILOS a beépített EventHandler/Func/Action ennél a feladatnál?',
      options: [
        'Mert lassabbak futásidőben.',
        'Mert a feladat kifejezetten saját delegate definiálását kéri (ezt értékelik).',
        'Mert nem fordulnak le C#-ban.',
        'Mert nem lehet velük eseményt csinálni.',
      ], answer: 1,
      explain: 'A feladat célja a delegate/event saját kézzel írása; a beépítettek használata nem ér pontot.' },
    { id: 'f1q2', type: 'short', points: 1, prompt: 'Milyen kulcsszóval deklarálod az eseményt az osztályban (a delegate típus előtt)?',
      accept: ['event'], canonical: 'event',
      explain: 'public event MyDelegate MyEvent; – az event kulcsszó védi az eseményt a kívülről történő elsütéstől.' },
    { id: 'f1q3', type: 'short', points: 1, prompt: 'Hogyan sütöd el biztonságosan (null-ellenőrzéssel, egy sorban) az IsOdd eseményt count paraméterrel?',
      accept: ['isodd?.invoke(count)', 'isodd?.invoke(count);'], canonical: 'IsOdd?.Invoke(count);',
      explain: 'A ?. null-feltételes operátor: csak akkor hív, ha van feliratkozó. Enélkül NullReferenceException, ha nincs feliratkozó.' },
    { id: 'f1q4', type: 'code', points: 5, prompt: 'Írj egy Kitten osztályt: Stroke() +3, Feed() +4 boldogság (Count property, csak lekérdezhető). Ha Stroke után a Count > 12, süsd el a saját Purr eseményt az aktuális Count-tal. A Main hozzon létre példányt, iratkozzon fel, és írja ki a paramétert. NE használj EventHandler/Func/Action-t!',
      checks: [
        { label: 'Saját delegate típus (delegate void ...)', test: /delegate\s+void\s+\w+\s*\(/i },
        { label: 'event kulcsszó az eseménynél', test: /event\s+\w+\s+\w+/i },
        { label: 'Count property (get)', test: /Count\s*(\{[^}]*get|=>)/i },
        { label: 'Stroke művelet', test: /Stroke\s*\(/i },
        { label: 'Feed művelet', test: /Feed\s*\(/i },
        { label: 'Esemény elsütése Invoke-kal', test: /\?\.\s*Invoke\s*\(|\.Invoke\s*\(/i },
        { label: 'Feliratkozás += a Main-ben', test: /\+=/ },
        { label: 'Nincs tiltott EventHandler/Func/Action', test: (s) => !/\b(EventHandler|Func<|Action<|Action\b)/.test(s) },
      ],
      solution:
`public delegate void PurrHandler(int happiness);

public class Kitten
{
    private int count = 0;
    public int Count { get { return count; } }

    public event PurrHandler Purr;

    public void Stroke()
    {
        count += 3;
        if (count > 12)
            Purr?.Invoke(count);
    }

    public void Feed()
    {
        count += 4;
    }
}

class Program
{
    static void Main()
    {
        Kitten k = new Kitten();
        k.Purr += OnPurr;
        k.Feed();
        k.Stroke();
        k.Stroke();
        k.Stroke();   // itt lépi át a 12-t
    }
    static void OnPurr(int happiness) => Console.WriteLine(happiness);
}` },
  ],
}
