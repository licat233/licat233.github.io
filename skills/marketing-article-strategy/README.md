# Marketing Article Strategy & Copywriting Skill

A reusable Agent Skill for researching customer motivations, planning a connected reading journey, and writing persuasive marketing content without relying on rigid copywriting formulas.

一套可复用的营销写作 Skill，帮助 AI 研究客户真实需求，设计连贯的阅读与说服路径，并完成营销文章创作和读者视角验收。

## Install

Copy the entire directory to a Skills folder supported by your agent. For example:

```sh
mkdir -p ~/.agents/skills
cp -R marketing-article-strategy ~/.agents/skills/
```

For Claude Code, use its supported Skill directory. For other agents, check their Skill configuration. Some systems may require refreshing Skill discovery or restarting the agent.

This Skill does not install itself or modify other applications.

## Trigger phrases

- “帮我策划一篇软性营销文章”
- “写一篇 B2B 产品营销文章”
- “先研究客户，再设计整篇文章的叙事路径”
- “审阅这篇营销文章是否真正能吸引目标客户继续阅读”
- “Create a persuasive advertorial based on real customer research”
- “Design the reader journey before writing the copy”

## Files

- `SKILL.md` — customer research, reader-journey design, writing, evidence, and review workflow.
- `references/advertorial-case-study.md` — anonymized analysis of a user-provided historical advertorial, including reusable mechanisms and tactics that must not be copied.

## Use

Read `SKILL.md` first. Read the case-study reference when creating long-form soft-sell or advertorial content.

The Skill provides a working method, not a guarantee of high conversion. Actual performance must be evaluated with real readers, customer feedback, and campaign data.

配套提示词：[高转化营销文章策划与创作 V1.0.0](https://licat.xyz/prompts/marketing-article-strategy/)。
