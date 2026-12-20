# Integrative Weather Lab

**Name:** Jerson D. Rebusquillo
**Section:** LFCA322E020

A lightweight weather dashboard that fetches live data from the Open-Meteo REST API and displays it in the browser.

## Post-Lab Analysis

### 1. Control Flow Analysis

- **`fetch()` is an API.** It is the Fetch API, an interface that the browser exposes to JavaScript. My code calls `fetch()` and decides when to use it and what to do with the result, while the browser handles the actual networking behind the interface. Control stays with my code.
- **CSS styling approach/utility: none was applied in this lab.** If a library such as Bootstrap's utility classes or Tailwind had been used, it would be classified as a **library**, because my code would choose when to use it and remain in control. It would only be a **framework** if it dictated the structure or lifecycle of the application and called my code.
- **Open-Meteo is a (web/REST) API.** It is a remote service accessed over HTTP. The client initiates every request, and the server only responds when called. Control of the flow belongs to my client code, while the server controls only how it processes and answers each request.

The key distinction is **inversion of control**. With an API or a library, my code calls them and stays in control. With a framework, the framework calls my code.

### 2. Statelessness in REST

The Open-Meteo GET request is stateless because the server does not store any session or client context between requests. Each request is treated independently and contains everything the server needs to respond. The client must include the full endpoint URL and all required query parameters in every request: `latitude`, `longitude`, and `current_weather=true`. The server does not remember which city was requested previously.

### 3. Version Control Hygiene

Developing in `feat/weather-api-integration` isolates unfinished or possibly buggy work from `main`, which stays stable and working. A Pull Request adds a review step, so teammates can inspect the diff, catch errors, and discuss changes before they are merged. In a multi-developer environment, it also prevents conflicts and accidental overwriting that happen when several people push directly to `main`. Finally, it keeps a clear and traceable history, which makes it easy to review or revert a specific feature if something breaks.
