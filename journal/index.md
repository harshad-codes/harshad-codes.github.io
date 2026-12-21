---
title: "Learning Journal"
layout: journal
permalink: /journal/
---

<section class="journal-listing-section">
<div class="journal-listing-header">
<a href="{{ '/' | relative_url }}" class="journal-back">&larr; Back to Portfolio</a>
<h1>Learning Journal</h1>
<p class="journal-intro">
CS23403 &mdash; Full Stack Technologies lab notes formatted according to the faculty journal template.
Each entry preserves its original experiment completion date and links back to the original commit
in the <a href="https://github.com/harshad-codes/full-stack-technologies" target="_blank" rel="noopener noreferrer">academic repository</a>.
</p>
</div>
</section>

<section class="journal-index" markdown="1">

## Journal Index

- [Experiment 3 - JavaScript Experiment Lab](3-JavaScript-Experiment-Lab.md) — 21 December 2026
- [Experiment 2B - Installation Procedure](2B-Installation-Procedure.md) &mdash; 14 December 2026
- [Experiment 2A - Frameworks of Development Tools](2A-Frameworks-of-Development-Tools.md) &mdash; 14 December 2026
- [Experiment 1 - Full Stack Tools and Techniques](1-Full-Stack-Tools-and-Techniques.md) &mdash; 07 December 2026

</section>

<section class="journal-listing-section">
{% assign date_groups = site.pages | where_exp: "entry", "entry.experiment != nil" | group_by: "date" | sort: "name" | reverse %}
<div class="journal-grid">
{% for group in date_groups %}
{% assign group_entries = group.items | sort: "experiment" | reverse %}
{% for entry in group_entries %}
<article class="journal-card">
<div class="journal-meta-row">
<span class="journal-exp-badge">Experiment {{ entry.experiment }}</span>
<time class="journal-date" datetime="{{ entry.date | date: '%Y-%m-%d' }}">{{ entry.date | date: "%d %B %Y" }}</time>
</div>
<h2><a href="{{ entry.url | relative_url }}">{{ entry.title }}</a></h2>
{% if entry.description %}<p class="journal-card-desc">{{ entry.description }}</p>{% endif %}
{% if entry.tags and entry.tags.size > 0 %}
<ul class="journal-tags" aria-label="Tags">
{% for tag in entry.tags %}<li>{{ tag }}</li>{% endfor %}
</ul>
{% endif %}
<div class="journal-card-actions">
<a href="{{ entry.url | relative_url }}" class="journal-read-more">Read More &rarr;</a>
{% if entry.commit_url %}<a href="{{ entry.commit_url }}" class="journal-commit-link" target="_blank" rel="noopener noreferrer">View Original Commit</a>{% endif %}
</div>
</article>
{% endfor %}
{% endfor %}
</div>
</section>
