---
title: De fleste apps mangler et agent-interface
description: En AI-agent er kun så god som de redskaber og den kontekst, den får. Derfor har jeg bygget en skill, der genererer en CLI/MCP-wrapper til en hjemmeside.
---

En AI-agent er kun så god som de redskaber og den kontekst, den får.

Alligevel mangler de fleste apps, jeg bruger til daglig, et agent-interface. CLI og MCP-servere findes allerede, og [WebMCP](https://developer.chrome.com/docs/ai/webmcp) er på vej, men jeg møder dem sjældent. I stedet må min agent bruge browseren, og det er stadig en langsom proces.

Så jeg har bygget en skill, der genererer en CLI/MCP-wrapper til en hjemmeside. Som i godt MCP tool design tager skillen udgangspunkt i use cases: Du udfører de handlinger, siden skal løse for dig, og skillen samler handlingerne i kommandoer, som AI-agenter eller andre systemer kan bruge. Hver wrapper bliver tjekket automatisk hver dag, og en cloud-agent kan selv rette koden, når en side ændrer sig.

Foreløbig er der kommet en række personlige plugins ud af skillen og dertil to hjemmesider, der henter deres data via wrapperne: [boligher.dk](https://boligher.dk) (lejeboliger i København) og [kbh.hvaskerder.dk](https://kbh.hvaskerder.dk) (hvad sker der i København).

Skillen ligger her: [github.com/hoaj/site-cli-creator](https://github.com/hoaj/site-cli-creator)

Skillen virker stabilt, men det burde ikke være nødvendigt selv at bygge et agent-interface.

Tilbyder virksomheder ikke selv et agent-interface, finder brugerne, både kunder og medarbejdere, deres egen vej. Den vej tager sjældent hensyn til brugeroplevelse, sikkerhed, vilkår, mersalg eller serverbelastning.

Det bliver snart meget lettere at tilbyde et agent-interface. Når WebMCP er ude af testfasen, kan virksomheder relativt let genbruge deres frontend-logik.

Jeg håber, at virksomheder prioriterer agent-interfaces, inden det er for sent. Google Search er allerede [på vej fra at søge til at handle på brugerens vegne](https://blog.google/products-and-platforms/products/search/book-travel-ai-mode/).
