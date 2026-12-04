# DESIGN.md — ZAZ Oława (strona) v1

Źródło prawdy: `brandbook/brandbook.config.json` i `ZAZ_Brand_Book_v1.html`. Ten plik opisuje wdrożenie na stronie.

## Podmiot i cel
Zakład Aktywności Zawodowej w Oławie (Stowarzyszenie Pomocy Dzieciom „Tęcza”, KRS 0000083236). Dwa działy: Restauracja Chochelka, dział porządkowo-ogrodniczy. Cel strony: telefony z zamówieniami, zlecenia od wspólnot, kontrahenci B2B z ulgą PFRON. Najważniejsza wartość: rehabilitacja zawodowa i społeczna przez pracę.

## Wywołane skille
generator-wizytowek, brand-book (tryb PEŁNY), ui-ux-pro-max (design-system: Swiss/minimal; przyjęto zasady czytelności i kontrastu, odrzucono paletę róż+niebieski i Lexend jako niezwiązane z firmą), impeccable (craft-floor: bez etykiet nad nagłówkami, motyw ruchu, stany), humanizer (przegląd copy), chrome-browser (odczyt FB). Nieużyte: frontend-design, design-critique (krytyka zrobiona ręcznie na zrzutach).

## Ziarna i kombinacja
Ziarna: chochla w logo Chochelki; tęcza Stowarzyszenia; codziennie inna karta menu; kwit/faktura (ulga PFRON); klatka schodowa i chodnik; „porcje ogromne” z opinii.
Kombinacja: układ „karta i kwit” × szeryf redakcyjny (Newsreader) × kolor z logo (czerwień Chochelki, niebieski ZAZ, tęcza ZAZ jako akcent) × hero typograficzny z rysowanymi łukami × sygnatura: cztery łuki w kolorach tęczy z logo.
Złamana konwencja: strony ZAZ zaczynają od instytucji i przepisów; ta zaczyna od czynności klienta („Zamawiasz obiad.”).

## Tokeny (v1.1: paleta z logo ZAZ i Chochelki)
| token | light | dark | rola / źródło |
|---|---|---|---|
| --paper | #FAF8F5 | #121214 | ciepła biel |
| --surface | #FFFFFF | #1C1C20 | karty, kwity |
| --ink | #1B1B1F | #F2EFEA | czerń chochli |
| --muted | #5E5A57 | #A8A39E | tekst pomocniczy |
| --line | #E4DFD9 | #2E2C2B | linie 1 px |
| --chochla | #C01824 | #F0626B | jedyny kolor akcji (pismo Chochelki) |
| --zaz | #005F8F | #5BBDEB | niebieski ZAZ do tekstu/struktury |
| --zaz-bright | #009CD8 | #5BBDEB | niebieski z logo: linie, pasek faktów |
| --ogrod | #3E6B12 | #A9D45A | zieleń z limonki: dział ogrodniczy |
| --y --m --v --l | #FCCC00 #E42484 #A8609C #90C018 | jw. | tęcza/postacie z logo: łuk hero, punktory, ramki opinii, linie misji |
| --tomato --orange --parsley | #E02424 #EE8022 #6E9440 | jw. | warzywa nad chochelką: kropki kategorii menu, znacznik restauracji |

Kontrast: czerń/biel 16,2:1; szarość/biel 6,4:1; biel na czerwieni 6,2:1; czerwień/biel 5,8:1; niebieski ZAZ/biel 6,5:1; zieleń/biel 6,0:1; tryb ciemny tekst 15+:1, akcja 6,1:1. Kolory logo w pełnym nasyceniu tylko jako dekoracja (≤4 px lub łuk), nigdy jako tekst.

## Logotypy
`img/logo-zaz.webp` (pełne, z pliku od Fabiana, tło usunięte), `img/logo-zaz-znak.webp` (bez napisu, navbar), `img/logo-chochelka.webp` (wycięte z karty menu 04.12.2026). Na ciemnym tle zawsze biała plakietka. TODO: wektory od dyrekcji.

## Typografia
Newsreader (nagłówki, 450–500, kursywa do drugiej części hasła), Source Sans 3 (tekst 17 px/1.6). Oba OFL, latin + latin-ext, lokalnie w `fonts/`.

## Kompozycja (łamanie schematu)
Każda sekcja ma własne wcięcie (`--sl`, `--sr` w clamp/vw). Nakładanie: pasek faktów na hero, kwit „Dla firm” na pasmo misji. Przejścia łukiem (`.arc-top`) w paśmie misji, callout, ciemnych sekcjach podstron. Skala: słowo „praca” konturem, numer telefonu 7,5 rem. Obiekty: kafle obrócone −0,8°/1,1°, karta menu 1,2°, kwit z ząbkami, karteczki opinii. Faktury tła (SVG proceduralne): papier, linie, łuki, liść.

## Ruch
Scena wejścia: łuki rysowane w hero. Przejścia między podstronami: View Transitions (Chrome/Edge). Navbar: linia pod spodem po scrollu, wskaźnik podstrony przesuwa się za kursorem, menu mobilne odsłaniane clip-path z kolejnymi pozycjami. Kafle: łuk wypełnia kafel od miejsca wejścia kursora. Wszystko wyłączone przy prefers-reduced-motion.

## CTA
| miejsce | akcja |
|---|---|
| navbar | telefon działu właściwego dla podstrony |
| hero | Zamów obiad (tel.) + Sprzątanie i zieleń |
| callout na końcu każdej podstrony | duży numer + kopiuj |
| mobile | dolny pasek „Zadzwoń” po 420 px |
| kontakt | formularz mailto (4 pola, 1 wymagane) |

## Zdjęcia i grafiki
Brak zdjęć na stronie. Zdjęcia z FB to głównie kostiumowa impreza (nie pasuje do „profesjonalnie, bez kiczu”; wizerunki pracowników). Wszystkie grafiki to autorskie SVG (łuki, ikony, faktury) generowane w CSS; żadnych grafik AI. Lista kadrów do sesji: `brandbook/image_prompts.md`.

## Do uzupełnienia (TODO)
Logo ZAZ i Chochelki w wektorze (obecnie PNG/WebP); logo PFRON i formuła oznaczenia; nazwisko dyrektor Edyty i imiona kadry; godziny otwarcia sali; koszt dowozu powyżej progów; numer rachunku do darowizn; potwierdzenie opisu ulgi PFRON przez dyrekcję/księgowość; zgoda na podpis „Strona: Adrian Wojtasik”.
