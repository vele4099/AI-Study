# AI Study
Overview

## AI Study is a MERN-stack study platform designed to help students create, organize, and review flashcards using AI-assisted generation. The application focuses on reducing study preparation time while providing a structured environment for active recall and long-term retention.

-Planned Pages
1. Authentication
User login
User registration
Guest access
Session handling
2. Dashboard
Study deck overview
Recently created decks
Quick access to study materials
3. Study
Flashcard review interface
Active recall workflow
Deck progress tracking
4. Create Deck
Manual flashcard creation
Batch text input
AI-generated flashcards using Ollama
Flashcard preview before saving
Core Features
Authentication

Users may log in, register, or continue as a guest. Sessions are maintained to provide access to saved study materials.

##Flashcard Generation

Users can enter notes or study material and generate structured flashcards using a locally hosted Ollama model.

##Flashcard Management

**Users can:**

*Create decks*
*Save decks*
*Edit decks*
*Delete decks*
*Organize study materials*
*Study Interface*

## Users review flashcards using active recall techniques through an interactive study environment.

## System Architecture
### Technology Stack
MongoDB
Express.js
React
Node.js
Ollama (Local AI Model)
Data Model

The application stores:

Users
Decks
Flashcards

using separate Mongoose schemas and referenced collections.

AI Pipeline

User input is processed by an Ollama-powered backend service which generates structured flashcard content before persistence to the database.

Functional Requirements
User authentication and session management
Deck creation and management
Flashcard generation from text input
Flashcard persistence using MongoDB
Active recall study sessions
Input validation and error handling
Non-Functional Requirements
Performance

The system should provide responsive study workflows and acceptable local AI generation times.

Data Integrity

All user, deck, and flashcard data is validated through Mongoose schemas before persistence.

Security

Authentication and protected routes ensure users can only access their own study materials.

Future Enhancements
Study analytics
Retention metrics
Assignment priority tracking
Pomodoro timer integration
Context-aware AI study assistant