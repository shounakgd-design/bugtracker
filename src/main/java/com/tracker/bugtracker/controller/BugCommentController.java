
package com.tracker.bugtracker.controller;

import com.tracker.bugtracker.dto.BugCommentResponse;
import com.tracker.bugtracker.dto.CreateCommentRequest;
import com.tracker.bugtracker.service.BugCommentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bugs/{bugId}/comments")
@RequiredArgsConstructor
public class BugCommentController {

    private final BugCommentService commentService;

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'DEVELOPER')")
    public List<BugCommentResponse> getComments(
            @PathVariable Long bugId,
            Authentication authentication) {

        boolean developer = isDeveloper(authentication);

        return commentService.getComments(
                bugId,
                authentication.getName(),
                developer
        );
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'DEVELOPER')")
    public BugCommentResponse addComment(
            @PathVariable Long bugId,
            @Valid @RequestBody CreateCommentRequest request,
            Authentication authentication) {

        boolean developer = isDeveloper(authentication);

        return commentService.addComment(
                bugId,
                request,
                authentication.getName(),
                developer
        );
    }

    private boolean isDeveloper(Authentication authentication) {
        return authentication.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .anyMatch("ROLE_DEVELOPER"::equals);
    }
}
