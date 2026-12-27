# Spring AI Simple Chatbot

A simple AI chat application with a Spring Boot back end, a React front end and Google Gemini. Ask a question and get a beginner-friendly, step-by-step explanation, with code when needed.

## Features

- Step-by-step answers written for beginners
- Formatted responses, with Java syntax highlighting and a copy button
- Question history saved in your browser
- Stop a request or try it again
- Light and dark mode, and a mobile-friendly layout

## Tech stack

| Part | Technology |
|------|------------|
| Back end | Java 21, Spring Boot 4.2.1, Spring AI 2.1.1 |
| AI model | Google Gemini (`gemini-3.5-flash-lite`) |
| Front end | React 19, Vite 8 |

## Project structure

```
.
├── BackEnd/
│   └── Spring-Ai-Demo/    # Spring Boot application
└── frontend/              # React application
```

## Getting started

### Prerequisites

- JDK 21
- Node.js 20.19+ or 22.12+
- A Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey)

### 1. Set your API key

In `BackEnd/Spring-Ai-Demo/src/main/resources/application.properties`, make sure this line reads:

```properties
spring.ai.google.genai.api-key=${GEMINI_API_KEY}
```

Then set the environment variable in the terminal you will use for the back end:

```bash
# macOS / Linux
export GEMINI_API_KEY=your-api-key

# Windows PowerShell
$env:GEMINI_API_KEY="your-api-key"
```

In IntelliJ IDEA, you can instead add it under **Run → Edit Configurations → Environment variables**.

### 2. Run the back end

```bash
cd BackEnd/Spring-Ai-Demo
./mvnw spring-boot:run        # Windows: .\mvnw.cmd spring-boot:run
```

It runs on http://localhost:8080.

### 3. Run the front end

In a second terminal, from the project root:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. During development, Vite forwards `/chat` requests to the back end.

## API

`POST /chat`

```bash
curl -X POST http://localhost:8080/chat \
  -H "Content-Type: application/json" \
  -d '{"question": "What is dependency injection?"}'
```

The response is the answer as plain text, which may contain Markdown.

## Limitations

- Each question is answered on its own. The model does not remember earlier messages.
- Answers are limited to 1000 output tokens, so long ones may be cut off. Change `max-output-tokens` in `application.properties` to adjust this.
