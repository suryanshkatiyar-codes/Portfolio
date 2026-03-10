import React from 'react'
import projects from '../data/projects'
import ProjectCard from './ProjectCard'

const Projects = () => {
  return (
    <div>
      <div className='text-4xl font-bold ml-10 mb-10'>Projects</div>
      <div className='flex flex-wrap gap-10 px-10 py-5'>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  )
}

export default Projects
