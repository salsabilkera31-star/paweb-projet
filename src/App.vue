<template>
  <div id="app">
    <!-- Navigation -->
    <nav class="navbar">
      <div class="nav-container">
        <div class="nav-brand">
          <h2>POWER-PROJET</h2>
        </div>
        
        <div class="nav-links">
          <router-link to="/" class="nav-link">
            <span class="icon">🏠</span>
            Accueil
          </router-link>
          <router-link to="/courses" class="nav-link">
            <span class="icon">📚</span>
            Cours
          </router-link>
          <router-link to="/about" class="nav-link">
            <span class="icon">ℹ️</span>
            À propos
          </router-link>
          <router-link to="/contact" class="nav-link">
            <span class="icon">📞</span>
            Contact
          </router-link>
          
          <div v-if="authStore.isAuthenticated" class="user-section">
            <div class="user-info">
              <span class="user-avatar">👤</span>
              <router-link to="/profile" class="profile-link">
                {{ authStore.user?.name }}
              </router-link>
            </div>
            <button @click="handleLogout" class="btn btn-logout">
              <span class="icon">🚪</span>
              Déconnexion
            </button>
          </div>
          
          <div v-else class="auth-buttons">
            <button @click="showLoginModal = true" class="btn btn-login">
              <span class="icon">🔑</span>
              Connexion
            </button>
            <button @click="showRoleSelectionModal = true" class="btn btn-register">
              <span class="icon">✨</span>
              Inscription
            </button>
          </div>
        </div>

        <!-- Menu mobile -->
        <button class="mobile-menu-btn" @click="toggleMobileMenu">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      <!-- Menu mobile -->
      <div v-if="isMobileMenuOpen" class="mobile-menu">
        <router-link to="/" class="mobile-link" @click="closeMobileMenu">
          <span class="icon">🏠</span> Accueil
        </router-link>
        <router-link to="/courses" class="mobile-link" @click="closeMobileMenu">
          <span class="icon">📚</span> Cours
        </router-link>
        <router-link to="/about" class="mobile-link" @click="closeMobileMenu">
          <span class="icon">ℹ️</span> À propos
        </router-link>
        <router-link to="/contact" class="mobile-link" @click="closeMobileMenu">
          <span class="icon">📞</span> Contact
        </router-link>
        
        <div v-if="authStore.isAuthenticated" class="mobile-auth">
          <router-link to="/profile" class="mobile-link" @click="closeMobileMenu">
            <span class="icon">👤</span> Profil
          </router-link>
          <button @click="handleLogout" class="btn btn-logout mobile-btn">
            <span class="icon">🚪</span> Déconnexion
          </button>
        </div>
        <div v-else class="mobile-auth">
          <button @click="handleMobileLogin" class="btn btn-login mobile-btn">
            <span class="icon">🔑</span> Connexion
          </button>
          <button @click="handleMobileRoleSelection" class="btn btn-register mobile-btn">
            <span class="icon">✨</span> Inscription
          </button>
        </div>
      </div>
    </nav>

    <!-- Contenu principal -->
    <main class="main-content">
      <router-view />
    </main>

    <!-- Footer avec signature -->
    <footer class="footer">
      <div class="footer-content">
        <div class="footer-section">
          <div class="footer-brand">
            <h3>POWER-PROJET</h3>
            <p class="footer-tagline">
              Votre plateforme d'apprentissage et de développement web
            </p>
          </div>
          <div class="social-links">
            <a href="#" class="social-link" aria-label="GitHub">
              <span class="social-icon">📱</span>
            </a>
            <a href="#" class="social-link" aria-label="LinkedIn">
              <span class="social-icon">💼</span>
            </a>
            <a href="#" class="social-link" aria-label="Twitter">
              <span class="social-icon">🐦</span>
            </a>
            <a href="#" class="social-link" aria-label="Email">
              <span class="social-icon">✉️</span>
            </a>
          </div>
        </div>

        <div class="footer-section">
          <h4>Navigation</h4>
          <div class="footer-links">
            <router-link to="/" class="footer-link">Accueil</router-link>
            <router-link to="/courses" class="footer-link">Cours</router-link>
            <router-link to="/about" class="footer-link">À propos</router-link>
            <router-link to="/contact" class="footer-link">Contact</router-link>
          </div>
        </div>

        <div class="footer-section">
          <h4>Ressources</h4>
          <div class="footer-links">
            <a href="#" class="footer-link">Documentation</a>
            <a href="#" class="footer-link">Tutoriels</a>
            <a href="#" class="footer-link">API</a>
            <a href="#" class="footer-link">Support</a>
          </div>
        </div>

        <div class="footer-section">
          <h4>Légal</h4>
          <div class="footer-links">
            <a href="#" class="footer-link">Confidentialité</a>
            <a href="#" class="footer-link">Conditions d'utilisation</a>
            <a href="#" class="footer-link">Mentions légales</a>
            <a href="#" class="footer-link">Cookies</a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <div class="footer-signature">
          <p class="copyright">
            &copy; 2024 <strong>POWER-PROJET</strong>. Tous droits réservés.
          </p>
          <div class="signature">
            <span class="signature-text">Développé avec </span>
            <span class="heart">💙</span>
            <span class="signature-text"> par l'équipe PAWEB</span>
          </div>
        </div>
      </div>
    </footer>

    <!-- Modale de connexion -->
    <div v-if="showLoginModal" class="modal-overlay" @click.self="showLoginModal = false">
      <div class="modal">
        <div class="modal-header">
          <h3>Connexion</h3>
          <button class="modal-close" @click="showLoginModal = false">×</button>
        </div>
        <form @submit.prevent="handleLogin" class="modal-form">
          <div class="form-group">
            <label>Email</label>
            <input 
              v-model="loginForm.email" 
              type="email" 
              required 
              placeholder="votre@email.com"
              class="form-input"
            >
          </div>
          <div class="form-group">
            <label>Mot de passe</label>
            <input 
              v-model="loginForm.password" 
              type="password" 
              required 
              placeholder="Votre mot de passe"
              class="form-input"
            >
          </div>
          <div class="modal-actions">
            <button type="button" @click="showLoginModal = false" class="btn btn-cancel">
              Annuler
            </button>
            <button type="submit" :disabled="loading" class="btn btn-confirm">
              <span v-if="loading" class="loading-spinner"></span>
              {{ loading ? 'Connexion...' : 'Se connecter' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Modale de sélection du rôle -->
    <div v-if="showRoleSelectionModal" class="modal-overlay" @click.self="showRoleSelectionModal = false">
      <div class="modal role-selection-modal">
        <div class="modal-header">
          <h3>Choisir votre profil</h3>
          <button class="modal-close" @click="showRoleSelectionModal = false">×</button>
        </div>
        
        <div class="role-selection-content">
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
        </div>
        
        <div class="modal-actions">
          <button type="button" @click="showRoleSelectionModal = false" class="btn btn-cancel">
            Annuler
          </button>
        </div>
      </div>
    </div>

    <!-- Modale d'inscription CORRIGÉE -->
    <div v-if="showRegisterModal" class="modal-overlay" @click.self="showRegisterModal = false">
      <div class="modal large-modal">
        <div class="modal-header">
          <h3>Inscription - {{ selectedRole === 'student' ? 'Étudiant' : 'Professeur' }}</h3>
          <button class="modal-close" @click="showRegisterModal = false">×</button>
        </div>
        <form @submit.prevent="handleRegister" class="modal-form">
          <div class="form-row">
            <div class="form-group">
              <label>Nom complet *</label>
              <input 
                v-model="registerForm.name" 
                type="text" 
                required 
                placeholder="Votre nom complet"
                class="form-input"
              >
            </div>
          </div>

          <!-- NOUVEAUX CHAMPS AJOUTÉS -->
          <div class="form-row">
            <div class="form-group">
              <label>Date de naissance *</label>
              <div class="date-input-container">
                <input 
                  v-model="registerForm.birthDate"
                  type="date" 
                  required 
                  class="form-input date-input"
                  :max="maxBirthDate"
                >
                <span class="calendar-icon">📅</span>
              </div>
            </div>
            
            <div class="form-group">
              <label>Téléphone</label>
              <input 
                v-model="registerForm.phone"
                type="tel" 
                placeholder="Votre numéro de téléphone"
                class="form-input"
              >
            </div>
          </div>

          <div class="form-group">
            <label>Email *</label>
            <input 
              v-model="registerForm.email" 
              type="email" 
              required 
              placeholder="votre@email.com"
              class="form-input"
            >
          </div>

          <!-- CHAMPS SPÉCIFIQUES ÉTUDIANT -->
          <div v-if="selectedRole === 'student'" class="role-specific-fields">
            <h4>Informations étudiant</h4>
            <div class="form-row">
              <div class="form-group">
                <label>Faculté *</label>
                <select 
                  v-model="registerForm.faculty" 
                  required
                  class="form-input"
                  @change="registerForm.department = ''"
                >
                  <option value="">Sélectionnez votre faculté</option>
                  <option value="Faculté des Sciences">Faculté des Sciences</option>
                  <option value="Faculté de Médecine">Faculté de Médecine</option>
                  <option value="Faculté de Droit">Faculté de Droit</option>
                  <option value="Faculté des Lettres et Langues">Faculté des Lettres et Langues</option>
                  <option value="Faculté des Sciences Économiques">Faculté des Sciences Économiques</option>
                  <option value="Faculté des Sciences de l'Ingénieur">Faculté des Sciences de l'Ingénieur</option>
                </select>
              </div>
              
              <div class="form-group">
                <label>Département *</label>
                <select 
                  v-model="registerForm.department" 
                  required
                  class="form-input"
                  :disabled="!registerForm.faculty"
                >
                  <option value="">Sélectionnez votre département</option>
                  <option v-if="registerForm.faculty === 'Faculté des Sciences'" value="Mathématiques">Mathématiques</option>
                  <option v-if="registerForm.faculty === 'Faculté des Sciences'" value="Physique">Physique</option>
                  <option v-if="registerForm.faculty === 'Faculté des Sciences'" value="Chimie">Chimie</option>
                  <option v-if="registerForm.faculty === 'Faculté des Sciences'" value="Informatique">Informatique</option>
                  <option v-if="registerForm.faculty === 'Faculté des Sciences'" value="Biologie">Biologie</option>
                  <option v-if="registerForm.faculty === 'Faculté de Médecine'" value="Médecine Générale">Médecine Générale</option>
                  <option v-if="registerForm.faculty === 'Faculté de Médecine'" value="Chirurgie">Chirurgie</option>
                  <option v-if="registerForm.faculty === 'Faculté de Médecine'" value="Pharmacie">Pharmacie</option>
                  <option v-if="registerForm.faculty === 'Faculté de Droit'" value="Droit Civil">Droit Civil</option>
                  <option v-if="registerForm.faculty === 'Faculté de Droit'" value="Droit Commercial">Droit Commercial</option>
                  <option v-if="registerForm.faculty === 'Faculté de Droit'" value="Droit International">Droit International</option>
                  <option v-if="registerForm.faculty === 'Faculté des Lettres et Langues'" value="Littérature Française">Littérature Française</option>
                  <option v-if="registerForm.faculty === 'Faculté des Lettres et Langues'" value="Linguistique">Linguistique</option>
                  <option v-if="registerForm.faculty === 'Faculté des Lettres et Langues'" value="Langues Étrangères">Langues Étrangères</option>
                  <option v-if="registerForm.faculty === 'Faculté des Sciences Économiques'" value="Économie">Économie</option>
                  <option v-if="registerForm.faculty === 'Faculté des Sciences Économiques'" value="Gestion">Gestion</option>
                  <option v-if="registerForm.faculty === 'Faculté des Sciences Économiques'" value="Commerce International">Commerce International</option>
                  <option v-if="registerForm.faculty === 'Faculté des Sciences de l\'Ingénieur'" value="Génie Civil">Génie Civil</option>
                  <option v-if="registerForm.faculty === 'Faculté des Sciences de l\'Ingénieur'" value="Génie Électrique">Génie Électrique</option>
                  <option v-if="registerForm.faculty === 'Faculté des Sciences de l\'Ingénieur'" value="Génie Mécanique">Génie Mécanique</option>
                </select>
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label>Niveau académique *</label>
                <select 
                  v-model="registerForm.academicLevel" 
                  required
                  class="form-input"
                >
                  <option value="">Sélectionnez votre niveau</option>
                  <option value="L1">Licence 1</option>
                  <option value="L2">Licence 2</option>
                  <option value="L3">Licence 3</option>
                  <option value="M1">Master 1</option>
                  <option value="M2">Master 2</option>
                  <option value="Doctorat">Doctorat</option>
                </select>
              </div>
              
              <div class="form-group">
                <label>Numéro d'identification universitaire *</label>
                <input 
                  v-model="registerForm.studentId"
                  type="text" 
                  required 
                  placeholder="Ex: 202400001"
                  class="form-input"
                >
              </div>
            </div>

            <div class="form-group">
              <label>Domaine d'étude *</label>
              <input 
                v-model="registerForm.fieldOfStudy"
                type="text" 
                required 
                placeholder="Ex: Informatique, Mathématiques, etc."
                class="form-input"
              >
            </div>
          </div>

          <!-- CHAMPS SPÉCIFIQUES PROFESSEUR -->
          <div v-if="selectedRole === 'teacher'" class="role-specific-fields">
            <h4>Informations professeur</h4>
            <div class="form-row">
              <div class="form-group">
                <label>Faculté *</label>
                <select 
                  v-model="registerForm.faculty" 
                  required
                  class="form-input"
                >
                  <option value="">Sélectionnez votre faculté</option>
                  <option value="Faculté des Sciences">Faculté des Sciences</option>
                  <option value="Faculté de Médecine">Faculté de Médecine</option>
                  <option value="Faculté de Droit">Faculté de Droit</option>
                  <option value="Faculté des Lettres et Langues">Faculté des Lettres et Langues</option>
                  <option value="Faculté des Sciences Économiques">Faculté des Sciences Économiques</option>
                  <option value="Faculté des Sciences de l'Ingénieur">Faculté des Sciences de l'Ingénieur</option>
                </select>
              </div>
              
              <div class="form-group">
                <label>Département *</label>
                <select 
                  v-model="registerForm.department" 
                  required
                  class="form-input"
                >
                  <option value="">Sélectionnez votre département</option>
                  <option value="Mathématiques">Mathématiques</option>
                  <option value="Physique">Physique</option>
                  <option value="Chimie">Chimie</option>
                  <option value="Informatique">Informatique</option>
                  <option value="Biologie">Biologie</option>
                  <option value="Médecine Générale">Médecine Générale</option>
                  <option value="Chirurgie">Chirurgie</option>
                  <option value="Pharmacie">Pharmacie</option>
                  <option value="Droit Civil">Droit Civil</option>
                  <option value="Droit Commercial">Droit Commercial</option>
                  <option value="Droit International">Droit International</option>
                  <option value="Littérature Française">Littérature Française</option>
                  <option value="Linguistique">Linguistique</option>
                  <option value="Langues Étrangères">Langues Étrangères</option>
                  <option value="Économie">Économie</option>
                  <option value="Gestion">Gestion</option>
                  <option value="Commerce International">Commerce International</option>
                  <option value="Génie Civil">Génie Civil</option>
                  <option value="Génie Électrique">Génie Électrique</option>
                  <option value="Génie Mécanique">Génie Mécanique</option>
                </select>
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label>Numéro d'employé *</label>
                <input 
                  v-model="registerForm.employeeId"
                  type="text" 
                  required 
                  placeholder="Votre numéro d'employé"
                  class="form-input"
                >
              </div>
              
              <div class="form-group">
                <label>Années d'expérience</label>
                <input 
                  v-model="registerForm.yearsOfExperience"
                  type="number" 
                  min="0" 
                  max="50"
                  placeholder="Nombre d'années"
                  class="form-input"
                >
              </div>
            </div>

            <div class="form-group">
              <label>Spécialisation *</label>
              <input 
                v-model="registerForm.specialization"
                type="text" 
                required 
                placeholder="Votre domaine de spécialisation"
                class="form-input"
              >
            </div>
          </div>

          <div class="form-group">
            <label>Mot de passe *</label>
            <input 
              v-model="registerForm.password" 
              type="password" 
              required 
              placeholder="Créez un mot de passe"
              class="form-input"
            >
            <div class="password-strength">
              <div class="strength-bar" :class="passwordStrength"></div>
              <span class="strength-text">{{ strengthText }}</span>
            </div>
          </div>

          <div class="form-group">
            <label>Confirmer le mot de passe *</label>
            <input 
              v-model="registerForm.confirmPassword" 
              type="password" 
              required 
              placeholder="Confirmez votre mot de passe"
              class="form-input"
              :class="{ 'error': !passwordsMatch && registerForm.confirmPassword }"
            >
            <div v-if="!passwordsMatch && registerForm.confirmPassword" class="error-message">
              Les mots de passe ne correspondent pas
            </div>
          </div>

          <div class="role-display">
            <div class="role-badge" :class="selectedRole">
              <span class="role-icon-small">
                {{ selectedRole === 'student' ? '🎓' : '👨‍🏫' }}
              </span>
              {{ selectedRole === 'student' ? 'Étudiant' : 'Professeur' }}
            </div>
          </div>

          <div class="form-options">
            <label class="checkbox-label">
              <input type="checkbox" v-model="acceptTerms" required>
              <span class="checkmark"></span>
              J'accepte les <a href="#" class="link">conditions d'utilisation</a> et la <a href="#" class="link">politique de confidentialité</a>
            </label>
          </div>

          <div class="modal-actions">
            <button type="button" @click="showRegisterModal = false" class="btn btn-cancel">
              Annuler
            </button>
            <button type="submit" :disabled="loading || !isFormValid" class="btn btn-confirm">
              <span v-if="loading" class="loading-spinner"></span>
              {{ loading ? 'Inscription...' : "S'inscrire" }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted, computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

const showLoginModal = ref(false)
const showRegisterModal = ref(false)
const showRoleSelectionModal = ref(false)
const isMobileMenuOpen = ref(false)
const loading = ref(false)
const selectedRole = ref('student')
const acceptTerms = ref(false)

const loginForm = reactive({
  email: '',
  password: ''
})

// NOUVEAUX CHAMPS AJOUTÉS
const registerForm = reactive({
  name: '',
  birthDate: '',
  phone: '',
  email: '',
  password: '',
  confirmPassword: '',
  role: 'student',
  // Champs étudiants
  faculty: '',
  department: '',
  academicLevel: '',
  studentId: '',
  fieldOfStudy: '',
  // Champs professeurs
  employeeId: '',
  yearsOfExperience: '',
  specialization: ''
})

// Calcul de la date maximale pour la date de naissance (16 ans minimum)
const maxBirthDate = computed(() => {
  const today = new Date()
  const minAgeDate = new Date(today.getFullYear() - 16, today.getMonth(), today.getDate())
  return minAgeDate.toISOString().split('T')[0]
})

const passwordsMatch = computed(() => 
  registerForm.password === registerForm.confirmPassword
)

const passwordStrength = computed(() => {
  if (!registerForm.password) return 'empty'
  if (registerForm.password.length < 6) return 'weak'
  if (registerForm.password.length < 8) return 'medium'
  return 'strong'
})

const strengthText = computed(() => {
  switch (passwordStrength.value) {
    case 'empty': return ''
    case 'weak': return 'Faible'
    case 'medium': return 'Moyen'
    case 'strong': return 'Fort'
    default: return ''
  }
})

// Validation du formulaire avec les nouveaux champs
const isFormValid = computed(() => {
  const baseFields = registerForm.name && 
                    registerForm.birthDate && 
                    registerForm.email && 
                    registerForm.password && 
                    passwordsMatch.value && 
                    registerForm.role && 
                    acceptTerms.value

  if (selectedRole.value === 'student') {
    return baseFields && 
           registerForm.faculty && 
           registerForm.department && 
           registerForm.academicLevel && 
           registerForm.studentId && 
           registerForm.fieldOfStudy
  } else if (selectedRole.value === 'teacher') {
    return baseFields && 
           registerForm.faculty && 
           registerForm.department && 
           registerForm.employeeId && 
           registerForm.specialization
  }
  
  return baseFields
})

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

const handleMobileLogin = () => {
  showLoginModal.value = true
  closeMobileMenu()
}

const handleMobileRoleSelection = () => {
  showRoleSelectionModal.value = true
  closeMobileMenu()
}

const selectRole = (role) => {
  selectedRole.value = role
  registerForm.role = role
  showRoleSelectionModal.value = false
  showRegisterModal.value = true
}

const handleLogin = async () => {
  if (loading.value) return
  
  loading.value = true
  try {
    await authStore.login(loginForm.email, loginForm.password)
    showLoginModal.value = false
    loginForm.email = ''
    loginForm.password = ''
    closeMobileMenu()
    router.push('/profile')
  } catch (error) {
    alert(error.message)
  } finally {
    loading.value = false
  }
}

const handleRegister = async () => {
  if (loading.value) return
  
  loading.value = true
  try {
    await authStore.register({
      ...registerForm,
      role: selectedRole.value
    })
    showRegisterModal.value = false
    // Réinitialiser le formulaire
    Object.keys(registerForm).forEach(key => {
      registerForm[key] = ''
    })
    selectedRole.value = 'student'
    acceptTerms.value = false
    closeMobileMenu()
    router.push('/profile')
  } catch (error) {
    alert(error.message)
  } finally {
    loading.value = false
  }
}

const handleLogout = () => {
  authStore.logout()
  closeMobileMenu()
  router.push('/')
}

// Fermer le menu mobile en cliquant à l'extérieur
const handleClickOutside = (event) => {
  if (!event.target.closest('.navbar')) {
    isMobileMenuOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<style scoped>
.navbar {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 70px;
}

.nav-brand h2 {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 700;
  background: linear-gradient(45deg, #fff, #e0e7ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: white;
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  transition: all 0.3s ease;
  font-weight: 500;
}

.nav-link:hover {
  background: rgba(255, 255, 255, 0.1);
  transform: translateY(-1px);
}

.nav-link.router-link-active {
  background: rgba(255, 255, 255, 0.2);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.user-section {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-left: 1rem;
  padding-left: 1rem;
  border-left: 1px solid rgba(255, 255, 255, 0.3);
}

.user-info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.user-avatar {
  font-size: 1.2rem;
}

.profile-link {
  color: #e0e7ff;
  text-decoration: none;
  font-weight: 600;
}

.auth-buttons {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-left: 1rem;
}

.btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 1.2rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
  font-size: 0.9rem;
  border: 2px solid transparent;
}

.btn-login {
  background: rgba(255, 255, 255, 0.1);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.btn-login:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-1px);
}

.btn-register {
  background: white;
  color: #667eea;
}

.btn-register:hover {
  background: #f8fafc;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(255, 255, 255, 0.2);
}

.btn-logout {
  background: rgba(239, 68, 68, 0.9);
  color: white;
}

.btn-logout:hover {
  background: rgba(220, 38, 38, 0.9);
  transform: translateY(-1px);
}

.mobile-menu-btn {
  display: none;
  flex-direction: column;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  gap: 4px;
}

.mobile-menu-btn span {
  width: 25px;
  height: 3px;
  background: white;
  transition: all 0.3s ease;
  border-radius: 2px;
}

.mobile-menu {
  display: none;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 1rem 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.mobile-link {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: white;
  text-decoration: none;
  padding: 1rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
}

.mobile-link:hover {
  padding-left: 0.5rem;
  background: rgba(255, 255, 255, 0.1);
}

.mobile-link.router-link-active {
  background: rgba(255, 255, 255, 0.2);
}

.mobile-auth {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
}

.mobile-btn {
  width: 100%;
  justify-content: center;
  margin-bottom: 0.5rem;
}

.main-content {
  min-height: calc(100vh - 70px);
  background: #f8fafc;
}

/* Footer Styles */
.footer {
  background: linear-gradient(135deg, #1a202c 0%, #2d3748 100%);
  color: #e2e8f0;
  margin-top: auto;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 3rem 2rem 2rem;
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 2rem;
}

.footer-section h4 {
  color: #f7fafc;
  margin-bottom: 1rem;
  font-size: 1.1rem;
  font-weight: 600;
}

.footer-brand h3 {
  color: #667eea;
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
  font-weight: 700;
}

.footer-tagline {
  color: #a0aec0;
  line-height: 1.6;
  margin-bottom: 1.5rem;
  max-width: 300px;
}

.social-links {
  display: flex;
  gap: 1rem;
}

.social-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  transition: all 0.3s ease;
  text-decoration: none;
}

.social-link:hover {
  background: #667eea;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.social-icon {
  font-size: 1.2rem;
}

.footer-links {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.footer-link {
  color: #cbd5e0;
  text-decoration: none;
  transition: all 0.3s ease;
  padding: 0.25rem 0;
}

.footer-link:hover {
  color: #667eea;
  transform: translateX(5px);
}

.footer-link.router-link-active {
  color: #667eea;
  font-weight: 600;
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding: 1.5rem 2rem;
  background: rgba(0, 0, 0, 0.2);
}

.footer-signature {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.copyright {
  color: #a0aec0;
  margin: 0;
}

.copyright strong {
  color: #667eea;
}

.signature {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #a0aec0;
}

.heart {
  animation: heartbeat 2s infinite;
}

@keyframes heartbeat {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.2);
  }
}

.signature-text {
  font-size: 0.9rem;
}

/* Modales */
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
  max-width: 400px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  animation: modalSlideIn 0.3s ease;
  max-height: 90vh;
  overflow-y: auto;
}

.large-modal {
  max-width: 600px;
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
  padding: 1.5rem;
  border-bottom: 1px solid #e5e7eb;
  position: sticky;
  top: 0;
  background: white;
  border-radius: 12px 12px 0 0;
  z-index: 1;
}

.modal-header h3 {
  margin: 0;
  color: #1f2937;
  font-size: 1.25rem;
  font-weight: 600;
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

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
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
  font-family: inherit;
}

.form-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.form-input.error {
  border-color: #ef4444;
}

.form-input:disabled {
  background-color: #f9fafb;
  color: #6b7280;
  cursor: not-allowed;
}

/* Styles pour les champs de date */
.date-input-container {
  position: relative;
  display: flex;
  align-items: center;
}

.date-input {
  padding-right: 2.5rem;
}

.calendar-icon {
  position: absolute;
  right: 0.75rem;
  pointer-events: none;
  font-size: 1.1rem;
}

/* Champs spécifiques au rôle */
.role-specific-fields {
  background: #f8fafc;
  padding: 1.5rem;
  border-radius: 8px;
  margin: 1rem 0;
  border: 1px solid #e5e7eb;
}

.role-specific-fields h4 {
  margin: 0 0 1rem 0;
  color: #374151;
  font-size: 1.1rem;
  font-weight: 600;
}

/* Indicateur de force du mot de passe */
.password-strength {
  margin-top: 0.5rem;
}

.strength-bar {
  height: 4px;
  border-radius: 2px;
  margin-bottom: 0.25rem;
  transition: all 0.3s ease;
}

.strength-bar.empty {
  background: #e5e7eb;
  width: 0%;
}

.strength-bar.weak {
  background: #ef4444;
  width: 33%;
}

.strength-bar.medium {
  background: #f59e0b;
  width: 66%;
}

.strength-bar.strong {
  background: #10b981;
  width: 100%;
}

.strength-text {
  font-size: 0.8rem;
  color: #6b7280;
  font-weight: 500;
}

/* Messages d'erreur */
.error-message {
  color: #ef4444;
  font-size: 0.8rem;
  margin-top: 0.25rem;
}

/* Options du formulaire */
.form-options {
  margin: 1.5rem 0;
}

.checkbox-label {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  cursor: pointer;
  font-size: 0.9rem;
  color: #374151;
  line-height: 1.4;
}

.checkbox-label input[type="checkbox"] {
  display: none;
}

.checkmark {
  width: 18px;
  height: 18px;
  border: 2px solid #d1d5db;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: all 0.3s ease;
  margin-top: 0.1rem;
}

.checkbox-label input[type="checkbox"]:checked + .checkmark {
  background: #667eea;
  border-color: #667eea;
}

.checkbox-label input[type="checkbox"]:checked + .checkmark::after {
  content: '✓';
  color: white;
  font-size: 12px;
  font-weight: bold;
}

.link {
  color: #667eea;
  text-decoration: none;
}

.link:hover {
  text-decoration: underline;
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
  position: relative;
  min-width: 120px;
  justify-content: center;
}

.btn-confirm:hover:not(:disabled) {
  background: #5a67d8;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none !important;
}

.loading-spinner {
  width: 16px;
  height: 16px;
  border: 2px solid transparent;
  border-top: 2px solid currentColor;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* Styles pour la sélection de rôle */
.role-selection-modal {
  max-width: 700px;
}

.role-selection-content {
  padding: 1.5rem;
}

.role-options {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-bottom: 1rem;
}

.role-card {
  background: linear-gradient(135deg, #f8f9fa, #e9ecef);
  padding: 2rem;
  border-radius: 15px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 3px solid transparent;
  position: relative;
  overflow: hidden;
}

.role-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: #667eea;
  transform: scaleX(0);
  transition: transform 0.3s ease;
}

.role-card:hover::before {
  transform: scaleX(1);
}

.role-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  border-color: #667eea;
}

.role-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.role-card h4 {
  margin: 0 0 1rem 0;
  color: #2c3e50;
  font-size: 1.4rem;
  font-weight: 600;
}

.role-card p {
  color: #7f8c8d;
  margin-bottom: 1.5rem;
  line-height: 1.5;
}

.role-features {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.role-features span {
  color: #27ae60;
  font-size: 0.9rem;
  font-weight: 500;
}

.role-display {
  margin: 1rem 0;
  text-align: center;
}

.role-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-weight: 600;
  font-size: 0.9rem;
}

.role-badge.student {
  background: rgba(52, 152, 219, 0.1);
  color: #2980b9;
  border: 1px solid #3498db;
}

.role-badge.teacher {
  background: rgba(231, 76, 60, 0.1);
  color: #c0392b;
  border: 1px solid #e74c3c;
}

.role-icon-small {
  font-size: 1.2rem;
}

/* Responsive */
@media (max-width: 768px) {
  .nav-links {
    display: none;
  }

  .mobile-menu-btn {
    display: flex;
  }

  .mobile-menu {
    display: block;
  }

  .nav-container {
    padding: 0 1rem;
  }

  .footer-content {
    grid-template-columns: 1fr;
    gap: 2rem;
    text-align: center;
    padding: 2rem 1rem 1.5rem;
  }

  .footer-tagline {
    max-width: none;
    margin: 0 auto 1.5rem;
  }

  .social-links {
    justify-content: center;
  }

  .footer-signature {
    flex-direction: column;
    text-align: center;
    gap: 0.5rem;
  }

  .footer-bottom {
    padding: 1rem;
  }

  .modal {
    margin: 1rem;
    max-width: calc(100vw - 2rem);
  }

  .large-modal {
    max-width: calc(100vw - 2rem);
  }

  .modal-actions {
    flex-direction: column;
  }

  .btn {
    width: 100%;
    justify-content: center;
  }

  .role-options {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .role-selection-modal {
    max-width: calc(100vw - 2rem);
  }

  .role-card {
    padding: 1.5rem;
  }

  .form-row {
    grid-template-columns: 1fr;
    gap: 0;
  }

  .role-specific-fields {
    padding: 1rem;
  }
}

@media (max-width: 480px) {
  .nav-brand h2 {
    font-size: 1.25rem;
  }

  .nav-container {
    height: 60px;
    padding: 0 1rem;
  }

  .main-content {
    min-height: calc(100vh - 60px);
  }

  .footer-content {
    padding: 1.5rem 1rem 1rem;
  }

  .footer-section h4 {
    font-size: 1rem;
  }

  .role-card {
    padding: 1rem;
  }

  .role-icon {
    font-size: 2.5rem;
  }

  .modal-header {
    padding: 1rem 1.5rem;
  }

  .modal-form {
    padding: 1rem 1.5rem;
  }

  .role-specific-fields {
    padding: 0.75rem;
  }
}

/* Améliorations d'accessibilité */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  
  .heart {
    animation: none;
  }
}

/* Focus visible pour l'accessibilité */
.btn:focus-visible,
.form-input:focus-visible,
.modal-close:focus-visible {
  outline: 2px solid #667eea;
  outline-offset: 2px;
}

/* Support du mode sombre */
@media (prefers-color-scheme: dark) {
  .modal {
    background: #1f2937;
    color: #f9fafb;
  }
  
  .modal-header {
    background: #1f2937;
    border-bottom-color: #374151;
  }
  
  .modal-header h3 {
    color: #f9fafb;
  }
  
  .form-input {
    background: #374151;
    border-color: #4b5563;
    color: #f9fafb;
  }
  
  .form-input:focus {
    border-color: #667eea;
  }
  
  .form-group label {
    color: #f9fafb;
  }

  .role-specific-fields {
    background: #374151;
    border-color: #4b5563;
  }

  .role-specific-fields h4 {
    color: #f9fafb;
  }

  .checkbox-label {
    color: #f9fafb;
  }

  .checkmark {
    border-color: #6b7280;
  }

  .strength-text {
    color: #d1d5db;
  }
}
</style>