# Learning flowchart

```mermaid
flowchart TD
    A[Learn page: Digital Literacy Centre] --> B{Choose an action}
    B -->|Tap highlighted My Learning button| D[My Learning page]
    B -->|Tap Start Learning on a course| C[Save course to enrolled list]
    C --> J[Change that button to Go to My Learning]
    J -->|Tap Go to My Learning| D
    D --> E{Any enrolled courses?}
    E -->|Yes| F[Show enrolled courses and progress]
    E -->|No| G[Show empty state and link back to Learn]
    F --> H[Tap Continue Learning]
    H --> I[Open selected course]
```

The Learn page's course cards use **Start Learning**. Tapping one enrolls that course and changes its button to **Go to My Learning**; tapping that button opens the new page, which lists the user's enrolled courses. The highlighted action also opens My Learning directly.
