---
title: Forstå opgaven bedre og udfør mindre
description: En AI-agent kan overtage udførelsen. Men den kan ikke gætte, hvad opgaven skal føre til, eller hvordan vi arbejder. Det skal vi skrive ned.
---

Ledelsen vil vide, hvad kunderne klager mest over. Jeg kan bede en AI-agent om hjælp på to måder.

Jeg kan forklare, hvordan opgaven skal løses:

> Hent de seneste 200 kundefeedbacks, gruppér dem efter tema, og tæl, hvor mange der hører til hvert tema. Skriv en opsummering på højst ti linjer.

Eller jeg kan forklare, hvad svaret skal bruges til:

> Brug vores kundefeedback-skill. Ledelsen skal beslutte, hvad supportteamet prioriterer i næste kvartal. Det vigtigste er at finde de problemer, der får kunder til at opsige.

I den første prompt bruger jeg kræfterne på udførelsen. I den anden bruger jeg dem på at forstå opgaven. Det er dér, de gør mest gavn, når en agent kan klare resten.

Vi har altid løst opgaver i fem trin: forstå opgaven (1), udforsk metoder (2), vælg metode (3), behersk metoden (4) og udfør (5). De to sidste trin har taget det meste af tiden. Skulle en opgave løses i Excel, måtte vi først lære formlerne og derefter bygge arket op og rette det, indtil tallene stemte.

Nu kan en agent udføre opgaven (5), og vi behøver ikke længere at beherske metoden (4) i alle detaljer. Vi skal i stedet kunne beskrive, hvordan den skal bruges. Men der er to ting, agenten ikke kan gætte.

Den første er, hvad opgaven skal føre til. Agenten kan foreslå en metode og tjekke sit eget arbejde undervejs, men vi må fortælle den, hvad et godt resultat er. Som udvikler oplever jeg det sådan: Jo mere umage jeg gør mig, før agenten går i gang, desto bedre bliver resultatet.

Den anden er, hvordan vi arbejder. Vores viden, arbejdsgange og regler findes ofte kun i hovedet på os. Så længe de bliver der, kan agenten højst løse en generisk udgave af opgaven.

Derfor skal vi skrive det ned, og det er det, en [skill](https://agentskills.io) er god til. Det er en mappe med instruktioner og eventuelt kode, som agenten kan slå op i. Når vi én gang har beskrevet, hvordan vi analyserer kundefeedback, behøver vi ikke forklare det igen. Det er derfor, den anden prompt kan nøjes med at handle om formålet.

Du behøver ikke starte med et tomt dokument. Vælg en opgave, du ofte løser, og bed agenten udspørge dig om, hvilke trin du går igennem, og hvad du tjekker undervejs. Bagefter kan den samle dine svar i en skill.

Næste gang kan du så bruge tiden på at forstå opgaven og lade agenten udføre den.
