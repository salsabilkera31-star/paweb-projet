<template>
  <div class="redirect-container">
    <div class="redirect-content">
      <div class="loading-animation">
        <div class="loading-spinner"></div>
        <div class="loading-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
      <h2>Redirection en cours</h2>
      <p>Nous vous redirigeons vers votre tableau de bord approprié...</p>
      <div class="role-info">
        <div class="role-badge" :class="userRole">
          <span class="role-icon">{{ roleIcon }}</span>
          {{ roleText }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'
import { computed, onMounted } from 'vue'

export default {
  name: 'RedirectPage',
  setup() {
    const authStore = useAuthStore()
    const router = useRouter()

    const userRole = computed(() => authStore.user?.role || 'unknown')
    
    const roleIcon = computed(() => {
      switch (authStore.user?.role) {
        case 'student': return '🎓'
        case 'teacher': return '👨‍🏫'
        default: return '👤'
      }
    })
    
    const roleText = computed(() => {
      switch (authStore.user?.role) {
        case 'student': return 'Étudiant'
        case 'teacher': return 'Professeur'
        default: return 'Utilisateur'
      }
    })

    onMounted(() => {
      // Rediriger en fonction du rôle de l'utilisateur
      setTimeout(() => {
        if (authStore.isStudent) {
          router.push('/dashboard/student')
        } else if (authStore.isTeacher) {
          router.push('/dashboard/teacher')
        } else {
          // Si aucun rôle spécifique, rediriger vers le profil pour compléter
          router.push('/profile')
        }
      }, 2000)
    })

    return {
      userRole,
      roleIcon,
      roleText
    }
  }
}
</script>

<style scoped>
.redirect-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 70vh;
  padding: 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.redirect-content {
  text-align: center;
  background: white;
  padding: 3rem;
  border-radius: 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  max-width: 500px;
  width: 100%;
}

.loading-animation {
  margin-bottom: 2rem;
}

.loading-spinner {
  width: 60px;
  height: 60px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #667eea;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 1rem;
}

.loading-dots {
  display: flex;
  justify-content: center;
  gap: 4px;
}

.loading-dots span {
  width: 8px;
  height: 8px;
  background: #667eea;
  border-radius: 50%;
  animation: bounce 1.4s infinite ease-in-out;
}

.loading-dots span:nth-child(1) { 
  animation-delay: -0.32s; 
}
.loading-dots span:nth-child(2) { 
  animation-delay: -0.16s; 
}

@keyframes spin {
  0% { 
    transform: rotate(0deg); 
  }
  100% { 
    transform: rotate(360deg); 
  }
}

@keyframes bounce {
  0%, 80%, 100% {
    transform: scale(0);
    opacity: 0.5;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
}

h2 {
  color: #2c3e50;
  margin-bottom: 1rem;
  font-size: 1.8rem;
  font-weight: 600;
}

p {
  color: #7f8c8d;
  margin-bottom: 2rem;
  line-height: 1.6;
  font-size: 1.1rem;
}

.role-info {
  margin-top: 2rem;
}

.role-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.8rem 1.5rem;
  border-radius: 25px;
  font-weight: 600;
  font-size: 1.1rem;
  background: #f8f9fa;
  border: 2px solid #e9ecef;
  transition: all 0.3s ease;
}

.role-badge.student {
  background: rgba(52, 152, 219, 0.1);
  border-color: #3498db;
  color: #2980b9;
}

.role-badge.teacher {
  background: rgba(231, 76, 60, 0.1);
  border-color: #e74c3c;
  color: #c0392b;
}

.role-badge.unknown {
  background: rgba(149, 165, 166, 0.1);
  border-color: #95a5a6;
  color: #7f8c8d;
}

.role-icon {
  font-size: 1.3rem;
}

/* Animation d'entrée */
.redirect-content {
  animation: fadeInUp 0.6s ease-out;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive */
@media (max-width: 768px) {
  .redirect-container {
    padding: 1rem;
  }
  
  .redirect-content {
    padding: 2rem 1.5rem;
  }
  
  h2 {
    font-size: 1.5rem;
  }
  
  .loading-spinner {
    width: 50px;
    height: 50px;
  }
  
  .role-badge {
    padding: 0.6rem 1.2rem;
    font-size: 1rem;
  }
}

@media (max-width: 480px) {
  .redirect-content {
    padding: 1.5rem 1rem;
  }
  
  h2 {
    font-size: 1.3rem;
  }
  
  p {
    font-size: 1rem;
  }
}
</style>