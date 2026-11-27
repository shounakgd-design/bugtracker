
package com.tracker.bugtracker.controller;

import com.tracker.bugtracker.entity.Bug;
import com.tracker.bugtracker.entity.BugStatus;
import com.tracker.bugtracker.service.BugService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bugs")
@RequiredArgsConstructor
public class BugController {

    private final BugService bugService;

    // Create a bug under a project
    @PostMapping("/project/{projectId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public Bug createBug(
            @PathVariable Long projectId,
            @Valid @RequestBody Bug bug) {

        return bugService.createBug(projectId, bug);
    }

    // Get all bugs (developers see only their assigned bugs)
    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'DEVELOPER')")
    public List<Bug> getAllBugs(
            org.springframework.security.core.Authentication authentication) {

        String email = authentication.getName();

        if (authentication.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_DEVELOPER"))) {

            return bugService.getBugsAssignedToDeveloper(email);
        }

        return bugService.getAllBugs();
    }

    // Get a bug by ID
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'DEVELOPER')")
    public Bug getBugById(
            @PathVariable Long id,
            org.springframework.security.core.Authentication authentication) {

        String email = authentication.getName();

        if (authentication.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_DEVELOPER"))) {

            return bugService.getBugByIdForDeveloper(id, email);
        }

        return bugService.getBugById(id);
    }

    // Developers update the status of their assigned bugs
    @PatchMapping("/{id}/status")
    @PreAuthorize("hasRole('DEVELOPER')")
    public Bug updateBugStatus(
            @PathVariable Long id,
            @RequestParam BugStatus status,
            org.springframework.security.core.Authentication authentication) {

        String email = authentication.getName();

        return bugService.updateStatusForDeveloper(id, status, email);
    }

    // Update bug details (Admin and Manager only)
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public Bug updateBug(
            @PathVariable Long id,
            @Valid @RequestBody Bug updatedBug) {

        return bugService.updateBug(id, updatedBug);
    }

    // Delete a bug
    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public void deleteBug(@PathVariable Long id) {
        bugService.deleteBug(id);
    }

    // Assign a bug to a developer
    @PutMapping("/{bugId}/assign")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public String assignBug(
            @PathVariable Long bugId,
            @RequestParam String developerEmail) {

        bugService.assignBugToDeveloper(bugId, developerEmail);

        return "Bug assigned successfully";
    }
}
