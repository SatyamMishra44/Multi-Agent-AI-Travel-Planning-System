# 12 — Security

## Files in This Folder

| File | Purpose |
|------|---------|
| [Security-Overview.md](./Security-Overview.md) | Defense-in-depth approach |
| [JWT-Security.md](./JWT-Security.md) | Token security best practices |
| [OWASP-Top-10.md](./OWASP-Top-10.md) | Top 10 vulnerabilities and mitigations |
| [Input-Validation.md](./Input-Validation.md) | SQL injection, XSS prevention |
| [Secrets-Management.md](./Secrets-Management.md) | Environment variables, Vault |
| [CORS-Configuration.md](./CORS-Configuration.md) | CORS setup and why it matters |
| [Security-Headers.md](./Security-Headers.md) | CSP, HSTS, X-Frame-Options |
| [Rate-Limiting.md](./Rate-Limiting.md) | Protecting APIs from abuse |

---

## Security Layers

```
Layer 1: Network       → HTTPS (TLS), Firewall rules
Layer 2: API Gateway   → JWT validation, Rate limiting, CORS
Layer 3: Application   → Spring Security, @PreAuthorize, Input validation
Layer 4: Database      → Parameterized queries (JPA), Connection pool
Layer 5: Secrets       → Environment variables, Secrets Manager
Layer 6: Audit         → Logging (no sensitive data), Monitoring
```

---

## OWASP Top 10 — Quick Reference

| Vulnerability | Our Mitigation |
|--------------|---------------|
| Broken Access Control | @PreAuthorize, role-based routing |
| Cryptographic Failures | BCrypt for passwords, HTTPS, HMAC-SHA256 for JWT |
| Injection | JPA parameterized queries (no raw SQL) |
| Insecure Design | Separation of auth, proper error messages |
| Security Misconfiguration | No default credentials, security headers |
| Vulnerable Components | Regular `mvn versions:display-dependency-updates` |
| Auth Failures | Short JWT TTL, refresh tokens, blacklisting |
| Data Integrity Failures | Signed JWTs, input validation |
| Logging Failures | No PII in logs, correlation IDs |
| SSRF | Validate external URLs, whitelist AI API domains |
