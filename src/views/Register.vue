<template>
  <div class="register-page">
    <div class="register-container">
      <div class="register-header">
        <h1>✨ Inscription</h1>
        <p>Rejoignez notre communauté et commencez votre apprentissage.</p>
      </div>

      <form @submit.prevent="handleRegister" class="register-form">
        <div class="form-row">
          <div class="form-group">
            <label for="name">Nom complet *</label>
            <input
              id="name"
              v-model="registerForm.name"
              type="text"
              required
              placeholder="Votre nom complet"
              class="form-input"
            >
          </div>
        </div>

        <!-- Nouveaux champs ajoutés -->
        <div class="form-row">
          <div class="form-group">
            <label for="birthDate">Date de naissance *</label>
            <div class="date-input-container">
              <input
                id="birthDate"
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
            <label for="phone">Téléphone</label>
            <input
              id="phone"
              v-model="registerForm.phone"
              type="tel"
              placeholder="Votre numéro de téléphone"
              class="form-input"
            >
          </div>
        </div>

        <div class="form-group">
          <label for="email">Adresse email *</label>
          <input
            id="email"
            v-model="registerForm.email"
            type="email"
            required
            placeholder="votre@email.com"
            class="form-input"
          >
        </div>

        <!-- Champs spécifiques selon le rôle -->
        <div v-if="registerForm.role === 'student'" class="student-fields">
          <div class="form-row">
            <div class="form-group">
              <label for="faculty">Faculté *</label>
              <select
                id="faculty"
                v-model="registerForm.faculty"
                required
                class="form-input"
                @change="registerForm.department = ''"
              >
                <option value="">Sélectionnez votre faculté</option>
                <option v-for="faculty in faculties" :key="faculty.id" :value="faculty.name">
                  {{ faculty.name }}
                </option>
              </select>
            </div>
            
            <div class="form-group">
              <label for="department">Département *</label>
              <select
                id="department"
                v-model="registerForm.department"
                required
                class="form-input"
                :disabled="!registerForm.faculty"
              >
                <option value="">Sélectionnez votre département</option>
                <option v-for="dept in filteredDepartments" :key="dept.id" :value="dept.name">
                  {{ dept.name }}
                </option>
              </select>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="academicLevel">Niveau académique *</label>
              <select
                id="academicLevel"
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
              <label for="studentId">Numéro d'identification universitaire *</label>
              <input
                id="studentId"
                v-model="registerForm.studentId"
                type="text"
                required
                placeholder="Ex: 202400001"
                class="form-input"
              >
            </div>
          </div>

          <div class="form-group">
            <label for="fieldOfStudy">Domaine d'étude *</label>
            <input
              id="fieldOfStudy"
              v-model="registerForm.fieldOfStudy"
              type="text"
              required
              placeholder="Ex: Informatique, Mathématiques, etc."
              class="form-input"
            >
          </div>
        </div>

        <!-- Champs pour les professeurs -->
        <div v-if="registerForm.role === 'teacher'" class="teacher-fields">
          <div class="form-row">
            <div class="form-group">
              <label for="faculty">Faculté *</label>
              <select
                id="faculty"
                v-model="registerForm.faculty"
                required
                class="form-input"
              >
                <option value="">Sélectionnez votre faculté</option>
                <option v-for="faculty in faculties" :key="faculty.id" :value="faculty.name">
                  {{ faculty.name }}
                </option>
              </select>
            </div>
            
            <div class="form-group">
              <label for="department">Département *</label>
              <select
                id="department"
                v-model="registerForm.department"
                required
                class="form-input"
              >
                <option value="">Sélectionnez votre département</option>
                <option v-for="dept in allDepartments" :key="dept.id" :value="dept.name">
                  {{ dept.name }}
                </option>
              </select>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="employeeId">Numéro d'employé *</label>
              <input
                id="employeeId"
                v-model="registerForm.employeeId"
                type="text"
                required
                placeholder="Votre numéro d'employé"
                class="form-input"
              >
            </div>
            
            <div class="form-group">
              <label for="yearsOfExperience">Années d'expérience</label>
              <input
                id="yearsOfExperience"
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
            <label for="specialization">Spécialisation *</label>
            <input
              id="specialization"
              v-model="registerForm.specialization"
              type="text"
              required
              placeholder="Votre domaine de spécialisation"
              class="form-input"
            >
          </div>
        </div>

        <div class="form-group">
          <label for="password">Mot de passe *</label>
          <input
            id="password"
            v-model="registerForm.password"
            type="password"
            required
            placeholder="Créez un mot de passe sécurisé"
            class="form-input"
          >
          <div class="password-strength">
            <div class="strength-bar" :class="passwordStrength"></div>
            <span class="strength-text">{{ strengthText }}</span>
          </div>
        </div>

        <div class="form-group">
          <label for="confirmPassword">Confirmer le mot de passe *</label>
          <input
            id="confirmPassword"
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

        <div class="role-selection">
          <label>Je m'inscris en tant que : *</label>
          <div class="role-options">
            <div 
              class="role-option" 
              :class="{ 'selected': registerForm.role === 'student' }"
              @click="registerForm.role = 'student'"
            >
              <div class="role-icon">🎓</div>
              <div class="role-info">
                <h4>Étudiant</h4>
                <p>Apprenez et progressez dans vos études</p>
              </div>
            </div>
            <div 
              class="role-option" 
              :class="{ 'selected': registerForm.role === 'teacher' }"
              @click="registerForm.role = 'teacher'"
            >
              <div class="role-icon">👨‍🏫</div>
              <div class="role-info">
                <h4>Professeur</h4>
                <p>Créez et partagez vos connaissances</p>
              </div>
            </div>
          </div>
        </div>

        <div class="form-options">
          <label class="checkbox-label">
            <input type="checkbox" v-model="acceptTerms" required>
            <span class="checkmark"></span>
            J'accepte les <a href="#" class="link">conditions d'utilisation</a> et la <a href="#" class="link">politique de confidentialité</a>
          </label>
        </div>

        <button 
          type="submit" 
          :disabled="loading || !isFormValid" 
          class="btn btn-primary btn-register"
        >
          <span v-if="loading" class="loading-spinner"></span>
          {{ loading ? 'Inscription...' : "S'inscrire" }}
        </button>
      </form>

      <div class="register-divider">
        <span>Ou</span>
      </div>

      <div class="social-register">
        <button class="btn btn-social btn-google">
          <span class="social-icon">🔍</span>
          S'inscrire avec Google
        </button>
        <button class="btn btn-social btn-github">
          <span class="social-icon">💻</span>
          S'inscrire avec GitHub
        </button>
      </div>

      <div class="register-footer">
        <p>Déjà un compte ? 
          <router-link to="/login" class="login-link">
            Se connecter
          </router-link>
        </p>
      </div>
    </div>

    <div class="register-hero">
      <div class="hero-content">
        <h2>Commencez votre voyage d'apprentissage</h2>
        <p>Rejoignez des milliers d'étudiants et de professeurs passionnés.</p>
        <div class="hero-benefits">
          <div class="benefit">
            <span class="benefit-icon">🎓</span>
            <div class="benefit-content">
              <h4>Étudiants</h4>
              <p>Accédez à tous les cours et ressources pédagogiques</p>
            </div>
          </div>
          <div class="benefit">
            <span class="benefit-icon">👨‍🏫</span>
            <div class="benefit-content">
              <h4>Professeurs</h4>
              <p>Partagez vos connaissances et gérez vos cours</p>
            </div>
          </div>
          <div class="benefit">
            <span class="benefit-icon">💼</span>
            <div class="benefit-content">
              <h4>Communauté</h4>
              <p>Rejoignez une communauté universitaire active</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const router = useRouter()

const loading = ref(false)
const acceptTerms = ref(false)

// Configuration des facultés et départements
const faculties = ref([
  { id: 1, name: 'Faculté des Sciences' },
  { id: 2, name: 'Faculté de Médecine' },
  { id: 3, name: 'Faculté de Droit' },
  { id: 4, name: 'Faculté des Lettres et Langues' },
  { id: 5, name: 'Faculté des Sciences Économiques' },
  { id: 6, name: 'Faculté des Sciences de l\'Ingénieur' },
  { id: 7, name: 'Mathématiques-Informatiques' }
])

const departments = ref([
  // Faculté des Sciences
  { id: 1, faculty: 'Faculté des Sciences', name: 'Mathématiques' },
  { id: 2, faculty: 'Faculté des Sciences', name: 'Physique' },
  { id: 3, faculty: 'Faculté des Sciences', name: 'Chimie' },
  { id: 4, faculty: 'Faculté des Sciences', name: 'Informatique' },
  { id: 5, faculty: 'Faculté des Sciences', name: 'Biologie' },
  
  // Faculté de Médecine
  { id: 6, faculty: 'Faculté de Médecine', name: 'Médecine Générale' },
  { id: 7, faculty: 'Faculté de Médecine', name: 'Chirurgie' },
  { id: 8, faculty: 'Faculté de Médecine', name: 'Pharmacie' },
  
  // Faculté de Droit
  { id: 9, faculty: 'Faculté de Droit', name: 'Droit Civil' },
  { id: 10, faculty: 'Faculté de Droit', name: 'Droit Commercial' },
  { id: 11, faculty: 'Faculté de Droit', name: 'Droit International' },
  
  // Faculté des Lettres et Langues
  { id: 12, faculty: 'Faculté des Lettres et Langues', name: 'Littérature Française' },
  { id: 13, faculty: 'Faculté des Lettres et Langues', name: 'Linguistique' },
  { id: 14, faculty: 'Faculté des Lettres et Langues', name: 'Langues Étrangères' },
  
  // Faculté des Sciences Économiques
  { id: 15, faculty: 'Faculté des Sciences Économiques', name: 'Économie' },
  { id: 16, faculty: 'Faculté des Sciences Économiques', name: 'Gestion' },
  { id: 17, faculty: 'Faculté des Sciences Économiques', name: 'Commerce International' },
  
  // Faculté des Sciences de l'Ingénieur
  { id: 18, faculty: 'Faculté des Sciences de l\'Ingénieur', name: 'Génie Civil' },
  { id: 19, faculty: 'Faculté des Sciences de l\'Ingénieur', name: 'Génie Électrique' },
  { id: 20, faculty: 'Faculté des Sciences de l\'Ingénieur', name: 'Génie Mécanique' },
  
  // UFR Mathématiques-Informatiques (MI)
  { id: 21, faculty: 'UFR Mathématiques-Informatiques', name: 'Mathématiques Fondamentales' },
  { id: 22, faculty: 'UFR Mathématiques-Informatiques', name: 'Informatique Fondamentale' },
  { id: 23, faculty: 'UFR Mathématiques-Informatiques', name: 'Mathématiques Appliquées' },
  { id: 24, faculty: 'UFR Mathématiques-Informatiques', name: 'Informatique Appliquée' },
  { id: 25, faculty: 'UFR Mathématiques-Informatiques', name: 'Data Science' },
  { id: 26, faculty: 'UFR Mathématiques-Informatiques', name: 'Intelligence Artificielle' },
  { id: 27, faculty: 'UFR Mathématiques-Informatiques', name: 'Cybersécurité' },
  { id: 28, faculty: 'UFR Mathématiques-Informatiques', name: 'Mathématiques pour l\'Informatique' }
])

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

// Filtrage des départements selon la faculté sélectionnée
const filteredDepartments = computed(() => {
  if (!registerForm.faculty) return []
  return departments.value.filter(dept => dept.faculty === registerForm.faculty)
})

// Tous les départements (pour les professeurs)
const allDepartments = computed(() => departments.value)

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

const isFormValid = computed(() => {
  const baseFields = registerForm.name && 
                    registerForm.birthDate && 
                    registerForm.email && 
                    registerForm.password && 
                    passwordsMatch.value && 
                    registerForm.role && 
                    acceptTerms.value

  if (registerForm.role === 'student') {
    return baseFields && 
           registerForm.faculty && 
           registerForm.department && 
           registerForm.academicLevel && 
           registerForm.studentId && 
           registerForm.fieldOfStudy
  } else if (registerForm.role === 'teacher') {
    return baseFields && 
           registerForm.faculty && 
           registerForm.department && 
           registerForm.employeeId && 
           registerForm.specialization
  }
  
  return baseFields
})

const handleRegister = async () => {
  loading.value = true
  try {
    await authStore.register(registerForm)
    router.push('/profile')
  } catch (error) {
    alert(error.message)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  // Initialisation optionnelle
})
</script>

<style scoped>
/* Styles existants conservés, ajout des nouveaux styles */

.date-input-container {
  position: relative;
}

.date-input {
  padding-right: 2.5rem;
}

.calendar-icon {
  position: absolute;
  right: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
  color: #6b7280;
}

.student-fields,
.teacher-fields {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 12px;
  margin-bottom: 1.5rem;
  border: 1px solid #e9ecef;
}

.student-fields h3,
.teacher-fields h3 {
  color: #2c3e50;
  margin-bottom: 1rem;
  font-size: 1.1rem;
  font-weight: 600;
}

/* Adaptation responsive */
@media (max-width: 768px) {
  .student-fields,
  .teacher-fields {
    padding: 1rem;
  }
  
  .form-row {
    grid-template-columns: 1fr;
  }
}

/* Amélioration de l'apparence des champs */
.form-input:disabled {
  background-color: #f8f9fa;
  opacity: 0.7;
  cursor: not-allowed;
}

/* Animation pour les champs qui apparaissent */
.student-fields,
.teacher-fields {
  animation: fadeIn 0.3s ease-in-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Styles pour les champs obligatoires */
label[for]::after {
  content: " *";
  color: #e74c3c;
}

/* Amélioration de l'apparence du sélecteur de date */
input[type="date"] {
  appearance: none;
  -webkit-appearance: none;
}

input[type="date"]::-webkit-calendar-picker-indicator {
  opacity: 0;
  position: absolute;
  right: 0;
  top: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
}

/* Styles existants conservés */
.register-page {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 100vh;
}

.register-container {
  padding: 3rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: white;
  overflow-y: auto;
}

.register-header {
  text-align: center;
  margin-bottom: 2rem;
}

.register-header h1 {
  font-size: 2.5rem;
  color: #2c3e50;
  margin-bottom: 0.5rem;
  font-weight: 700;
}

.register-header p {
  color: #7f8c8d;
  margin: 0;
  font-size: 1.1rem;
}

.register-form {
  margin-bottom: 2rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.form-group {
  margin-bottom: 1.5rem;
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
  padding: 0.75rem 1rem;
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

.form-input.error {
  border-color: #e74c3c;
}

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
  background: #e74c3c;
  width: 33%;
}

.strength-bar.medium {
  background: #f39c12;
  width: 66%;
}

.strength-bar.strong {
  background: #27ae60;
  width: 100%;
}

.strength-text {
  font-size: 0.8rem;
  color: #6b7280;
}

.error-message {
  color: #e74c3c;
  font-size: 0.8rem;
  margin-top: 0.25rem;
}

.role-selection {
  margin-bottom: 1.5rem;
}

.role-selection label {
  display: block;
  margin-bottom: 0.75rem;
  font-weight: 600;
  color: #374151;
  font-size: 0.9rem;
}

.role-options {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.role-option {
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 1.5rem 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;
}

.role-option:hover {
  border-color: #667eea;
  transform: translateY(-2px);
}

.role-option.selected {
  border-color: #667eea;
  background: rgba(102, 126, 234, 0.05);
  transform: translateY(-2px);
}

.role-icon {
  font-size: 2rem;
  margin-bottom: 0.75rem;
}

.role-info h4 {
  margin: 0 0 0.5rem 0;
  color: #2c3e50;
  font-size: 1rem;
}

.role-info p {
  margin: 0;
  color: #6b7280;
  font-size: 0.8rem;
  line-height: 1.4;
}

.form-options {
  margin-bottom: 1.5rem;
}

.checkbox-label {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  cursor: pointer;
  font-size: 0.9rem;
  color: #6b7280;
  line-height: 1.4;
}

.checkbox-label input {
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
  transition: all 0.3s ease;
  flex-shrink: 0;
  margin-top: 0.1rem;
}

.checkbox-label input:checked + .checkmark {
  background: #667eea;
  border-color: #667eea;
}

.checkbox-label input:checked + .checkmark::after {
  content: '✓';
  color: white;
  font-size: 12px;
}

.link {
  color: #667eea;
  text-decoration: none;
}

.link:hover {
  text-decoration: underline;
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
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none !important;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.3);
}

.btn-register {
  font-size: 1rem;
  padding: 1rem;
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

.register-divider {
  text-align: center;
  margin: 2rem 0;
  position: relative;
}

.register-divider::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 1px;
  background: #e5e7eb;
}

.register-divider span {
  background: white;
  padding: 0 1rem;
  color: #6b7280;
  font-size: 0.9rem;
}

.social-register {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 2rem;
}

.btn-social {
  background: white;
  border: 2px solid #e5e7eb;
  color: #374151;
  font-weight: 500;
}

.btn-social:hover {
  border-color: #667eea;
  transform: translateY(-2px);
}

.btn-google:hover {
  border-color: #db4437;
}

.btn-github:hover {
  border-color: #333;
}

.social-icon {
  font-size: 1.1rem;
}

.register-footer {
  text-align: center;
}

.register-footer p {
  color: #6b7280;
  margin: 0;
}

.login-link {
  color: #667eea;
  text-decoration: none;
  font-weight: 600;
}

.login-link:hover {
  text-decoration: underline;
}

.register-hero {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 3rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-content {
  max-width: 400px;
}

.hero-content h2 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  font-weight: 700;
}

.hero-content p {
  font-size: 1.2rem;
  margin-bottom: 2rem;
  opacity: 0.9;
  line-height: 1.6;
}

.hero-benefits {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.benefit {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
}

.benefit-icon {
  font-size: 2rem;
  flex-shrink: 0;
}

.benefit-content h4 {
  margin: 0 0 0.5rem 0;
  font-size: 1.1rem;
}

.benefit-content p {
  margin: 0;
  opacity: 0.8;
  font-size: 0.9rem;
  line-height: 1.5;
}

@media (max-width: 768px) {
  .register-page {
    grid-template-columns: 1fr;
  }
  
  .register-hero {
    display: none;
  }
  
  .register-container {
    padding: 2rem 1.5rem;
  }
  
  .role-options {
    grid-template-columns: 1fr;
  }
  
  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>