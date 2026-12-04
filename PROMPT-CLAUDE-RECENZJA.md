# Zlecenie dla Claude’a · recenzja prototypu Fair Play

Wykonaj niezależne testy i recenzję prototypu przed sesjami z rodzinami. Jeśli zlecenie zawiera konkretne pytanie, uwzględnij je w recenzji. W pierwszej kolejności sprawdź, czy obie strony rozumieją, kiedy zadanie można rozpocząć po zmianie warunków.

## Cel i materiały

Fair Play pomaga nastolatkom w wieku 13–17 lat zacząć naukę i domowe obowiązki o uzgodnionej porze, gdy uwagę pochłaniają urządzenia. Rodzic i nastolatek akceptują tę samą wersję warunków. Zmiana godziny wymaga ponownej zgody. „Zaczynam” zapisuje faktyczny start. Nauka i podstawowe obowiązki mają stawkę 0 zł. Osobne zadania dodatkowe zwiększają saldo po zaliczeniu przez rodzica.

Punktem odniesienia jest wersja wskazana w zleceniu. Pierwotne wdrożenie jest w [PR prototypu](https://github.com/tomaszgrzywnowicz-gif/Aplikacja-Fair-Play/pull/1). Użyj wskazanego commita, publicznych ekranów i fikcyjnego scenariusza z README. Jeśli masz dostęp do działającego prototypu, przejdź scenariusz w obu rolach. Podaj, co faktycznie przejrzałeś i które obserwacje pochodzą z uruchomienia. Jeśli masz tylko zrzuty lub kod, odpowiednio ogranicz wnioski. Korzystaj z materiałów publicznych albo zanonimizowanych i pomiń dane rodzin.

## Testy funkcjonalne

Przejdź oba widoki na szerokości telefonu i desktopu. Użyj fikcyjnych danych i podaj testowany commit oraz przeglądarkę.

1. Przed zgodą obu stron nastolatek nie może rozpocząć ani zgłosić zadania. Po zgodzie obu stron może zacząć.
2. Po zmianie godziny poprzednia zgoda drugiej strony wygasa. Po jej ponownym potwierdzeniu „Zaczynam” zapisuje faktyczną porę.
3. Rodzic odsyła zadanie z uwagą, nastolatek widzi ją i zgłasza poprawkę, rodzic zalicza wykonanie.
4. Nauka nie zmienia salda. Przy zadaniu za 10 zł sprawdź saldo przed decyzją, po akceptacji i po odświeżeniu.
5. Sprawdź, czy obie role są dostępne na małym ekranie i czy reset przywraca stan demonstracji.

Przy każdym przypadku podaj wynik, kroki, zachowanie oczekiwane i zaobserwowane. Oznacz przypadki jako zaliczone, niezaliczone albo niewykonane i podaj przyczynę niewykonania.

## Pytania

1. Czy rodzic i nastolatek rozumieją, kto już potwierdził warunki, kto ma wykonać następny krok i kiedy można nacisnąć „Zaczynam”? Sprawdź sytuację, w której nastolatek zmienia porę startu.
2. Czy plan i pierwszy krok dają nastolatkowi jasny sposób rozpoczęcia? Wskaż, które komunikaty mogą utrudniać samodzielne działanie albo brzmieć jak nadzór.
3. Czy zgłoszenie poprawki i saldo są czytelne? Sprawdź różnicę między zadaniem za 0 zł a płatnym zadaniem, którego kwota pojawia się po akceptacji.
4. Zaproponuj neutralne zadanie obserwacyjne dla pary rodzic–nastolatek i jedno pytanie po wykonaniu. Oddziel zrozumiałość prototypu od wpływu na liczbę przypomnień i terminowość po szkole, które można ocenić w dłuższym pilotażu.

## Przekazanie

Odpowiedz po polsku jako recenzja do PR. Podaj do pięciu uwag, każdą z konkretnym ekranem lub krokiem, obserwacją, wpływem i proponowaną poprawką. Oznacz, które utrudnienie blokuje test, a które warto zweryfikować podczas sesji. Jeśli masz dostęp i uprawnienie do komentowania, zamieść recenzję w aktywnym PR wskazanym w zleceniu. W przeciwnym razie zwróć gotowy komentarz Markdown. Zmiany opracowuje Codex, a właściciel akceptuje i scala PR.
