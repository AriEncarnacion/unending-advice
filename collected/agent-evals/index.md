# December 2026

* [Fin: Rewrite tests from scratch inside an enforced testing harness](fin-rewrite-test-suite.md) - Fin had Claude rewrite its tests from scratch because the value of individual tests is hard to judge across ~100,000 tests, while test cost is easy to measure and AI makes writing tests nearly free. It enforces fast, isolated, deterministic tests with lint rules and a diagnostic test runner instead of relying on prompts.
* [ClaudeDevs: Automating eval design and hillclimbing without fooling yourself](claude-devs-eval-design-hillclimbing.md) - Principles and Claude Code workflows (/claude-api build-eval and /claude-api hillclimb) for building production-mirrored evals with low variance and iteratively optimizing prompts, skills, or model/effort choices against a held-out test set to catch overfitting and broken graders.
* [ClaudeDevs: Claude Approvals and building code-review evals from real incidents](claude-devs-approvals-outcome-based-review.md) - When PR volume doubles every 45 days, AI review comments alone don't unblock shipping if humans still approve every PR; pair deterministic policy files, observe mode, and risk classifiers with evals built from real user-impact outcomes (incidents, reverts, fix-forwards) rather than subjective review comments.
* [poteto (via Bren): Push agent judgment into 7 layers of deterministic codebase governance](poteto-determinism-over-software-factory.md) - Replace vague "software factory" wrappers with seven concrete deterministic layers—from types, static analysis, and behavior/mutation testing to runtime invariants and CI—reserving agent judgment only for the tiny sliver no tool can decide.

# November 2025

* [Production agent evals and infrastructure](production-evals-and-infra.md) - Production agent eval patterns: outcome grading over transcripts, pass^k consistency tracking, thousand-scale full-app sandboxed evals, and separated Playwright graders.
