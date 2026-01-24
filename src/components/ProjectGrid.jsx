import ProjectCard from './ProjectCard'

function ProjectGrid() {
    const projects = [
        {
            id: 1,
            image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee',
            title: 'Disease\nPrediction'
        },
        {
            id: 2,
            image: 'https://images.unsplash.com/photo-1524593166156-312f362cada0',
            title: 'Chat\nBot'
        },
        {
            id: 3,
            image: 'https://images.unsplash.com/photo-1504215680853-026ed2a45def',
            title: 'Organic\nSolutions'
        },
        {
            id: 4,
            image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399',
            title: 'Seasonal\nCrop'
        }
    ]

    const handleCardClick = (title) => {
        alert(title.replace('\n', ' '))
    }

    return (
        <section className="projects">
            <div className="grid">
                {projects.map((project) => (
                    <ProjectCard
                        key={project.id}
                        image={project.image}
                        title={project.title}
                        onClick={() => handleCardClick(project.title)}
                    />
                ))}
            </div>
        </section>
    )
}

export default ProjectGrid
