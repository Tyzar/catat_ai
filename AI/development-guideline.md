# Development Rules

The frontend must strictly follow reusable component architecture principles.

Avoid duplicated UI implementation.

Every repeated UI pattern MUST be abstracted into reusable components.

---

# Component Design Principles

## Prioritize Reusability

Common UI elements should be reusable across features.

Examples:

- buttons
- cards
- input fields
- chat bubbles
- confirmation cards
- navigation items
- summary widgets
- transaction items

Avoid inline duplicated JSX.

---

# UI Component Structure

Suggested structure:

src/ui/

- button/
- card/
- input/
- modal/
- navigation/
- chat/
- transaction/
- dashboard/

---

# Chat Components

Conversation UI should be modularized into reusable components.

Examples:

- ChatBubble
- AssistantMessage
- UserMessage
- TypingIndicator
- ConfirmationCard
- ChatInputBar

---

# Dashboard Components

Examples:

- BalanceCard
- SummaryCard
- SpendingChartCard
- InsightCard

---

# Transaction Components

Examples:

- TransactionItem
- TransactionList
- CategoryBadge
- AmountLabel

---

# Component Rules

## Prefer Composition Over Duplication

Components should be composable and configurable through props.

Avoid creating nearly identical components with hardcoded differences.

---

# Styling Rules

Use Tailwind utility composition cleanly.

Avoid:

- giant inline className strings repeated everywhere
- duplicated styling patterns
- inconsistent spacing values

Extract reusable style patterns when necessary.

---

# State Management Rules

MVI architecture must remain predictable and clean.

Separate:

- UI state
- business state
- AI parsing state
- persistence logic

Avoid mixing:

- side effects
- UI rendering
- business logic

inside components.

---

# Clean Architecture Discipline

Frontend layers should be separated clearly:

- presentation
- domain
- data
- infrastructure

Components should NOT directly call APIs.

Use:

- services
- repositories
- actions/intents

as abstraction layers.

---

# Code Quality Expectations

The codebase should feel:

- scalable
- maintainable
- modular
- production-oriented

Even though this is an MVP project, architecture discipline is important.

Avoid:

- monolithic files
- messy state handling
- duplicated business logic
- tightly coupled UI

---

# Goal

The final project should demonstrate:

- modern frontend engineering practices
- reusable UI architecture
- scalable component structure
- clean separation of concerns
- maintainable AI-integrated application design
