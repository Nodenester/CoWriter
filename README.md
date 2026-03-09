# CoWriter

> **Archived** -- This project is no longer maintained.

Built January--February 2023.

An AI-powered writing copilot that suggests sentence completions as you type in any text field on the web. One of the earliest AI writing assistants, built when the OpenAI API had just become widely accessible.

## What it does

- **Chrome Extension** injects into any webpage, detects the active text input (standard inputs, textareas, and contentEditable elements), and displays ghost-text completion suggestions inline -- triggered via keyboard shortcut (Ctrl+B)
- **Backend API** (C#/.NET 7) receives partial text and optional context, calls the OpenAI Completions API (GPT-3.5 Turbo), and returns the suggested continuation
- **Google Extension** variant adds Firebase Authentication (Google sign-in) so usage could be tied to user accounts

The extension wraps the active input element in a container and uses CSS pseudo-element overlays (`::after` with `data-placeholder`) to render suggestion text that visually continues from the cursor position without modifying the actual input value.

## Project structure

```
CoWriterApi/              C#/.NET 7 Web API -- sentence completion endpoint using OpenAI
CoWriter-Extention1.0/    Chrome extension with Firebase Auth (login flow)
CoWriter-GoogleExtention/  Chrome extension variant with Firebase + Google Docs support
CoWriterTextEditor/       Core text editor extension -- inline ghost-text suggestions
JustTextModifier/         Minimal standalone text modifier extension (early prototype)
Test-GoogleExtention/     Test version of the extension
test-4-FirebasAuth/       Firebase Auth integration test
```

## Tech stack

- **API**: C# / .NET 7, ASP.NET Core Web API, Swagger/OpenAPI
- **AI**: OpenAI GPT-3.5 Turbo (Completions API)
- **Extensions**: Chrome Manifest V3, vanilla JavaScript
- **Auth**: Firebase Authentication, Google OAuth2
- **Frontend**: HTML/CSS/JS (no frameworks)

## Setup

1. Add your OpenAI API key in `CoWriterApi/CoWriterApi/Controllers/SACController.cs`
2. Add your Firebase config in the extension `background.js` / `firebase.js` files
3. Load the extension in Chrome via `chrome://extensions` (Developer Mode > Load unpacked)
4. Run the API with `dotnet run` in the `CoWriterApi/CoWriterApi/` directory

## License

MIT
