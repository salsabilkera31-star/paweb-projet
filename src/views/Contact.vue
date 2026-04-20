<template>
  <div class="contact-page">
    <!-- Hero Section -->
    <section class="contact-hero">
      <div class="hero-content">
        <h1 class="hero-title">📬 Contactez-nous</h1>
        <p class="hero-subtitle">Nous sommes là pour répondre à vos questions et vous accompagner</p>
        <div class="hero-decoration">
          <div class="decoration-circle"></div>
          <div class="decoration-circle"></div>
          <div class="decoration-circle"></div>
        </div>
      </div>
    </section>

    <div class="container">
      <div class="contact-content">
        <!-- Informations de contact -->
        <div class="contact-info-section">
          <div class="section-header">
            <h2>💼 Informations de contact</h2>
            <p>Plusieurs façons de nous contacter</p>
          </div>
          
          <div class="contact-cards">
            <div class="contact-card" @mouseenter="hoverCard = 'email'" @mouseleave="hoverCard = ''">
              <div class="card-icon" :class="{ 'icon-hover': hoverCard === 'email' }">
                <span class="icon">📧</span>
              </div>
              <div class="card-content">
                <h3>Email</h3>
                <p>contact@eduvue.com</p>
                <span class="card-subtitle">Réponse sous 24h</span>
              </div>
              <div class="card-action">
                <a href="mailto:contact@eduvue.com" class="action-link">
                  Envoyer un email →
                </a>
              </div>
            </div>

            <div class="contact-card" @mouseenter="hoverCard = 'phone'" @mouseleave="hoverCard = ''">
              <div class="card-icon" :class="{ 'icon-hover': hoverCard === 'phone' }">
                <span class="icon">📞</span>
              </div>
              <div class="card-content">
                <h3>Téléphone</h3>
                <p>+213 551470966</p>
                <span class="card-subtitle">Sam-Jeu, 9h-17h</span>
              </div>
              <div class="card-action">
                <a href="tel:+213123456789" class="action-link">
                  Appeler maintenant →
                </a>
              </div>
            </div>

            <div class="contact-card" @mouseenter="hoverCard = 'location'" @mouseleave="hoverCard = ''">
              <div class="card-icon" :class="{ 'icon-hover': hoverCard === 'location' }">
                <span class="icon">📍</span>
              </div>
              <div class="card-content">
                <h3>Adresse</h3>
                <p>Université des Sciences et de la Technologie d'Oran</p>
                <span class="card-subtitle">Faculté des Mathématiques et Informatiques</span>
              </div>
              <div class="card-action">
                <button class="action-link" @click="openMap">
                  Voir sur la carte →
                </button>
              </div>
            </div>

            <div class="contact-card" @mouseenter="hoverCard = 'support'" @mouseleave="hoverCard = ''">
              <div class="card-icon" :class="{ 'icon-hover': hoverCard === 'support' }">
                <span class="icon">💬</span>
              </div>
              <div class="card-content">
                <h3>Support en ligne</h3>
                <p>Chat en direct</p>
                <span class="card-subtitle">Disponible 24h/24</span>
              </div>
              <div class="card-action">
                <button class="action-link" @click="startChat">
                  Démarrer le chat →
                </button>
              </div>
            </div>
          </div>

          <!-- Statistiques -->
          <div class="stats-section">
            <div class="stat-item">
              <div class="stat-number">24h</div>
              <div class="stat-label">Temps de réponse moyen</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">98%</div>
              <div class="stat-label">Satisfaction client</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">500+</div>
              <div class="stat-label">Étudiants aidés</div>
            </div>
          </div>
        </div>

        <!-- Formulaire de contact -->
        <div class="contact-form-section">
          <div class="form-container">
            <div class="form-header">
              <h2>✉️ Envoyez-nous un message</h2>
              <p>Remplissez le formulaire ci-dessous et nous vous répondrons dans les plus brefs délais</p>
            </div>

            <form class="contact-form" @submit.prevent="submitForm">
              <div class="form-grid">
                <div class="form-group">
                  <label for="name" class="form-label">
                    <span class="label-icon">👤</span>
                    Nom complet *
                  </label>
                  <input 
                    type="text" 
                    id="name" 
                    v-model="form.name" 
                    required
                    class="form-input"
                    placeholder="Votre nom complet"
                  >
                </div>
                
                <div class="form-group">
                  <label for="email" class="form-label">
                    <span class="label-icon">📧</span>
                    Email *
                  </label>
                  <input 
                    type="email" 
                    id="email" 
                    v-model="form.email" 
                    required
                    class="form-input"
                    placeholder="votre@email.com"
                  >
                </div>
              </div>

              <div class="form-group">
                <label for="subject" class="form-label">
                  <span class="label-icon">🎯</span>
                  Sujet *
                </label>
                <select 
                  id="subject" 
                  v-model="form.subject" 
                  required
                  class="form-select"
                >
                  <option value="" disabled>Sélectionnez un sujet</option>
                  <option value="support">Support technique</option>
                  <option value="courses">Informations sur les cours</option>
                  <option value="partnership">Partenariat</option>
                  <option value="career">Carrière</option>
                  <option value="other">Autre</option>
                </select>
              </div>

              <div class="form-group">
                <label for="message" class="form-label">
                  <span class="label-icon">💬</span>
                  Message *
                </label>
                <textarea 
                  id="message" 
                  v-model="form.message" 
                  rows="6" 
                  required
                  class="form-textarea"
                  placeholder="Décrivez votre demande en détail..."
                ></textarea>
                <div class="char-count">
                  {{ form.message.length }}/500 caractères
                </div>
              </div>

              <div class="form-actions">
                <button 
                  type="submit" 
                  class="submit-btn"
                  :disabled="loading || !isFormValid"
                  :class="{ 'loading': loading, 'disabled': !isFormValid }"
                >
                  <span v-if="loading" class="btn-loading">
                    <div class="spinner"></div>
                    Envoi en cours...
                  </span>
                  <span v-else class="btn-content">
                    <span class="btn-icon">🚀</span>
                    Envoyer le message
                  </span>
                </button>

                <div class="form-note">
                  * Champs obligatoires
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>

    <!-- Confirmation Modal -->
    <div v-if="showSuccess" class="modal-overlay" @click="showSuccess = false">
      <div class="modal-content" @click.stop>
        <div class="modal-icon">🎉</div>
        <h3>Message envoyé avec succès !</h3>
        <p>Nous avons bien reçu votre message et nous vous répondrons dans les plus brefs délais.</p>
        <button class="modal-btn" @click="showSuccess = false">
          Parfait !
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const hoverCard = ref('')
const loading = ref(false)
const showSuccess = ref(false)

const form = ref({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const isFormValid = computed(() => {
  return form.value.name && 
         form.value.email && 
         form.value.subject && 
         form.value.message &&
         form.value.message.length <= 500
})

const submitForm = async () => {
  if (!isFormValid.value) return

  loading.value = true
  
  // Simulation d'envoi
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  showSuccess.value = true
  form.value = {
    name: '',
    email: '',
    subject: '',
    message: ''
  }
  loading.value = false
}

const openMap = () => {
  alert('Ouverture de Google Maps...')
  // window.open('https://maps.google.com/?q=Université+des+Sciences+et+de+la+Technologie+d+Oran', '_blank')
}

const startChat = () => {
  alert('Démarrage du chat en direct...')
}
</script>

<style scoped>
.contact-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

/* Hero Section */
.contact-hero {
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.9) 0%, rgba(118, 75, 162, 0.9) 100%);
  color: white;
  padding: 4rem 0;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.hero-content {
  position: relative;
  z-index: 2;
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
}

.hero-subtitle {
  font-size: 1.3rem;
  opacity: 0.9;
  max-width: 600px;
  margin: 0 auto;
}

.hero-decoration {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
}

.decoration-circle {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
}

.decoration-circle:nth-child(1) {
  width: 100px;
  height: 100px;
  top: 10%;
  left: 10%;
}

.decoration-circle:nth-child(2) {
  width: 150px;
  height: 150px;
  bottom: 20%;
  right: 15%;
}

.decoration-circle:nth-child(3) {
  width: 80px;
  height: 80px;
  top: 50%;
  left: 80%;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Layout principal */
.contact-content {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 3rem;
  margin: -50px auto 4rem;
  position: relative;
  z-index: 3;
}

/* Section informations */
.contact-info-section {
  background: white;
  border-radius: 20px;
  padding: 2.5rem;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  height: fit-content;
}

.section-header {
  text-align: center;
  margin-bottom: 2.5rem;
}

.section-header h2 {
  font-size: 2rem;
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.section-header p {
  color: #7f8c8d;
  font-size: 1.1rem;
}

/* Cartes de contact */
.contact-cards {
  display: grid;
  gap: 1.5rem;
  margin-bottom: 2.5rem;
}

.contact-card {
  background: #f8f9fa;
  border-radius: 15px;
  padding: 1.5rem;
  transition: all 0.3s ease;
  border: 2px solid transparent;
  cursor: pointer;
}

.contact-card:hover {
  transform: translateY(-5px);
  border-color: #667eea;
  box-shadow: 0 10px 30px rgba(102, 126, 234, 0.2);
}

.card-icon {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea, #764ba2);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
  transition: all 0.3s ease;
}

.icon-hover {
  transform: scale(1.1);
}

.card-icon .icon {
  font-size: 1.5rem;
}

.card-content h3 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
  font-size: 1.2rem;
}

.card-content p {
  color: #2c3e50;
  font-weight: 600;
  margin-bottom: 0.3rem;
}

.card-subtitle {
  color: #7f8c8d;
  font-size: 0.9rem;
}

.card-action {
  margin-top: 1rem;
}

.action-link {
  background: none;
  border: none;
  color: #667eea;
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
  transition: color 0.3s ease;
}

.action-link:hover {
  color: #764ba2;
}

/* Statistiques */
.stats-section {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  padding-top: 2rem;
  border-top: 2px solid #ecf0f1;
}

.stat-item {
  text-align: center;
}

.stat-number {
  font-size: 1.5rem;
  font-weight: 700;
  color: #667eea;
  margin-bottom: 0.5rem;
}

.stat-label {
  font-size: 0.9rem;
  color: #7f8c8d;
}

/* Section formulaire */
.contact-form-section {
  background: white;
  border-radius: 20px;
  padding: 2.5rem;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.form-container {
  max-width: 100%;
}

.form-header {
  text-align: center;
  margin-bottom: 2.5rem;
}

.form-header h2 {
  font-size: 2rem;
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.form-header p {
  color: #7f8c8d;
  font-size: 1.1rem;
}

/* Formulaire */
.contact-form {
  width: 100%;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
  color: #2c3e50;
  font-weight: 600;
}

.label-icon {
  font-size: 1.1rem;
}

.form-input,
.form-select,
.form-textarea {
  width: 100%;
  padding: 1rem;
  border: 2px solid #ecf0f1;
  border-radius: 10px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: #f8f9fa;
}

.form-input:focus,
.form-select:focus,
.form-textarea:focus {
  outline: none;
  border-color: #667eea;
  background: white;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.form-textarea {
  resize: vertical;
  min-height: 120px;
}

.char-count {
  text-align: right;
  font-size: 0.8rem;
  color: #7f8c8d;
  margin-top: 0.5rem;
}

/* Bouton de soumission */
.form-actions {
  text-align: center;
}

.submit-btn {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  border: none;
  padding: 1.2rem 2.5rem;
  border-radius: 50px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  width: 100%;
  max-width: 300px;
}

.submit-btn:hover:not(.disabled):not(.loading) {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(102, 126, 234, 0.3);
}

.submit-btn.disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.submit-btn.loading {
  cursor: not-allowed;
}

.btn-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.btn-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.spinner {
  width: 20px;
  height: 20px;
  border: 2px solid transparent;
  border-top: 2px solid white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.form-note {
  margin-top: 1rem;
  color: #7f8c8d;
  font-size: 0.9rem;
}

/* Modal de confirmation */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  padding: 3rem;
  border-radius: 20px;
  text-align: center;
  max-width: 400px;
  width: 90%;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
}

.modal-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.modal-content h3 {
  color: #2c3e50;
  margin-bottom: 1rem;
  font-size: 1.5rem;
}

.modal-content p {
  color: #7f8c8d;
  margin-bottom: 2rem;
}

.modal-btn {
  background: #667eea;
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 50px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.modal-btn:hover {
  background: #764ba2;
  transform: translateY(-2px);
}

/* Responsive */
@media (max-width: 968px) {
  .contact-content {
    grid-template-columns: 1fr;
    margin-top: -30px;
  }
  
  .hero-title {
    font-size: 2.5rem;
  }
  
  .form-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .contact-hero {
    padding: 3rem 0;
  }
  
  .hero-title {
    font-size: 2rem;
  }
  
  .contact-info-section,
  .contact-form-section {
    padding: 2rem;
  }
  
  .stats-section {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  
  .contact-cards {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .container {
    padding: 0 15px;
  }
  
  .contact-info-section,
  .contact-form-section {
    padding: 1.5rem;
  }
  
  .hero-title {
    font-size: 1.8rem;
  }
}
</style>