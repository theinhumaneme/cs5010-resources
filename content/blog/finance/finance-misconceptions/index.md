---
title: "The Finance Terms Business Leaders Get Wrong"
slug: "finance-misconceptions"
description: "Ten finance terms small-business leaders often misread (EBITDA, cash flow, accrual, CapEx, liquidity, burn rate, ROI, leverage, working capital, depreciation), corrected with one bakery's numbers."
summary: "Why a profitable business can run short of cash: ten misunderstood finance terms, explained with one bakery, three instruments and a narrated video."
date: 2026-11-24T00:00:00-05:00
lastmod: 2026-11-24T00:00:00-05:00
draft: false
weight: 50
categories: ["Finance"]
tags: ["finance", "cash-flow", "ebitda", "accounting", "sme"]
contributors: []
pinned: false
homepage: false
params:
  seo:
    title: "10 Misunderstood Finance Terms: EBITDA, Cash Flow, CapEx & More"
    description: "Ten finance terms small-business leaders often misread, corrected with one bakery's numbers: EBITDA, cash flow, accrual, CapEx, liquidity, burn rate, ROI, leverage, working capital, depreciation."
    canonical: ""
    robots: ""
---

{{< lesson-video youtube="snTmJHVLdco" title="The Finance Terms Business Leaders Get Wrong" >}}

Meet Brightloaf, a small bakery. At the end of the year the accountant has good news: the bakery made a
**profit of $80k**. So the owner opens the bank account, expecting a lot more money than last year. A year ago
there was $60k in the bank. Today there's **$50k**.

Eighty thousand of profit, and ten thousand *less* cash. Where did the money go?

Nothing went wrong, and nobody stole anything. The answer hides inside ten finance terms that business
leaders misread all the time. Misreading them has real costs: a loan you can't repay, a big sale you
celebrate that never turns into cash, a purchase that empties the bank right before the busy season. We'll
take them one at a time: the belief, why it's tempting, and what's really true. At the end, we'll trace every
dollar of those $80k.

*Brightloaf is fictional and its numbers are illustrative; they're chosen to agree with each other across the
whole article. Nothing here is investment advice.*

## Three instruments

Before the terms, we need a map. Every business has three instruments, and most money mistakes come from
reading the wrong one.

- **The scoreboard** answers one question: over this year, did we earn more than it cost us to earn it?
  That's **profit**, kept on the **income statement** (profit and loss).
- **The water tank** shows the **cash**: what's actually in the bank, and when it flows in and out. That's the
  **cash flow statement**.
- **The shelf** holds everything the business **owns** (ovens, invoices customers still owe) and everything it
  **owes** (a bank loan). That's the **balance sheet**: a snapshot on one day.

```mermaid {alt="Brightloaf's three instruments: the scoreboard shows profit of $80k (income statement), the water tank shows cash of $50k (cash flow statement), and the shelf shows what it owns (ovens, invoices) and owes (a bank loan) on the balance sheet." caption="Every number lives on one instrument."}
flowchart LR
  B["Brightloaf Bakery"] --> S["Scoreboard<br/>profit $80k<br/>(income statement)"]
  B --> T["Water tank<br/>cash $50k<br/>(cash flow statement)"]
  B --> H["Shelf<br/>owns: ovens, invoices<br/>owes: bank loan<br/>(balance sheet)"]
  class S good
  class T c5
  class H c4
```

The key: **a business can lead on the scoreboard while its tank runs dry.** The instruments also move at
different times. A sale can hit the scoreboard today, the tank next month, and sit on the shelf in between, as
an invoice someone still owes you. Every term below lives on one of these three.

## Accrual accounting

**The myth:** accrual accounting gives a less realistic picture than just counting cash. It's tempting because
cash is simple: money in, money out. You can see it in the bank. But simple can mislead.

**What accrual means:** revenue is recorded when you *earn* it, and costs are recorded when you *incur* them,
not when the money moves. In December, Brightloaf delivers $30k of bread to a hotel. The hotel pays in February.
Accrual accounting puts that revenue in December, next to the flour, the wages and the oven time it took to bake
it.

```mermaid {alt="Two views of the same hotel order: accrual records $30k of revenue in December next to December's costs; cash records the $30k arriving in February. A cash-only view makes December look terrible and February look great." caption="The scoreboard counts it when it's earned; the tank when it's paid."}
flowchart LR
  subgraph A["Accrual (scoreboard)"]
    direction TB
    A1["December<br/>revenue $30k<br/>+ flour, wages, ovens"]
  end
  subgraph C["Cash only (tank)"]
    direction TB
    C1["December<br/>costs, no sales"] --> C2["February<br/>+$30k, no costs"]
  end
  A ~~~ C
  class A1 good
  class C1 bad
  class C2 warn
```

A cash-only view would show December as a terrible month, with all the costs and none of the sales, and
February as a boom, with sales and no costs. Neither is true. Costs work the same way: pay a year of insurance in
January and $12k leaves the tank at once, but the scoreboard charges $1k to each month it protects.

That's why official financial statements use the **accrual basis**, everything except the cash flow statement
([IAS 1](https://ifrs.org/content/dam/ifrs/publications/html-standards/english/2024/issued/ias1.html)).
**Accrual shows how the business performed. Cash shows whether it survives. You need both instruments.**

**On Monday:** ask for both reports: the profit and loss for performance, and the cash flow for survival. If they
tell different stories, that gap is where your questions start.

## Cash flow

**The myth:** if more cash is coming in than going out, the business must be profitable. It's tempting because
the bank balance is the number you see every day; when it grows, it feels like the business is doing well.

Cash flow is every dollar in minus every dollar out, and the money comes through three different pipes
([IAS 7](https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2021/issued/ias7.html)):

- **Operating**: money from running the business (sales in; wages and suppliers out).
- **Investing**: money spent on things you'll keep, like ovens.
- **Financing**: money from lenders and owners (loans in, repayments out).

In January, a slow month, Brightloaf's scoreboard shows a **loss of $10k**. But the tank rises by **$90k**,
because the bank lent Brightloaf **$100k**. The financing pipe filled the tank while the business itself lost
money.

```mermaid {alt="January at Brightloaf: the operating pipe loses $10k while the financing pipe brings in a $100k loan, so the tank rises by $90k even though the scoreboard shows a loss." caption="January: a loss on the scoreboard, a fuller tank."}
flowchart LR
  O["Operating<br/>−$10k"] --> T["Tank<br/>+$90k"]
  I["Investing<br/>$0"] --> T
  F["Financing<br/>+$100k loan"] --> T
  class O bad
  class F c1
  class T c5
```

So positive cash flow can come from a loan, an investor, or selling equipment, with no profit at all. To see
what the business itself produces, look at the **operating** pipe on its own.

**On Monday:** split last month's cash change into the three pipes. If the operating pipe is negative month after
month, the business is living on loans.

## CapEx

**The myth:** when you buy a big piece of equipment (**capital expenditure**, CapEx), it's an expense that hits
your profit right away. It's tempting because the money really did leave. But the ovens didn't vanish: you still
own them, and they'll bake for years.

In February, Brightloaf spends that $100k loan on new ovens that will last five years. The money leaves the
tank right away: the bank balance drops by $100k. But it doesn't land on the scoreboard. It lands on the
**shelf**, as an asset the bakery owns; accountants call this **capitalizing** the cost
([IAS 16](https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ias16.html)).
The scoreboard only feels it slowly, a fifth each year, through depreciation.

```mermaid {alt="The $100k for ovens leaves the tank on day one, lands on the shelf as an asset, and reaches the scoreboard as $20k of depreciation each year for five years." caption="Big purchases hit cash at once, and profit gradually."}
flowchart LR
  T["Tank<br/>−$100k today"] --> H["Shelf<br/>ovens $100k (asset)"]
  H -->|"$20k a year, 5 years"| S["Scoreboard<br/>−$20k a year"]
  class T bad
  class H c4
  class S warn
```

**On Monday:** check whether a big purchase is pushing the bank balance down while profit looks fine. That's
CapEx, and it needs its own cash plan, often a loan or a lease.

## Depreciation

**The myth:** depreciation is an accounting trick to lower your taxes, and nothing more. It's tempting because it
shows up when the tax bill is worked out, and nothing seems to happen in the bank.

Depreciation spreads the cost of an asset over the years it's useful: "the systematic allocation of the
depreciable amount of an asset over its useful life"
([IAS 16](https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ias16.html)).
The ovens cost $100k and should last five years, so each year carries **$20k** of their cost. Each year one
slice moves from the shelf to the scoreboard: this year, we used up a fifth of the ovens.

Notice what doesn't move: the tank. **Depreciation is not a payment**; the cash left back in February. Yes, it
lowers taxable profit, but its real job is to show wear
([ACCA](https://www.accaglobal.com/uk/en/student/exam-support-resources/fundamentals-exams-study-resources/f7/technical-articles/measure-depreciation1.html)).
After five years the slices are gone, the shelf is empty, and the bakery needs new ovens. So depreciation is
also a countdown: **use it to plan the next big purchase**, before the old equipment fails.

## EBITDA

**The myth:** EBITDA is the cash a company makes, or the money it has available to spend. It's tempting because
EBITDA is often the biggest profit number on the page, and lenders and buyers quote it all the time.

The letters stand for **earnings before interest, taxes, depreciation and amortization** (amortization is
depreciation for things you can't touch, like software licenses). Here's Brightloaf's year:

```mermaid {alt="Brightloaf's year as a waterfall: revenue $600k minus running costs $480k gives EBITDA of $120k; minus depreciation $20k, interest $10k and tax $10k gives profit of $80k." caption="EBITDA sits halfway down the scoreboard."}
flowchart TD
  R["Revenue $600k"] -->|"− running costs $480k<br/>(flour, wages, rent)"| E["EBITDA $120k"]
  E -->|"− depreciation $20k"| D["$100k"]
  D -->|"− interest $10k"| I["$90k"]
  I -->|"− tax $10k"| P["Profit $80k"]
  class R good
  class E hl
  class P good
```

So EBITDA is a useful measure of how well the operations run, before financing and taxes: it lets you compare
bakeries with different loans. **But it isn't cash.** Interest and tax are real cash leaving the tank, and EBITDA
ignores the $100k spent on ovens and the $70k of invoices the hotel hasn't paid yet. It's a non-GAAP measure, and
when companies present it as a liquidity measure, the SEC expects it to be reconciled to operating cash flow
([Deloitte](https://dart.deloitte.com/USDART/home/accounting/sec/sec-reporting-interpretations-manual/roadmap-non-gaap-financial-measures/chapter-3-disclosures-about-non-gaap/3-5-ebit-ebitda-adjusted-ebit)).
Watch out for **adjusted EBITDA**, too: companies sometimes add back extra costs to make it larger, so always read
what was left out.

**EBITDA compares operations. It doesn't pay the bills.**

## Working capital

**The myth:** the more working capital you have, the safer and better you are. It's tempting because working
capital sounds like a cushion, and a bigger cushion sounds safer.

Working capital is what you'll turn into cash soon minus what you'll have to pay soon: **current assets minus
current liabilities** ([OpenStax](https://openstax.org/books/principles-finance-2e/pages/19-1-what-is-working-capital)).
Brightloaf's hotel customer pays sixty days after delivery, so right now the hotel owes the bakery **$70k**. And to
be safe, the owner stocked up: **$20k** of extra flour sits in the storeroom.

```mermaid {alt="Working capital at Brightloaf: $70k of unpaid hotel invoices and $20k of extra flour make $90k of working capital, but none of it can pay Friday's wages because it isn't in the tank." caption="Water standing in buckets, instead of in the tank."}
flowchart LR
  A["Unpaid invoices $70k<br/>(60-day terms)"] --> W["Working capital<br/>$90k on paper"]
  B["Extra stock $20k"] --> W
  W -.->|"can't pay"| F["Wages on Friday"]
  class A warn
  class B warn
  class W c4
  class F bad
```

On paper that's $90k of working capital, but it can't pay wages on Friday. Too little working capital and you
can't pay your bills; too much and money sits idle when it could be paying down the loan or buying the next oven
([Journal of Accountancy](https://www.journalofaccountancy.com/issues/2013/may/20126764.html)). **The goal is
enough, not the most**: collect invoices faster and keep stock lean. The other side helps too: if suppliers give
you thirty days to pay, that cash stays in your tank a little longer.

A useful number to track is **how many days customers take to pay**. Brightloaf's hotel takes sixty. Every day you
shave off moves money from a bucket into the tank.

## Liquidity

**The myth:** being liquid means having lots of cash in the bank. It's tempting because cash is the most liquid
thing there is, so more cash must mean more liquidity. That's only half the story.

Liquidity is about **speed**: how quickly, and how cheaply, can you turn something you own into cash
([OpenStax](https://openstax.org/books/principles-finance-2e/pages/6-3-liquidity-ratios))?

| Brightloaf asset | Turns into cash | Cost of converting |
|---|---|---|
| Cash | now | none |
| Hotel invoices | in a few weeks | none |
| Flour (stock) | in days | sold at a discount |
| Ovens | in months | big discount |

So a business with little cash can still be liquid, if its other assets turn into cash quickly. And a business
with lots of ovens can be in trouble. Two quick checks:

- **Current ratio** = current assets ÷ current liabilities.
- **Quick ratio** = (current assets − stock) ÷ current liabilities. It leaves out stock, because stock is the
  slowest to sell.

Don't confuse liquidity with **solvency**. Liquidity asks whether you can pay this month's bills. Solvency asks
whether, over time, everything you own covers everything you owe
([OpenStax](https://openstax.org/books/principles-finance-2e/pages/6-4-solvency-ratios)).
**Liquidity is about speed, not size.**

## Burn rate

**The myth:** burn rate is a startup word; established businesses don't need to worry about it. It's tempting
because the word comes from startup stories, where losing money for years can be part of the plan.

Burn rate is how much cash you lose each month when more goes out than comes in. There are two versions:
**gross burn** is everything you spend in a month; **net burn** subtracts what comes in. Divide the cash in the
bank by the monthly net burn and you get your **runway**: how many months until the tank is empty
([CFI](https://corporatefinanceinstitute.com/resources/valuation/cash-runway-explained/),
[Rho](https://rho.co/blog/burn-rate)).

Next year, Brightloaf opens a second shop. For the first months it costs $40k a month to run and sells $30k: a
burn of **$10k a month**. With $50k in the bank, the runway is **five months**.

```mermaid {alt="The second shop burns $10k a month; $50k of cash gives five months of runway, but the shop needs seven months to break even, leaving a two-month gap." caption="A problem you can see today."}
flowchart TD
  C["Cash $50k"] -->|"÷ $10k a month"| R["Runway: 5 months"]
  R --> G{"Break-even<br/>at month 7?"}
  G -->|"2-month gap"| P["Plan now:<br/>cut burn or raise cash"]
  class C c5
  class R warn
  class P bad
```

Any business can burn: a new location, a slow season, a big customer who stops ordering. The question is the
same as for a startup: how long can you keep going? **Know your runway before you need it.**

## Leverage

**The myth:** borrowing money is inherently risky, and a careful business avoids it. It's tempting because a loan
must be repaid whatever happens, and that sounds dangerous. Sometimes it is.

Leverage means using borrowed money to do more than your own money could. Like a lever, it multiplies the
effect, in both directions
([CORE Econ](https://books.core-econ.org/the-economy/macroeconomics/06-financial-sector-10-businesses-capital-and-leverage.html)).
Say the second shop costs $200k to set up, and in a normal year it earns $30k before interest. Compare paying with
your own money to putting in $50k and borrowing $150k at 10% ($15k interest a year):

| Year | All own money ($200k) | Own $50k + loan $150k |
|---|---|---|
| Normal year (shop earns $30k) | $30k ÷ $200k = **15%** | ($30k − $15k) ÷ $50k = **30%** |
| Bad year (shop earns $10k) | $10k ÷ $200k = **5%** | ($10k − $15k) ÷ $50k = **−10%** |

So leverage isn't good or bad. It magnifies. The real question is the size of the debt, and whether a bad year can
still pay the interest. **Borrow when a bad year can still pay the interest.**

**On Monday:** take your worst month from last year and ask whether it could still cover every loan payment.

## ROI

**The myth:** the investment with the higher return on investment is always the better one. It's tempting because
a percentage is easy to compare: fifty beats fifteen, every time.

ROI is the gain divided by the cost. Spend $100, gain $50, and the ROI is 50%. Brightloaf has two ideas:

| | Delivery bike | Second shop |
|---|---|---|
| Cost | $2k | $200k |
| Gain | +$1k in three months | +$30k a year, every year |
| ROI | **50%** | **15%** |
| Downside if it fails | −$2k | −$200k |

The bike wins on ROI. But look at the dollars instead: the bike adds a thousand, the shop adds thirty thousand,
every year. **A percentage hides the size of the gain.** ROI also hides time: 50% over three months is not the
same as 50% over three years, and a dollar today is worth more than a dollar in five years, because you could use
it in the meantime
([IE Business School](https://www.ie.edu/uncover-ie/what-is-roi-ie-business-school/)). One fix is to put every
option on the same clock: the return per year, and in dollars, side by side. And then there's risk: a fair
comparison puts the downside beside the return. **Compare the dollars, the time and the risk, not just the
percentage.**

## Where did the money go?

Back to the puzzle: Brightloaf made $80k of profit, and the bank balance fell by $10k. Let's walk from one to the
other.

```mermaid {alt="The bridge from profit to cash: profit $80k, plus depreciation $20k (not cash), minus $70k unpaid invoices, minus $20k extra stock, minus $100k for ovens, plus a $100k loan, minus $20k of repayments, equals a cash change of minus $10k." caption="80 + 20 − 70 − 20 − 100 + 100 − 20 = −10. Every dollar accounted for."}
flowchart TD
  P["Profit $80k"] -->|"+ depreciation $20k<br/>(not a payment)"| A["$100k"]
  A -->|"− unpaid invoices $70k<br/>− extra stock $20k<br/>(working capital)"| B["$10k"]
  B -->|"− ovens $100k<br/>(CapEx)"| C["−$90k"]
  C -->|"+ loan $100k<br/>− repayments $20k<br/>(financing)"| D["Cash change −$10k"]
  class P good
  class D bad
  class B warn
```

Ten thousand less cash than a year ago: every dollar accounted for, and nothing went wrong. A profitable business
can run short of cash, and now you can name every reason why. It works the other way too: a business with a loss
can have *more* cash than last year, if it collects old invoices, sells equipment, or borrows. Same instruments,
opposite story.

## Five numbers to check every month

None of these needs an accountant's training. They need the right instrument, read at the right time:

1. **Operating cash flow, next to profit.** If profit keeps rising and operating cash flow doesn't, find out where
   the money is waiting.
2. **Runway.** If you're not burning cash, good. If you are, you'll know exactly how many months you have.
3. **Days to get paid, and days of stock.** Both are cash sitting in buckets.
4. **The quick ratio.** Can the money coming in soon, without selling stock, cover the bills that are due soon?
5. **Before any big decision: the dollars, the time and the downside.** What does it return, how long does it
   take, and could a bad year still pay the loan?

## Recap

| Term | The correction |
|---|---|
| Accrual accounting | accrual shows performance; cash shows survival |
| Cash flow | positive cash flow can come from a loan |
| CapEx | lands on the shelf, not on the scoreboard |
| Depreciation | spreads an asset's cost over its life, and counts down to replacement |
| EBITDA | compares operations; it doesn't pay the bills |
| Working capital | enough, not the most |
| Liquidity | speed, not size |
| Burn rate | any business can burn; know your runway |
| Leverage | magnifies both ways |
| ROI | add the dollars and the time |

**Profit keeps score. Cash keeps you open.**
