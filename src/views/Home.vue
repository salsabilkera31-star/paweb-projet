<template>
  <div class="home">
    
    <!-- 🌟 HERO SECTION AMÉLIORÉE -->
    <section class="hero">
      <div class="hero-background">
        <div class="floating-elements">
          <div class="floating-element el-1">🚀</div>
          <div class="floating-element el-2">💡</div>
          <div class="floating-element el-3">🎯</div>
          <div class="floating-element el-4">⭐</div>
        </div>
      </div>
      
      <div class="container">
        <div class="hero-content">
          <div class="hero-text">
            <h1 class="hero-title">
              <span class="title-main">Transformez Votre</span>
              <span class="title-gradient">Apprentissage</span>
            </h1>
            <p class="hero-subtitle">
              Plateforme interactive d'apprentissage moderne avec cours multimédias, 
              projets pratiques et communauté active. Démarrez votre voyage dès aujourd'hui !
            </p>
            
            <div class="hero-stats">
              <div class="stat">
                <div class="stat-number">500+</div>
                <div class="stat-label">Cours</div>
              </div>
              <div class="stat">
                <div class="stat-number">10K+</div>
                <div class="stat-label">Étudiants</div>
              </div>
              <div class="stat">
                <div class="stat-number">98%</div>
                <div class="stat-label">Satisfaction</div>
              </div>
            </div>

            <div class="hero-actions">
              <button class="btn btn-primary" @click="exploreCourses">
                <span class="btn-icon">🎯</span>
                Explorer les Cours
              </button>
              <button class="btn btn-secondary" @click="scrollToFeatures">
                <span class="btn-icon">🌟</span>
                Découvrir Plus
              </button>
            </div>
          </div>
          
          <div class="hero-visual">
            <div class="visual-container">
              <div class="floating-card card-1">
                <div class="card-icon">📚</div>
                <p>Cours Variés</p>
              </div>
              <div class="floating-card card-2">
                <div class="card-icon">👨‍🏫</div>
                <p>Experts</p>
              </div>
              <div class="floating-card card-3">
                <div class="card-icon">💻</div>
                <p>Pratique</p>
              </div>
              <div class="main-visual">
                <div class="learning-animation">
                  <div class="book">📖</div>
                  <div class="sparkles">
                    <span>✨</span>
                    <span>✨</span>
                    <span>✨</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="scroll-indicator">
        <div class="scroll-arrow"></div>
      </div>
    </section>

    <!-- ✨ SECTION CARACTÉRISTIQUES -->
    <section class="features" ref="featuresSection">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Pourquoi Choisir EduVue ?</h2>
          <p class="section-subtitle">Une expérience d'apprentissage unique conçue pour votre réussite</p>
        </div>
        
        <div class="features-grid">
          <div class="feature-card" v-for="feature in features" :key="feature.id">
            <div class="feature-icon-wrapper">
              <div class="feature-icon">{{ feature.icon }}</div>
            </div>
            <h3>{{ feature.title }}</h3>
            <p>{{ feature.description }}</p>
            <div class="feature-highlight"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- 🚀 SECTION APPEL À L'ACTION -->
    <section class="cta-section">
      <div class="container">
        <div class="cta-content">
          <h2>Prêt à Commencer Votre Voyage ?</h2>
          <p>Rejoignez des milliers d'étudiants qui ont déjà transformé leur carrière</p>
          
          <div class="cta-buttons">
            <button class="btn btn-cta-primary" @click="startLearning">
              <span class="btn-icon">🚀</span>
              Commencer Maintenant
            </button>
            <button class="btn btn-cta-secondary" @click="scrollToHero">
              <span class="btn-icon">📖</span>
              Voir les Démonstrations
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- 📱 SECTION STATISTIQUES -->
    <section class="stats-section">
      <div class="container">
        <div class="stats-grid">
          <div class="stat-item" v-for="stat in stats" :key="stat.id">
            <div class="stat-icon">{{ stat.icon }}</div>
            <div class="stat-content">
              <div class="stat-number" :data-target="stat.number">{{ animatedStats[stat.id] || 0 }}</div>
              <div class="stat-label">{{ stat.label }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

export default {
  name: 'Home',
  setup() {
    const router = useRouter()
    const featuresSection = ref(null)
    const animatedStats = ref({})

    const features = [
      {
        id: 1,
        icon: '🎓',
        title: 'Apprentissage Personnalisé',
        description: 'Des parcours adaptés à votre niveau et vos objectifs avec suivi personnalisé'
      },
      {
        id: 2, 
        icon: '💻',
        title: 'Pratique Intensive',
        description: 'Projets réels et exercices pratiques pour une maîtrise complète'
      },
      {
        id: 3,
        icon: '👥',
        title: 'Communauté Active', 
        description: 'Échangez avec des mentors et autres apprenants passionnés'
      },
      {
        id: 4,
        icon: '📊',
        title: 'Progression Visuelle',
        description: 'Suivez vos progrès avec des tableaux de bord détaillés'
      },
      {
        id: 5,
        icon: '⚡',
        title: 'Accès Immédiat',
        description: 'Commencez instantanément sans configuration complexe'
      },
      {
        id: 6,
        icon: '🔄',
        title: 'Contenu Mis à Jour',
        description: 'Des ressources toujours actualisées avec les dernières technologies'
      }
    ]

    const stats = [
      { id: 1, number: '500', label: 'Cours Disponibles', icon: '📚' },
      { id: 2, number: '10000', label: 'Étudiants Actifs', icon: '👥' },
      { id: 3, number: '50', label: 'Experts Formateurs', icon: '👨‍🏫' },
      { id: 4, number: '98', label: 'Taux de Satisfaction', icon: '⭐' }
    ]

    const exploreCourses = () => {
      router.push('/courses')
    }

    const startLearning = () => {
      router.push('/register')
    }

    const scrollToFeatures = () => {
      featuresSection.value?.scrollIntoView({ behavior: 'smooth' })
    }

    const scrollToHero = () => {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    const animateStats = () => {
      stats.forEach(stat => {
        let start = 0
        const end = parseInt(stat.number.replace('+', ''))
        const duration = 2000
        const increment = end / (duration / 16)
        
        const timer = setInterval(() => {
          start += increment
          if (start >= end) {
            animatedStats.value[stat.id] = stat.number
            clearInterval(timer)
          } else {
            animatedStats.value[stat.id] = Math.floor(start)
          }
        }, 16)
      })
    }

    onMounted(() => {
      animateStats()
    })

    return {
      features,
      stats,
      animatedStats,
      featuresSection,
      exploreCourses,
      startLearning,
      scrollToFeatures,
      scrollToHero
    }
  }
}
</script>

<style scoped>
.home {
  overflow-x: hidden;
}

/* 🌟 HERO SECTION */
.hero {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 6rem 0 4rem;
  position: relative;
  overflow: hidden;
  min-height: 100vh;
  display: flex;
  align-items: center;
}

.hero-background {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
}

.floating-elements {
  position: relative;
  width: 100%;
  height: 100%;
}

.floating-element {
  position: absolute;
  font-size: 2rem;
  opacity: 0.1;
  animation: float 6s ease-in-out infinite;
}

.el-1 { top: 20%; left: 10%; animation-delay: 0s; }
.el-2 { top: 60%; right: 15%; animation-delay: 2s; }
.el-3 { bottom: 20%; left: 20%; animation-delay: 4s; }
.el-4 { top: 30%; right: 25%; animation-delay: 1s; }

@keyframes float {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(180deg); }
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.hero-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}

.hero-title {
  font-size: 4rem;
  font-weight: 800;
  line-height: 1.1;
  margin-bottom: 1.5rem;
}

.title-main {
  display: block;
  color: white;
}

.title-gradient {
  background: linear-gradient(45deg, #ffd89b, #19547b);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-subtitle {
  font-size: 1.3rem;
  opacity: 0.9;
  line-height: 1.6;
  margin-bottom: 2.5rem;
  max-width: 500px;
}

.hero-stats {
  display: flex;
  gap: 2rem;
  margin-bottom: 3rem;
}

.stat {
  text-align: center;
}

.stat-number {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.stat-label {
  font-size: 0.9rem;
  opacity: 0.8;
}

.hero-actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 2rem;
  border: none;
  border-radius: 50px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  text-decoration: none;
  font-size: 1rem;
}

.btn-primary {
  background: linear-gradient(135deg, #ff6b6b, #ee5a24);
  color: white;
}

.btn-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(255, 107, 107, 0.3);
}

.btn-secondary {
  background: rgba(255, 255, 255, 0.1);
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(10px);
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-3px);
}

.btn-icon {
  font-size: 1.2rem;
}

/* Hero Visual */
.hero-visual {
  position: relative;
}

.visual-container {
  position: relative;
  height: 400px;
}

.floating-card {
  position: absolute;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 15px;
  padding: 1rem;
  text-align: center;
  animation: float-card 4s ease-in-out infinite;
}

.card-1 {
  top: 10%;
  left: 0;
  animation-delay: 0s;
}

.card-2 {
  top: 50%;
  right: 0;
  animation-delay: 1.5s;
}

.card-3 {
  bottom: 10%;
  left: 20%;
  animation-delay: 3s;
}

@keyframes float-card {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

.floating-card .card-icon {
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.floating-card p {
  margin: 0;
  font-size: 0.9rem;
  font-weight: 500;
}

.main-visual {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.learning-animation {
  position: relative;
}

.book {
  font-size: 6rem;
  animation: bounce 2s ease-in-out infinite;
}

.sparkles {
  position: absolute;
  top: -20px;
  left: 50%;
  transform: translateX(-50%);
}

.sparkles span {
  position: absolute;
  font-size: 1.5rem;
  animation: sparkle 2s ease-in-out infinite;
}

.sparkles span:nth-child(1) { left: -30px; animation-delay: 0s; }
.sparkles span:nth-child(2) { left: 0px; animation-delay: 0.5s; }
.sparkles span:nth-child(3) { left: 30px; animation-delay: 1s; }

@keyframes bounce {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

@keyframes sparkle {
  0%, 100% { opacity: 0; transform: scale(0); }
  50% { opacity: 1; transform: scale(1); }
}

.scroll-indicator {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
}

.scroll-arrow {
  width: 30px;
  height: 50px;
  border: 2px solid rgba(255, 255, 255, 0.5);
  border-radius: 15px;
  position: relative;
}

.scroll-arrow::after {
  content: '';
  position: absolute;
  top: 8px;
  left: 50%;
  transform: translateX(-50%);
  width: 4px;
  height: 8px;
  background: white;
  border-radius: 2px;
  animation: scroll 2s infinite;
}

@keyframes scroll {
  0% { transform: translateX(-50%) translateY(0); opacity: 0; }
  50% { transform: translateX(-50%) translateY(10px); opacity: 1; }
  100% { transform: translateX(-50%) translateY(20px); opacity: 0; }
}

/* ✨ FEATURES SECTION */
.features {
  padding: 6rem 0;
  background: #f8fafc;
}

.section-header {
  text-align: center;
  margin-bottom: 4rem;
}

.section-title {
  font-size: 3rem;
  color: #2c3e50;
  margin-bottom: 1rem;
  font-weight: 700;
}

.section-subtitle {
  font-size: 1.2rem;
  color: #7f8c8d;
  max-width: 600px;
  margin: 0 auto;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
}

.feature-card {
  background: white;
  padding: 2.5rem;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  text-align: center;
  position: relative;
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

.feature-icon-wrapper {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
}

.feature-icon {
  font-size: 2.5rem;
}

.feature-card h3 {
  font-size: 1.5rem;
  color: #2c3e50;
  margin-bottom: 1rem;
  font-weight: 600;
}

.feature-card p {
  color: #7f8c8d;
  line-height: 1.6;
  margin: 0;
}

.feature-highlight {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
  transition: left 0.5s ease;
}

.feature-card:hover .feature-highlight {
  left: 100%;
}

/* 🚀 CTA SECTION */
.cta-section {
  background: linear-gradient(135deg, #2c3e50 0%, #3498db 100%);
  color: white;
  padding: 6rem 0;
  text-align: center;
}

.cta-content h2 {
  font-size: 3rem;
  margin-bottom: 1rem;
  font-weight: 700;
}

.cta-content p {
  font-size: 1.3rem;
  opacity: 0.9;
  margin-bottom: 3rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.cta-buttons {
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  flex-wrap: wrap;
}

.btn-cta-primary {
  background: linear-gradient(135deg, #ffd89b, #19547b);
  color: white;
  padding: 1.2rem 2.5rem;
  font-size: 1.1rem;
}

.btn-cta-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 15px 30px rgba(255, 216, 155, 0.4);
}

.btn-cta-secondary {
  background: rgba(255, 255, 255, 0.1);
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.3);
  padding: 1.2rem 2.5rem;
  font-size: 1.1rem;
}

.btn-cta-secondary:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-3px);
}

/* 📊 STATS SECTION */
.stats-section {
  padding: 4rem 0;
  background: white;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.stat-item {
  text-align: center;
  padding: 2rem;
}

.stat-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.stat-content .stat-number {
  font-size: 3rem;
  font-weight: 700;
  color: #667eea;
  margin-bottom: 0.5rem;
}

.stat-label {
  color: #7f8c8d;
  font-size: 1.1rem;
  font-weight: 500;
}

/* 📱 RESPONSIVE */
@media (max-width: 968px) {
  .hero-content {
    grid-template-columns: 1fr;
    gap: 3rem;
    text-align: center;
  }
  
  .hero-title {
    font-size: 3rem;
  }
  
  .section-title {
    font-size: 2.5rem;
  }
  
  .visual-container {
    height: 300px;
  }
}

@media (max-width: 768px) {
  .hero {
    padding: 4rem 0 3rem;
  }
  
  .hero-title {
    font-size: 2.5rem;
  }
  
  .hero-stats {
    flex-direction: column;
    gap: 1rem;
  }
  
  .hero-actions {
    flex-direction: column;
    align-items: center;
  }
  
  .btn {
    width: 200px;
    justify-content: center;
  }
  
  .features-grid {
    grid-template-columns: 1fr;
  }
  
  .cta-content h2 {
    font-size: 2.5rem;
  }
  
  .cta-buttons {
    flex-direction: column;
    align-items: center;
  }
}

@media (max-width: 480px) {
  .container {
    padding: 0 1rem;
  }
  
  .hero-title {
    font-size: 2rem;
  }
  
  .section-title {
    font-size: 2rem;
  }
  
  .feature-card {
    padding: 2rem 1.5rem;
  }
  
  .stats-grid {
    grid-template-columns: 1fr;
  }
}
</style>