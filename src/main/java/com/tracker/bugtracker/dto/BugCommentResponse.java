
package com.tracker.bugtracker.dto;

import java.time.LocalDateTime;

public record BugCommentResponse(
        Long id,
        String content,
        String authorName,
        String authorEmail,
        LocalDateTime createdAt
) {
}
