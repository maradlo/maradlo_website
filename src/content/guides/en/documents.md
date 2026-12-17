---
title: How a chatbot over company documents works
metaTitle: "Chatbot over company documents: how it works | Maradlo"
description: "A chatbot over company documents (RAG) first finds the right passages, then answers from them. How it works, where it fails and what to prepare."
date: 2026-12-17
---

A chatbot over company documents first searches your files for passages related to the question, and only then does a language model write an answer from them. The method is called RAG, short for retrieval-augmented generation. It makes it possible to show the source of each answer and to update documents without training a model.

## What happens when someone asks a question

1. The documents are split into short parts in advance and stored in a search index that compares meaning, not just words.
2. The question is compared with these parts and the closest few are selected.
3. The model receives the question and the selected passages, with an instruction to answer only from them.
4. The user sees the answer and a link to the document it came from.

## How it differs from an ordinary chatbot

| | Rule-based chatbot | General AI chatbot | Chatbot over documents |
| --- | --- | --- | --- |
| Where answers come from | Prepared scripts | General knowledge | Your documents |
| Questions in your own words | Often misunderstood | Understood | Understood |
| Shows the source | No | Not always | Yes |
| Changing a fact | Edit the script | Out of your hands | Replace the document |

## Where it tends to fail

**Conflicting documents.** If three versions of the same policy sit on the drive, the chatbot may pick the wrong one. Old versions have to go before launch.

**Scanned tables.** A badly read scan gives a badly read answer. Important tables are worth converting to text and checking.

**Access rights.** The chatbot must not reveal salaries just because someone asked. Document permissions have to apply to the search too.

**Questions without an answer.** A good chatbot says it doesn't have the information and offers a person to contact.

## What to prepare

- A list of documents, with the valid ones marked
- Thirty real questions with correct answers
- A decision on who may access what
- Someone who will keep the documents up to date

The questions and answers serve as a test. The chatbot takes it again after every change to the documents or the model, and you can see straight away whether it got better.
