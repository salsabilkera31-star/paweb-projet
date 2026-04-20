<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-section">
          <div class="footer-logo">
            <img src="/logo.png" alt="Logo" class="logo">
            <span class="brand-text">PAWEB</span>
          </div>
          <p class="footer-description">
            Plateforme d'apprentissage et de projets web modernes.
          </p>
        </div>

        <div class="footer-section">
          <h4>Liens rapides</h4>
          <div class="footer-links">
            <router-link to="/" class="footer-link">Accueil</router-link>
           
            <router-link to="/courses" class="footer-link">Cours</router-link>
            <router-link to="/about" class="footer-link">À propos</router-link>
          </div>
        </div>

        <div class="footer-section">
          <h4>Contact</h4>
          <div class="footer-contact">
            <p>📧 contact@paweb.com</p>
            <p>📞 +33 1 23 45 67 89</p>
            <p>📍 Paris, France</p>
          </div>
        </div>

        <div class="footer-section">
          <h4>Suivez-nous</h4>
          <div class="social-links">
            <a href="#" class="social-link">GitHub</a>
            <a href="#" class="social-link">Twitter</a>
            <a href="#" class="social-link">LinkedIn</a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; 2024 PAWEB Projet. Tous droits réservés.</p>
        <div class="footer-legal">
          <a href="#" class="legal-link">Confidentialité</a>
          <a href="#" class="legal-link">Conditions</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'AppFooter'
}
</script>

<style scoped>
.footer {
  background: #2c3e50;
  color: white;
  margin-top: auto;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.footer-content {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 40px;
  padding: 50px 0 30px;
}

.footer-section h4 {
  color: #ecf0f1;
  margin-bottom: 20px;
  font-size: 18px;
}

.footer-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
}

.footer-logo .logo {
  width: 30px;
  height: 30px;
  border-radius: 6px;
}

.footer-logo .brand-text {
  font-size: 20px;
  font-weight: bold;
  color: #3498db;
}

.footer-description {
  color: #bdc3c7;
  line-height: 1.6;
  max-width: 250px;
}

.footer-links {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.footer-link {
  color: #bdc3c7;
  text-decoration: none;
  transition: color 0.3s ease;
}

.footer-link:hover {
  color: #3498db;
}

.footer-contact p {
  color: #bdc3c7;
  margin-bottom: 8px;
}

.social-links {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.social-link {
  color: #bdc3c7;
  text-decoration: none;
  transition: color 0.3s ease;
}

.social-link:hover {
  color: #3498db;
}

.footer-bottom {
  border-top: 1px solid #34495e;
  padding: 20px 0;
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

/* Responsive */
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
    margin: 0 auto;
  }

  .footer-bottom {
    flex-direction: column;
    text-align: center;
  }
}
</style>