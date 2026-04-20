<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-section">
          <div class="footer-logo">
            <img src="/logo.png" alt="Logo PAWEB" class="logo">
            <span class="brand-text">PAWEB</span>
          </div>
          <p class="footer-description">
            Plateforme d'apprentissage et de projets web modernes pour étudiants et professionnels.
          </p>
          <div class="newsletter">
            <p class="newsletter-title">Restez informé</p>
            <div class="newsletter-form">
              <input 
                type="email" 
                placeholder="Votre email" 
                class="newsletter-input"
                v-model="email"
              >
              <button class="newsletter-btn" @click="subscribeNewsletter">
                <span v-if="!loading">S'inscrire</span>
                <div v-else class="spinner"></div>
              </button>
            </div>
            <p v-if="newsletterMessage" class="newsletter-message" :class="{ success: newsletterSuccess }">
              {{ newsletterMessage }}
            </p>
          </div>
        </div>

        <div class="footer-section">
          <h4>Navigation</h4>
          <div class="footer-links">
            <router-link to="/" class="footer-link" @click.native="scrollToTop">
              <span class="link-icon">🏠</span> Accueil
            </router-link>
            <router-link to="/projects" class="footer-link" @click.native="scrollToTop">
              <span class="link-icon">💼</span> Projets
            </router-link>
            <router-link to="/courses" class="footer-link" @click.native="scrollToTop">
              <span class="link-icon">📚</span> Cours
            </router-link>
            <router-link to="/profile" class="footer-link" @click.native="scrollToTop">
              <span class="link-icon">👤</span> Profil
            </router-link>
          </div>
        </div>

        <div class="footer-section">
          <h4>Ressources</h4>
          <div class="footer-links">
            <a href="#" class="footer-link" @click="openModal('documentation')">
              <span class="link-icon">📖</span> Documentation
            </a>
            <a href="#" class="footer-link" @click="openModal('support')">
              <span class="link-icon">🛟</span> Support
            </a>
            <a href="#" class="footer-link" @click="openModal('blog')">
              <span class="link-icon">✍️</span> Blog
            </a>
            <a href="#" class="footer-link" @click="openModal('faq')">
              <span class="link-icon">❓</span> FAQ
            </a>
          </div>
        </div>

        <div class="footer-section">
          <h4>Contact & Social</h4>
          <div class="footer-contact">
            <div class="contact-item">
              <span class="contact-icon">📧</span>
              <a href="mailto:contact@paweb.com" class="contact-link">contact@paweb.com</a>
            </div>
            <div class="contact-item">
              <span class="contact-icon">📞</span>
              <a href="tel:+33123456789" class="contact-link">+33 1 23 45 67 89</a>
            </div>
            <div class="contact-item">
              <span class="contact-icon">📍</span>
              <span>Paris, France</span>
            </div>
          </div>
          
          <div class="social-links">
            <a href="https://github.com" target="_blank" class="social-link" title="GitHub">
              <span class="social-icon">🐙</span> GitHub
            </a>
            <a href="https://twitter.com" target="_blank" class="social-link" title="Twitter">
              <span class="social-icon">🐦</span> Twitter
            </a>
            <a href="https://linkedin.com" target="_blank" class="social-link" title="LinkedIn">
              <span class="social-icon">💼</span> LinkedIn
            </a>
            <a href="https://discord.com" target="_blank" class="social-link" title="Discord">
              <span class="social-icon">💬</span> Discord
            </a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; 2024 PAWEB Projet. Tous droits réservés.</p>
        <div class="footer-legal">
          <a href="#" class="legal-link" @click="openModal('privacy')">Confidentialité</a>
          <a href="#" class="legal-link" @click="openModal('terms')">Conditions</a>
          <a href="#" class="legal-link" @click="openModal('cookies')">Cookies</a>
        </div>
      </div>
    </div>

    <!-- Back to top button -->
    <button 
      v-if="showBackToTop" 
      class="back-to-top" 
      @click="scrollToTop"
      title="Retour en haut"
    >
      ↑
    </button>
  </footer>
</template>

<script>
export default {
  name: 'AppFooter',
  data() {
    return {
      email: '',
      loading: false,
      newsletterMessage: '',
      newsletterSuccess: false,
      showBackToTop: false
    }
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll)
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.handleScroll)
  },
  methods: {
    async subscribeNewsletter() {
      if (!this.email) {
        this.newsletterMessage = 'Veuillez entrer une adresse email'
        this.newsletterSuccess = false
        return
      }

      if (!this.validateEmail(this.email)) {
        this.newsletterMessage = 'Adresse email invalide'
        this.newsletterSuccess = false
        return
      }

      this.loading = true
      this.newsletterMessage = ''

      // Simulation d'appel API
      try {
        await new Promise(resolve => setTimeout(resolve, 1000))
        this.newsletterMessage = 'Merci pour votre inscription à notre newsletter !'
        this.newsletterSuccess = true
        this.email = ''
      } catch (error) {
        this.newsletterMessage = 'Une erreur est survenue. Veuillez réessayer.'
        this.newsletterSuccess = false
      } finally {
        this.loading = false
      }
    },

    validateEmail(email) {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      return re.test(email)
    },

    scrollToTop() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    },

    handleScroll() {
      this.showBackToTop = window.scrollY > 300
    },

    openModal(type) {
      // Ici vous pouvez intégrer l'ouverture de modaux spécifiques
      // ou rediriger vers des pages dédiées
      switch(type) {
        case 'privacy':
          this.$router.push('/privacy')
          break
        case 'terms':
          this.$router.push('/terms')
          break
        case 'documentation':
          window.open('/docs', '_blank')
          break
        default:
          console.log(`Ouvrir modal: ${type}`)
          // Vous pouvez émettre un événement pour le parent
          this.$emit('open-modal', type)
      }
    }
  }
}
</script>

<style scoped>
.footer {
  background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
  color: white;
  margin-top: auto;
  position: relative;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.footer-content {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1.5fr;
  gap: 40px;
  padding: 50px 0 30px;
}

.footer-section h4 {
  color: #ecf0f1;
  margin-bottom: 20px;
  font-size: 18px;
  font-weight: 600;
}

.footer-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
}

.footer-logo .logo {
  width: 35px;
  height: 35px;
  border-radius: 8px;
  transition: transform 0.3s ease;
}

.footer-logo:hover .logo {
  transform: scale(1.1);
}

.footer-logo .brand-text {
  font-size: 22px;
  font-weight: bold;
  background: linear-gradient(45deg, #3498db, #9b59b6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.footer-description {
  color: #bdc3c7;
  line-height: 1.6;
  margin-bottom: 25px;
}

.newsletter {
  margin-top: 25px;
}

.newsletter-title {
  color: #ecf0f1;
  margin-bottom: 10px;
  font-weight: 500;
}

.newsletter-form {
  display: flex;
  gap: 8px;
  margin-bottom: 10px;
}

.newsletter-input {
  flex: 1;
  padding: 10px 12px;
  border: 1px solid #34495e;
  border-radius: 6px;
  background: #1a252f;
  color: white;
  font-size: 14px;
}

.newsletter-input:focus {
  outline: none;
  border-color: #3498db;
}

.newsletter-btn {
  padding: 10px 16px;
  background: #3498db;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
  transition: background 0.3s ease;
  min-width: 80px;
}

.newsletter-btn:hover:not(:disabled) {
  background: #2980b9;
}

.newsletter-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.newsletter-message {
  font-size: 12px;
  margin-top: 5px;
}

.newsletter-message.success {
  color: #2ecc71;
}

.newsletter-message:not(.success) {
  color: #e74c3c;
}

.spinner {
  width: 16px;
  height: 16px;
  border: 2px solid transparent;
  border-top: 2px solid white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.footer-links {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.footer-link {
  color: #bdc3c7;
  text-decoration: none;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
}

.footer-link:hover {
  color: #3498db;
  transform: translateX(5px);
}

.link-icon {
  font-size: 14px;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
  color: #bdc3c7;
}

.contact-link {
  color: #bdc3c7;
  text-decoration: none;
  transition: color 0.3s ease;
}

.contact-link:hover {
  color: #3498db;
}

.social-links {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 20px;
}

.social-link {
  color: #bdc3c7;
  text-decoration: none;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
}

.social-link:hover {
  color: #3498db;
  transform: translateX(5px);
}

.social-icon {
  font-size: 14px;
}

.footer-bottom {
  border-top: 1px solid #34495e;
  padding: 25px 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
}

.footer-bottom p {
  color: #bdc3c7;
  margin: 0;
}

.footer-legal {
  display: flex;
  gap: 20px;
}

.legal-link {
  color: #bdc3c7;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.3s ease;
}

.legal-link:hover {
  color: #3498db;
}

.back-to-top {
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 50px;
  height: 50px;
  background: #3498db;
  color: white;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  font-size: 20px;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(52, 152, 219, 0.3);
  z-index: 1000;
}

.back-to-top:hover {
  background: #2980b9;
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(52, 152, 219, 0.4);
}

/* Responsive */
@media (max-width: 1024px) {
  .footer-content {
    grid-template-columns: 1fr 1fr;
    gap: 30px;
  }
}

@media (max-width: 768px) {
  .footer-content {
    grid-template-columns: 1fr;
    gap: 30px;
    text-align: center;
  }

  .footer-logo {
    justify-content: center;
  }

  .footer-description {
    max-width: none;
    margin: 0 auto 25px;
  }

  .footer-bottom {
    flex-direction: column;
    text-align: center;
  }

  .newsletter-form {
    flex-direction: column;
  }

  .footer-link:hover,
  .social-link:hover {
    transform: none;
  }

  .back-to-top {
    bottom: 20px;
    right: 20px;
    width: 45px;
    height: 45px;
    font-size: 18px;
  }
}

@media (max-width: 480px) {
  .container {
    padding: 0 15px;
  }

  .footer-content {
    padding: 40px 0 20px;
  }

  .footer-legal {
    flex-direction: column;
    gap: 10px;
  }
}
</style>