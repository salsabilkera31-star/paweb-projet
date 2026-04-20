<template>
  <div class="profile">
    <h1 class="profile-title">👤 Mon Profil</h1>
    <div class="profile-card" v-if="authStore.user">
      <div class="profile-header">
        <div class="user-avatar">
          {{ getInitials(authStore.user.name) }}
        </div>
        <h2 class="user-name">{{ authStore.user.name }}</h2>
      </div>
      
      <div class="profile-info">
        <div class="info-item">
          <span class="info-icon">📧</span>
          <div class="info-content">
            <label>Email</label>
            <p>{{ authStore.user.email }}</p>
          </div>
        </div>
        
        <div class="info-item">
          <span class="info-icon">🆔</span>
          <div class="info-content">
            <label>ID Utilisateur</label>
            <p>{{ authStore.user.id }}</p>
          </div>
        </div>
        
        <div class="info-item">
          <span class="info-icon">📅</span>
          <div class="info-content">
            <label>Membre depuis</label>
            <p>{{ formatDate(authStore.user.createdAt) }}</p>
          </div>
        </div>
      </div>
      
      <button @click="handleLogout" class="logout-btn">
        🚪 Se déconnecter
      </button>
    </div>
    
    <div v-else class="not-connected">
      <p>🔒 Vous n'êtes pas connecté</p>
      <router-link to="/" class="login-link">
        Se connecter
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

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

const handleLogout = () => {
  authStore.logout()
  router.push('/')
}
</script>

<style scoped>
.profile {
  max-width: 500px;
  margin: 0 auto;
  padding: 2rem;
}

.profile-title {
  text-align: center;
  color: #2c3e50;
  font-size: 2.5rem;
  margin-bottom: 2rem;
  font-weight: 700;
}

.profile-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 2.5rem;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  color: white;
  position: relative;
  overflow: hidden;
}

.profile-card::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 70%);
  animation: float 6s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-10px) rotate(180deg); }
}

.profile-header {
  text-align: center;
  margin-bottom: 2.5rem;
}

.user-avatar {
  width: 80px;
  height: 80px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
  font-weight: bold;
  margin: 0 auto 1rem;
  backdrop-filter: blur(10px);
  border: 2px solid rgba(255, 255, 255, 0.3);
}

.user-name {
  font-size: 1.8rem;
  margin: 0;
  font-weight: 600;
}

.profile-info {
  margin-bottom: 2rem;
}

.info-item {
  display: flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.1);
  padding: 1rem 1.5rem;
  border-radius: 12px;
  margin-bottom: 1rem;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: transform 0.3s ease, background 0.3s ease;
}

.info-item:hover {
  transform: translateX(5px);
  background: rgba(255, 255, 255, 0.15);
}

.info-item:last-child {
  margin-bottom: 0;
}

.info-icon {
  font-size: 1.5rem;
  margin-right: 1rem;
  min-width: 30px;
}

.info-content {
  flex: 1;
}

.info-content label {
  display: block;
  font-size: 0.8rem;
  opacity: 0.8;
  margin-bottom: 0.3rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.info-content p {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
}

.logout-btn {
  width: 100%;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
}

.logout-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  border-color: rgba(255, 255, 255, 0.5);
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
}

.not-connected {
  text-align: center;
  padding: 3rem;
  background: white;
  border-radius: 15px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
}

.not-connected p {
  font-size: 1.2rem;
  color: #7f8c8d;
  margin-bottom: 1.5rem;
}

.login-link {
  display: inline-block;
  padding: 0.8rem 2rem;
  background: linear-gradient(135deg, #3498db, #2980b9);
  color: white;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 600;
  transition: transform 0.3s ease;
}

.login-link:hover {
  transform: translateY(-2px);
}

/* Responsive */
@media (max-width: 600px) {
  .profile {
    padding: 1rem;
  }
  
  .profile-card {
    padding: 1.5rem;
  }
  
  .profile-title {
    font-size: 2rem;
  }
  
  .user-name {
    font-size: 1.5rem;
  }
  
  .info-item {
    padding: 0.8rem 1rem;
  }
}
</style>