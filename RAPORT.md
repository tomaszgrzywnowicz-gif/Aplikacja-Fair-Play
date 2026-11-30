# Fair Play · Etap 0 i architektura

## Krajobraz rynku

Porównanie opiera się na publicznie znanym pozycjonowaniu produktów. Próby otwarcia stron producentów i publikacji w tej sesji zakończyły się odpowiedzią 403 od proxy. Aktualne funkcje, ceny, zasięg i dostępność wymagają weryfikacji. Zwłaszcza dostępność OurHome pozostaje niepotwierdzona. Nie udało się uzyskać danych o retencji według wieku. Przyczyny rezygnacji poniżej są hipotezami do sprawdzenia z rodzinami.

| Rozwiązanie | Znany punkt ciężkości | Szansa dla Fair Play |
| --- | --- | --- |
| [Greenlight](https://greenlight.com/), [GoHenry](https://www.gohenry.com/uk/), [NatWest Rooster Money](https://www.natwest.com/current-accounts/rooster-money.html) | Kieszonkowe, oszczędzanie, zarządzanie wydatkami i zadaniami | Osobny rytm dla nawyków i zamknięta pętla jakości z poprawką |
| [OurHome](https://ourhomeapp.com/), [Homey](https://www.homeyapp.net/), [S’moresUp](https://www.smoresup.com/) | Organizacja obowiązków, podział zadań i zachęty | Wspólne ustalenia, widoczny termin i miesięczne rozliczenia na dużym ekranie |
| [Habitica](https://habitica.com/static/home) | Zadania i nawyki z mechaniką RPG | Dojrzały interfejs i cel wybrany samodzielnie, bez konieczności uczestnictwa w grze |
| [PKO Junior](https://www.pkobp.pl/klient-indywidualny/konta/konta-dla-dzieci/pko-junior), [mBank eKonto Junior](https://www.mbank.pl/indywidualny/konta/konta-osobiste/ekonto-junior/), [Santander](https://www.santander.pl/klient-indywidualny/konta/konto-dla-dziecka) | Dostęp do realnych pieniędzy, oszczędzanie i nadzór w modelu bankowym | Pomoc w ustalaniu zasad pracy domowej przed rozliczeniem gotówki lub przelewu |

Nastolatek może przestać korzystać, gdy muszą mu ciągle przypominać o aplikacji, wymaga ona zbyt wielu kliknięć, rodzic przesuwa kryteria po wykonaniu zadania albo gra i język przestają pasować do jego wieku. Rodzic może porzucić narzędzie, gdy akceptacje i przypisywanie zabierają więcej czasu niż zwykła rozmowa. Nagrody zależne od wykonania mogą w pewnych warunkach osłabiać motywację wewnętrzną. Badania nad formowaniem nawyków wskazują na rolę powtarzania w stałym kontekście i duże różnice indywidualne. Żaden z tych wyników nie przesądza o skuteczności prototypu. [Deci, Koestner i Ryan](https://doi.org/10.1037/0033-2909.125.6.627) · [Lally i in.](https://doi.org/10.1002/ejsp.674)

## USP do sprawdzenia

1. **Kontrakt fair play.** Codzienne nawyki budują rytm i mają stawkę 0 zł. Dodatkowe zadania mają widoczną stawkę i termin. Mierzyć powtarzalność nawyków również wtedy, gdy rodzina nie przypisuje płatnych zadań.
2. **Jawne kryteria i poprawki.** Checklista całości, opcjonalne lub wymagane zdjęcie, komentarz, krótka uwaga rodzica i ponowne zgłoszenie. Mierzyć czas do decyzji i liczbę ponownych zgłoszeń.
3. **Planowanie przez nastolatka.** Odliczanie do terminu, realna pozostała pula i symulator celu. Sprawdzać, czy nastolatki samodzielnie zmieniają cel i potrafią wyjaśnić saldo oraz termin.
4. **Jeden rytm na dwóch ekranach.** Dolna nawigacja na telefonie, analityka i planowanie na PC, krótka kolejka decyzji na obu ekranach. Sprawdzać z rodzinami poczucie sprawczości, czas tygodniowego planowania i aktywność po 4 tygodniach.

## Architektura Mobile + PC

Prototyp wykorzystuje HTML, CSS, JavaScript, manifest, service worker i localStorage. Telefon korzysta z systemowego wyboru aparatu lub pliku. Jedna przeglądarka może obsłużyć oba widoki i synchronizację kart przez zdarzenie storage. Dane demonstracyjne nie są danymi prawdziwych rodzin.

Wersja po pilotażu: zachować PWA, przenieść stan do Supabase Auth + Postgres + Realtime i prywatnego Storage. Polityki RLS powinny sprawdzać członkostwo rodziny, rolę oraz przypisanie dziecka. Akceptacja i wypłata w transakcjach serwerowych, wpisy księgi w groszach, deduplikacja po identyfikatorze zgłoszenia, termin według zegara serwera i strefy rodziny. Zdjęcia z ograniczeniem retencji, krótkimi podpisanymi adresami i usuwaniem metadanych. Powiadomienia planowane przez zadanie serwerowe z preferencjami rodziny, Web Push z VAPID (na iOS dla PWA dodanej do ekranu początkowego), e-mail i SMS przez dostawców. Interfejs wypłaty rejestruje rozliczenie poza aplikacją. Przed pilotażem z danymi dzieci należy zweryfikować zasady zgody, minimalizację danych i usuwanie kont.

## Przełożenie na prototyp

Oddzielne typy zadań wpływają na saldo i regularność w różny sposób. Zgłoszenie sprawdza termin i kompletność, a akceptacja zamyka zadanie i aktualizuje księgę. Cel, symulator i licznik pokazują dziecku następne kroki. Dashboard rodzica grupuje kolejkę, tygodnie i saldo. PWA używa tego samego modelu danych w obu układach. Integracje zdalne pozostają elementem architektury docelowej.

## Weryfikacja ofert · 30 listopada 2026

Po zastosowaniu polityki dostępu udało się odczytać strony producentów oraz polski App Store. Poniższe ustalenia dotyczą opisów ofert, bez zakładania kont i sprawdzania ścieżek w aplikacjach. Ceny zagraniczne są punktami odniesienia i nie potwierdzają gotowości do płacenia w Polsce.

| Produkt | Potwierdzone w źródle |
| --- | --- |
| **Chorsee** | Polski App Store, podzadania, wymagane zdjęcie, zadania cykliczne i wybór modelu kieszonkowego, punktów lub braku nagród. Wykaz zakupów pokazuje m.in. 49,99 zł miesięcznie i 199,99 zł rocznie. [Polski App Store](https://apps.apple.com/pl/app/chorsee-chores-tracker/id1611068600) |
| **Homey** | Rozdziela obowiązki i płatne prace. Obsługuje cykliczność, cele oszczędnościowe i rodzinne zarządzanie wypłatami. [Oferta](https://www.homeyapp.net/) · [FAQ](https://www.homeyapp.net/homey-faq/) |
| **S’moresUp** | Opis Premium wymienia zatwierdzanie i zdjęcia. Strona podaje podwyżkę od 5 lipca 2026 do 9,99 USD miesięcznie lub 99,99 USD rocznie. Nadal wyświetla także wcześniejsze stawki promocyjne. [Cennik](https://www.smoresup.com/pricing) |
| **Greenlight** | Zadania, dodatkowe prace i kieszonkowe w planie Core od 5,99 USD miesięcznie za rodzinę. [Cennik](https://greenlight.com/plans) |
| **GoHenry UK** | Listy obowiązków, kieszonkowe, karta, cele oszczędnościowe i kontrola rodzica. Plan Everyday za 3,99 GBP miesięcznie za dziecko według strony brytyjskiej. [Oferta](https://www.gohenry.com/uk/) |
| **NatWest Rooster Money** | Brytyjska karta przedpłacona, 1,99 GBP miesięcznie lub 19,99 GBP rocznie za kartę dla osób bez kwalifikującego się konta NatWest. [Oferta](https://www.natwest.com/current-accounts/childrens-accounts/kids-prepaid-pocket-money-card.html) |
| **Revolut Kids & Teens** | Polska oferta potwierdza kieszonkowe i zarabianie poprzez wyzwania. Szczegółowe warunki zależą od planu, a ścieżka poprawki wymaga sprawdzenia w aplikacji. [Oferta polska](https://www.revolut.com/pl-PL/revolut-under-18/) |
| **PKO Junior** | Bank opisuje aplikację jako produkt dla dzieci do 12 lat. Jest punktem odniesienia dla młodszej grupy. [Oferta](https://www.pkobp.pl/klient-indywidualny/aplikacja-iko-ipko/aplikacja-pko-junior) |
| **OurHome i mBank** | Witryna oryginalnego OurHome zwróciła 503. Wyniki App Store o tej nazwie należą do innych wydawców. Sprawdzane adresy produktów mBanku zwróciły 404. Aktualne oferty tych wskazanych produktów pozostają niepotwierdzone. |

### Decyzja komercyjna

Chorsee, Homey i S’moresUp już pokrywają znaczną część pierwotnego zakresu. Wspólnym mianownikiem są zadania i nagrody, a zdjęcia lub podzadania także mają dostępne odpowiedniki. Proponowane pozycjonowanie do testu to uzgodnione przez obie strony zasady i krótsza droga od zgłoszenia do decyzji, poprawki i rozliczenia. Mierzalna przewaga może wynikać z mniejszej liczby przypomnień oraz z tego, że nastolatek rozumie kryteria i saldo. Oba wyniki trzeba porównać z aktualnym sposobem działania rodziny.

Pierwszy test można przeprowadzić na prostym klikalnym widoku z 5–8 parami rodzic–nastolatek przez opiekunów. Każda para odtwarza ostatnią sporną sytuację, ustala kryterium, zgłasza zadanie, przechodzi poprawkę i sprawdza saldo. Zapisać czas, punkty zawahania i ocenę obu stron. Dwie przykładowe ceny do testu oferty to 12,99 i 19,99 zł miesięcznie za rodzinę. To hipotezy, a przy małej próbie ważniejsze od porównania procentów będą zachowania, konkretne powody rezygnacji i rzeczywiste płatności podczas pilotażu.
