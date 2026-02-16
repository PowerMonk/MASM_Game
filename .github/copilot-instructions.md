# Project Overview

This repository contains the implementation of an educational web application called:

**8086 Interactive Trainer – Master the 8086 Architecture**

The purpose of this site is to teach students how the general-purpose registers of the Intel 8086 work, along with basic MASM instructions, through structured lessons and interactive practice exercises.

The main language of the site must be Spanish.
The site must support switching between Spanish and English through a language toggle button in the navigation bar.

No emojis must be used anywhere in the interface.

The project must be built using Astro and TailwindCSS.

---

# Design System

## General Design Principles

- Clean and academic.
- Technical and minimal.
- Inspired by code editors and development tools.
- No childish UI.
- No heavy gradients.
- No emojis.
- Clear visual hierarchy.
- Monospace font for code snippets and register values.

## Color Palette

- Background: #0f172a (dark slate)
- Surface panels: #1e293b
- Primary accent: Cyan (#06b6d4)
- Secondary accent: Soft purple (#8b5cf6)
- Text primary: #f1f5f9
- Text secondary: #cbd5e1
- Borders: #334155
- Registers must visually highlight when their value changes (subtle glow or border accent effect).

---

# Global Layout

Every page must include a top navigation bar with:

Left:

- Site name:
  "8086 Interactive Trainer - Master the 8086 Architecture"
  Clicking it must return to the Home page.

- Right:

Language toggle button (ES / EN)
Default language: Spanish.

Language switching must affect:

- All titles
- Buttons
- Lesson content
- Exercise text
- Placeholder text
- Labels

Do not hardcode language strings directly in components.
Use a centralized translation object or dictionary.

---

# Pages Structure

1. Home Page (/)

Main heading:
"Bienvenido, estudiante"

Subtitle:
"Aprende cómo funcionan los registros de propósito general del Intel 8086 a través de lecciones interactivas y práctica guiada. Elige dónde comenzar."

Two main buttons:

**Classroom**

Short description:
"Explora los registros y las instrucciones fundamentales del 8086 con explicaciones claras y ejemplos simples."

**Practice Lab**

Short description:
"Aplica lo aprendido resolviendo ejercicios interactivos paso a paso."

Buttons must be large, centered, and visually distinct.

---

2. Classroom Section (/classroom)

Layout:

Left side:
Aside element with:

Top filter buttons:

- All
- Registers
- Instructions

Below filters:
List of topics.

Registers:

- AX – Accumulator
- BX – Base Register
- CX – Counter Register
- DX – Data Register

Instructions:

- MOV – Move Data
- ADD – Addition
- SUB – Subtraction
- INC – Increment
- DEC – Decrement

When clicking any topic, the right content panel must display:

- Title
- Short, clear explanation
- Simple MASM example in monospace
- Brief explanation of what happens internally
- A button:
  "Practice this topic"

Astro’s Markdown support may be used for lesson content.

---

3. Practice Lab (/practice)

This section must support three entry flows:

1. If entered from Home:
   User must choose which instruction to practice.
2. If entered from a register explanation:
   User must choose which instruction to practice.
3. If entered from an instruction explanation:
   User goes directly to that instruction’s exercises.

---

# Practice Layout

Each exercise screen must contain:

Top section:
A register display panel showing:

AX
BX
CX
DX

Values must be displayed in hexadecimal (4-digit format, e.g. 0003h).

Below:
Exercise interaction area.

Right side:
Execution Log panel showing:

What instruction was executed

What changed

Why it changed

Exercises Per Instruction

Each instruction must have exactly 3 exercises.

There are 3 exercise types:

1. Token Arrangement

The user selects and arranges tokens to form a valid instruction.

Example goal:
"Add 3 to the AX register."

Available tokens:
ADD
AX
3
BX
MOV

The system must validate correctness and simulate execution.

2. Multiple Choice

Question with 4 possible answers.

Example:
"If AX = 3 and ADD AX, 2 is executed, what is AX?"

User selects one option.
Immediate feedback required.

3. Predict the Result

Scenario displayed as text:

"AX = 0003h, BX = 0004h. What is AX after ADD AX, BX?"

User types the answer in an input field.
Placeholder text must adapt to language.
Validate correctness.

---

# CPU Simulation Rules

Registers must be stored in a centralized state module.

Instructions must be implemented as pure functions:

- `mov(register, value)`
- `add(register, value)`
- `sub(register, value)`
- `inc(register)`
- `dec(register)`

All state changes must update:

- Register display
- Execution log

No real memory simulation required beyond conceptual explanation.

---

# Technical Requirements

- Use Astro for routing and layout.
- Use TailwindCSS for styling.
- Use TypeScript for CPU logic.

Separate concerns:

- UI components
- CPU logic
- Exercise logic
- Translations

- Avoid unnecessary frameworks.
- No backend required.
- No emojis anywhere.
- No inline styles.
- Keep code clean and modular.

---

# Accessibility

- Clear contrast between background and text.
- Buttons must have hover states.
- Focus states must be visible.
- Inputs must be labeled properly.

---

# Code Style

- Clean, readable, academic.
- Descriptive variable names.
- No excessive comments.
- No console logs in production code.

---

# Final Goal

The final result must feel like a modern university-level interactive CPU simulator that teaches:

- AX, BX, CX, DX
- MOV, ADD, SUB, INC, DEC
- Basic understanding of execution flow
- Conceptual behavior of instructions

The application must prioritize clarity, pedagogy, and structured learning.
