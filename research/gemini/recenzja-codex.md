# Recenzja Codexa · 30 listopada 2026

Sprawdziłem opisy ofert i historie wersji w oficjalnych źródłach. Weryfikacja dotyczy kluczowych tez wpływających na prototyp. Testy na dwóch kontach nie zostały wykonane.

| Tezy Gemini | Wynik sprawdzenia |
| --- | --- |
| T01, T03, T05, T06 · Chorsee | Polski App Store potwierdza tryb dziecka bez edycji zadań i sald, podzadania, przypomnienia oraz wykaz zakupów 49,99 zł miesięcznie, 199,99 zł rocznie i 299,99 zł jednorazowo. Moment naliczenia salda i poprawka z uzasadnieniem wymagają testu w aplikacji. [App Store PL](https://apps.apple.com/pl/app/chorsee-chores-tracker/id1611068600) |
| T07–T10 · Homey | FAQ potwierdza możliwość oznaczenia wykonania w imieniu innego domownika. Oferta rozdziela obowiązki i płatne zadania. Obieg akceptacji i poprawek pozostaje niezweryfikowany. [FAQ](https://www.homeyapp.net/homey-faq/) · [Oferta](https://www.homeyapp.net/) |
| T14–T15 · S’moresUp | Opis i historia wersji dokumentują zatwierdzanie i odrzucanie. Cennik opisuje zdjęcia. Polski App Store podczas sprawdzenia pokazał **49,99 zł miesięcznie i 499,99 zł rocznie**, zamiast 39,99 i 399,99 zł w raporcie. Samo odrzucenie nie potwierdza ścieżki poprawki z uzasadnieniem. [App Store PL](https://apps.apple.com/pl/app/smoresup-best-chores-app/id1287367596) · [Cennik](https://www.smoresup.com/pricing) |
| T16–T20 · Revolut | Polska oferta potwierdza kieszonkowe i wyzwania. Domena centrum pomocy zwróciła 403 z proxy. Nie potwierdziłem niezależnie reguł edycji wyzwań, zgody ani zakresu planu Standard. [Polska oferta](https://www.revolut.com/pl-PL/revolut-under-18/) · [Centrum pomocy](https://help.revolut.com/pl-PL/help/profile-and-plan/revolut-junior/18-earn/) |
| T21–T24 · Kroni | Opis potwierdza krótkie kroki w trybie skupienia i przyrost kieszonkowego po akceptacji. Historia wersji pokazuje minutniki i propozycje zadań od dzieci. Zatwierdzanie wspólnej wersji warunków i rejestracja momentu startu pozostają niezweryfikowane. [App Store PL](https://apps.apple.com/pl/app/kroni-allowance-chores/id6764500652) |
| T25–T27 · ChoreCove | Opis dokumentuje propozycję zamiany przypisanego zadania na inne oraz nagrodę dopiero po akceptacji. Edycja terminu, stawki i kryteriów przez obie strony pozostaje niezweryfikowana. [App Store CA](https://apps.apple.com/ca/app/chorecove-chores-allowance/id6801939407) |

## Wpływ na prototyp

Główna hipoteza pozostaje otwarta. W sprawdzonych opisach nie znalazłem pełnej ścieżki łączącej zgodę obu stron na tę samą wersję warunków, ponowną zgodę po zmianie i rejestrację faktycznego rozpoczęcia. Potwierdzenie braku tej ścieżki u konkurencji wymaga testu w aplikacjach. Krótkie kroki i zatwierdzanie przed naliczeniem mają odpowiedniki.

W prototypie zachowaj jeden ekran ustaleń oraz widoczny pierwszy krok i przycisk „Zaczynam”. Domyślne wartości mogą przyspieszyć ustalenia, a dla cyklicznego zadania jedna zgoda może objąć serię na tych samych zasadach. W teście poproś nastolatka o zmianę pory startu i sprawdź, czy obie strony rozumieją, kiedy nowe ustalenia obowiązują. W pilotażu porównaj terminowość i liczbę przypomnień z tygodniem bazowym. Wartość abonamentu wymaga sprawdzenia rzeczywistą płatnością.

## Pozostałe sprawdzenia

Najpierw sprawdź ChoreCove na dwóch kontach. Zaproponuj zmianę stawki lub terminu istniejącego zadania i ustal, czy wymaga zgody obu stron. Następnie użyj Chorsee i Homey do zgłoszenia zadania płatnego i sprawdź, kiedy zmienia się saldo oraz czy rodzic może odesłać pracę z uwagą. Wnioski z recenzji trafią do RAPORT.md po decyzji właściciela.
