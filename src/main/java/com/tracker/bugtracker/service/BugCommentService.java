
package com.tracker.bugtracker.service;

import com.tracker.bugtracker.dto.BugCommentResponse;
import com.tracker.bugtracker.dto.CreateCommentRequest;
import com.tracker.bugtracker.entity.Bug;
import com.tracker.bugtracker.entity.BugComment;
import com.tracker.bugtracker.entity.User;
import com.tracker.bugtracker.repository.BugCommentRepository;
import com.tracker.bugtracker.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BugCommentService {

    private final BugCommentRepository commentRepository;
    private final BugService bugService;
    private final UserRepository userRepository;

    @Transactional(readOnly = true)
    public List<BugCommentResponse> getComments(
            Long bugId, String email, boolean developer) {

        Bug bug = developer
                ? bugService.getBugByIdForDeveloper(bugId, email)
                : bugService.getBugById(bugId);

        return commentRepository
                .findByBugIdOrderByCreatedAtAsc(bug.getId())
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public BugCommentResponse addComment(
            Long bugId,
            CreateCommentRequest request,
            String email,
            boolean developer) {

        Bug bug = developer
                ? bugService.getBugByIdForDeveloper(bugId, email)
                : bugService.getBugById(bugId);

        User author = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "User not found"
                ));

        BugComment comment = new BugComment();
        comment.setContent(request.content().trim());
        comment.setBug(bug);
        comment.setAuthor(author);

        BugComment savedComment = commentRepository.save(comment);

        return toResponse(savedComment);
    }

    private BugCommentResponse toResponse(BugComment comment) {

        return new BugCommentResponse(
                comment.getId(),
                comment.getContent(),
                comment.getAuthor().getName(),
                comment.getAuthor().getEmail(),
                comment.getCreatedAt()
        );
    }
}
