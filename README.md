# Fair Play

Klikalny prototyp planu po szkole dla rodzica i nastolatka. Bazuje na [recenzji badania Gemini](https://github.com/tomaszgrzywnowicz-gif/Aplikacja-Fair-Play/blob/282c405dc1475e85b648058b64fe356965744300/research/gemini/recenzja-codex.md).

Uruchom w katalogu repozytorium polecenie `python3 -m http.server 3000` i otwórz `http://localhost:3000`.

## Scenariusz do demonstracji

1. W widoku nastolatka zaproponuj zmianę godziny nauki. Nowa wersja czeka na zgodę rodzica.
2. Przełącz widok, potwierdź i wróć do nastolatka. „Zaczynam” zapisuje godzinę z zegara urządzenia. Prototyp pozwala odegrać scenariusz o dowolnej porze.
3. Zgłoś wykonanie. Rodzic może odesłać zadanie z uwagą, a nastolatek zgłosić poprawkę.
4. Przejdź przez dodatkowe zakupy. Stawka 10 zł pojawia się w saldzie dopiero po zaliczeniu przez rodzica.

Dwa widoki działają na przykładowych zadaniach w jednej przeglądarce. Stan zapisuje się w localStorage. Przycisk „Zacznij od nowa” zeruje scenariusz po potwierdzeniu. Konta, powiadomienia i synchronizacja między urządzeniami należą do kolejnego etapu.
