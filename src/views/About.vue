<template>
  <div class="about-page">
    <!-- Hero Section -->
    <section class="about-hero">
      <div class="hero-background">
        <div class="floating-shapes">
          <div class="shape shape-1"></div>
          <div class="shape shape-2"></div>
          <div class="shape shape-3"></div>
          <div class="shape shape-4"></div>
        </div>
      </div>
      <div class="container">
        <div class="hero-content">
          <h1 class="hero-title">
            <span class="title-gradient">À propos de nous</span>
          </h1>
          <p class="hero-subtitle">
            Découvrez l'histoire, la mission et la vision qui animent notre plateforme d'apprentissage
          </p>
          <div class="hero-actions">
            <button class="btn-primary" @click="scrollToMission">
              Découvrir notre mission
            </button>
            <button class="btn-secondary" @click="scrollToTeam">
              Rencontrer l'équipe
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Mission Section -->
    <section ref="missionSection" class="mission-section">
      <div class="container">
        <div class="section-header">
          <div class="section-icon">🎯</div>
          <h2>Notre Mission</h2>
          <p>Ce qui nous motive chaque jour</p>
        </div>
        <div class="mission-content">
          <div class="mission-card">
            <div class="card-icon">🚀</div>
            <h3>Innovation Pédagogique</h3>
            <p>
              EduVue révolutionne l'apprentissage des technologies web modernes en proposant 
              des cours interactifs et pratiques, avec une spécialisation en Vue.js et son écosystème.
            </p>
            <ul class="feature-list">
              <li>✓ Contenu mis à jour régulièrement</li>
              <li>✓ Projets pratiques et concrets</li>
              <li>✓ Communauté active et solidaire</li>
            </ul>
          </div>
          <div class="mission-card">
            <div class="card-icon">🌍</div>
            <h3>Accessibilité Globale</h3>
            <p>
              Nous croyons que l'éducation de qualité devrait être accessible à tous, 
              indépendamment de la localisation géographique ou des ressources financières.
            </p>
            <ul class="feature-list">
              <li>✓ Cours disponibles 24h/24</li>
              <li>✓ Prix abordables</li>
              <li>✓ Support multilingue</li>
            </ul>
          </div>
          <div class="mission-card">
            <div class="card-icon">💼</div>
            <h3>Insertion Professionnelle</h3>
            <p>
              Notre objectif ultime est de préparer nos étudiants à des carrières réussies 
              dans le développement web, avec des compétences recherchées sur le marché.
            </p>
            <ul class="feature-list">
              <li>✓ Préparation aux entretiens</li>
              <li>✓ Portfolio de projets</li>
              <li>✓ Certifications reconnues</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="stats-section">
      <div class="container">
        <div class="stats-grid">
          <div v-for="stat in stats" :key="stat.id" class="stat-card">
            <div class="stat-content">
              <div class="stat-icon">{{ stat.icon }}</div>
              <div class="stat-number" :data-target="stat.number">
                {{ animatedStats[stat.id] || 0 }}
              </div>
              <div class="stat-label">{{ stat.label }}</div>
            </div>
            <div class="stat-progress">
              <div class="progress-bar" :style="{ width: stat.percentage + '%' }"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Vision Section -->
    <section class="vision-section">
      <div class="container">
        <div class="vision-content">
          <div class="vision-text">
            <div class="section-header">
              <div class="section-icon">🔮</div>
              <h2>Notre Vision</h2>
              <p>L'avenir que nous construisons ensemble</p>
            </div>
            <div class="vision-points">
              <div class="vision-point">
                <div class="point-icon">🌟</div>
                <div class="point-content">
                  <h4>Révolutionner l'Éducation</h4>
                  <p>Transformer la façon dont les développeurs apprennent et se perfectionnent tout au long de leur carrière.</p>
                </div>
              </div>
              <div class="vision-point">
                <div class="point-icon">🤝</div>
                <div class="point-content">
                  <h4>Communauté Mondiale</h4>
                  <p>Créer la plus grande communauté francophone de développeurs Vue.js à travers le monde.</p>
                </div>
              </div>
              <div class="vision-point">
                <div class="point-icon">💡</div>
                <div class="point-content">
                  <h4>Innovation Continue</h4>
                  <p>Rester à la pointe des technologies émergentes et adapter nos contenus en conséquence.</p>
                </div>
              </div>
            </div>
          </div>
          <div class="vision-visual">
            <div class="visual-container">
              <div class="globe-animation">
                <div class="globe"></div>
                <div class="orbit orbit-1"></div>
                <div class="orbit orbit-2"></div>
                <div class="orbit orbit-3"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Section -->
    <section ref="teamSection" class="team-section">
      <div class="container">
        <div class="section-header">
          <div class="section-icon">👥</div>
          <h2>Notre Équipe</h2>
          <p>Les passionnés qui font vivre EduVue</p>
        </div>
        <div class="team-grid">
          <div v-for="member in team" :key="member.id" class="team-card">
            <div class="member-avatar">
              <img :src="member.avatar" :alt="member.name" />
              <div class="avatar-overlay">
                <div class="social-links">
                  <a v-for="social in member.social" :key="social.name" :href="social.url" class="social-link">
                    {{ social.icon }}
                  </a>
                </div>
              </div>
            </div>
            <div class="member-info">
              <h3>{{ member.name }}</h3>
              <p class="member-role">{{ member.role }}</p>
              <p class="member-bio">{{ member.bio }}</p>
            </div>
            <div class="member-skills">
              <span v-for="skill in member.skills" :key="skill" class="skill-tag">
                {{ skill }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Values Section -->
    <section class="values-section">
      <div class="container">
        <div class="section-header">
          <div class="section-icon">❤️</div>
          <h2>Nos Valeurs</h2>
          <p>Les principes qui guident nos actions</p>
        </div>
        <div class="values-grid">
          <div v-for="value in values" :key="value.id" class="value-card">
            <div class="value-icon">{{ value.icon }}</div>
            <h3>{{ value.title }}</h3>
            <p>{{ value.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="container">
        <div class="cta-content">
          <h2>Prêt à commencer votre voyage ?</h2>
          <p>Rejoignez des milliers d'étudiants qui ont déjà transformé leur carrière avec EduVue</p>
          <div class="cta-buttons">
            <router-link to="/register" class="btn-primary btn-large">
              🚀 Commencer maintenant
            </router-link>
            <router-link to="/courses" class="btn-secondary btn-large">
              📚 Découvrir les cours
            </router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, reactive } from 'vue'

const missionSection = ref(null)
const teamSection = ref(null)
const animatedStats = ref({})

const stats = ref([
  { id: 1, number: '10000', label: 'Étudiants actifs', icon: '👨‍🎓', percentage: 95 },
  { id: 2, number: '50', label: 'Cours disponibles', icon: '📚', percentage: 85 },
  { id: 3, number: '25', label: 'Experts instructeurs', icon: '👨‍🏫', percentage: 90 },
  { id: 4, number: '95', label: 'Taux de satisfaction', icon: '⭐', percentage: 95 }
])

const team = ref([
  {
    id: 1,
    name: 'Sarah Chen',
    role: 'Fondatrice & Lead Developer',
    bio: '15 ans d\'expérience en développement web, passionnée par l\'éducation technologique.',
    avatar: '/api/placeholder/150/150',
    skills: ['Vue.js', 'Node.js', 'Architecture'],
    social: [
      { name: 'twitter', icon: '🐦', url: '#' },
      { name: 'github', icon: '💻', url: '#' },
      { name: 'linkedin', icon: '💼', url: '#' }
    ]
  },
  {
    id: 2,
    name: 'Marcus Johnson',
    role: 'Head of Education',
    bio: 'Ancien professeur d\'université spécialisé dans les pédagogies innovantes.',
    avatar: '/api/placeholder/150/150',
    skills: ['Pédagogie', 'Vue 3', 'TypeScript'],
    social: [
      { name: 'twitter', icon: '🐦', url: '#' },
      { name: 'github', icon: '💻', url: '#' },
      { name: 'linkedin', icon: '💼', url: '#' }
    ]
  },
  {
    id: 3,
    name: 'Elena Rodriguez',
    role: 'Community Manager',
    bio: 'Dévouée à créer une communauté inclusive et solidaire pour tous les apprenants.',
    avatar: '/api/placeholder/150/150',
    skills: ['Communication', 'Animation', 'Réseaux'],
    social: [
      { name: 'twitter', icon: '🐦', url: '#' },
      { name: 'github', icon: '💻', url: '#' },
      { name: 'linkedin', icon: '💼', url: '#' }
    ]
  }
])

const values = ref([
  {
    id: 1,
    title: 'Excellence',
    description: 'Nous visons l\'excellence dans chaque cours, chaque ligne de code, chaque interaction.',
    icon: '⭐'
  },
  {
    id: 2,
    title: 'Innovation',
    description: 'Nous repoussons constamment les limites de l\'apprentissage en ligne.',
    icon: '💡'
  },
  {
    id: 3,
    title: 'Communauté',
    description: 'Nous croyons en la force de l\'apprentissage collaboratif et du partage.',
    icon: '🤝'
  },
  {
    id: 4,
    title: 'Accessibilité',
    description: 'L\'éducation de qualité doit être accessible à tous, sans barrières.',
    icon: '🌍'
  }
])

const scrollToMission = () => {
  missionSection.value?.scrollIntoView({ behavior: 'smooth' })
}

const scrollToTeam = () => {
  teamSection.value?.scrollIntoView({ behavior: 'smooth' })
}

const animateStats = () => {
  stats.value.forEach(stat => {
    let start = 0
    const end = parseInt(stat.number)
    const duration = 2000
    const increment = end / (duration / 16)
    
    const timer = setInterval(() => {
      start += increment
      if (start >= end) {
        animatedStats.value[stat.id] = end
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
</script>

<style scoped>
.about-page {
  min-height: 100vh;
}

/* Hero Section */
.about-hero {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 6rem 0;
  position: relative;
  overflow: hidden;
}

.hero-background {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
}

.floating-shapes {
  position: relative;
  width: 100%;
  height: 100%;
}

.shape {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  animation: float 6s ease-in-out infinite;
}

.shape-1 {
  width: 100px;
  height: 100px;
  top: 20%;
  left: 10%;
  animation-delay: 0s;
}

.shape-2 {
  width: 150px;
  height: 150px;
  top: 60%;
  right: 15%;
  animation-delay: 2s;
}

.shape-3 {
  width: 80px;
  height: 80px;
  bottom: 20%;
  left: 20%;
  animation-delay: 4s;
}

.shape-4 {
  width: 120px;
  height: 120px;
  top: 30%;
  right: 25%;
  animation-delay: 1s;
}

@keyframes float {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(180deg); }
}

.hero-content {
  text-align: center;
  position: relative;
  z-index: 2;
}

.hero-title {
  font-size: 4rem;
  font-weight: 800;
  margin-bottom: 1.5rem;
}

.title-gradient {
  background: linear-gradient(45deg, #fff, #e0e7ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-subtitle {
  font-size: 1.4rem;
  opacity: 0.9;
  max-width: 600px;
  margin: 0 auto 3rem;
  line-height: 1.6;
}

.hero-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

/* Container */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Buttons */
.btn-primary, .btn-secondary {
  padding: 1rem 2rem;
  border: none;
  border-radius: 50px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  text-decoration: none;
  display: inline-block;
  text-align: center;
}

.btn-primary {
  background: linear-gradient(135deg, #ff6b6b, #ee5a24);
  color: white;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(255, 107, 107, 0.3);
}

.btn-secondary {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(10px);
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
}

.btn-large {
  padding: 1.2rem 2.5rem;
  font-size: 1.1rem;
}

/* Section Header */
.section-header {
  text-align: center;
  margin-bottom: 4rem;
}

.section-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.section-header h2 {
  font-size: 3rem;
  color: #2c3e50;
  margin-bottom: 1rem;
}

.section-header p {
  font-size: 1.2rem;
  color: #7f8c8d;
}

/* Mission Section */
.mission-section {
  padding: 6rem 0;
  background: #f8f9fa;
}

.mission-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
}

.mission-card {
  background: white;
  padding: 2.5rem;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  text-align: center;
}

.mission-card:hover {
  transform: translateY(-10px);
}

.card-icon {
  font-size: 3rem;
  margin-bottom: 1.5rem;
}

.mission-card h3 {
  color: #2c3e50;
  margin-bottom: 1rem;
  font-size: 1.5rem;
}

.mission-card p {
  color: #7f8c8d;
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.feature-list {
  text-align: left;
  color: #27ae60;
  font-weight: 500;
}

.feature-list li {
  margin-bottom: 0.5rem;
}

/* Stats Section */
.stats-section {
  padding: 4rem 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.stat-card {
  background: rgba(255, 255, 255, 0.1);
  padding: 2rem;
  border-radius: 15px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  text-align: center;
}

.stat-content {
  margin-bottom: 1rem;
}

.stat-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.stat-number {
  font-size: 3rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
}

.stat-label {
  font-size: 1.1rem;
  opacity: 0.9;
}

.stat-progress {
  height: 4px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 2px;
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  background: white;
  transition: width 2s ease;
}

/* Vision Section */
.vision-section {
  padding: 6rem 0;
  background: white;
}

.vision-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}

.vision-points {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.vision-point {
  display: flex;
  gap: 1.5rem;
  align-items: flex-start;
}

.point-icon {
  font-size: 2rem;
  flex-shrink: 0;
}

.point-content h4 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
  font-size: 1.3rem;
}

.point-content p {
  color: #7f8c8d;
  line-height: 1.6;
}

.vision-visual {
  display: flex;
  justify-content: center;
  align-items: center;
}

.visual-container {
  position: relative;
  width: 300px;
  height: 300px;
}

.globe-animation {
  position: relative;
  width: 100%;
  height: 100%;
}

.globe {
  width: 150px;
  height: 150px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-radius: 50%;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  animation: rotate 20s linear infinite;
}

.orbit {
  position: absolute;
  border: 2px dashed rgba(102, 126, 234, 0.3);
  border-radius: 50%;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.orbit-1 {
  width: 200px;
  height: 200px;
  animation: orbit-rotate 15s linear infinite;
}

.orbit-2 {
  width: 250px;
  height: 250px;
  animation: orbit-rotate 20s linear infinite reverse;
}

.orbit-3 {
  width: 300px;
  height: 300px;
  animation: orbit-rotate 25s linear infinite;
}

@keyframes rotate {
  from { transform: translate(-50%, -50%) rotate(0deg); }
  to { transform: translate(-50%, -50%) rotate(360deg); }
}

@keyframes orbit-rotate {
  from { transform: translate(-50%, -50%) rotate(0deg); }
  to { transform: translate(-50%, -50%) rotate(360deg); }
}

/* Team Section */
.team-section {
  padding: 6rem 0;
  background: #f8f9fa;
}

.team-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.team-card {
  background: white;
  border-radius: 20px;
  padding: 2rem;
  text-align: center;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.team-card:hover {
  transform: translateY(-5px);
}

.member-avatar {
  position: relative;
  width: 120px;
  height: 120px;
  margin: 0 auto 1.5rem;
  border-radius: 50%;
  overflow: hidden;
  border: 4px solid #f8f9fa;
}

.member-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(102, 126, 234, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.team-card:hover .avatar-overlay {
  opacity: 1;
}

.social-links {
  display: flex;
  gap: 0.5rem;
}

.social-link {
  color: white;
  text-decoration: none;
  font-size: 1.2rem;
  transition: transform 0.3s ease;
}

.social-link:hover {
  transform: scale(1.2);
}

.member-info h3 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
  font-size: 1.4rem;
}

.member-role {
  color: #667eea;
  font-weight: 600;
  margin-bottom: 1rem;
}

.member-bio {
  color: #7f8c8d;
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.member-skills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  justify-content: center;
}

.skill-tag {
  background: #ecf0f1;
  color: #2c3e50;
  padding: 0.3rem 0.8rem;
  border-radius: 15px;
  font-size: 0.9rem;
  font-weight: 500;
}

/* Values Section */
.values-section {
  padding: 6rem 0;
  background: white;
}

.values-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
}

.value-card {
  text-align: center;
  padding: 2rem;
  background: #f8f9fa;
  border-radius: 15px;
  transition: transform 0.3s ease;
}

.value-card:hover {
  transform: translateY(-5px);
}

.value-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.value-card h3 {
  color: #2c3e50;
  margin-bottom: 1rem;
  font-size: 1.3rem;
}

.value-card p {
  color: #7f8c8d;
  line-height: 1.6;
}

/* CTA Section */
.cta-section {
  padding: 6rem 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-align: center;
}

.cta-content h2 {
  font-size: 3rem;
  margin-bottom: 1rem;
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

/* Responsive */
@media (max-width: 968px) {
  .vision-content {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
  
  .hero-title {
    font-size: 3rem;
  }
  
  .section-header h2 {
    font-size: 2.5rem;
  }
}

@media (max-width: 768px) {
  .about-hero {
    padding: 4rem 0;
  }
  
  .hero-title {
    font-size: 2.5rem;
  }
  
  .hero-actions {
    flex-direction: column;
    align-items: center;
  }
  
  .mission-content {
    grid-template-columns: 1fr;
  }
  
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .cta-buttons {
    flex-direction: column;
    align-items: center;
  }
}

@media (max-width: 480px) {
  .container {
    padding: 0 15px;
  }
  
  .hero-title {
    font-size: 2rem;
  }
  
  .stats-grid {
    grid-template-columns: 1fr;
  }
  
  .section-header h2 {
    font-size: 2rem;
  }
}
</style>