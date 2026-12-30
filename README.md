# DUA-Evo: When Hand Structure Shapes Agent Organization and Skill Evolution

**Project Page:** https://yasuodnegfeng.github.io/DUA-Evo/

This repository hosts the project webpage for **DUA-Evo**, a self-evolving multi-agent framework for bimanual dexterous manipulation whose online tactile-grounded coordination and offline skill evolution mirror the functional organization of the hand.

## Highlights
- **74.69% Mean SR** across eight long-horizon Bench2Dex tasks (+11.75 pp over PyRUA-Dex, +19.81 pp over TouchWAM-preview).
- **79.0% Real-World SR** (79/100 physical trials) across four bimanual tasks with zero simulation-to-real transfer.
- **85.4% Zero-LLM Fast Path** on pre-lift tactile verification (9.1x faster check latency; 55.5% fewer tokens vs. always-on verification).
- **Training-Free Self-Evolution**: Role-specific natural-language skills initialized from a single demonstration video with frozen foundation-model weights.
