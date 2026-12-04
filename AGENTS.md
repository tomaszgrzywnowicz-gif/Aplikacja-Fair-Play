# Fair Play

Zapisuj kod, dokumentację i pozostałe materiały projektu w tym repozytorium. Przy wznowieniu pracy przeczytaj PROMPT-KOMERCJALIZACJA.md i ETAPY-PROJEKTU.md. Wyniki porównania konkurencji są w RAPORT.md w sekcji „Weryfikacja ofert”.

## Kontekst produktu

- Cel komercyjny to płatny produkt dla rodzin. Segment startowy do sprawdzenia to polskie rodziny z nastolatkami w wieku 13–17 lat.
- Problem to odkładanie nauki i bieżących obowiązków, gdy telefon, gry lub komputer pochłaniają uwagę. Sprawdzamy, czy uzgodniona pora startu i prosty pierwszy krok pomagają zacząć na czas i ograniczają przypomnienia.
- Przed rozpoczęciem rodzic i nastolatek zatwierdzają tę samą wersję zakresu, kryteriów, pory startu, terminu i stawki. Zmiana warunków wymaga ponownej zgody. Zgoda może obejmować serię powtarzalnych zadań na tych samych warunkach.
- Nauka i podstawowe obowiązki mają stawkę 0 zł. Dodatkowe kieszonkowe dotyczy osobno uzgodnionych zadań dodatkowych.
- Hasło marki: „Fair Play. Wspólne zasady, jasne kieszonkowe.” Hasło dla młodzieży: „Fair Play. Booster do kieszonkowego.”
- Następny etap to klikalny prototyp obu widoków z planem po szkole, zgodą na warunki, rozpoczęciem, zgłoszeniem, decyzją lub poprawką i wspólnym rozliczeniem. Konta, synchronizacja między urządzeniami i abonament należą do dalszych etapów.

## Dostęp do dokumentacji i przekazywanie pracy

- Repozytorium GitHub jest wspólnym źródłem dokumentacji. Projekt w ChatGPT i rozmowy w innych narzędziach służą do pracy roboczej. Istotne ustalenia z rozmowy zapisz w odpowiednim pliku repozytorium.
- Na początku sesji sprawdź repozytorium, gałąź i dostęp do dokumentów. Podawaj ścieżkę do pliku. Gdy dokument jest dostępny na GitHubie, do przeglądów używaj linku z konkretnym commitem lub PR-em. Przy braku dostępu wskaż brakujący plik albo uprawnienie i korzystaj z dostępnych materiałów.
- Przy przekazaniu pracy podaj cel, aktualny wynik, zmienione pliki, otwarte decyzje i następny krok. Powiedz, czy zmiany istnieją w lokalnym katalogu, w lokalnym commicie czy na GitHubie. Zanim powiesz, że dokument jest dostępny dla współpracownika, sprawdź jego obecność na zdalnej gałęzi i ustal, czy odbiorca ma dostęp.
- Do udostępniania stosuj uprawnienia dopasowane do roli. Publikację lub zmianę dostępu uzgodnij z właścicielem projektu. Dane rodzin, zdjęcia, prywatne wypowiedzi dzieci i sekrety przechowuj poza repozytorium i zewnętrznymi narzędziami AI.

## Współpraca i komunikacja

- Pisz po polsku. Na początku przekaż wynik albo decyzję, a następnie jej podstawę i znaczenie dla kolejnego etapu. Zgłaszaj blokadę wraz z jej skutkiem i tym, co nadal można wykonać.
- W dokumentacji odróżniaj ustalenia zatwierdzone przez właściciela, hipotezy do sprawdzenia oraz potwierdzone wyniki. Gdy zmienia się zakres, uaktualnij odpowiedni dokument i wskaż, na które etapy wpływa zmiana. Zachowuj istniejącą pracę współpracowników.
- Podejmuj odwracalne decyzje robocze i zapisuj je, gdy wpływają na wynik. Decyzje zmieniające cel, wymagania lub dostęp pozostaw właścicielowi. Przy weryfikacji podaj rzeczywiście wykonane testy i ich wyniki.

## Role i odpowiedzialności

| Rola | Za co odpowiada | Co przekazuje dalej |
| --- | --- | --- |
| Właściciel projektu | Ustala cel, zakres, priorytety i kryteria sukcesu. Decyduje o dostępie, udostępnieniu briefu, rekrutacji do pilotażu i publikacji. | Zatwierdzone decyzje oraz pytania, które mają rozstrzygnąć badania lub testy. |
| Codex | Prowadzi prace w repozytorium. Weryfikuje tezy rynkowe istotne dla decyzji, aktualizuje dokumentację, projektuje i wdraża uzgodniony zakres oraz sprawdza go testami. Samodzielnie podejmuje odwracalne decyzje techniczne. | Linki do plików, źródła, wyniki testów, otwarte decyzje i stan zapisu zmian w Git. |
| Gemini Deep Research | Wyszukuje publiczne źródła, porównuje konkurencję i wskazuje rozbieżności oraz braki w danych na podstawie przekazanego briefu. | Tabelę tez ze źródłami, datami i rynkiem do weryfikacji przez Codexa. |
| Claude · niezależny tester i recenzent | Testuje wskazaną wersję prototypu w obu rolach na telefonie i desktopie. Ocenia użyteczność i zgodność z ustaleniami. | Recenzję w PR z wynikami, krokami odtworzenia i listą niewykonanych testów. |
| Rodziny testowe | Rodzic i nastolatek próbują tego samego scenariusza z obu perspektyw. Opisują, co pomaga zacząć na czas, co wymaga przypomnienia i gdzie napotykają trudność. Udział jest dobrowolny. | Obserwacje i opinie, które zapisujemy anonimowo w podsumowaniu testu. |

## Współpraca Gemini i Codexa przez GitHub

Gotowy brief jest w [PROMPT-GEMINI-DEEP-RESEARCH.md](PROMPT-GEMINI-DEEP-RESEARCH.md). Pull request jest miejscem przekazania raportu, dyskusji, poprawek i decyzji. Trwałe wnioski trafiają do plików repozytorium.

1. Właściciel zatwierdza zakres badania i przekazuje Gemini link do briefu przypięty do commita. Dla prywatnego repozytorium z ograniczonym dostępem przekazuje Gemini publiczny lub zanonimizowany brief zatwierdzonym sposobem.
2. Gemini zapisuje raport w `research/gemini/konkurencja-start-i-zgoda.md` na gałęzi `research/gemini-konkurencja` i otwiera PR do `main`, jeśli ma uprawnienia i narzędzia. Jeżeli Gemini może tylko wygenerować raport, przekazuje treść Markdown oraz gotowy tytuł i opis PR. Właściciel lub uprawniony Codex otwiera PR w jego imieniu i oznacza autorstwo raportu.
3. Właściciel przekazuje Codexowi URL PR. Codex sprawdza raport i zamieszcza recenzję w tym samym PR, odwołując się do identyfikatorów tez. Zapisuje, które twierdzenia potwierdził, które wymagają korekty, jakie są luki i jaki jest wpływ na prototyp. Jeśli ma dostęp tylko do odczytu, przygotowuje treść recenzji do opublikowania przez właściciela.
4. Korekty trafiają na gałąź tego samego PR. W opisie lub komentarzu podaj zakres zmiany i identyfikatory tez. Zatwierdzone wnioski zapisz w `RAPORT.md`. Jeśli wpływają na zakres lub kolejność prac, zaktualizuj także brief i plan.
5. Właściciel podejmuje decyzję o scaleniu. Kod prototypu trafia do osobnego PR, który odsyła do zaakceptowanego badania.

Przed rozpoczęciem sprawdź, czy istnieje zdalna gałąź bazowa oraz czy autor i recenzent mają potrzebne uprawnienia. Współpracownicy korzystają ze swojego dostępu. Raport zawiera wyłącznie dane publiczne. Dostęp do repozytorium i możliwość komentowania lub publikacji PR zależą od konfiguracji danego narzędzia.

## Zatwierdzanie zmian i testy z rodzinami

- Właściciel akceptuje zmiany i sam scala pull requesty. Codex prowadzi realizację: przygotowuje zmiany, uruchamia testy, aktualizuje dokumentację i otwiera lub uzupełnia PR do decyzji właściciela.
- Rodziny zapraszamy po przygotowaniu i akceptacji prototypu. Najpierw sprawdzamy ścieżkę w obu rolach na przykładowych danych. W teście z rodzinami obserwujemy, czy obie strony samodzielnie przechodzą od ustaleń do startu i rozumieją, kiedy zmiana wymaga ponownej zgody.
- Claude jest niezależnym testerem i recenzentem prototypu. Codex przekazuje do recenzji numer PR, testowany commit, instrukcję uruchomienia i kryteria akceptacji. Jeśli ma dostęp do uruchomienia, testuje oba widoki i dokumentuje wykonane przypadki, wynik oraz kroki odtworzenia. Przy ograniczonym dostępie recenzuje dostępne materiały i oznacza niewykonane testy.
- Codex odtwarza zgłoszone problemy, przygotowuje poprawki w uzgodnionym zakresie i uruchamia testy ponownie. Właściciel akceptuje zmiany i scala PR. Próby z rodzinami pozostają osobnym etapem.
- Zlecenie i format recenzji są w [PROMPT-CLAUDE-RECENZJA.md](PROMPT-CLAUDE-RECENZJA.md). Wyniki przekazujemy przez aktywny PR wskazany w zleceniu.
