---
title: Understand the task better and do less of it
description: An AI agent can take over the execution. But it can't guess what the task should lead to, or how we work. We need to write that down.
---

Management wants to know what customers complain about most. I can ask an AI agent for help in two ways.

I can explain how to solve the task:

> Get the latest 200 pieces of customer feedback, group them by theme, and count how many belong to each theme. Write a summary of no more than ten lines.

Or I can explain what the answer will be used for:

> Use our customer feedback skill. Management has to decide what the support team should prioritise next quarter. The most important thing is to find the problems that make customers cancel.

In the first prompt, I spend my effort on the execution. In the second, I spend it on understanding the task. That is where it does the most good when an agent can handle the rest.

We have always solved tasks in five steps: understand the task (1), explore methods (2), choose a method (3), master the method (4) and carry it out (5). The last two steps have taken most of the time. If a task had to be solved in Excel, we first had to learn the formulas, then build the sheet and correct it until the numbers added up.

Now an agent can carry out the task (5), and we no longer need to master the method (4) in every detail. Instead, we need to be able to describe how to use it. But there are two things the agent can't guess.

The first is what the task should lead to. The agent can suggest a method and check its own work along the way, but we have to tell it what a good result is. As a developer, this is how I experience it: the more care I take before the agent starts, the better the result.

The second is how we work. Our knowledge, workflows and rules often exist only in our heads. As long as they stay there, the agent can at best solve a generic version of the task.

That is why we need to write it down, and that is what a [skill](https://agentskills.io) is good for. It is a folder of instructions, and code if needed, that the agent can look up. Once we have described how we analyse customer feedback, we don't have to explain it again. That is why the second prompt can be about the purpose alone.

You don't have to start with a blank document. Pick a task you often do, and ask the agent to interview you about the steps you go through and what you check along the way. It can then collect your answers in a skill.

Next time, you can spend your time understanding the task and let the agent carry it out.
