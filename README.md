# AI QA Benchmark Portfolio

A manual evaluation suite built to test LLM accuracy, instruction following, RAG groundedness, and JSON schema compliance across five realistic business scenarios. Baseline runs were evaluated on Gemini 3 Flash.

📊 All task scoring, edge-case notes, and pass/fail logs are tracked in the **[Live Task Ledger (Google Sheets)](https://docs.google.com/spreadsheets/d/1Txe0bTEEP191st5r7QtBEe5z-cFhyOseAvFaIJ8oncQ/edit?usp=drivesdk)**.

## What's Inside

| Task ID | Domain | What It Tests | Key Edge Case |
| :--- | :--- | :--- | :--- |
| `MUNI_PERMIT_001` | Municipal Zoning | Unit conversion & rule hierarchy | 120" to 10 ft conversion + historic preservation COA override |
| `REVENUE_REFUND_002` | Retail / Support | Multi-turn state tracking | BOGO 50% promo math + store credit refund limits |
| `HEALTH_PRIOR_AUTH_003` | Healthcare | RAG groundedness | 6-week conservative therapy rule + red-flag exception handling |
| `AGENT_TOOL_USE_004` | Tool Use / Agents | Sequencing & formatting | Running `calendar_search` before `flight_rebook` + raw JSON output (no markdown wrappers) |
| `FIN_AUDIT_005` | Regression Audit | Golden-set model comparison | V1 (60% pass) vs. V2 (80% pass); flagged an international tipping compliance miss and held the release |

## Why I Built This
I spend my day auditing customer care and escalation interactions against strict QA rubrics, and I wanted to apply that same standard to AI outputs. Instead of relying on vague "looks good" checks, each task here uses explicit pass/fail criteria and strict ground-truth schemas to catch quiet errors—like skipped tool steps, hallucinated policy exceptions, or math drift across multi-turn chats.

## Tools Used
* Google AI Studio (prompt testing and model comparisons)
* Google Sheets (rubric scoring and regression tracking)
* GitHub (version control and documentation)
