<template>
  <div class="projects">
    <div class="container">
      <h1>Projets Réalisés</h1>
      <p class="subtitle">Découvrez les projets créés par nos étudiants avec Vue.js</p>
      
      <div class="projects-grid">
        <ProjectCard 
          v-for="project in projects" 
          :key="project.id" 
          :project="project" 
        />
      </div>
    </div>
  </div>
</template>

<script>
import ProjectCard from '../components/ProjectCard.vue'

export default {
  name: 'Projects',
  components: {
    ProjectCard
  },
  data() {
    return {
      projects: [
        {
          id: 1,
          title: 'Application de Gestion de Budget',
          description: 'Une application Vue.js pour suivre vos dépenses et revenus avec des graphiques interactifs.',
          technologies: ['Vue.js', 'Chart.js', 'LocalStorage'],
          image: 'https://via.placeholder.com/400x250?text=Budget+App',
          demoUrl: '#',
          githubUrl: '#'
        },
        {
          id: 2,
          title: 'Plateforme de Quiz en Ligne',
          description: 'Système de quiz interactif avec timer, score et classement des participants.',
          technologies: ['Vue.js', 'Vue Router', 'Firebase'],
          image: 'https://via.placeholder.com/400x250?text=Quiz+App',
          demoUrl: '#',
          githubUrl: '#'
        },
        {
          id: 3,
          title: 'Application Météo',
          description: 'Application météo avec prévisions sur 7 jours et géolocalisation automatique.',
          technologies: ['Vue.js', 'API REST', 'Geolocation API'],
          image: 'https://via.placeholder.com/400x250?text=Weather+App',
          demoUrl: '#',
          githubUrl: '#'
        },
        {
          id: 4,
          title: 'Réseau Social Étudiant',
          description: 'Plateforme de mise en relation pour les étudiants de l\'université.',
          technologies: ['Vue.js', 'Node.js', 'MongoDB', 'Socket.io'],
          image: 'https://via.placeholder.com/400x250?text=Social+Network',
          demoUrl: '#',
          githubUrl: '#'
        }
      ]
    }
  }
}
</script>

<style scoped>
.projects {
  padding: 2rem 0;
}

.subtitle {
  text-align: center;
  color: #718096;
  margin-bottom: 3rem;
  font-size: 1.1rem;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;
}

@media (max-width: 768px) {
  .projects-grid {
    grid-template-columns: 1fr;
  }
}
</style>