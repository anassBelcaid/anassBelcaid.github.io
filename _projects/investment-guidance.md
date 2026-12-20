---
layout: research-project
title: Guidance assistant for investment services
description: Helping visitors find relevant procedures in the Tangier investment center’s documents.
category: language
year: 2025
institution: Tangier investment center
importance: 1
---

Visitors often know what they want to accomplish but do not know the name of the procedure they need. This collaboration explored how a conversational assistant could bridge that gap.

## Approach

The assistant uses retrieval-augmented generation (RAG). It searches the center’s reference material for passages relevant to a question, then passes those passages to a locally hosted language model to formulate a response.

A key design question is how the assistant should respond when the documents support several interpretations or do not contain an answer.
