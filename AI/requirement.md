# Catat AI: A Conversational Expense Tracker — MVP Project Specification

## Project Overview

Build a modern AI-powered conversational expense tracker named web application 'Catat AI'.

The application allows users to add transactions using:

- natural language conversation
- receipt image upload

AI will parse the transaction and return a confirmation card before saving the transaction into local storage.

The application focuses on:

- conversational UX
- modern fintech UI
- lightweight MVP architecture
- fast and responsive experience

This is an MVP project intended for rapid development within 2 days while still delivering a polished and impressive AI-integrated experience.

---

# Core MVP Features

## 1. Conversational Transaction Input

Users can type natural language transactions such as:

- "ngopi 28 ribu"
- "gaji freelance 2 juta"
- "isi bensin 100rb"

AI should extract:

- transaction title
- amount
- type (income / expense)
- category

After parsing, AI responds with a confirmation card inside the conversation flow.

Example:

AI:

- Title: Ngopi
- Amount: Rp28.000
- Category: Food & Beverage

Actions:

- Confirm
- Cancel

Transactions are ONLY saved after user confirmation.

---

## 2. Receipt Scanner (Gemini Vision)

Users can upload receipt images.

Gemini Vision extracts:

- merchant
- amount
- category
- date
- title

AI then displays a confirmation card before saving.

This feature is intended as the "wow factor" during presentation/demo.

---

## 3. Dashboard

Dashboard contains:

- current balance
- total income
- total expense
- simple spending chart
- AI spending insight

Example insight:
"You spent most of your money on food this week."

---

## 4. Transaction History

Simple transaction list:

- icon/category
- title
- amount
- timestamp

Optional:

- delete transaction

Avoid advanced CRUD features.

---

# UI / UX Direction

## Design Style

Modern fintech + AI assistant aesthetic.

The application should feel like:

- ChatGPT
- modern finance app
- AI productivity tool

NOT like:

- accounting software
- enterprise ERP dashboard

---

# Theme

## UI Style

- Material 3 inspired
- clean spacing
- rounded corners
- glass / elevated cards
- subtle shadows
- soft gradients

---

# Color Palette

Finance-inspired modern palette:

- dark neutral background
- emerald / teal accent
- subtle cyan highlights

Suggested feeling:

- premium fintech
- AI-native product
- modern SaaS

---

# Typography

Typography should feel modern and expressive:

- bold section headers
- poppy visual hierarchy
- clean readable body text

Recommended fonts:

- Inter
- Poppins

---

# Responsive Layout

## Desktop / Wide Screen

Use:

- Navigation Rail / Sidebar

Layout:

- left navigation rail
- center conversation area
- right finance summary panel

---

## Mobile / Small Screen

Use:

- Bottom Navigation

Tabs:

- Chat
- History
- Dashboard

The app should be fully mobile-friendly and optimized for mobile-first interaction.

---

# Chat UX Requirements

## Conversation Flow

- user bubble
- AI response bubble
- transaction confirmation card
- loading state
- typing indicator

---

## Chat Input

Fixed bottom input area similar to:

- ChatGPT
- WhatsApp

Includes:

- text input
- upload receipt button
- send button

---

# Architecture

Use Clean Architecture principles.

Project should be modular, scalable, and easy to maintain.

---

# Frontend Stack

## Framework

- React
- TypeScript

---

## Styling

- TailwindCSS

---

## State Management Pattern

Use MVI (Model View Intent) architecture.

Recommended flow:

- Intent
- State
- Reducer
- View

State should be predictable and centralized.

---

## Frontend Responsibilities

- localStorage persistence
- conversation state
- pending transaction state
- responsive layout
- dashboard calculations

---

# Backend Stack

## Runtime

- NodeJS

## Framework

- Express

## Language

- TypeScript

---

# Backend Responsibilities

Backend only handles:

- Gemini API integration
- transaction parsing
- receipt image analysis

No authentication required.

No database required.

---

# AI Integration

Use Gemini API for:

- natural language transaction parsing
- receipt image extraction
- simple financial insights

AI should return structured JSON responses.

---

# Suggested API Endpoints

## POST /parse-transaction

Parse natural language expense input.

---

## POST /scan-receipt

Analyze uploaded receipt image.

---

## POST /generate-insight

Generate simple spending insight.

---

# Data Storage

Use browser localStorage only.

No cloud sync.
No user authentication.
No server database.

---

# Project Structure

Project contains two directory for Frontend and Backend.

## Suggested Frontend Structure

src/

- core/
- features/
- shared/
- ui/
- hooks/
- services/
- store/
- layouts/

---

## Suggested Backend Structure

src/

- modules/
- services/
- routes/
- controllers/
- middleware/
- utils/

---

# Important Scope Guardrails

DO NOT ADD:

- authentication
- realtime chat
- websocket
- PostgreSQL
- OCR engine
- vector database
- multi-user support
- cloud sync
- advanced analytics
- complicated filtering

Focus on:

- polished UX
- smooth AI interaction
- responsive design
- clean architecture
- presentation quality

---

# Product Positioning

This product should feel like:

"An AI-powered conversational finance assistant for quick and intelligent expense tracking."

NOT:
"A traditional accounting application."

---

# Goal

Deliver a polished AI-integrated MVP that:

- looks modern
- demonstrates practical AI usage
- has clean UX
- is technically feasible within 2 days
- creates strong presentation impact
