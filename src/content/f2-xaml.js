export default {
  id: 'f2',
  title: 'F2 – WinUI / XAML',
  short: 'Grid / StackPanel / RelativePanel + MVVM',
  points: 20,
  intro: 'Három alfeladat: (a) XAML felület 10p, (b) code-behind adatkötéssel MVVM NÉLKÜL 6p, (c) MVVM-re átírás 4p. A leggyakoribb a Grid 2x2, DE tudni kell StackPanelt és RelativePanelt is – az előadás ugyanazt a UI-t mindhárommal bemutatja.',
  study: [
    { type: 'warn', text: 'TANULD MEG FEJBŐL a hivatalos rövidítéseket – a vizsgán NEM hirdetik ki, de használhatók (időt spórolsz): RowDefinitions=RDs, RowDefinition=RD, ColumnDefinitions=CDs, ColumnDefinition=CD, VerticalAlignment=VA, HorizontalAlignment=HA. CSAK ezeket szabad rövidíteni! XAML névterekkel nem kell foglalkozni.' },
    { type: 'h', text: 'Hivatalos rövidítések (csak ezek!)' },
    { type: 'list', items: [
      'RowDefinitions → RDs',
      'RowDefinition → RD',
      'ColumnDefinitions → CDs',
      'ColumnDefinition → CD',
      'VerticalAlignment → VA',
      'HorizontalAlignment → HA',
    ]},
    { type: 'h', text: 'Méretezés szótár (ezt jegyezd meg!)' },
    { type: 'list', items: [
      '"fix N pixel" → Width="N" / Height="N"',
      '"akkora, mint a tartalom (gomb/címke kéri)" → Auto',
      '"töltse ki a maradékot / nyúljon" → * és HorizontalAlignment/VerticalAlignment="Stretch"',
      '"körül N pixel szabad hely" → Margin="N" (vagy Margin="bal,fel,jobb,le")',
      'igazítás: HorizontalAlignment / VerticalAlignment = Left/Right/Center/Stretch',
    ]},
    { type: 'h', text: '(a) XAML – Grid sablon' },
    { type: 'code', lang: 'xml', text:
`<Grid>
    <Grid.ColumnDefinitions>
        <ColumnDefinition Width="150"/>   <!-- fix szélesség -->
        <ColumnDefinition Width="Auto"/>  <!-- tartalom mérete (pl. gomb) -->
    </Grid.ColumnDefinitions>
    <Grid.RowDefinitions>
        <RowDefinition Height="*"/>       <!-- maradék hely / nyúljon -->
        <RowDefinition Height="Auto"/>    <!-- tartalom magassága -->
    </Grid.RowDefinitions>

    <TextBox Grid.Row="0" Grid.Column="0" Width="80"
             HorizontalAlignment="Center" VerticalAlignment="Stretch"
             Text="{Binding Description, Mode=TwoWay}"/>
    <Button Grid.Row="0" Grid.Column="1" Content="Reset"
            HorizontalAlignment="Left" VerticalAlignment="Center"
            Click="ResetButton_Click"/>
    <CheckBox Grid.Row="1" Grid.Column="0" Content="Watched"
              Width="90" HorizontalAlignment="Right" Margin="0,5,0,5"
              IsChecked="{Binding Watched, Mode=TwoWay}"/>
</Grid>` },
    { type: 'note', text: 'Grid finomhangolás: több cella átfogása Grid.RowSpan="2" / Grid.ColumnSpan="2". Rövid alak (üj WinUI): <Grid RowDefinitions="Auto,*" ColumnDefinitions="150,*"> egy sorban! Közös térköz: a Griden RowSpacing / ColumnSpacing.' },
    { type: 'h', text: '(a/alt) StackPanel – lineric (egymás alatt/mellett) elrendezés' },
    { type: 'code', lang: 'xml', text:
`<!-- Függőleges lista (alapértelmezett): elemek EGYMÁS ALATT -->
<StackPanel Orientation="Vertical" Spacing="8" Padding="10">
    <TextBox Header="Név" PlaceholderText="írd be..."/>
    <TextBox Header="Email"/>
    <Button Content="Mentés" HorizontalAlignment="Stretch"/>
</StackPanel>

<!-- Vízszintes sor: elemek EGYMÁS MELLETT (pl. gomb + szövegdoboz) -->
<StackPanel Orientation="Horizontal" Spacing="5"
            HorizontalAlignment="Center" VerticalAlignment="Center">
    <TextBox Width="120"/>
    <Button Content="+"/>
</StackPanel>` },
    { type: 'note', text: 'StackPanel: egyszerű, lineáris (1D) elrendezés. Orientation="Vertical" (alap) vagy "Horizontal". Spacing = elemek közötti térköz. Akkor jó, ha az elemek egyszerűen egymás után következnek; ha rács/többirányú, inkább Grid.' },
    { type: 'h', text: '(a/alt) RelativePanel – elemek egymáshoz/panelhez viszonyítva' },
    { type: 'code', lang: 'xml', text:
`<RelativePanel>
    <Image x:Name="img" Width="100"/>
    <!-- a képtől JOBBRA, a kép tetejéhez igazítva -->
    <TextBlock x:Name="title" Text="Cím"
               RelativePanel.RightOf="img"
               RelativePanel.AlignTopWith="img"/>
    <!-- a cím ALATT, szintén a képtől jobbra -->
    <TextBlock x:Name="authors" Text="Szerző"
               RelativePanel.RightOf="img"
               RelativePanel.Below="title"/>
    <!-- a panel ALJÁHOZ igazítva -->
    <Button Content="Download"
            RelativePanel.RightOf="img"
            RelativePanel.AlignBottomWithPanel="True"/>
</RelativePanel>` },
    { type: 'note', text: 'RelativePanel: az elemek helyét EGYMÁSHOZ és a PANELHEZ viszonyítva adod meg – kevesebb egymásba ágyazott panel kell, ha nem lineáris a layout.' },
    { type: 'h', text: 'RelativePanel csatolt tulajdonságok (ezeket ismerd)' },
    { type: 'list', items: [
      { text: 'Elemhez viszonyítás: RelativePanel.RightOf / LeftOf / Above / Below = "másikElemNeve".',
        why: 'Ezek a megadott másik elemhez képest helyezik el (attól jobbra/balra/fölé/alá). Az elemekre x:Name kell, hogy hivatkozni tudj rájuk.' },
      { text: 'Igazítás elemhez: RelativePanel.AlignTopWith / AlignBottomWith / AlignLeftWith / AlignRightWith = "elem".',
        why: 'Két elem azonos szélét hozza egy vonalba (pl. AlignTopWith="img" → a felső élük egy magasságban legyen).' },
      { text: 'Igazítás panelhez: RelativePanel.AlignTopWithPanel / AlignBottomWithPanel / AlignLeftWithPanel / AlignRightWithPanel = "True".',
        why: 'Magához a panel széléhez tapasztja az elemet (pl. AlignBottomWithPanel="True" → a panel aljára).' },
      { text: 'Középre: RelativePanel.AlignHorizontalCenterWithPanel / AlignVerticalCenterWithPanel = "True".',
        why: 'A panel vízszintes/függőleges közepére igazít – így tehetsz egy elemet pontosan középre.' },
    ]},
    { type: 'h', text: 'Gyakori vezérlők és attribútumok (XAML feladatokhoz)' },
    { type: 'list', items: [
      { text: 'TextBox: szövegbevitel. Header="..." (felirat felette), PlaceholderText="...", Text="{Binding ...}".',
        why: 'A Header a mező fölé írt címke (a labor SuperCalculatorban is így van). PlaceholderText a halány segédszöveg.' },
      { text: 'Button: Content="Felirat", Click="Kezelő" (MVVM nélkül) vagy Command="{Binding XCommand}" (MVVM).',
        why: 'A gomb tartalma lehet szöveg vagy egy belső panel (pl. ikon + szöveg StackPanelben).' },
      { text: 'CheckBox / ToggleSwitch: IsChecked="{Binding Watched, Mode=TwoWay}".',
        why: 'A jelölőnégyzet állapotát kétirányú kötéssel olvasod/írod a modellbe.' },
      { text: 'TextBlock: csak megjelenítés (nem szerkeszthető). Text="...".',
        why: 'Címkékhez, kimenethez. NEM összetéveszteni a TextBox-szal (az szerkeszthető input).' },
      { text: 'ListBox / ListView / ItemsView: listák megjelenítése, ItemTemplate + DataTemplate-tel.',
        why: 'Több elem (pl. eredmények, könyvek) listázására; az ItemTemplate határozza meg, hogy egy elem hogyan nézzen ki.' },
      { text: 'Közös elhelyezési attribútumok: Width/Height, Margin (külső), Padding (belső), HorizontalAlignment/VerticalAlignment.',
        why: 'Ezek minden vezérlőre hatnak paneltől függetlenül. Margin="bal,fel,jobb,le" (vagy egyetlen szám mind a 4 oldalra).' },
    ]},
    { type: 'h', text: 'Melyik panelt mikor? (döntési segéd)' },
    { type: 'list', items: [
      { text: 'Rács / több sor és oszlop, cellák, fix+arányos méretek → Grid.',
        why: 'A vizsgafeladatok többsége "két oszlop, két sor" típusú → Grid a természetes választás (RowDefinitions/ColumnDefinitions + Grid.Row/Grid.Column).' },
      { text: 'Egyszerű lista egymás alatt vagy mellett → StackPanel.',
        why: 'Ha az elemek csak egy irányban (1D) követik egymást, a StackPanel rövidebb és egyszerűbb, mint a Grid.' },
      { text: 'Nem-lineáris, elemek egymáshoz viszonyítva → RelativePanel.',
        why: 'Ha "X a Y-tól jobbra, Z a panel alján" típusú a leírás, a RelativePanel kevesebb egymásba ágyazott panellel old.' },
    ]},
    { type: 'h', text: '(b) Code-behind – adatkötés, MVVM NÉLKÜL' },
    { type: 'code', lang: 'csharp', text:
`public class Movie : INotifyPropertyChanged
{
    private string description = "";
    private bool watched;

    public string Description {
        get => description;
        set { description = value; OnPropertyChanged(); }
    }
    public bool Watched {
        get => watched;
        set { watched = value; OnPropertyChanged(); }
    }

    public event PropertyChangedEventHandler PropertyChanged;
    protected void OnPropertyChanged([CallerMemberName] string name = null)
        => PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(name));
}

public sealed partial class MainWindow : Window
{
    private Movie movie = new Movie();
    public Movie Movie => movie;   // a XAML ezen keresztül köt

    public MainWindow()
    {
        this.InitializeComponent();
        RootGrid.DataContext = this;   // a felület az ablakhoz köt
    }

    private void ResetButton_Click(object sender, RoutedEventArgs e)
    {
        Movie.Watched = false;         // a MODEL property-jét állítjuk, NEM a vezérlőt
    }
}` },
    { type: 'note', text: 'Lényeg amit kérnek: a TextBox/CheckBox a MODEL property-jéhez kötődik ({Binding ...}), NEM nyúlsz közvetlenül a vezérlő .Text / .IsChecked tulajdonságához. Ha MVVM Toolkit-et használsz: [ObservableProperty] private Movie movie = new Movie(); automatikusan generálja a Movie property-t és az INotifyPropertyChanged-et.' },
    { type: 'h', text: '(c) MVVM-re átírás – lépésről lépésre kóddal' },
    { type: 'note', text: 'A vizsga ezt kéri: külön ViewModel, gomb Command-ként működjön, a code-behind szinte üres legyen, és a XAML-ben jelöld meg #1 / #2 helyeken a változtatásokat.' },
    { type: 'h', text: '1) ViewModel (MovieViewModel.cs)' },
    { type: 'code', lang: 'csharp', text:
`public class MovieViewModel : INotifyPropertyChanged
{
    private Movie movie = new Movie();

    public string Description {
        get => movie.Description;
        set { movie.Description = value; OnPropertyChanged(); }
    }
    public bool Watched {
        get => movie.Watched;
        set { movie.Watched = value; OnPropertyChanged(); }
    }

    // A Reset gombhoz tartozó parancs
    public ICommand ResetCommand { get; }

    public MovieViewModel()
    {
        ResetCommand = new RelayCommand(() => Watched = false);
    }

    public event PropertyChangedEventHandler PropertyChanged;
    protected void OnPropertyChanged([CallerMemberName] string name = null)
        => PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(name));
}` },
    { type: 'note', text: 'A ViewModel nem a View-ra (vezérlőkre) hivatkozik, hanem a Modellt csomagolja be, és a parancsokat is ő tartalmazza. MVVM Toolkit-kel: [ObservableProperty], [RelayCommand] generálja ezeket.' },
    { type: 'h', text: '2) XAML módosítások (#1, #2 helyek)' },
    { type: 'code', lang: 'xml', text:
`<Grid x:Name="RootGrid">
    <Grid.ColumnDefinitions> ... </Grid.ColumnDefinitions>
    <Grid.RowDefinitions> ... </Grid.RowDefinitions>

    <!-- #1: DataContext beállítása a ViewModel-re -->
    <Grid.DataContext>
        <local:MovieViewModel />
    </Grid.DataContext>

    <!-- TextBox a Description-hoz kötve (a Text most a ViewModel property-je) -->
    <TextBox Grid.Row="0" Grid.Column="0"
             Text="{Binding Description, Mode=TwoWay}" ... />

    <!-- #2: gomb Command-ra kötve, Click eltávolítva -->
    <Button Grid.Row="0" Grid.Column="1" Content="Reset"
            Command="{Binding ResetCommand}" ... />

    <CheckBox Grid.Row="1" Grid.Column="0" Content="Watched"
              IsChecked="{Binding Watched, Mode=TwoWay}" ... />
</Grid>` },
    { type: 'note', text: 'XAML-ben a Binding forrása most a MovieViewModel, nem pedig az ablak. A gombnál Click="..." helyett Command="{Binding ResetCommand}" szerepel.' },
    { type: 'h', text: '3) Code-behind (MainWindow.xaml.cs) – szinte üres' },
    { type: 'code', lang: 'csharp', text:
`public sealed partial class MainWindow : Window
{
    public MainWindow()
    {
        this.InitializeComponent();
        // Nincs szükség DataContext = ... -ra, ha a XAML-ben #1-ben beállítottuk.
        // A gomb kezelője is eltűnt, mert a Command a ViewModelben van.
    }
}` },
    { type: 'note', text: 'Ha a XAML-ben <Grid.DataContext><local:MovieViewModel/></Grid.DataContext> meg van adva, a code-behind tényleg csak InitializeComponent()-ből áll. Ha inkább kódból adnád át: DataContext = new MovieViewModel(); a konstruktorban.' },
    { type: 'h', text: 'MVVM Toolkit rövid változat (opcionális, de hasznos)' },
    { type: 'code', lang: 'csharp', text:
`public partial class MovieViewModel : ObservableObject
{
    [ObservableProperty]
    private string description;

    [ObservableProperty]
    private bool watched;

    [RelayCommand]
    private void Reset() => Watched = false;   // ResetCommand generálódik
}` },
    { type: 'note', text: 'A CommunityToolkit.Mvvm csomag [ObservableProperty] és [RelayCommand] attribútumai automatikusan generálják a property-ket, PropertyChanged eseményt és a parancsot. A vizsgán nem kötelező, de rövidít sokat.' },
    { type: 'h', text: 'Összefoglaló: code-behind vs MVVM' },
    { type: 'list', items: [
      { text: 'Code-behind (MVVM nélkül): az ablak tartalmazza a Movie-t, a gomb Click eseménye közvetlenül a Movie.Watched-et állítja.', why: 'Gyorsabb megoldás, de a UI logika és az üzleti logika összeér.' },
      { text: 'MVVM: külön ViewModel, a gomb Command, a code-behind csak inicializál.', why: 'Jobban tesztelhető és karbantartható; a vizsga ezt a verziót kéri a (c) részben.' },
      { text: 'Közös mindkettőben: a vezérlők a Modell/ViewModel property-jeihez kötődnek Bindinggal, nem nyúlunk közvetlenül a vezérlőkhöz.', why: 'Ez a vizsgán mindig elvárt, függetlenül attól, hogy van-e MVVM.' },
    ]},
  ],
  exercises: [
    { id: 'f2q1', type: 'short', points: 1, prompt: 'Egy oszlop "töltse ki a teljes maradék helyet". Milyen Width értéket adsz a ColumnDefinition-nek?',
      accept: ['*', 'width=*', 'width="*"'], canonical: '*',
      explain: 'A * (csillag) a maradék hely arányos kitöltése. Több csillagos sáv arányosan osztozik.' },
    { id: 'f2q2', type: 'short', points: 1, prompt: 'Egy oszlop "pontosan akkora legyen, mint a benne lévő gomb tartalma". Milyen Width érték?',
      accept: ['auto', 'width=auto', 'width="auto"'], canonical: 'Auto',
      explain: 'Az Auto a tartalom méretéhez igazodik (content-sized).' },
    { id: 'f2qabbr', type: 'short', points: 1, prompt: 'Mi a ColumnDefinition hivatalosan engedélyezett rövidítése a vizsgán?',
      accept: ['cd'], canonical: 'CD',
      explain: 'ColumnDefinition→CD, ColumnDefinitions→CDs, RowDefinition→RD, RowDefinitions→RDs, VerticalAlignment→VA, HorizontalAlignment→HA. Csak ezek rövidíthetők!' },
    { id: 'f2qinpc', type: 'mc', points: 2, prompt: 'Mi az INotifyPropertyChanged szerepe az adatkötésben?',
      options: [
        'Lefuttatja a programot.',
        'A property megváltozásakor (PropertyChanged esemény) értesíti a felhásználói felületet, hogy frissítse a kötött vezérlőt.',
        'Szálbiztossá teszi a property-t.',
        'Letiltja a gombokat.',
      ], answer: 1,
      explain: 'INotifyPropertyChanged + PropertyChanged esemény: ennélkül a UI nem tudja, hogy a model property megváltozott. MVVM Toolkit: [ObservableProperty] generálja.' },
    { id: 'f2q3', type: 'mc', points: 2, prompt: 'A code-behind (MVVM nélküli) megoldásnál mit jelent, hogy "ne férj hozzá közvetlenül a vezérlő tulajdonságaihoz"?',
      options: [
        'A TextBox.Text-et közvetlenül olvasd/írd kódból.',
        'Egy model osztály property-jéhez köss adatkötéssel ({Binding}), és azt módosítsd.',
        'Csak XAML-t használj, kódot ne írj.',
        'Statikus mezőben tárold a szöveget.',
      ], answer: 1,
      explain: 'Adatkötés a model property-hez; a kód a modellt módosítja, a UI automatikusan frissül (INotifyPropertyChanged).' },
    { id: 'f2q4', type: 'mc', points: 2, prompt: 'MVVM átíráskor a gombnyomást hogyan valósítod meg?',
      options: [
        'Click eseménnyel a code-behindban.',
        'Command kötéssel: Command="{Binding ResetCommand}" a ViewModelben.',
        'A Window konstruktorában.',
        'Statikus metódushívással.',
      ], answer: 1,
      explain: 'MVVM-ben Command minta (RelayCommand), a logika a ViewModelben van, nem a code-behind Click-ben.' },
    { id: 'f2sp1', type: 'mc', points: 2, prompt: 'Egy felirat alá szeretnél három vezérlőt EGYMÁS ALATT, minimális XAML-lel. Melyik panel a legegyszerűbb?',
      options: ['Grid 3 sorral', 'StackPanel (Orientation="Vertical")', 'RelativePanel', 'Canvas'], answer: 1,
      explain: 'Lineáris (1D) elrendezéshez StackPanel a legrövidebb – nem kell RowDefinitions. Vertical az alapértelmezett irány.' },
    { id: 'f2sp2', type: 'short', points: 1, prompt: 'Milyen attribútummal teszed a StackPanel elemeit egymás MELLÉ (vízszintesen)?',
      accept: ['orientation="horizontal"', 'orientation=horizontal', 'horizontal', 'orientation horizontal'], canonical: 'Orientation="Horizontal"',
      explain: 'A StackPanel alapból függőleges (Vertical). Orientation="Horizontal" rakja az elemeket egymás mellé.' },
    { id: 'f2sp3', type: 'short', points: 1, prompt: 'Milyen attribútummal adsz egységes térközt a StackPanel gyermekei közé?',
      accept: ['spacing', 'spacing=""'], canonical: 'Spacing',
      explain: 'A StackPanel.Spacing beállítja az elemek közötti egyenletes távolságot (Griden ez RowSpacing/ColumnSpacing).' },
    { id: 'f2rp1', type: 'mc', points: 2, prompt: 'RelativePanelben egy TextBlock-ot egy "img" nevű képtől JOBBRA akarsz tenni. Melyik csatolt tulajdonság?',
      options: [
        'RelativePanel.Below="img"',
        'RelativePanel.RightOf="img"',
        'Grid.Column="1"',
        'RelativePanel.AlignRightWithPanel="True"',
      ], answer: 1,
      explain: 'RelativePanel.RightOf="img" → a megadott elemtől jobbra. (AlignRightWithPanel a PANEL jobb széléhez tapasztana, az más.)' },
    { id: 'f2rp2', type: 'short', points: 1, prompt: 'Melyik RelativePanel csatolt tulajdonsággal igazítod az elemet a PANEL aljára? (= "True")',
      accept: ['relativepanel.alignbottomwithpanel', 'alignbottomwithpanel', 'relativepanel.alignbottomwithpanel="true"'], canonical: 'RelativePanel.AlignBottomWithPanel="True"',
      explain: 'A ...WithPanel végződésűek a panel széléhez igazítanak. AlignBottomWith="elem" ezzel szemben egy másik ELEMHEZ igazít.' },
    { id: 'f2ctrl1', type: 'mc', points: 1, prompt: 'Melyik vezérlőt használod NEM szerkeszthető szöveg (címke, kimenet) megjelenítésére?',
      options: ['TextBox', 'TextBlock', 'CheckBox', 'Button'], answer: 1,
      explain: 'TextBlock = csak megjelenítés. TextBox = szerkeszthető input. Könnyű elkeverni, a vizsgaleírás szóhasználatára figyelj.' },
    { id: 'f2spcode', type: 'code', points: 3, prompt: 'Írj egy vízszintes StackPanelt, amiben egy 120px széles TextBox és mellette egy "+" feliratú gomb van, 5px térközzel, vízszintesen és függőlegesen középre igazítva.',
      checks: [
        { label: 'StackPanel', test: /<StackPanel/i },
        { label: 'Orientation="Horizontal"', test: /Orientation\s*=\s*"Horizontal"/i },
        { label: 'Spacing térköz', test: /Spacing\s*=/i },
        { label: 'TextBox 120px', test: /TextBox[\s\S]*Width\s*=\s*"120"/i },
        { label: '"+" gomb', test: /Button[\s\S]*Content\s*=\s*"\+"/i },
        { label: 'Középre igazítás (Center)', test: /Center/i },
      ],
      solution:
`<StackPanel Orientation="Horizontal" Spacing="5"
            HorizontalAlignment="Center" VerticalAlignment="Center">
    <TextBox Width="120"/>
    <Button Content="+"/>
</StackPanel>` },
    { id: 'f2rpcode', type: 'code', points: 3, prompt: 'Írj egy RelativePanelt: egy "img" nevű Image, mellette JOBBRA egy "title" TextBlock a kép tetejéhez igazítva, és egy "Download" gomb a panel aljára igazítva.',
      checks: [
        { label: 'RelativePanel', test: /<RelativePanel/i },
        { label: 'Image x:Name="img"', test: /Image[\s\S]*x:Name\s*=\s*"img"/i },
        { label: 'RightOf="img"', test: /RelativePanel\.RightOf\s*=\s*"img"/i },
        { label: 'AlignTopWith="img"', test: /RelativePanel\.AlignTopWith\s*=\s*"img"/i },
        { label: 'Download gomb', test: /Button[\s\S]*Download/i },
        { label: 'AlignBottomWithPanel', test: /AlignBottomWithPanel/i },
      ],
      solution:
`<RelativePanel>
    <Image x:Name="img" Width="100"/>
    <TextBlock x:Name="title" Text="Cím"
               RelativePanel.RightOf="img"
               RelativePanel.AlignTopWith="img"/>
    <Button Content="Download"
            RelativePanel.RightOf="img"
            RelativePanel.AlignBottomWithPanel="True"/>
</RelativePanel>` },
    { id: 'f2code', type: 'code', points: 4, prompt: 'Írj XAML Grid-et: 2 oszlop (bal 150px fix, jobb töltse ki a maradékot), 2 sor (felső nyúljon=*, alsó Auto). A bal felső cellába egy 80px széles, vízszintesen középre igazított TextBox. A jobb felső cellába egy "Reset" gomb balra igazítva. Az alsó sor bal cellájába egy "Watched" CheckBox.',
      checks: [
        { label: 'Két ColumnDefinition', test: (s)=> (s.match(/ColumnDefinition/gi)||[]).length>=2 },
        { label: 'Fix 150 szélesség', test: /Width\s*=\s*"150"/i },
        { label: 'Maradék kitöltés *', test: /Width\s*=\s*"\*"/i },
        { label: 'Sor * (nyúlik)', test: /Height\s*=\s*"\*"/i },
        { label: 'Sor Auto', test: /Height\s*=\s*"Auto"/i },
        { label: 'TextBox 80px + Center', test: /TextBox[\s\S]*Width\s*=\s*"80"[\s\S]*Center|Center[\s\S]*Width\s*=\s*"80"/i },
        { label: 'Reset gomb', test: /Button[\s\S]*Reset/i },
        { label: 'Watched CheckBox', test: /CheckBox[\s\S]*Watched/i },
      ],
      solution:
`<Grid>
    <Grid.ColumnDefinitions>
        <ColumnDefinition Width="150"/>
        <ColumnDefinition Width="*"/>
    </Grid.ColumnDefinitions>
    <Grid.RowDefinitions>
        <RowDefinition Height="*"/>
        <RowDefinition Height="Auto"/>
    </Grid.RowDefinitions>

    <TextBox Grid.Row="0" Grid.Column="0" Width="80"
             HorizontalAlignment="Center"/>
    <Button Grid.Row="0" Grid.Column="1" Content="Reset"
            HorizontalAlignment="Left"/>
    <CheckBox Grid.Row="1" Grid.Column="0" Content="Watched"/>
</Grid>` },
  ],
}
