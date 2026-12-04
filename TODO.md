# CareerOS Prototype — ToDo

## Career discovery snapshot
- [x] Show a personalized snapshot of interests, strengths, and possible career paths, using clearly identified realistic demo data. A starting reflection snapshot, a curiosity selection, and three explorable tracks are implemented; no psychometric claims are made.

## Career roadmap
- [x] Present suggested next steps, milestones, and progress toward a selected path, with interactive progress controls in the prototype. Track selection connects the roadmap, learning, and project suggestions; milestone completion persists in the browser.

## Learning and upskilling
- [x] Recommend relevant skills and learning activities based on the student's goals. Official resource links, self-reported resource completion, and connected AI context are implemented.

## Build and showcase
- [x] Help students choose a project and present work as evidence of skills. Track-specific suggested project briefs connect to Nova; user-added projects appear in the showcase and portfolio preview.

## Opportunities
- [x] Surface relevant events, challenges, and ways to participate. Clearly fictitious sample listings support type filters, details, and browser-local saving; no registration is submitted.

## Professional identity
- [x] Provide a student profile and portfolio presentation for communicating skills and interests. Editable introduction, project evidence, a local portfolio preview, and downloadable text profile summary are implemented. No public profile is published.

## Internships and jobs
- [x] Show relevant roles and practical guidance for improving application readiness. Fictitious sample roles, role saving, readiness actions, and AI preparation guidance are implemented. The readiness heuristic derives from self-reported roadmap progress, project count, and bio only; it is not a hiring prediction.

## Connected AI career agent
- [x] Provide a conversational guide that connects the student's snapshot, roadmap, learning, projects, and opportunities. Nova uses real project AI and receives bounded current-track context, completed milestones, completed learning resources, actual project summaries, saved opportunities, saved roles, and the profile bio. Loading, timeout, error, retry, and basic request limits are implemented.

## Prototype quality
- [x] Deliver a responsive, navigable, clickable student-facing CareerOS prototype with realistic demo data; clearly present it as a prototype, not a production hiring platform. All nine source routes are registered in the route manifest; responsive layouts, mobile navigation, search, reminders, local-storage fallback messaging, and reset are implemented.

## Delivery evidence
- TypeScript check and automated tests pass. A production build succeeds.
- Health responds successfully; the route manifest responds with valid JSON and all nine page routes load with HTTP 200.
- One small live call through the real tRPC endpoint returned a context-specific Nova answer. Subsequent evidence/error tests use mocked inference rather than paid repeat calls.
- Read-only integration review completed; hidden score baseline was removed and actual learning/project evidence was added to AI context.
- Preview is running via the platform-managed dev command. Publishing remains off; delivery is a saved prototype checkpoint, not a public production release.
