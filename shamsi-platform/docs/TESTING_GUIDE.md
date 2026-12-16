# Testing Guide

## Audit Methodology
The audit was performed on 2026-12-16 using a live inspection against the running dev server, combined with static analysis of the codebase, middleware, and configuration files.

## Procedures
1. Browser testing using Playwright MCP to verify page rendering, authentication flows, and API network requests.
2. Codebase static analysis to identify missing routes, components, and configuration issues.
3. Verification of Firebase Admin SDK configuration and Firestore rules structure.
