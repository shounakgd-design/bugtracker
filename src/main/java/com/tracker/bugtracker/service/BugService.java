
package com.tracker.bugtracker.service;

import com.tracker.bugtracker.entity.Bug;
import com.tracker.bugtracker.entity.BugPriority;
import com.tracker.bugtracker.entity.BugStatus;
import com.tracker.bugtracker.entity.Project;
import com.tracker.bugtracker.entity.User;
import com.tracker.bugtracker.entity.Role;
import com.tracker.bugtracker.repository.BugRepository;
import com.tracker.bugtracker.repository.ProjectRepository;
import com.tracker.bugtracker.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BugService {

    private final BugRepository bugRepository;
    private final ProjectRepository projectRepository;
    private final UserRepository userRepository;

    public Bug createBug(Long projectId, Bug bug) {

        Project project = projectRepository.findById(projectId)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND, "Project not found"
            ));

        bug.setProject(project);

        if (bug.getStatus() == null) {
            bug.setStatus(BugStatus.OPEN);
        }

        if (bug.getPriority() == null) {
            bug.setPriority(BugPriority.MEDIUM);
        }

        return bugRepository.save(bug);
    }

    public List<Bug> getAllBugs() {
        return bugRepository.findAll();
    }
     public List<Bug> getBugsAssignedToDeveloper(String email) 
     {
       return bugRepository.findByAssignedToEmail(email);
    }

    public Bug getBugById(Long id) {
        return bugRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND, "Bug not found"
            ));
    }
     public Bug getBugByIdForDeveloper(Long id, String email) {

        Bug bug = getBugById(id);

        if (bug.getAssignedTo() == null ||
           !bug.getAssignedTo().getEmail().equalsIgnoreCase(email)) 
           {

             throw new ResponseStatusException(
               HttpStatus.NOT_FOUND,
              "Bug not found");
             }
            return bug;
         }

         public Bug updateStatusForDeveloper(
          Long id, BugStatus status, String email) {

           Bug bug = getBugByIdForDeveloper(id, email);

           bug.setStatus(status);

           return bugRepository.save(bug);
         }


    public Bug updateBug(Long id, Bug updatedBug) {

        Bug existingBug = getBugById(id);

        existingBug.setTitle(updatedBug.getTitle());
        existingBug.setDescription(updatedBug.getDescription());
        existingBug.setStatus(updatedBug.getStatus());
        existingBug.setPriority(updatedBug.getPriority());

        return bugRepository.save(existingBug);
    }

    public void deleteBug(Long id) {
        Bug existingBug = getBugById(id);
        bugRepository.delete(existingBug);
    }

    public Bug assignBugToDeveloper(Long bugId, String developerEmail) {

        Bug bug = getBugById(bugId);

        User developer = userRepository.findByEmail(developerEmail)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND, "Developer not found"
            ));

        if (developer.getRole() != Role.DEVELOPER) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST, "User is not a developer"
            );
        }

        if (!developer.isActive()) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST, "Developer account is inactive"
            );
        }

        bug.setAssignedTo(developer);

        return bugRepository.save(bug);
    }
}
