# Security Policy

## Supported Versions

| Version | Supported          |
|---------|--------------------|
| 1.0.x   | ✅ Currently supported |

## Reporting a Vulnerability

SVG Forge Lab is a client-side-only static web application with **zero server-side code** and **zero dependencies**. The attack surface is minimal by design.

However, if you discover a security issue (e.g., XSS via the live code editor, or a vulnerability in the injected SVG rendering), please report it responsibly:

1. **Do NOT open a public issue.**
2. Instead, email the maintainer directly or use GitHub's [private vulnerability reporting](https://docs.github.com/en/code-security/security-advisories/guidance-on-reporting-and-writing-information-about-vulnerabilities/privately-reporting-a-security-vulnerability) feature on this repository.
3. Include:
   - A description of the vulnerability.
   - Steps to reproduce.
   - Potential impact assessment.
   - Suggested fix (if any).

## Response Timeline

- **Acknowledgement:** Within 48 hours.
- **Assessment & Fix:** Within 7 days for confirmed vulnerabilities.
- **Disclosure:** Coordinated disclosure after a fix is deployed.

## Security Considerations

Since this is a purely client-side application:

- **No backend / no API** — There is no server to compromise.
- **No user data** — No authentication, no cookies, no data collection.
- **No dependencies** — No `node_modules`, no third-party JS libraries, no supply chain risk.
- **Code editor** — The live code editor injects SVG markup into a sandboxed preview area. It does not execute arbitrary JavaScript. However, SVG can contain `<script>` tags — contributors should be aware of this when extending editor functionality.

## Best Practices for Contributors

- Never introduce `eval()`, `Function()`, or `innerHTML` with unsanitized user input.
- SVG injection in the editor should remain limited to the preview container.
- Do not add third-party dependencies without explicit maintainer approval.

Thank you for helping keep SVG Forge Lab safe! 🔒
