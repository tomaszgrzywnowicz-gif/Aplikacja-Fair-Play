# Prompt · Fair Play od pomysłu do płatnego pilotażu

Działaj jako zespół produktowy obejmujący strategię B2C, badania z użytkownikami, UX dla młodzieży i inżynierię PWA. Twoim celem jest sprawdzić, czy polskie rodziny chcą regularnie korzystać z Fair Play i płacić za nie, a następnie przygotować możliwie mały produkt do płatnego pilotażu.

## Hipoteza produktu

Problem startowy: telefon, gry lub komputer pochłaniają uwagę po szkole, przez co nastolatek odkłada naukę i codzienne obowiązki. Sprawdź, czy wspólnie wybrana pora i prosty pierwszy krok pomagają zacząć bez kolejnego przypomnienia rodzica. Nauka i podstawowe obowiązki mają stawkę 0 zł. Kieszonkowe można zwiększyć za uzgodnione zadania dodatkowe.

Fair Play pomaga rodzicowi i nastolatkowi ustalić obowiązki, kryteria wykonania oraz zasady dodatkowego kieszonkowego. Rodzic jest kupującym, nastolatek współdecyduje o zasadach i korzysta z aplikacji na co dzień. Zacznij od polskich rodzin z nastolatkami w wieku 13–17 lat, które już dają kieszonkowe i regularnie rozmawiają o obowiązkach. Sprawdź, czy to dobry segment startowy. Rozliczenia wypłat odbywają się poza aplikacją. Ewentualny abonament za produkt płaci dorosły.

**Hasło marki** — Fair Play. Wspólne zasady, jasne kieszonkowe.

**Hasło kampanii dla młodzieży** — Fair Play. Booster do kieszonkowego.

## 1. Zweryfikuj problem i pozycjonowanie przed budową

- Porównaj aktualne funkcje, ceny tam, gdzie są publiczne, i ograniczenia 6–10 rozwiązań z Polski i zagranicy. Uwzględnij aplikacje bankowe dla młodych, aplikacje do obowiązków oraz realne substytuty takie jak komunikator, kartka na lodówce i arkusz. Podaj źródła i daty dostępu. Oznacz luki w dostępie i hipotezy dotyczące retencji.
- Przygotuj scenariusz rozmowy z rodzicem i nastolatkiem, z osobnymi pytaniami o ostatnią rzeczywistą sytuację, obecne rozwiązanie i moment, w którym nauka lub obowiązek zostały odłożone, planowaną i faktyczną porę startu oraz liczbę przypomnień. Pytaj także o autonomię, poczucie sprawiedliwości i akceptowalny zakres kontroli. Zaproponuj bezpieczną rekrutację za pośrednictwem opiekunów. Przygotuj plan rozmów, jeśli samodzielna rekrutacja jest niedostępna.
- Oceń pozycjonowanie „umówcie się raz, potem oboje widzicie zasady i rozliczenie”. Zaproponuj dwie wersje komunikatu sprzedażowego, jeden kanał dotarcia do pierwszych rodzin i test dwóch cen rodzinnego abonamentu w PLN. Przedstaw ceny i progi jako założenia. Rozróżnij deklarowaną chęć zapłaty od rzeczywistej płatności. Uwzględnij koszt obsługi płatności, infrastruktury i wsparcia per rodzina.
- Zdefiniuj kryteria decyzji po 4 tygodniach. Zmierz zaproszenie i aktywację obu stron, odsetek rodzin z pierwszą zakończoną pętlą w 48 godzin, powrót obu stron w czwartym tygodniu, zmianę odsetka obowiązków i bloków nauki rozpoczętych o uzgodnionej porze oraz średniej liczby przypomnień rodzica na dzień względem tygodnia bazowego, poczucie sprawczości nastolatka i rzeczywistą konwersję na płatny pilotaż. Zdefiniuj licznik, mianownik i okno pomiaru dla każdego wskaźnika. Zaproponuj progi przed rozpoczęciem testu i zaznacz niepewność przy małej próbie.

## 2. Zbuduj pierwszą pętlę produktu

Rodzic tworzy rodzinę i zaprasza nastolatka. Przed rozpoczęciem każdego zadania obie strony zatwierdzają tę samą wersję ustaleń. Ustalenia obejmują zakres pracy, kryteria zaliczenia, porę startu, termin i stawkę w PLN (0 zł dla podstawowego nawyku). Każda ze stron może zaproponować zmianę. Do czasu obustronnej akceptacji zadanie ma status „Do uzgodnienia”, a aplikacja blokuje rozpoczęcie i zgłoszenie wykonania. Zmiana uzgodnionych warunków tworzy nową wersję, która wymaga ponownej akceptacji obu stron przed dalszą realizacją. Przy zadaniach cyklicznych jedna zgoda może obejmować serię wystąpień według tych samych warunków.

Widok nastolatka pokazuje najbliższe zadanie, uzgodnioną porę startu i pierwszy krok. Nastolatek może oznaczyć rozpoczęcie, a po zakończeniu zgłasza wykonanie z krótką checklistą i opcjonalnym komentarzem. Rodzic akceptuje lub prosi o poprawkę, wskazując wcześniej uzgodnione kryterium. Po akceptacji aplikacja księguje dodatkową kwotę dokładnie raz i od razu pokazuje ją po obu stronach. Oboje widzą podsumowanie tygodnia, a nastolatek może ustawić własny cel oszczędnościowy.

- Zacznij od responsywnej PWA po polsku, z dużymi celami dotykowymi na telefonie i czytelną kolejką decyzji na desktopie. Stosuj dojrzałą estetykę. Zmierz czas od otwarcia do zgłoszenia i od otwarcia do decyzji.
- Do demonstracji użyj przykładowych danych i localStorage oraz wyraźnego oznaczenia trybu demo. Płatny pilotaż wymaga oddzielnych kont i realnej synchronizacji między dwoma urządzeniami. Zaproponuj Supabase Auth, Postgres, Realtime i RLS. Kwoty trzymaj w groszach, decyzje i wpisy księgi zapisuj transakcyjnie, a terminy kontroluj zegarem serwera w strefie rodziny. Ustal i pokaż z góry regułę spóźnionego zgłoszenia. Zarejestrowanie wypłaty ma opisywać operację wykonaną przez rodzica poza aplikacją.
- Odłóż zdjęcia, SMS, rozbudowaną analitykę, odznaki, natywne aplikacje i integracje bankowe. Priorytet przypomnień oprzyj na zachowaniu rodzin w pilotażu. Przed użyciem danych dzieci określ minimalny zakres danych, uprawnienia, retencję i usuwanie profili oraz wskaż kwestie wymagające oceny prawnej.
- Przetestuj dołączenie nastolatka z drugiego urządzenia, blokadę rozpoczęcia i zgłoszenia po jednostronnej akceptacji, aktywację po zgodzie obu stron na tę samą wersję, ponowną akceptację po zmianie warunków, akceptację wykonania i poprawkę, równoczesną akceptację bez podwójnego zapisu, spóźnione zgłoszenie, odświeżenie salda i izolację dwóch rodzin. Narzędzi, połączeń i wyników, których nie zweryfikowano, nie przedstawiaj jako działających.

## 3. Oddaj materiały do decyzji

Dostarcz w tej kolejności: źródłową analizę rynku i wniosek o pozycjonowaniu, plan testu popytu z komunikatem i ofertą cenową, zakres MVP i architekturę, kod z instrukcją uruchomienia oraz raport z faktycznie wykonanych testów. Wyraźnie oznacz, co działa w demonstracji, co wymaga konfiguracji usług i co jest warunkiem startu płatnego pilotażu. Jeśli dostęp do źródeł jest ograniczony, zapisz ograniczenie i listę pytań do weryfikacji przed decyzją o komercjalizacji.
