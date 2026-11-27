
package com.tracker.bugtracker.repository;

import com.tracker.bugtracker.entity.BugComment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BugCommentRepository extends JpaRepository<BugComment, Long> {

    List<BugComment> findByBugIdOrderByCreatedAtAsc(Long bugId);

}
