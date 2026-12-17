---
title: Ako funguje chatbot nad firemnými dokumentmi
metaTitle: "Chatbot nad firemnými dokumentmi: ako funguje | Maradlo"
description: "Chatbot nad firemnými dokumentmi (RAG) najprv nájde správne pasáže a až potom z nich odpovie. Ako funguje, kde zlyháva a čo pripraviť."
date: 2026-12-17
---

Chatbot nad firemnými dokumentmi najprv vyhľadá vo vašich súboroch pasáže, ktoré súvisia s otázkou, a až potom z nich jazykový model zostaví odpoveď. Postup sa volá RAG, z anglického retrieval-augmented generation. Vďaka nemu sa dá pri odpovedi ukázať zdroj a dokumenty aktualizovať bez trénovania modelu.

## Čo sa deje po položení otázky

1. Dokumenty sa vopred rozdelia na krátke časti a uložia do vyhľadávača, ktorý porovnáva význam, nie len slová.
2. Otázka sa porovná s týmito časťami a vyberie sa niekoľko najbližších.
3. Model dostane otázku aj vybrané pasáže s pokynom odpovedať len z nich.
4. Používateľ vidí odpoveď a odkaz na dokument, z ktorého pochádza.

## Čím sa líši od bežného chatbota

| | Chatbot s pravidlami | Všeobecný AI chatbot | Chatbot nad dokumentmi |
| --- | --- | --- | --- |
| Odkiaľ odpovedá | Z pripravených scenárov | Zo všeobecných znalostí | Z vašich dokumentov |
| Otázka vlastnými slovami | Často nerozumie | Rozumie | Rozumie |
| Ukáže zdroj | Nie | Nie vždy | Áno |
| Zmena informácie | Úprava scenára | Nemáte ju v rukách | Výmena dokumentu |

## Kde zvykne zlyhať

**Protichodné dokumenty.** Ak na disku ležia tri verzie tej istej smernice, chatbot si môže vybrať nesprávnu. Pred spustením treba staré verzie vyradiť.

**Naskenované tabuľky.** Zle prečítaný sken dá zle prečítanú odpoveď. Dôležité tabuľky sa oplatí previesť do textu a skontrolovať.

**Prístupové práva.** Chatbot nesmie prezradiť mzdy len preto, že sa naň niekto opýtal. Práva k dokumentom musia platiť aj pri vyhľadávaní.

**Otázky bez odpovede.** Dobrý chatbot povie, že informáciu nemá, a ponúkne kontakt na človeka.

## Čo si pripraviť

- Zoznam dokumentov s vyznačením tých, ktoré platia
- Tridsať skutočných otázok so správnymi odpoveďami
- Rozhodnutie, kto k čomu smie mať prístup
- Človeka, ktorý bude dokumenty udržiavať

Otázky s odpoveďami slúžia ako skúška. Po každej zmene dokumentov alebo modelu ju chatbot absolvuje znova a hneď vidno, či sa zlepšil.
