<template>
  <div class="profile">
    <div class="profile-header">
      <h1 class="profile-title">👤 Mon Profil</h1>
      <div class="profile-actions">
        <button @click="toggleEditMode" class="edit-btn" v-if="authStore.user && !isEditing">
          ✏️ Modifier
        </button>
        <button @click="showSettings = true" class="settings-btn" v-if="authStore.user">
          ⚙️
        </button>
      </div>
    </div>

    <!-- Mode édition -->
    <div class="profile-card editing" v-if="isEditing && authStore.user">
      <div class="edit-header">
        <h2>Modifier le profil</h2>
        <div class="edit-actions">
          <button @click="saveProfile" class="save-btn" :disabled="saving">
            <span v-if="!saving">💾 Enregistrer</span>
            <div v-else class="spinner-small"></div>
          </button>
          <button @click="cancelEdit" class="cancel-btn">❌ Annuler</button>
        </div>
      </div>

      <div class="edit-form">
        <div class="form-group">
          <label>Nom complet</label>
          <input 
            type="text" 
            v-model="editForm.name" 
            placeholder="Votre nom complet"
            class="form-input"
          >
        </div>

        <div class="form-group">
          <label>Email</label>
          <input 
            type="email" 
            v-model="editForm.email" 
            placeholder="Votre email"
            class="form-input"
          >
        </div>

        <div class="form-group">
          <label>Téléphone</label>
          <input 
            type="tel" 
            v-model="editForm.phone" 
            placeholder="Votre numéro"
            class="form-input"
          >
        </div>

        <div class="form-group">
          <label>Bio</label>
          <textarea 
            v-model="editForm.bio" 
            placeholder="Parlez-nous de vous..."
            class="form-textarea"
            rows="3"
          ></textarea>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>Spécialité</label>
            <select v-model="editForm.specialty" class="form-select">
              <option value="">Choisir une spécialité</option>
              <option value="frontend">Frontend</option>
              <option value="backend">Backend</option>
              <option value="fullstack">Fullstack</option>
              <option value="mobile">Mobile</option>
              <option value="devops">DevOps</option>
              <option value="data">Data Science</option>
            </select>
          </div>

          <div class="form-group">
            <label>Niveau</label>
            <select v-model="editForm.level" class="form-select">
              <option value="">Choisir un niveau</option>
              <option value="beginner">Débutant</option>
              <option value="intermediate">Intermédiaire</option>
              <option value="advanced">Avancé</option>
              <option value="expert">Expert</option>
            </select>
          </div>
        </div>
      </div>
    </div>

    <!-- Affichage normal -->
    <div class="profile-card" v-else-if="authStore.user">
      <div class="profile-header-content">
        <div class="user-main-info">
          <div class="user-avatar" @click="triggerAvatarUpload">
            {{ getInitials(authStore.user.name) }}
            <input 
              type="file" 
              ref="avatarInput" 
              @change="handleAvatarUpload" 
              accept="image/*"
              class="avatar-input"
            >
            <div class="avatar-overlay">📷</div>
          </div>
          <div class="user-info">
            <h2 class="user-name">{{ authStore.user.name }}</h2>
            <div class="user-badge-container">
              <div class="user-role-badge" :class="authStore.user.role">
                {{ authStore.user.role === 'student' ? '🎓 Étudiant' : '👨‍🏫 Professeur' }}
              </div>
              <div v-if="authStore.user.level" class="level-badge">
                {{ getLevelText(authStore.user.level) }}
              </div>
            </div>
            <p v-if="authStore.user.bio" class="user-bio">{{ authStore.user.bio }}</p>
          </div>
        </div>

        <div class="profile-stats">
          <div class="stat-item">
            <div class="stat-number">{{ authStore.user.coursesCount || 0 }}</div>
            <div class="stat-label">Cours</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">{{ authStore.user.projectsCount || 0 }}</div>
            <div class="stat-label">Projets</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">{{ authStore.user.completionRate || 0 }}%</div>
            <div class="stat-label">Progression</div>
          </div>
        </div>
      </div>
      
      <div class="profile-info">
        <div class="info-section">
          <h3 class="section-title">📋 Informations personnelles</h3>
          <div class="info-grid">
            <div class="info-item">
              <span class="info-icon">📧</span>
              <div class="info-content">
                <label>Email</label>
                <p>{{ authStore.user.email }}</p>
              </div>
            </div>
            
            <div class="info-item" v-if="authStore.user.phone">
              <span class="info-icon">📞</span>
              <div class="info-content">
                <label>Téléphone</label>
                <p>{{ authStore.user.phone }}</p>
              </div>
            </div>

            <div class="info-item">
              <span class="info-icon">🆔</span>
              <div class="info-content">
                <label>ID Utilisateur</label>
                <p class="user-id">{{ authStore.user.id }}</p>
              </div>
            </div>

            <div class="info-item" v-if="authStore.user.specialty">
              <span class="info-icon">🎯</span>
              <div class="info-content">
                <label>Spécialité</label>
                <p>{{ getSpecialtyText(authStore.user.specialty) }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Section Cours Favoris pour les étudiants -->
        <div class="info-section" v-if="authStore.isStudent">
          <h3 class="section-title">⭐ Mes Cours Favoris</h3>
          <div class="favorites-stats">
            <div class="stat-card">
              <div class="stat-icon">⭐</div>
              <div class="stat-info">
                <div class="stat-value">{{ favoriteCoursesCount }}</div>
                <div class="stat-desc">Cours favoris</div>
              </div>
            </div>
          </div>
          <div v-if="favoriteCourses.length > 0" class="favorites-list">
            <div 
              v-for="course in favoriteCourses.slice(0, 3)" 
              :key="course.id"
              class="favorite-item"
            >
              <span class="favorite-course-title">{{ course.title }}</span>
              <router-link 
                :to="`/course/${course.id}`" 
                class="btn-view-course"
              >
                Voir
              </router-link>
            </div>
            <router-link to="/courses?favorites=true" class="view-all-favorites">
              Voir tous mes favoris →
            </router-link>
          </div>
          <div v-else class="empty-favorites">
            <p>Vous n'avez pas encore de cours favoris</p>
            <router-link to="/courses" class="btn btn-primary">
              📚 Explorer les cours
            </router-link>
          </div>
        </div>

        <div class="info-section">
          <h3 class="section-title">📊 Statistiques</h3>
          <div class="stats-grid">
            <div class="stat-card">
              <div class="stat-icon">⏱️</div>
              <div class="stat-info">
                <div class="stat-value">{{ authStore.user.hoursStudied || 0 }}h</div>
                <div class="stat-desc">Temps d'étude</div>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-icon">✅</div>
              <div class="stat-info">
                <div class="stat-value">{{ authStore.user.completedCourses || 0 }}</div>
                <div class="stat-desc">Cours terminés</div>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-icon">🏆</div>
              <div class="stat-info">
                <div class="stat-value">{{ authStore.user.achievements || 0 }}</div>
                <div class="stat-desc">Badges</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="profile-actions-bottom">
        <button @click="toggleEditMode" class="action-btn edit">
          ✏️ Modifier le profil
        </button>
        <button @click="handleLogout" class="action-btn logout">
          🚪 Se déconnecter
        </button>
      </div>
    </div>
    
    <div v-else class="not-connected">
      <div class="not-connected-content">
        <div class="not-connected-icon">🔒</div>
        <h3>Accès non autorisé</h3>
        <p>Connectez-vous pour accéder à votre profil</p>
        <div class="auth-options">
          <router-link to="/login" class="auth-link login">
            Se connecter
          </router-link>
          <button @click="showRoleSelection = true" class="auth-link register">
            Créer un compte
          </button>
        </div>
      </div>
    </div>

    <!-- Modal de sélection du rôle -->
    <div v-if="showRoleSelection" class="modal-overlay" @click="showRoleSelection = false">
      <div class="role-modal" @click.stop>
        <div class="modal-header">
          <h3>Choisir votre profil</h3>
          <button class="close-btn" @click="showRoleSelection = false">×</button>
        </div>
        
        <div class="role-options">
          <div class="role-card" @click="selectRole('student')">
            <div class="role-icon">🎓</div>
            <h4>Étudiant</h4>
            <p>Accédez aux cours et progressez dans votre apprentissage</p>
            <div class="role-features">
              <span>✓ Suivi des cours</span>
              <span>✓ Exercices pratiques</span>
              <span>✓ Progression personnalisée</span>
            </div>
          </div>
          
          <div class="role-card" @click="selectRole('teacher')">
            <div class="role-icon">👨‍🏫</div>
            <h4>Professeur</h4>
            <p>Créez et gérez vos cours, suivez vos étudiants</p>
            <div class="role-features">
              <span>✓ Création de cours</span>
              <span>✓ Gestion des étudiants</span>
              <span>✓ Analytics détaillés</span>
            </div>
          </div>
        </div>
        
        <div class="modal-footer">
          <button class="cancel-btn" @click="showRoleSelection = false">
            Annuler
          </button>
        </div>
      </div>
    </div>

    <!-- Modal paramètres -->
    <div v-if="showSettings" class="modal-overlay" @click="showSettings = false">
      <div class="settings-modal" @click.stop>
        <div class="modal-header">
          <h3>⚙️ Paramètres</h3>
          <button class="close-btn" @click="showSettings = false">×</button>
        </div>
        
        <div class="settings-content">
          <div class="setting-group">
            <h4>Notifications</h4>
            <div class="setting-item">
              <label>Notifications email</label>
              <label class="switch">
                <input type="checkbox" v-model="settings.emailNotifications">
                <span class="slider"></span>
              </label>
            </div>
            <div class="setting-item">
              <label>Notifications de cours</label>
              <label class="switch">
                <input type="checkbox" v-model="settings.courseNotifications">
                <span class="slider"></span>
              </label>
            </div>
          </div>

          <div class="setting-group">
            <h4>Confidentialité</h4>
            <div class="setting-item">
              <label>Profil public</label>
              <label class="switch">
                <input type="checkbox" v-model="settings.publicProfile">
                <span class="slider"></span>
              </label>
            </div>
          </div>
        </div>
        
        <div class="modal-footer">
          <button class="save-btn" @click="saveSettings">
            Enregistrer les paramètres
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'
import { ref, reactive, computed, onMounted } from 'vue'

const authStore = useAuthStore()
const router = useRouter()
const showRoleSelection = ref(false)
const showSettings = ref(false)
const isEditing = ref(false)
const saving = ref(false)
const avatarInput = ref(null)

const editForm = reactive({
  name: '',
  email: '',
  phone: '',
  bio: '',
  specialty: '',
  level: ''
})

const settings = reactive({
  emailNotifications: true,
  courseNotifications: true,
  publicProfile: false
})

// Données simulées pour les cours favoris
const favoriteCourses = ref([
  { id: 1, title: 'Introduction à Vue.js' },
  { id: 2, title: 'JavaScript Moderne' },
  { id: 3, title: 'CSS Avancé' },
  { id: 4, title: 'Node.js pour débutants' }
])

const favoriteCoursesCount = computed(() => favoriteCourses.value.length)

const getInitials = (name) => {
  if (!name) return '👤'
  return name.split(' ').map(word => word[0]).join('').toUpperCase()
}

const formatDate = (dateString) => {
  if (!dateString) return 'Date inconnue'
  return new Date(dateString).toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

const getLevelText = (level) => {
  const levels = {
    beginner: 'Débutant',
    intermediate: 'Intermédiaire',
    advanced: 'Avancé',
    expert: 'Expert'
  }
  return levels[level] || level
}

const getSpecialtyText = (specialty) => {
  const specialties = {
    frontend: 'Frontend',
    backend: 'Backend',
    fullstack: 'Fullstack',
    mobile: 'Mobile',
    devops: 'DevOps',
    data: 'Data Science'
  }
  return specialties[specialty] || specialty
}

const toggleEditMode = () => {
  if (!isEditing.value) {
    // Remplir le formulaire avec les données actuelles
    Object.assign(editForm, authStore.user)
  }
  isEditing.value = !isEditing.value
}

const saveProfile = async () => {
  saving.value = true
  try {
    // Simulation sauvegarde
    await new Promise(resolve => setTimeout(resolve, 1000))
    authStore.updateUser(editForm)
    isEditing.value = false
  } catch (error) {
    console.error('Erreur sauvegarde:', error)
  } finally {
    saving.value = false
  }
}

const cancelEdit = () => {
  isEditing.value = false
}

const triggerAvatarUpload = () => {
  avatarInput.value?.click()
}

const handleAvatarUpload = (event) => {
  const file = event.target.files[0]
  if (file) {
    // Simulation upload avatar
    console.log('Upload avatar:', file)
  }
}

const saveSettings = () => {
  // Sauvegarder les paramètres
  console.log('Settings saved:', settings)
  showSettings.value = false
}

const handleLogout = () => {
  authStore.logout()
  router.push('/')
}

const selectRole = (role) => {
  showRoleSelection.value = false
  router.push(`/register?role=${role}`)
}

// Charger les cours favoris (simulation)
onMounted(() => {
  // Ici vous pourriez faire un appel API pour récupérer les vrais cours favoris
  console.log('Chargement des cours favoris...')
})
</script>

<style scoped>
.profile {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
}

.profile-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.profile-title {
  color: #2c3e50;
  font-size: 2.5rem;
  margin: 0;
  font-weight: 700;
}

.profile-actions {
  display: flex;
  gap: 1rem;
}

.edit-btn, .settings-btn {
  padding: 0.6rem 1.2rem;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.edit-btn {
  background: #3498db;
  color: white;
}

.settings-btn {
  background: #95a5a6;
  color: white;
  font-size: 1.2rem;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
}

.profile-card {
  background: white;
  border-radius: 20px;
  padding: 2.5rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  border: 1px solid #e9ecef;
}

.profile-card.editing {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.profile-header-content {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 2rem;
}

.user-main-info {
  display: flex;
  gap: 1.5rem;
  align-items: flex-start;
}

.user-avatar {
  width: 100px;
  height: 100px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  font-weight: bold;
  color: white;
  position: relative;
  cursor: pointer;
  transition: all 0.3s ease;
}

.user-avatar:hover {
  transform: scale(1.05);
}

.user-avatar:hover .avatar-overlay {
  opacity: 1;
}

.avatar-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.avatar-input {
  display: none;
}

.user-info {
  flex: 1;
}

.user-name {
  font-size: 2rem;
  margin: 0 0 0.5rem 0;
  color: #2c3e50;
  font-weight: 700;
}

.user-badge-container {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.user-role-badge {
  padding: 0.4rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 600;
}

.user-role-badge.student {
  background: #e3f2fd;
  color: #1976d2;
  border: 1px solid #bbdefb;
}

.user-role-badge.teacher {
  background: #ffebee;
  color: #d32f2f;
  border: 1px solid #ffcdd2;
}

.level-badge {
  padding: 0.4rem 1rem;
  background: #e8f5e8;
  color: #2e7d32;
  border: 1px solid #c8e6c9;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 600;
}

.user-bio {
  color: #7f8c8d;
  font-style: italic;
  margin: 0;
  line-height: 1.5;
}

.profile-stats {
  display: flex;
  gap: 2rem;
}

.stat-item {
  text-align: center;
}

.stat-number {
  font-size: 2rem;
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 0.3rem;
}

.stat-label {
  color: #7f8c8d;
  font-size: 0.9rem;
  font-weight: 500;
}

.profile-info {
  margin-bottom: 2rem;
}

.info-section {
  margin-bottom: 2rem;
}

.section-title {
  color: #2c3e50;
  margin-bottom: 1rem;
  font-size: 1.3rem;
  font-weight: 600;
  border-bottom: 2px solid #f8f9fa;
  padding-bottom: 0.5rem;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.info-item {
  display: flex;
  align-items: center;
  background: #f8f9fa;
  padding: 1rem 1.5rem;
  border-radius: 12px;
  transition: all 0.3s ease;
}

.info-item:hover {
  background: #e9ecef;
  transform: translateX(5px);
}

.info-icon {
  font-size: 1.5rem;
  margin-right: 1rem;
  min-width: 30px;
}

.info-content label {
  display: block;
  font-size: 0.8rem;
  color: #7f8c8d;
  margin-bottom: 0.3rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.info-content p {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
  color: #2c3e50;
}

.user-id {
  font-family: 'Courier New', monospace;
  font-size: 0.9rem !important;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.stat-card {
  background: white;
  border: 2px solid #e9ecef;
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
  transition: all 0.3s ease;
}

.stat-card:hover {
  border-color: #3498db;
  transform: translateY(-3px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.stat-icon {
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.stat-value {
  font-size: 1.8rem;
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 0.3rem;
}

.stat-desc {
  color: #7f8c8d;
  font-size: 0.9rem;
}

/* Styles pour la section des cours favoris */
.favorites-stats {
  margin-bottom: 1.5rem;
}

.favorites-list {
  background: #f8f9fa;
  border-radius: 12px;
  padding: 1.5rem;
}

.favorite-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background: white;
  border-radius: 8px;
  margin-bottom: 0.8rem;
  border: 1px solid #e9ecef;
  transition: all 0.3s ease;
}

.favorite-item:hover {
  border-color: #3498db;
  transform: translateX(5px);
}

.favorite-item:last-child {
  margin-bottom: 0;
}

.favorite-course-title {
  font-weight: 600;
  color: #2c3e50;
  flex: 1;
}

.btn-view-course {
  background: #3498db;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.3s ease;
}

.btn-view-course:hover {
  background: #2980b9;
  transform: translateY(-2px);
}

.view-all-favorites {
  display: block;
  text-align: center;
  margin-top: 1rem;
  color: #3498db;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
}

.view-all-favorites:hover {
  color: #2980b9;
  text-decoration: underline;
}

.empty-favorites {
  text-align: center;
  padding: 2rem;
  background: #f8f9fa;
  border-radius: 12px;
  border: 2px dashed #dee2e6;
}

.empty-favorites p {
  color: #6c757d;
  margin-bottom: 1rem;
}

.btn {
  display: inline-block;
  padding: 0.8rem 1.5rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-primary {
  background: #3498db;
  color: white;
}

.btn-primary:hover {
  background: #2980b9;
  transform: translateY(-2px);
}

.profile-actions-bottom {
  display: flex;
  gap: 1rem;
  justify-content: center;
}

.action-btn {
  padding: 1rem 2rem;
  border: none;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 1rem;
}

.action-btn.edit {
  background: #3498db;
  color: white;
}

.action-btn.logout {
  background: #e74c3c;
  color: white;
}

.action-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
}

/* Styles édition */
.edit-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.edit-header h2 {
  margin: 0;
  color: white;
}

.edit-actions {
  display: flex;
  gap: 1rem;
}

.save-btn, .cancel-btn {
  padding: 0.8rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.save-btn {
  background: rgba(255, 255, 255, 0.9);
  color: #2c3e50;
}

.save-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.cancel-btn {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.edit-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group label {
  color: white;
  margin-bottom: 0.5rem;
  font-weight: 500;
}

.form-input, .form-textarea, .form-select {
  padding: 0.8rem 1rem;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  font-size: 1rem;
}

.form-input::placeholder, .form-textarea::placeholder {
  color: rgba(255, 255, 255, 0.6);
}

.form-input:focus, .form-textarea:focus, .form-select:focus {
  outline: none;
  border-color: rgba(255, 255, 255, 0.6);
  background: rgba(255, 255, 255, 0.15);
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

/* Spinner */
.spinner-small {
  width: 16px;
  height: 16px;
  border: 2px solid transparent;
  border-top: 2px solid #2c3e50;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* Styles responsives */
@media (max-width: 768px) {
  .profile {
    padding: 1rem;
  }
  
  .profile-header {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }
  
  .profile-header-content {
    flex-direction: column;
    gap: 2rem;
  }
  
  .user-main-info {
    flex-direction: column;
    text-align: center;
  }
  
  .info-grid,
  .stats-grid,
  .form-row {
    grid-template-columns: 1fr;
  }
  
  .profile-stats {
    justify-content: center;
  }
  
  .profile-actions-bottom {
    flex-direction: column;
  }
  
  .favorite-item {
    flex-direction: column;
    gap: 0.5rem;
    text-align: center;
  }
  
  .favorite-course-title {
    text-align: center;
  }
}
</style>