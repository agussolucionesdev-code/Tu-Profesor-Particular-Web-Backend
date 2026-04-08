# Phase 1 LMS Domain Model

This phase expands the initial academic CMS into a scalable LMS domain foundation while preserving the current subject/module/content-block flow used by the admin dashboard.

## Added Domain Areas

- Identity: `User`, `UserRole`
- Course catalog: `Course`, publish status, course thumbnail relation
- Learning structure: `Module`, `Lesson`, `ContentBlock`
- Learner journey: `Enrollment`, `LessonProgress`
- Assessment engine: `Assessment`, `AssessmentQuestion`, `AssessmentAnswerOption`, `AssessmentAttempt`, `AssessmentResponse`
- Media library: `MediaAsset`, `MediaAssetType`

## Compatibility Notes

- `AdminUser` remains in place for the current admin login flow.
- `Subject` remains the active admin dashboard aggregate.
- `Module.subjectId` remains required so existing module endpoints can keep working.
- `Module.courseId` is optional until Phase 2 introduces course APIs.
- `ContentBlock.moduleId` remains required so existing content-block endpoints can keep working.
- `ContentBlock.lessonId` is optional until the lesson editor and learning player are implemented.

## Migration Notes

The generated migration is `20260408061252_phase_1_lms_domain`.

The `ContentBlock.type` migration was adjusted manually to cast existing string values into the new `ContentBlockType` enum without dropping the column. Unknown legacy values fall back to `TEXT`.

This migration has not been applied to the active database yet. Apply it intentionally with:

```powershell
npx.cmd prisma migrate dev
```

For a production deployment pipeline, use:

```powershell
npx.cmd prisma migrate deploy
```

## Next Phase

Phase 2 should introduce service/controller/routes for courses, lessons, enrollments, lesson progress, and media assets. It should not start until Phase 1 is reviewed and the migration strategy is confirmed.
