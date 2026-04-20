<template>
  <div class="teacher-courses">
    <div class="courses-header">
      <h1 class="courses-title">👨‍🏫 Gestion des Cours</h1>
      <p class="courses-subtitle">Créez et gérez vos cours, suivez la progression de vos étudiants</p>
    </div>

    <div class="teacher-stats">
      <div class="stat-card">
        <div class="stat-icon">📚</div>
        <div class="stat-content">
          <h3>{{ courses.length }}</h3>
          <p>Cours créés</p>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">👥</div>
        <div class="stat-content">
          <h3>{{ totalStudents }}</h3>
          <p>Étudiants inscrits</p>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">⭐</div>
        <div class="stat-content">
          <h3>{{ averageRating }}/5</h3>
          <p>Note moyenne</p>
        </div>
      </div>
    </div>

    <div class="courses-actions">
      <button class="btn btn-primary" @click="showCreateModal = true">
        ➕ Créer un nouveau cours
      </button>
    </div>

    <div class="courses-content">
      <div class="section">
        <h2 class="section-title">📖 Mes Cours</h2>
        <div class="courses-grid">
          <div v-for="course in courses" :key="course.id" class="course-card">
            <div class="course-header">
              <div class="course-icon">{{ course.icon }}</div>
              <div class="course-info">
                <h3>{{ course.title }}</h3>
                <p>{{ course.description }}</p>
                <div class="course-meta">
                  <span class="meta-item">
                    👥 {{ course.students }} étudiants
                  </span>
                  <span class="meta-item">
                    ⭐ {{ course.rating }}/5
                  </span>
                  <span class="meta-item">
                    📅 Créé le {{ course.createdDate }}
                  </span>
                </div>
              </div>
            </div>
            <div class="course-actions">
              <button class="btn btn-outline" @click="editCourse(course.id)">
                ✏️ Modifier
              </button>
              <button class="btn btn-outline" @click="viewAnalytics(course.id)">
                📊 Analytics
              </button>
              <button class="btn btn-primary" @click="manageCourse(course.id)">
                🎯 Gérer
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal de création de cours -->
    <div v-if="showCreateModal" class="modal-overlay" @click.self="showCreateModal = false">
      <div class="modal">
        <div class="modal-header">
          <h3>Créer un nouveau cours</h3>
          <button class="modal-close" @click="showCreateModal = false">×</button>
        </div>
        <form @submit.prevent="createCourse" class="modal-form">
          <div class="form-group">
            <label>Titre du cours</label>
            <input v-model="newCourse.title" type="text" required class="form-input" placeholder="Ex: Développement Web Avancé">
          </div>
          <div class="form-group">
            <label>Description</label>
            <textarea v-model="newCourse.description" required class="form-input" rows="3" placeholder="Description détaillée du cours"></textarea>
          </div>
          <div class="form-group">
            <label>Catégorie</label>
            <select v-model="newCourse.category" required class="form-input">
              <option value="">Sélectionnez une catégorie</option>
              <option value="web">Développement Web</option>
              <option value="mobile">Développement Mobile</option>
              <option value="data">Science des données</option>
              <option value="design">Design UI/UX</option>
            </select>
          </div>
          <div class="modal-actions">
            <button type="button" @click="showCreateModal = false" class="btn btn-cancel">
              Annuler
            </button>
            <button type="submit" class="btn btn-confirm">
              Créer le cours
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const showCreateModal = ref(false)

const courses = ref([
  {
    id: 1,
    title: 'Développement Web Frontend',
    description: 'Apprenez HTML, CSS et JavaScript moderne',
    icon: '🌐',
    students: 45,
    rating: 4.8,
    createdDate: '15/11/2024',
    category: 'web'
  },
  {
    id: 2,
    title: 'Vue.js Avancé',
    description: 'Composables, Pinia et techniques avancées',
    icon: '⚡',
    students: 23,
    rating: 4.9,
    createdDate: '20/12/2024',
    category: 'web'
  },
  {
    id: 3,
    title: 'Design System',
    description: 'Créez des designs cohérents et évolutifs',
    icon: '🎨',
    students: 18,
    rating: 4.7,
    createdDate: '05/01/2025',
    category: 'design'
  }
])

const newCourse = ref({
  title: '',
  description: '',
  category: ''
})

const totalStudents = computed(() => 
  courses.value.reduce((sum, course) => sum + course.students, 0)
)

const averageRating = computed(() => {
  if (courses.value.length === 0) return 0
  const total = courses.value.reduce((sum, course) => sum + course.rating, 0)
  return (total / courses.value.length).toFixed(1)
})

const createCourse = () => {
  const course = {
    id: Date.now(),
    title: newCourse.value.title,
    description: newCourse.value.description,
    icon: '📚',
    students: 0,
    rating: 0,
    createdDate: new Date().toLocaleDateString('fr-FR'),
    category: newCourse.value.category
  }
  
  courses.value.push(course)
  showCreateModal.value = false
  newCourse.value = { title: '', description: '', category: '' }
}

const editCourse = (courseId) => {
  router.push(`/teacher/course/${courseId}/edit`)
}

const viewAnalytics = (courseId) => {
  router.push(`/teacher/course/${courseId}/analytics`)
}

const manageCourse = (courseId) => {
  router.push(`/teacher/course/${courseId}/manage`)
}

onMounted(() => {
  // Charger les cours du professeur depuis l'API
})
</script>

<style scoped>
.teacher-courses {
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

.teacher-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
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

.courses-actions {
  margin-bottom: 2rem;
  text-align: center;
}

.btn {
  padding: 0.8rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.3);
}

.btn-outline {
  background: transparent;
  color: #667eea;
  border: 2px solid #667eea;
}

.btn-outline:hover {
  background: #667eea;
  color: white;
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
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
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
  margin: 0 0 1rem 0;
  color: #7f8c8d;
  line-height: 1.5;
}

.course-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.meta-item {
  font-size: 0.9rem;
  color: #6c757d;
  background: #f8f9fa;
  padding: 0.3rem 0.8rem;
  border-radius: 15px;
}

.course-actions {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.course-actions .btn {
  flex: 1;
  min-width: 120px;
  justify-content: center;
}

/* Modal Styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(5px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
  padding: 1rem;
}

.modal {
  background: white;
  border-radius: 12px;
  width: 100%;
  max-width: 500px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  animation: modalSlideIn 0.3s ease;
}

@keyframes modalSlideIn {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 1.5rem 1rem;
  border-bottom: 1px solid #e5e7eb;
}

.modal-header h3 {
  margin: 0;
  color: #1f2937;
  font-size: 1.25rem;
}

.modal-close {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #6b7280;
  padding: 0;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.3s ease;
}

.modal-close:hover {
  background: #f3f4f6;
  color: #374151;
}

.modal-form {
  padding: 1.5rem;
}

.form-group {
  margin-bottom: 1.25rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #374151;
  font-size: 0.9rem;
}

.form-input {
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s ease;
  box-sizing: border-box;
}

.form-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.modal-actions {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  margin-top: 1.5rem;
}

.btn-cancel {
  background: #6b7280;
  color: white;
}

.btn-cancel:hover {
  background: #4b5563;
}

.btn-confirm {
  background: #667eea;
  color: white;
}

.btn-confirm:hover {
  background: #5a67d8;
}

@media (max-width: 768px) {
  .teacher-courses {
    padding: 1rem;
  }
  
  .teacher-stats {
    grid-template-columns: 1fr;
  }
  
  .courses-grid {
    grid-template-columns: 1fr;
  }
  
  .course-actions {
    flex-direction: column;
  }
  
  .modal-actions {
    flex-direction: column;
  }
  
  .course-meta {
    flex-direction: column;
    gap: 0.5rem;
  }
}
</style>