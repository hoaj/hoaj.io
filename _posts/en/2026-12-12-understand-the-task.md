---
title: Understand the task better and do less of it
description: When an AI agent can carry out the task, our most important contribution is to understand it and write down what the agent can't guess.
---

When an AI agent can carry out the task, our most important contribution is to understand it.

We have always solved tasks in five steps: understand the task, explore methods, choose a method, master it, and carry it out. The last two have taken most of the time. That is where we learn the formulas in Excel, the components in Figma or the code library.

With an agent, the fourth step changes. I no longer need to master the method in every detail. I need to be able to describe how to use it, precisely enough for the agent to do it. After that, carrying it out is almost free.

As a developer, this is how I experience it: the more care I take before the agent starts, the better the result. I check the result, not the process, and I can revise my instructions many times until I'm satisfied.

The agent can also work on its own for longer. If the result can be measured, it can check for itself whether it is heading in the right direction. If the result is qualitative, another agent can give feedback. But what a good result is still comes from us.

That is why we need to write down what the agent can't guess: our knowledge, workflows, goals and rules. Today, much of it exists only in our heads. As long as it stays there, the agent can at best solve the generic version of the task.

If an instruction fits more than one task, it can be saved as a [skill](https://agentskills.io): a folder of instructions, and code if needed, that the agent can look up. Then the prompt can be about what the answer will be used for, instead of how to solve the task.

You don't have to start with a blank document. Ask the agent to interview you about how you solve a task today, and let it collect the answers in a skill. And guess what: it uses a skill of its own to do that.
