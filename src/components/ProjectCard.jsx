import React from 'react'

const ProjectCard = (props) => {
  return (
    <div className='h-80 w-170 bg-white flex flex-col gap-5 p-8 rounded-2xl'>
      <div className='font-bold'>{props.project.title}</div>
      <div className='font-medium'>{props.project.longDescription}</div>
      <div className='font-medium'><span className='font-bold'>Tech Stack:-</span>{props.project.techStack}</div>
      <div className='flex items-center justify-between mt-auto font-bold'>
        <div>{props.project.githubUrl}</div>
        <div>{props.project.liveUrl}</div>
      </div>
    </div>
  )
}

export default ProjectCard
