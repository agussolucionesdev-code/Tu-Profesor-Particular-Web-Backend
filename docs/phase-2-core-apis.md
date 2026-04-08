# Phase 2 Core APIs

Phase 2 introduces the first LMS domain APIs on top of the Phase 1 data model. The scope is intentionally focused on courses and lessons so the Admin Studio can be built against real contracts instead of mocks.

## Course Endpoints

- `GET /api/courses/published`
- `GET /api/courses`
- `GET /api/courses/:id`
- `POST /api/courses`
- `PUT /api/courses/:id`
- `DELETE /api/courses/:id`

Admin authentication is required for all course endpoints except `GET /api/courses/published`.

`DELETE /api/courses/:id` archives a course by setting `status` to `ARCHIVED`; it does not physically delete the record.

## Lesson Endpoints

- `POST /api/lessons`
- `GET /api/lessons/module/:moduleId`
- `GET /api/lessons/:id`
- `PUT /api/lessons/:id`
- `DELETE /api/lessons/:id`

Lesson endpoints currently require admin authentication. Public lesson consumption should be introduced through the Learning Player API once enrollment and progress rules are implemented.

`DELETE /api/lessons/:id` archives a lesson by setting `status` to `ARCHIVED`; it does not physically delete the record.

## Implementation Notes

- Slugs are generated server-side when omitted.
- Course slugs are globally unique.
- Lesson slugs are unique within their module.
- Course and lesson request payloads are validated with Zod.
- Foreign-key failures return domain-friendly 404 responses.
