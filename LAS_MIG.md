# Music Café – separata låtsidor för GitHub Pages

Paketet innehåller 16 låtsidor, index.html med alla direktlänkar och assets/ med bilder, stil och spelarfunktioner. MP3- och MP4-filer ingår inte. Paketet innehåller också Music_Cafe_Bladderbok.html med en diskret Låtarna-länk tillbaka till index.html.

## Lägg filerna på rätt plats

1. Packa upp ZIP-filen.
2. Lägg paketets innehåll i GitHub-repots rot. Behåll mappen assets/ med dess innehåll.
3. Lägg de 16 MP3-filerna och de MP4-filer du har i samma mapp som HTML-sidorna.
4. Behåll filnamnen exakt. GitHub skiljer på stora och små bokstäver.

Exempel: 15Nar_du_dansar.html, 15Nar_du_dansar.mp3 och 15Nar_du_dansar.mp4 ligger bredvid varandra. En ny video upptäcks när sidan laddas om, utan ändring i koden.

## Aktivera GitHub Pages

1. Öppna repot på GitHub → Settings → Pages.
2. Under Build and deployment väljer du Deploy from a branch.
3. Välj main och /(root), därefter Save.
4. När webbplatsen är publicerad visar GitHub din webbplatsadress.
5. Öppna en låtsida och använd Kopiera länken till låten. Det är den publicerade GitHub Pages-adressen du ska dela, inte github.com-adressen till kodfilen.

Om repot heter music-cafe blir mönstret för en projektwebbplats:
https://DITT-ANVANDARNAMN.github.io/music-cafe/15Nar_du_dansar.html
Detta är en mall, inte en redan publicerad adress.

## Uppspelning

Startsidan visar fyra låtar per rad på en stor skärm. Varje låtkort har en egen ljudspelare och, när MP4-filen finns, en videoknapp. Klick på bilden eller låttiteln öppnar låtens separata sida. Bara en ljudkälla spelas åt gången.

Inget spelas automatiskt. Användaren väljer ljudspelaren eller musikvideon. Videoknappen visas bara när den matchande MP4-filen kan läsas. Videoval startar uppspelning och begär helskärm. Esc eller videospelarens knapp lämnar helskärm och ger mindre video på sidan. Vissa webbläsare kan kräva att användaren trycker på spelarens egen helskärmsknapp.

Sidorna använder relativa länkar och fungerar även från en publicerad undermapp. Om du redan har en index.html du vill behålla: använd låtsidorna och assets/ utan att ersätta din egen startsida.

## Videofiler på GitHub

En vanlig Git-fil får vara högst 100 MiB. Webbuppladdning har lägre filgräns. Om en MP4 är för stor, exportera den mindre eller ordna separat webbåtkomlig lagring innan publicering. Git LFS kan inte användas för att servera filer direkt i GitHub Pages.

## Officiella instruktioner

https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github
https://docs.github.com/en/pages/getting-started-with-github-pages/about-github-pages

## Låtsidor

01. [We Love Musicals](01We_Love_Musicals.html)
02. [Music Café](02Music_Cafe.html)
03. [Turn it Up](03Turn_It_Up.html)
04. [Gate Nine](04Gate_Nine3.html)
05. [Give Me the Stage](05Give_Me_The_Stage.html)
06. [I Blew It](06I_Blew_It.html)
07. [Could It Be You?](07Could_It_Be_You.html)
08. [The Game Plan](08The_Game_Plan.html)
09. [Whoops!  How Can He Not Know?](09Whoops_How_Can_He_Not_Know.html)
10. [Make It Brighter](10Make_It_Brighter.html)
11. [Are They Ready  for You?](11Are_They_Ready_For_You.html)
12. [When the Light Hits](12When_The_Light_Hits.html)
13. [What A Day](13What_A_Day.html)
14. [I’m Not Done](14Im_Not_Done.html)
15. [När du dansar](15Nar_du_dansar.html)
16. [You Know Me,  I Know You](16You_Know_Me_I_Know_You.html)

## Navigering och delning

Startsidan har Låtarna (index.html) och Musikalen (Music_Cafe_Bladderbok.html) uppe till höger. Blädderboken länkar diskret tillbaka till Låtarna.

De 16 enskilda låtsidorna har inga navigeringslänkar till andra låtar, startsidan eller musikalen. Besökaren använder webbläsarens bakåtknapp om hen kom från en annan sida. Kopiera länken till låten finns kvar och kopierar bara den aktuella sidans adress.

Att ta bort navigering innebär inte åtkomstskydd. Filer som publiceras på en offentlig GitHub Pages-webbplats är offentliga även om en sida inte länkar till dem.
