<template>
  <div class="not-found">
    <div class="not-found-content">
      <div class="error-animation">
        <div class="error-icon">🔍</div>
        <div class="error-number">404</div>
      </div>
      <h1>Page non trouvée</h1>
      <p>Désolé, la page que vous recherchez n'existe pas ou a été déplacée.</p>
      
      <div class="suggestions">
        <h3>Que souhaitez-vous faire ?</h3>
        <div class="action-buttons">
          <router-link to="/" class="btn btn-primary">
            🏠 Retour à l'accueil
          </router-link>
          <button @click="$router.go(-1)" class="btn btn-secondary">
            ↩️ Retour en arrière
          </button>
          <router-link to="/courses" class="btn btn-outline">
            📚 Explorer les cours
          </router-link>
        </div>
      </div>

      <div class="quick-links">
        <h4>Liens rapides</h4>
        <div class="links-grid">
          <router-link to="/profile" class="quick-link">
            <span class="link-icon">👤</span>
            <span>Mon Profil</span>
          </router-link>
          <router-link to="/projects" class="quick-link">
            <span class="link-icon">💼</span>
            <span>Projets</span>
          </router-link>
          <router-link to="/courses" class="quick-link">
            <span class="link-icon">📚</span>
            <span>Cours</span>
          </router-link>
          <router-link to="/contact" class="quick-link">
            <span class="link-icon">📞</span>
            <span>Contact</span>
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<style scoped>
.not-found {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
  padding: 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.not-found-content {
  text-align: center;
  background: white;
  padding: 3rem;
  border-radius: 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  max-width: 600px;
  width: 100%;
}

.error-animation {
  margin-bottom: 2rem;
}

.error-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
  animation: bounce 2s infinite;
}

.error-number {
  font-size: 6rem;
  font-weight: 700;
  color: #667eea;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-10px);
  }
  60% {
    transform: translateY(-5px);
  }
}

h1 {
  color: #2c3e50;
  margin-bottom: 1rem;
  font-size: 2rem;
  font-weight: 600;
}

p {
  color: #7f8c8d;
  margin-bottom: 2rem;
  line-height: 1.6;
  font-size: 1.1rem;
}

.suggestions {
  margin-bottom: 2rem;
  padding: 1.5rem;
  background: #f8f9fa;
  border-radius: 15px;
}

.suggestions h3 {
  color: #2c3e50;
  margin-bottom: 1rem;
  font-size: 1.2rem;
}

.action-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.btn {
  padding: 0.8rem 1.5rem;
  border: none;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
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

.btn-secondary {
  background: #6c757d;
  color: white;
}

.btn-secondary:hover {
  background: #5a6268;
  transform: translateY(-2px);
}

.btn-outline {
  background: transparent;
  color: #667eea;
  border: 2px solid #667eea;
}

.btn-outline:hover {
  background: #667eea;
  color: white;
  transform: translateY(-2px);
}

.quick-links {
  border-top: 1px solid #e9ecef;
  padding-top: 2rem;
}

.quick-links h4 {
  color: #2c3e50;
  margin-bottom: 1rem;
  font-size: 1.1rem;
}

.links-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 1rem;
}

.quick-link {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 10px;
  text-decoration: none;
  color: #495057;
  transition: all 0.3s ease;
  border: 1px solid transparent;
}

.quick-link:hover {
  background: white;
  border-color: #667eea;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  color: #667eea;
}

.link-icon {
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
}

.quick-link span:last-child {
  font-size: 0.9rem;
  font-weight: 500;
}

@media (max-width: 768px) {
  .not-found {
    padding: 1rem;
  }
  
  .not-found-content {
    padding: 2rem 1.5rem;
  }
  
  .error-number {
    font-size: 4rem;
  }
  
  h1 {
    font-size: 1.5rem;
  }
  
  .action-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .btn {
    width: 200px;
    justify-content: center;
  }
  
  .links-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>