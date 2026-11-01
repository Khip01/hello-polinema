# Static, Semi-Static, Dynamic, and External Content

## First-pass classification

| Content | Class | Reason | Chatbot default |
|---|---|---|---|
| institutional history | static | rarely changes | approved candidate after review |
| vision and mission | static | institutional statement | approved candidate after review |
| organization and senate | static/semi-static | structure can change | candidate with review date |
| department descriptions | semi-static | names and programs can change | candidate with source |
| study-program list | semi-static | offerings and links can change | candidate with review date |
| admission routes | semi-static | policy and national selection change | source-linked answer |
| admission schedule | dynamic/semi-static | changes per cycle | do not treat as timeless |
| scholarship details | semi-static | programs and requirements change | source-linked answer |
| academic calendar | semi-static | changes per academic year | source-linked answer |
| academic schedule | dynamic | changes by term | link to official system/page |
| service-unit descriptions | static/semi-static | unit function is stable, contacts may change | candidate directory |
| current news | dynamic | event-specific | exclude from local static knowledge |
| announcements | dynamic | deadline and policy specific | link with retrieval date |
| accountability reports | mixed | official but versioned documents | document directory |
| external systems | external | separate application and data source | destination guidance only |

## Rule of thumb

The more a fact affects a deadline, payment, eligibility, or current status,
the more strongly the answer must point to the official source and mention
freshness. Static prose can be summarized locally, but a source URL remains
mandatory.
