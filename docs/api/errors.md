---
title: Errors
sidebar_position: 8
description: Error response format and error codes.
---

# Errors

Most errors are JSON:

```json
{
  "error": "E221: Insufficient permissions",
  "code": "E221",
  "status": 403
}
```

Messages without a code repeat the message in `code`. Some responses are plain text, including `401` for a missing or invalid session or admin key.

## Status codes

| Status | Usual cause |
| --- | --- |
| `400` | Invalid or missing input |
| `401` | Not signed in, wrong password, or blocked by an IP or country policy |
| `403` | Missing permission or tag access |
| `404` | Not found, or hidden from you |
| `406` | A policy could not be created or updated |
| `409` | Already taken or already done |
| `410` | Code expired, or the mail server failed |
| `412` | Health check failed, or the role still has users |
| `417` | Database rejected the request (including duplicates and quota limits), or a stored password predates Argon2 and must be reset |
| `422` | Invalid secret, or the change affected nothing |
| `502` | Redis or an external service failed |

## Error codes

| Code | Meaning |
| --- | --- |
| `E101`, `E102` | Redis health check or operation failed |
| `E111`, `E112` | Database health check or operation failed |
| `E121` | Data could not be parsed |
| `E122` | Invalid email address |
| `E123` | Random number generation failed |
| `E131`, `E132` | Email or mail server error |
| `E141` | External API call failed |
| `E142`, `E143` | Turnstile CAPTCHA check failed |
| `E144` | RabbitMQ notification failed |
| `E221` | Missing permission |
| `E222` | No access to the tag |

## Password rules

| Code | Rule |
| --- | --- |
| `E201` | Must be valid base64 |
| `E202` | 8 to 64 characters |
| `E203` | At least one uppercase letter |
| `E204` | At least one lowercase letter |
| `E205` | At least one digit |
| `E206` | At least one special character |

## Username rules

| Code | Rule |
| --- | --- |
| `E211` | 3 to 100 characters |
| `E212` | Letters, digits and underscores only |
| `E213` | Cannot start with a digit |
| `E214` | No consecutive underscores |
| `E215` | Cannot start or end with an underscore |
| `E216` | No spaces |
| `E217` | ASCII only |
