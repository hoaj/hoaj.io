---
title: Forstå opgaven bedre og udfør mindre
description: En AI-agent kan overtage udførelsen. Men agenten kan ikke gætte, hvad opgaven skal føre til, eller hvordan vi arbejder. Begge dele skal vi skrive ned.
---

Ledelsen vil vide, hvad kunderne klager mest over. Jeg kan bede en AI-agent om hjælp på to måder.

Jeg kan forklare, hvordan opgaven skal løses:

> Hent de seneste 200 kundefeedbacks, gruppér dem efter tema, og tæl, hvor mange der hører til hvert tema. Skriv en opsummering på højst ti linjer.

Eller jeg kan forklare, hvad svaret skal bruges til:

> Brug vores kundefeedback-skill. Ledelsen skal beslutte, hvad supportteamet prioriterer i næste kvartal. Det vigtigste er at finde de problemer, der får kunder til at opsige.

I den første prompt bruger jeg kræfterne på udførelsen. I den anden prompt bruger jeg kræfterne på at forstå opgaven. Når en agent kan klare udførelsen, er det forståelsen, der gør forskellen.

Vi har altid løst opgaver i fem trin: forstå opgaven (1), udforsk metoder (2), vælg metode (3), behersk metoden (4) og udfør (5). De to sidste trin har taget det meste af tiden. Skulle en opgave løses i Excel, måtte vi først lære formlerne og derefter bygge arket op og rette fejl, indtil tallene stemte.

Nu kan en agent udføre opgaven (5), og vi behøver ikke længere at beherske metoden (4) i alle detaljer. I stedet skal vi kunne beskrive, hvordan metoden skal bruges. Men der er to ting, agenten ikke kan gætte.

Den første ting er, hvad opgaven skal føre til. Agenten kan foreslå en metode og tjekke sit eget arbejde undervejs, men vi må fortælle agenten, hvad et godt resultat er. Som udvikler oplever jeg, at jo mere umage jeg gør mig, før agenten går i gang, desto bedre bliver resultatet.

Den anden ting er, hvordan vi arbejder. Vores viden, arbejdsgange og regler findes ofte kun i hovedet på os. Uden den viden kan agenten højst løse en generisk udgave af opgaven.

Begge dele skal vi skrive ned. Hvad opgaven skal føre til, skriver vi i prompten, for formålet er nyt fra gang til gang. Hvordan vi arbejder, skriver vi ned én gang i en skill: en mappe med instruktioner og eventuelt kode, som agenten kan slå op i.

Her ligger forskellen på de to prompts i begyndelsen. Den første prompt må forklare, hvordan kundefeedback skal analyseres. Den anden prompt henviser til en skill, hvor metoden allerede er beskrevet, og kan nøjes med at handle om formålet.

Du behøver ikke skrive din første skill fra bunden. Vælg en opgave, du ofte løser, og bed agenten udspørge dig om, hvilke trin du går igennem, og hvad du tjekker undervejs. Bagefter kan agenten samle dine svar i en skill.

Næste gang kan du bruge tiden på at forstå opgaven og overlade udførelsen til agenten.
