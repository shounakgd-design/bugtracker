
package com.tracker.bugtracker.service;

import com.tracker.bugtracker.entity.Project;
import com.tracker.bugtracker.repository.ProjectRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProjectService {

    private final ProjectRepository projectRepository;

    public Project createProject(Project project) {
        return projectRepository.save(project);
    }

    public List<Project> getAllProjects() {
        return projectRepository.findAll();
    }

    public Project getProjectById(Long id) {
        return projectRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Project not found with ID: " + id));
    }

    public Project updateProject(Long id, Project updatedProject) 
     {

       Project existingProject = getProjectById(id);

        existingProject.setName(updatedProject.getName());
        existingProject.setDescription(updatedProject.getDescription());

         return projectRepository.save(existingProject);
     }

     public void deleteProject(Long id) 
     {
       Project existingProject = getProjectById(id);
       projectRepository.delete(existingProject);
     }

}
