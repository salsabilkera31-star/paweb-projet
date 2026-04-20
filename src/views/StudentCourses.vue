<template>
  <div class="student-courses">
    <div class="courses-header">
      <h1 class="courses-title">🎓 Mes Cours</h1>
      <p class="courses-subtitle">Continuez votre apprentissage et progressez dans vos études</p>
    </div>

    <div class="courses-stats">
      <div class="stat-card">
        <div class="stat-icon">📚</div>
        <div class="stat-content">
          <h3>{{ enrolledCourses.length }}</h3>
          <p>Cours inscrits</p>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">✅</div>
        <div class="stat-content">
          <h3>{{ completedCourses }}</h3>
          <p>Cours terminés</p>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">⏱️</div>
        <div class="stat-content">
          <h3>{{ progressPercentage }}%</h3>
          <p>Progression globale</p>
        </div>
      </div>
    </div>

    <div class="courses-content">
      <div class="section">
        <h2 class="section-title">📖 Cours en cours</h2>
        <div class="courses-grid">
          <div v-for="course in activeCourses" :key="course.id" class="course-card">
            <div class="course-header">
              <div class="course-icon">{{ course.icon }}</div>
              <div class="course-info">
                <h3>{{ course.title }}</h3>
                <p>{{ course.description }}</p>
              </div>
            </div>
            <div class="course-progress">
              <div class="progress-bar">
                <div class="progress-fill" :style="{ width: course.progress + '%' }"></div>
              </div>
              <span class="progress-text">{{ course.progress }}% complété</span>
            </div>
            <div class="course-actions">
              <button class="btn btn-primary" @click="continueCourse(course.id)">
                ➤ Continuer
              </button>
              <button class="btn btn-secondary" @click="viewCourseDetails(course.id)">
                📋 Détails
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="section">
        <h2 class="section-title">✅ Cours terminés</h2>
        <div class="courses-grid" v-if="completedCoursesList.length > 0">
          <div v-for="course in completedCoursesList" :key="course.id" class="course-card completed">
            <div class="course-header">
              <div class="course-icon">🎉</div>
              <div class="course-info">
                <h3>{{ course.title }}</h3>
                <p>{{ course.description }}</p>
              </div>
            </div>
            <div class="course-completion">
              <span class="completion-badge">Terminé le {{ course.completionDate }}</span>
              <span class="grade" v-if="course.grade">Note: {{ course.grade }}/20</span>
            </div>
          </div>
        </div>
        <div v-else class="empty-state">
          <div class="empty-icon">📝</div>
          <h3>Aucun cours terminé</h3>
          <p>Commencez par compléter vos cours en cours !</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const enrolledCourses = ref([
  {
    id: 1,
    title: 'Développement Web Frontend',
    description: 'Apprenez HTML, CSS et JavaScript',
    icon: '🌐',
    progress: 75,
    completed: false
  },
  {
    id: 2,
    title: 'Vue.js Avancé',
    description: 'Composables, Pinia et Routing',
    icon: '⚡',
    progress: 40,
    completed: false
  },
  {
    id: 3,
    title: 'Base de données SQL',
    description: 'MySQL et conception de BDD',
    icon: '🗄️',
    progress: 20,
    completed: false
  }
])

const completedCoursesList = ref([
  {
    id: 4,
    title: 'Introduction à la programmation',
    description: 'Les bases de la programmation',
    icon: '💻',
    completionDate: '15/12/2024',
    grade: '18'
  }
])

const activeCourses = computed(() => 
  enrolledCourses.value.filter(course => !course.completed)
)

const completedCourses = computed(() => completedCoursesList.value.length)

const progressPercentage = computed(() => {
  if (enrolledCourses.value.length === 0) return 0
  const totalProgress = enrolledCourses.value.reduce((sum, course) => sum + course.progress, 0)
  return Math.round(totalProgress / enrolledCourses.value.length)
})

const continueCourse = (courseId) => {
  router.push(`/course/${courseId}/learn`)
}

const viewCourseDetails = (courseId) => {
  router.push(`/course/${courseId}`)
}

onMounted(() => {
  // Charger les cours de l'étudiant depuis l'API
})
</script>

<style scoped>
.student-courses {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.courses-header {
  text-align: center;
  margin-bottom: 3rem;
}

.courses-title {
  font-size: 2.5rem;
  color: #2c3e50;
  margin-bottom: 0.5rem;
  font-weight: 700;
}

.courses-subtitle {
  font-size: 1.2rem;
  color: #7f8c8d;
  margin: 0;
}

.courses-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.stat-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1.5rem;
  border-radius: 15px;
  display: flex;
  align-items: center;
  gap: 1rem;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.stat-icon {
  font-size: 2rem;
}

.stat-content h3 {
  margin: 0;
  font-size: 2rem;
  font-weight: 700;
}

.stat-content p {
  margin: 0;
  opacity: 0.9;
}

.section {
  margin-bottom: 3rem;
}

.section-title {
  font-size: 1.5rem;
  color: #2c3e50;
  margin-bottom: 1.5rem;
  font-weight: 600;
}

.courses-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 1.5rem;
}

.course-card {
  background: white;
  border-radius: 15px;
  padding: 1.5rem;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  border: 1px solid #e9ecef;
  transition: all 0.3s ease;
}

.course-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}

.course-card.completed {
  border-left: 4px solid #27ae60;
}

.course-header {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1rem;
}

.course-icon {
  font-size: 2rem;
  flex-shrink: 0;
}

.course-info h3 {
  margin: 0 0 0.5rem 0;
  color: #2c3e50;
  font-size: 1.2rem;
}

.course-info p {
  margin: 0;
  color: #7f8c8d;
  line-height: 1.5;
}

.course-progress {
  margin-bottom: 1.5rem;
}

.progress-bar {
  width: 100%;
  height: 8px;
  background: #e9ecef;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 0.5rem;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 4px;
  transition: width 0.3s ease;
}

.progress-text {
  font-size: 0.9rem;
  color: #7f8c8d;
  font-weight: 500;
}

.course-actions {
  display: flex;
  gap: 0.75rem;
}

.btn {
  padding: 0.6rem 1.2rem;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  flex: 1;
  text-align: center;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.3);
}

.btn-secondary {
  background: #f8f9fa;
  color: #6c757d;
  border: 1px solid #e9ecef;
}

.btn-secondary:hover {
  background: #e9ecef;
  transform: translateY(-2px);
}

.course-completion {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #e9ecef;
}

.completion-badge {
  background: #27ae60;
  color: white;
  padding: 0.3rem 0.8rem;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: 600;
}

.grade {
  background: #3498db;
  color: white;
  padding: 0.3rem 0.8rem;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: 600;
}

.empty-state {
  text-align: center;
  padding: 3rem;
  background: #f8f9fa;
  border-radius: 15px;
  border: 2px dashed #dee2e6;
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.empty-state h3 {
  color: #6c757d;
  margin-bottom: 0.5rem;
}

.empty-state p {
  color: #adb5bd;
  margin: 0;
}

@media (max-width: 768px) {
  .student-courses {
    padding: 1rem;
  }
  
  .courses-stats {
    grid-template-columns: 1fr;
  }
  
  .courses-grid {
    grid-template-columns: 1fr;
  }
  
  .course-actions {
    flex-direction: column;
  }
  
  .course-completion {
    flex-direction: column;
    gap: 0.5rem;
    align-items: flex-start;
  }
}
</style>