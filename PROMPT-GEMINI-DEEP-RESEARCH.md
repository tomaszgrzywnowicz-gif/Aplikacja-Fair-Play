# Pierwsze badanie Fair Play dla Gemini Deep Research

Przeprowadź badanie konkurencji na podstawie aktualnych, publicznie dostępnych źródeł. Przygotuj raport po polsku w Markdown i przekaż go do recenzji przez pull request na GitHubie. Wynik posłuży Codexowi do niezależnej weryfikacji kluczowych twierdzeń i dopracowania zakresu prototypu.

## Kontekst

Fair Play to projekt aplikacji dla polskich rodzin z nastolatkami w wieku 13–17 lat. Punktem wyjścia jest odkładanie nauki i domowych obowiązków, gdy uwagę pochłaniają telefon, gry lub komputer. Chcemy sprawdzić, czy nastolatek częściej zaczyna o uzgodnionej porze, a rodzic rzadziej przypomina. Przed zadaniem oboje zatwierdzają tę samą wersję ustaleń: zakres, pierwszy krok, kryteria wykonania, godzinę rozpoczęcia, termin zakończenia i stawkę. Zmiana warunków wymaga ponownej zgody. Zwykłe obowiązki i nauka mają stawkę 0 zł. Kieszonkowe zwiększają odrębne zadania dodatkowe. Hipoteza biznesowa to płatny abonament rodzinny.

## Pytanie badawcze

Porównaj **Chorsee, Homey, S’moresUp i Revolut Kids & Teens**. Dodaj maksymalnie dwa produkty, jeśli ich udokumentowane funkcje są bliższe kluczowej ścieżce Fair Play. Szukaj także źródeł i przypadków, które podważają hipotezę o wyróżniku.

Dla każdego produktu zweryfikuj:

1. **Ustalenia przed startem.** Kto tworzy warunki? Czy nastolatek może zaproponować zmianę? Czy obie strony jawnie zatwierdzają tę samą wersję przed rozpoczęciem? Czy zmiana wymaga ponownej zgody? Odróżnij przyjęcie zadania, akceptację jego warunków i akceptację wykonania.
2. **Rozpoczęcie o konkretnej porze.** Czy są osobne godziny startu i zakończenia, pierwszy krok, przypomnienie na start lub rejestracja faktycznej pory rozpoczęcia? Odróżnij przypomnienie o terminie od pomocy w rozpoczęciu.
3. **Domknięcie i rozliczenie.** Czy można rozdzielić zadania za 0 zł i zadania płatne, odesłać wykonanie do poprawki z uzasadnieniem i naliczyć kwotę dopiero po akceptacji?
4. **Dostępność i oferta.** Sprawdź polską wersję, dostępność w polskim sklepie lub na stronie, wspierane urządzenia i aktualną cenę rodzinnej oferty, jeśli jest publiczna. Zaznacz kraj, walutę, okres rozliczeniowy, plan i warunki dostępu. Cenę z innego rynku przypisz do tego rynku.

## Dowody

- Preferuj oficjalną pomoc, instrukcje, regulaminy, cenniki i karty aplikacji. Jeśli używasz recenzji, oznacz je jako źródła wtórne i zaznacz ograniczenia.
- Do każdej istotnej tezy podaj bezpośredni URL, nazwę strony, datę dostępu i krótki fragment źródła lub dokładny opis miejsca na stronie. Zaznacz wersję, rynek lub plan, jeśli mają znaczenie.
- Stosuj statusy **potwierdzone**, **częściowe**, **brak według źródła** i **niezweryfikowane**. Brak wzmianki oznacza „niezweryfikowane”. Wskaż, które kwestie wymagają sprawdzenia ręcznego w aplikacji lub na dwóch kontach. Opisz sprzeczności zamiast wybierać wygodniejsze źródło.
- Korzystaj tylko z materiałów publicznych. Do badania używaj publicznych źródeł. Dostępu do repozytorium użyj wyłącznie do przekazania raportu, jeśli jest dostępny. Unikaj przypisywania aplikacjom skuteczności, retencji i przewagi cenowej bez odpowiednich danych.

## Wynik do przekazania Codexowi

1. **Wniosek w maksymalnie pięciu zdaniach.** Które elementy Fair Play mają odpowiedniki? Co nadal wygląda na lukę? Co może obalić tę ocenę?
2. **Tabela porównawcza.** Produkt, rynek i cena, obustronna zgoda, ponowna zgoda, wsparcie startu, poprawka i rozliczenie. W komórkach podaj status i odnośnik do dowodu.
3. **Rejestr kluczowych tez.** Jedna linia na tezę. Kolumny: ID, funkcja, produkt, status, dowód, URL, data dostępu, rynek lub plan, ograniczenie.
4. **Trzy priorytety.** Wskaż, co zachować w klikalnym prototypie, co odłożyć i jaki jeden scenariusz ręczny najlepiej rozstrzygnie pozostałą wątpliwość. Odróżnij rekomendację od ustalenia źródłowego.


## Przekazanie przez pull request na GitHubie

- Repozytorium: `tomaszgrzywnowicz-gif/Aplikacja-Fair-Play`. Gałąź bazowa: `main`. Gałąź raportu: `research/gemini-konkurencja`. Plik: `research/gemini/konkurencja-start-i-zgoda.md`.
- Jeśli masz dostęp i narzędzia do zapisu, utwórz gałąź od istniejącej `main`, dodaj raport i otwórz PR pod tytułem **Badanie Gemini: zgoda przed zadaniem i rozpoczęcie na czas**. W opisie podaj zakres, najważniejsze ustalenia wraz z ID tez, ograniczenia i konkretne pytania do Codexa. Zwróć rzeczywisty URL PR. Pozostaw scalenie właścicielowi.
- Jeśli brakuje dostępu, narzędzia zapisu lub gałęzi bazowej, podaj konkretny brak. Zwróć gotowy plik Markdown, tytuł i opis PR do użycia przez właściciela lub uprawnionego Codexa. Użyj powyższej ścieżki i nazw gałęzi. Nie podawaj fikcyjnego URL ani statusu publikacji.
- Jeśli otrzymasz uwagi z recenzji, zaktualizuj raport na tej samej gałęzi i odnieś się do ID tez w wątku PR. Przy braku dostępu zwróć poprawiony raport i gotową odpowiedź do wklejenia w tym samym wątku.
