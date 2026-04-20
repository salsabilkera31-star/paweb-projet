<template>
  <!-- Modale d'inscription améliorée -->
  <div v-if="showRegisterModal" class="modal-overlay" @click.self="closeRegisterModal">
    <div class="modal large">
      <div class="modal-header">
        <h3>✨ Inscription - {{ selectedRole === 'student' ? 'Étudiant' : 'Professeur' }}</h3>
        <button class="modal-close" @click="closeRegisterModal">×</button>
      </div>
      
      <div class="registration-progress">
        <div class="progress-step" :class="{ active: currentStep === 1 }">
          <span class="step-number">1</span>
          <span class="step-label">Informations de base</span>
        </div>
        <div class="progress-step" :class="{ active: currentStep === 2 }">
          <span class="step-number">2</span>
          <span class="step-label">{{ selectedRole === 'student' ? 'Profil étudiant' : 'Profil professeur' }}</span>
        </div>
      </div>

      <form @submit.prevent="handleRegister" class="modal-form">
        
        <!-- ÉTAPE 1: Informations de base -->
        <div v-if="currentStep === 1" class="form-step">
          <div class="step-title">
            <h4>Informations personnelles</h4>
            <p>Remplissez vos informations de base</p>
          </div>
          
          <div class="form-grid">
            <div class="form-group">
              <label for="firstName">Prénom *</label>
              <input
                id="firstName"
                v-model="registerForm.firstName"
                type="text"
                required
                placeholder="Votre prénom"
                class="form-input"
              >
            </div>

            <div class="form-group">
              <label for="lastName">Nom *</label>
              <input
                id="lastName"
                v-model="registerForm.lastName"
                type="text"
                required
                placeholder="Votre nom"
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

          <div class="form-group">
            <label for="phone">Téléphone</label>
            <input
              id="phone"
              v-model="registerForm.phone"
              type="tel"
              placeholder="+33 1 23 45 67 89"
              class="form-input"
            >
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
              @input="checkPasswordStrength"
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

          <div class="role-display">
            <div class="role-badge" :class="selectedRole">
              <span class="role-icon-small">
                {{ selectedRole === 'student' ? '🎓' : '👨‍🏫' }}
              </span>
              {{ selectedRole === 'student' ? 'Étudiant' : 'Professeur' }}
              <button type="button" class="change-role-btn" @click="changeRole">
                Modifier
              </button>
            </div>
          </div>
        </div>

        <!-- ÉTAPE 2: Profil spécifique -->
        <div v-if="currentStep === 2" class="form-step">
          
          <!-- PROFIL ÉTUDIANT -->
          <div v-if="selectedRole === 'student'" class="student-profile">
            <div class="step-title">
              <h4>Profil Étudiant</h4>
              <p>Complétez votre profil d'étudiant</p>
            </div>

            <div class="form-group">
              <label for="studentLevel">Niveau d'études *</label>
              <select
                id="studentLevel"
                v-model="registerForm.studentLevel"
                required
                class="form-input"
              >
                <option value="">Sélectionnez votre niveau</option>
                <option value="bac">Baccalauréat</option>
                <option value="bac+1">Bac+1</option>
                <option value="bac+2">Bac+2 (BTS, DUT)</option>
                <option value="bac+3">Bac+3 (Licence, Bachelor)</option>
                <option value="bac+5">Bac+5 (Master, École d'ingénieur)</option>
                <option value="doctorat">Doctorat</option>
                <option value="autre">Autre</option>
              </select>
            </div>

            <div class="form-group">
              <label for="fieldOfStudy">Domaine d'études *</label>
              <select
                id="fieldOfStudy"
                v-model="registerForm.fieldOfStudy"
                required
                class="form-input"
              >
                <option value="">Sélectionnez votre domaine</option>
                <option value="informatique">Informatique</option>
                <option value="mathematiques">Mathématiques</option>
                <option value="physique">Physique</option>
                <option value="biologie">Biologie</option>
                <option value="economie">Économie</option>
                <option value="droit">Droit</option>
                <option value="lettres">Lettres et Langues</option>
                <option value="arts">Arts</option>
                <option value="commerce">Commerce et Management</option>
                <option value="autre">Autre</option>
              </select>
            </div>

            <div class="form-group">
              <label for="institution">Établissement</label>
              <input
                id="institution"
                v-model="registerForm.institution"
                type="text"
                placeholder="Nom de votre université/école"
                class="form-input"
              >
            </div>

            <div class="form-group">
              <label for="studentGoals">Objectifs d'apprentissage</label>
              <textarea
                id="studentGoals"
                v-model="registerForm.studentGoals"
                placeholder="Quels sont vos objectifs ? Ex: Maîtriser Vue.js, Préparer un examen, Changer de carrière..."
                class="form-input"
                rows="3"
              ></textarea>
            </div>

            <div class="form-group">
              <label>Disponibilité hebdomadaire</label>
              <div class="availability-select">
                <select v-model="registerForm.weeklyAvailability" class="form-input">
                  <option value="">Sélectionnez</option>
                  <option value="1-5">1-5 heures</option>
                  <option value="5-10">5-10 heures</option>
                  <option value="10-15">10-15 heures</option>
                  <option value="15-20">15-20 heures</option>
                  <option value="20+">Plus de 20 heures</option>
                </select>
              </div>
            </div>

            <div class="form-group">
              <label>Compétences actuelles</label>
              <div class="skills-tags">
                <div 
                  v-for="skill in studentSkills" 
                  :key="skill"
                  class="skill-tag"
                  :class="{ selected: registerForm.currentSkills.includes(skill) }"
                  @click="toggleStudentSkill(skill)"
                >
                  {{ skill }}
                </div>
              </div>
              <input
                v-model="customSkill"
                type="text"
                placeholder="Ajouter une compétence..."
                class="form-input"
                @keyup.enter="addCustomSkill"
              >
            </div>
          </div>

          <!-- PROFIL PROFESSEUR -->
          <div v-else class="teacher-profile">
            <div class="step-title">
              <h4>Profil Professeur</h4>
              <p>Complétez votre profil d'enseignant</p>
            </div>

            <div class="form-group">
              <label for="specialization">Spécialisation principale *</label>
              <select
                id="specialization"
                v-model="registerForm.specialization"
                required
                class="form-input"
              >
                <option value="">Sélectionnez votre spécialisation</option>
                <option value="frontend">Développement Frontend</option>
                <option value="backend">Développement Backend</option>
                <option value="fullstack">Développement Fullstack</option>
                <option value="mobile">Développement Mobile</option>
                <option value="ai">Intelligence Artificielle</option>
                <option value="data-science">Data Science</option>
                <option value="cybersecurity">Cybersécurité</option>
                <option value="devops">DevOps</option>
                <option value="cloud">Cloud Computing</option>
                <option value="autre">Autre</option>
              </select>
            </div>

            <div class="form-group">
              <label for="experience">Années d'expérience *</label>
              <select
                id="experience"
                v-model="registerForm.experience"
                required
                class="form-input"
              >
                <option value="">Sélectionnez</option>
                <option value="0-2">0-2 ans</option>
                <option value="3-5">3-5 ans</option>
                <option value="6-10">6-10 ans</option>
                <option value="10+">Plus de 10 ans</option>
              </select>
            </div>

            <div class="form-group">
              <label for="currentPosition">Poste actuel</label>
              <input
                id="currentPosition"
                v-model="registerForm.currentPosition"
                type="text"
                placeholder="Ex: Lead Developer, Senior Engineer, Consultant..."
                class="form-input"
              >
            </div>

            <div class="form-group">
              <label for="education">Formation et diplômes</label>
              <textarea
                id="education"
                v-model="registerForm.education"
                placeholder="Diplômes, certifications..."
                class="form-input"
                rows="2"
              ></textarea>
            </div>

            <div class="form-group">
              <label for="bio">Biographie professionnelle</label>
              <textarea
                id="bio"
                v-model="registerForm.bio"
                placeholder="Parlez-nous de votre parcours et expérience..."
                class="form-input"
                rows="3"
              ></textarea>
            </div>

            <div class="form-group">
              <label>Expertises techniques</label>
              <div class="skills-tags">
                <div 
                  v-for="skill in teacherSkills" 
                  :key="skill"
                  class="skill-tag"
                  :class="{ selected: registerForm.expertise.includes(skill) }"
                  @click="toggleTeacherSkill(skill)"
                >
                  {{ skill }}
                </div>
              </div>
              <input
                v-model="customExpertise"
                type="text"
                placeholder="Ajouter une expertise..."
                class="form-input"
                @keyup.enter="addCustomExpertise"
              >
            </div>

            <div class="form-group">
              <label for="hourlyRate">Tarif horaire (€)</label>
              <div class="rate-input">
                <input
                  id="hourlyRate"
                  v-model="registerForm.hourlyRate"
                  type="number"
                  min="0"
                  placeholder="50"
                  class="form-input"
                >
                <span class="rate-suffix">€/heure</span>
              </div>
            </div>

            <div class="form-group">
              <label>Disponibilités</label>
              <div class="availability-options">
                <label class="checkbox-label">
                  <input type="checkbox" v-model="registerForm.availability.weekdays">
                  <span class="checkmark"></span>
                  Semaine
                </label>
                <label class="checkbox-label">
                  <input type="checkbox" v-model="registerForm.availability.weekends">
                  <span class="checkmark"></span>
                  Week-end
                </label>
                <label class="checkbox-label">
                  <input type="checkbox" v-model="registerForm.availability.evening">
                  <span class="checkmark"></span>
                  Soirée
                </label>
              </div>
            </div>

            <div class="form-group">
              <label for="website">Site web / Portfolio</label>
              <input
                id="website"
                v-model="registerForm.website"
                type="url"
                placeholder="https://votresite.com"
                class="form-input"
              >
            </div>

            <div class="form-group">
              <label for="linkedin">LinkedIn</label>
              <input
                id="linkedin"
                v-model="registerForm.linkedin"
                type="url"
                placeholder="https://linkedin.com/in/votrenom"
                class="form-input"
              >
            </div>
          </div>
        </div>

        <div class="form-options" v-if="currentStep === 1">
          <label class="checkbox-label">
            <input type="checkbox" v-model="acceptTerms" required>
            <span class="checkmark"></span>
            J'accepte les <a href="#" class="link">conditions d'utilisation</a> et la <a href="#" class="link">politique de confidentialité</a>
          </label>
        </div>

        <div class="modal-actions">
          <button 
            v-if="currentStep === 2"
            type="button" 
            @click="prevStep" 
            class="btn btn-secondary"
          >
            ← Retour
          </button>
          
          <button 
            v-if="currentStep === 1"
            type="button" 
            @click="nextStep" 
            class="btn btn-primary"
            :disabled="!isStep1Valid"
          >
            Continuer →
          </button>

          <button 
            v-if="currentStep === 2"
            type="submit" 
            :disabled="loading || !isFormValid" 
            class="btn btn-confirm"
          >
            <span v-if="loading" class="loading-spinner"></span>
            {{ loading ? 'Inscription...' : "Finaliser l'inscription" }}
          </button>

          <button 
            type="button" 
            @click="closeRegisterModal" 
            class="btn btn-cancel"
          >
            Annuler
          </button>
        </div>
      </form>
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
const currentStep = ref(1)
const acceptTerms = ref(false)
const customSkill = ref('')
const customExpertise = ref('')

const studentSkills = ref([
  'HTML/CSS', 'JavaScript', 'Vue.js', 'React', 'Node.js', 'Python', 
  'Java', 'PHP', 'SQL', 'Git', 'UI/UX Design', 'Algorithms'
])

const teacherSkills = ref([
  'Vue.js', 'React', 'Angular', 'Node.js', 'Python', 'Java', 'C#',
  'AWS', 'Docker', 'Kubernetes', 'Machine Learning', 'Data Analysis',
  'DevOps', 'Cybersecurity', 'Mobile Development', 'Cloud Computing'
])

const registerForm = reactive({
  // Étape 1 - Informations de base
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  role: 'student',
  
  // Étape 2 - Profil étudiant
  studentLevel: '',
  fieldOfStudy: '',
  institution: '',
  studentGoals: '',
  weeklyAvailability: '',
  currentSkills: [],
  
  // Étape 2 - Profil professeur
  specialization: '',
  experience: '',
  currentPosition: '',
  education: '',
  bio: '',
  expertise: [],
  hourlyRate: '',
  availability: {
    weekdays: false,
    weekends: false,
    evening: false
  },
  website: '',
  linkedin: ''
})

// Computed properties
const selectedRole = computed(() => registerForm.role)

const passwordsMatch = computed(() => 
  registerForm.password === registerForm.confirmPassword
)

const passwordStrength = computed(() => {
  if (!registerForm.password) return 'empty'
  if (registerForm.password.length < 6) return 'weak'
  if (registerForm.password.length < 8) return 'medium'
  if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(registerForm.password)) return 'medium'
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

const isStep1Valid = computed(() => {
  return registerForm.firstName && 
         registerForm.lastName && 
         registerForm.email && 
         registerForm.password && 
         passwordsMatch.value && 
         acceptTerms.value
})

const isFormValid = computed(() => {
  if (selectedRole.value === 'student') {
    return registerForm.studentLevel && registerForm.fieldOfStudy
  } else {
    return registerForm.specialization && registerForm.experience
  }
})

// Méthodes
const checkPasswordStrength = () => {
  // La force est déjà calculée dans le computed
}

const toggleStudentSkill = (skill) => {
  const index = registerForm.currentSkills.indexOf(skill)
  if (index > -1) {
    registerForm.currentSkills.splice(index, 1)
  } else {
    registerForm.currentSkills.push(skill)
  }
}

const toggleTeacherSkill = (skill) => {
  const index = registerForm.expertise.indexOf(skill)
  if (index > -1) {
    registerForm.expertise.splice(index, 1)
  } else {
    registerForm.expertise.push(skill)
  }
}

const addCustomSkill = () => {
  if (customSkill.value.trim() && !studentSkills.value.includes(customSkill.value.trim())) {
    studentSkills.value.push(customSkill.value.trim())
    registerForm.currentSkills.push(customSkill.value.trim())
    customSkill.value = ''
  }
}

const addCustomExpertise = () => {
  if (customExpertise.value.trim() && !teacherSkills.value.includes(customExpertise.value.trim())) {
    teacherSkills.value.push(customExpertise.value.trim())
    registerForm.expertise.push(customExpertise.value.trim())
    customExpertise.value = ''
  }
}

const nextStep = () => {
  if (isStep1Valid.value) {
    currentStep.value = 2
  }
}

const prevStep = () => {
  currentStep.value = 1
}

const changeRole = () => {
  currentStep.value = 1
  showRegisterModal.value = false
  showRoleSelectionModal.value = true
}

const handleRegister = async () => {
  if (loading.value) return
  
  loading.value = true
  try {
    // Préparer les données pour l'inscription
    const userData = {
      // Informations de base
      name: `${registerForm.firstName} ${registerForm.lastName}`,
      email: registerForm.email,
      password: registerForm.password,
      phone: registerForm.phone,
      role: registerForm.role,
      
      // Profil spécifique
      profile: registerForm.role === 'student' ? {
        type: 'student',
        level: registerForm.studentLevel,
        fieldOfStudy: registerForm.fieldOfStudy,
        institution: registerForm.institution,
        goals: registerForm.studentGoals,
        availability: registerForm.weeklyAvailability,
        skills: registerForm.currentSkills,
        joinDate: new Date().toISOString()
      } : {
        type: 'teacher',
        specialization: registerForm.specialization,
        experience: registerForm.experience,
        currentPosition: registerForm.currentPosition,
        education: registerForm.education,
        bio: registerForm.bio,
        expertise: registerForm.expertise,
        hourlyRate: registerForm.hourlyRate,
        availability: registerForm.availability,
        website: registerForm.website,
        linkedin: registerForm.linkedin,
        joinDate: new Date().toISOString(),
        verified: false // Les profs doivent être vérifiés
      }
    }

    await authStore.register(userData)
    showRegisterModal.value = false
    resetForm()
    
    // Redirection basée sur le rôle
    if (registerForm.role === 'student') {
      router.push('/dashboard/student')
    } else {
      router.push('/dashboard/teacher')
    }
    
  } catch (error) {
    alert(error.message)
  } finally {
    loading.value = false
  }
}

const resetForm = () => {
  currentStep.value = 1
  acceptTerms.value = false
  Object.assign(registerForm, {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'student',
    studentLevel: '',
    fieldOfStudy: '',
    institution: '',
    studentGoals: '',
    weeklyAvailability: '',
    currentSkills: [],
    specialization: '',
    experience: '',
    currentPosition: '',
    education: '',
    bio: '',
    expertise: [],
    hourlyRate: '',
    availability: { weekdays: false, weekends: false, evening: false },
    website: '',
    linkedin: ''
  })
}
</script>

<style scoped>
/* Styles pour le formulaire amélioré */
.registration-progress {
  display: flex;
  justify-content: center;
  margin-bottom: 2rem;
  padding: 0 1.5rem;
}

.progress-step {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  flex: 1;
}

.progress-step:not(:last-child)::after {
  content: '';
  position: absolute;
  top: 20px;
  left: 60%;
  right: -40%;
  height: 2px;
  background: #e5e7eb;
  z-index: 1;
}

.progress-step.active:not(:last-child)::after {
  background: #667eea;
}

.step-number {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #e5e7eb;
  color: #6b7280;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  margin-bottom: 0.5rem;
  position: relative;
  z-index: 2;
}

.progress-step.active .step-number {
  background: #667eea;
  color: white;
}

.step-label {
  font-size: 0.8rem;
  color: #6b7280;
  text-align: center;
}

.progress-step.active .step-label {
  color: #667eea;
  font-weight: 500;
}

.step-title {
  text-align: center;
  margin-bottom: 2rem;
}

.step-title h4 {
  color: #1f2937;
  margin-bottom: 0.5rem;
  font-size: 1.3rem;
}

.step-title p {
  color: #6b7280;
  margin: 0;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.skills-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.skill-tag {
  background: #f3f4f6;
  color: #374151;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.skill-tag:hover {
  background: #e5e7eb;
}

.skill-tag.selected {
  background: #667eea;
  color: white;
  border-color: #5a67d8;
}

.rate-input {
  position: relative;
}

.rate-suffix {
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: #6b7280;
}

.availability-options {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.change-role-btn {
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 15px;
  font-size: 0.8rem;
  margin-left: 0.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.change-role-btn:hover {
  background: rgba(255, 255, 255, 0.3);
}

.modal.large {
  max-width: 600px;
}

.form-step {
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateX(10px); }
  to { opacity: 1; transform: translateX(0); }
}

/* Responsive */
@media (max-width: 768px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
  
  .availability-options {
    flex-direction: column;
    gap: 0.5rem;
  }
  
  .registration-progress {
    flex-direction: column;
    gap: 1rem;
  }
  
  .progress-step:not(:last-child)::after {
    display: none;
  }
}
</style>