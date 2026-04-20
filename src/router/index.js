// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/Home.vue'),
    meta: {
      title: 'Accueil - POWER-PROJET',
      requiresAuth: false
    }
  },
  {
    path: '/profile',
    name: 'Profile',
    component: () => import('@/views/Profile.vue'),
    meta: {
      requiresAuth: true,
      title: 'Mon Profil - POWER-PROJET'
    }
  },
  {
    path: '/courses',
    name: 'Courses',
    component: () => import('@/views/Courses.vue'),
    meta: {
      title: 'Cours - POWER-PROJET',
      requiresAuth: false
    }
  },
  {
    path: '/courses/student',
    name: 'StudentCourses',
    component: () => import('@/views/StudentCourses.vue'),
    meta: {
      requiresAuth: true,
      requiresStudent: true,
      title: 'Mes Cours - POWER-PROJET'
    }
  },
  {
    path: '/courses/teacher',
    name: 'TeacherCourses',
    component: () => import('@/views/TeacherCourses.vue'),
    meta: {
      requiresAuth: true,
      requiresTeacher: true,
      title: 'Gestion des Cours - POWER-PROJET'
    }
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('@/views/About.vue'),
    meta: {
      title: 'À Propos - POWER-PROJET',
      requiresAuth: false
    }
  },
  {
    path: '/contact',
    name: 'Contact',
    component: () => import('@/views/Contact.vue'),
    meta: {
      title: 'Contact - POWER-PROJET',
      requiresAuth: false
    }
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login.vue'),
    meta: {
      requiresGuest: true,
      title: 'Connexion - POWER-PROJET'
    }
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/views/Register.vue'),
    meta: {
      requiresGuest: true,
      title: 'Inscription - POWER-PROJET'
    }
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('@/views/Dashboard.vue'),
    meta: {
      requiresAuth: true,
      title: 'Tableau de Bord - POWER-PROJET'
    }
  },
  {
    path: '/dashboard/student',
    name: 'StudentDashboard',
    component: () => import('@/views/StudentDashboard.vue'),
    meta: {
      requiresAuth: true,
      requiresStudent: true,
      title: 'Tableau de Bord Étudiant - POWER-PROJET'
    }
  },
  {
    path: '/dashboard/teacher',
    name: 'TeacherDashboard',
    component: () => import('@/views/TeacherDashboard.vue'),
    meta: {
      requiresAuth: true,
      requiresTeacher: true,
      title: 'Tableau de Bord Professeur - POWER-PROJET'
    }
  },
  {
    path: '/admin',
    name: 'Admin',
    component: () => import('@/views/Admin.vue'),
    meta: {
      requiresAuth: true,
      requiresAdmin: true,
      title: 'Administration - POWER-PROJET'
    }
  },
  // Routes pour la gestion des cours
  {
    path: '/teacher/course/create',
    name: 'CreateCourse',
    component: () => import('@/views/teacher/CreateCourse.vue'),
    meta: {
      requiresAuth: true,
      requiresTeacher: true,
      title: 'Créer un Cours - POWER-PROJET'
    }
  },
  {
    path: '/teacher/course/:id/edit',
    name: 'EditCourse',
    component: () => import('@/views/teacher/EditCourse.vue'),
    meta: {
      requiresAuth: true,
      requiresTeacher: true,
      title: 'Modifier le Cours - POWER-PROJET'
    }
  },
  {
    path: '/teacher/course/:id/analytics',
    name: 'CourseAnalytics',
    component: () => import('@/views/teacher/CourseAnalytics.vue'),
    meta: {
      requiresAuth: true,
      requiresTeacher: true,
      title: 'Analytics du Cours - POWER-PROJET'
    }
  },
  {
    path: '/teacher/course/:id/manage',
    name: 'ManageCourse',
    component: () => import('@/views/teacher/ManageCourse.vue'),
    meta: {
      requiresAuth: true,
      requiresTeacher: true,
      title: 'Gérer le Cours - POWER-PROJET'
    }
  },
  // Routes pour l'apprentissage des étudiants
  {
    path: '/course/:id',
    name: 'CourseDetail',
    component: () => import('@/views/student/CourseDetail.vue'),
    meta: {
      requiresAuth: true,
      requiresStudent: true,
      title: 'Détail du Cours - POWER-PROJET'
    }
  },
  {
    path: '/course/:id/learn',
    name: 'LearnCourse',
    component: () => import('@/views/student/LearnCourse.vue'),
    meta: {
      requiresAuth: true,
      requiresStudent: true,
      title: 'Apprendre - POWER-PROJET'
    }
  },
  {
    path: '/course/:id/quiz',
    name: 'CourseQuiz',
    component: () => import('@/views/student/CourseQuiz.vue'),
    meta: {
      requiresAuth: true,
      requiresStudent: true,
      title: 'Quiz du Cours - POWER-PROJET'
    }
  },
  // Routes pour les paramètres et préférences
  {
    path: '/settings',
    name: 'Settings',
    component: () => import('@/views/Settings.vue'),
    meta: {
      requiresAuth: true,
      title: 'Paramètres - POWER-PROJET'
    }
  },
  {
    path: '/settings/profile',
    name: 'ProfileSettings',
    component: () => import('@/views/settings/ProfileSettings.vue'),
    meta: {
      requiresAuth: true,
      title: 'Paramètres du Profil - POWER-PROJET'
    }
  },
  {
    path: '/settings/security',
    name: 'SecuritySettings',
    component: () => import('@/views/settings/SecuritySettings.vue'),
    meta: {
      requiresAuth: true,
      title: 'Sécurité - POWER-PROJET'
    }
  },
  {
    path: '/settings/notifications',
    name: 'NotificationSettings',
    component: () => import('@/views/settings/NotificationSettings.vue'),
    meta: {
      requiresAuth: true,
      title: 'Notifications - POWER-PROJET'
    }
  },
  // Route de redirection pour les rôles
  {
    path: '/dashboard/redirect',
    name: 'DashboardRedirect',
    component: () => import('@/views/DashboardRedirect.vue'),
    meta: {
      requiresAuth: true,
      title: 'Redirection - POWER-PROJET'
    }
  },
  // Route de redirection pour l'accès non autorisé
  {
    path: '/unauthorized',
    name: 'Unauthorized',
    component: () => import('@/views/Unauthorized.vue'),
    meta: {
      title: 'Accès Non Autorisé - POWER-PROJET',
      requiresAuth: false
    }
  },
  // Route de maintenance
  {
    path: '/maintenance',
    name: 'Maintenance',
    component: () => import('@/views/Maintenance.vue'),
    meta: {
      title: 'Maintenance - POWER-PROJET',
      requiresAuth: false
    }
  },
  // Route 404 - DOIT ÊTRE LA DERNIÈRE
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/NotFound.vue'),
    meta: {
      title: 'Page Non Trouvée - POWER-PROJET',
      requiresAuth: false
    }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { 
        top: 0, 
        behavior: 'smooth' 
      }
    }
  }
})

// ✅ FONCTION AMÉLIORÉE POUR VÉRIFIER LES RÔLES
const checkRoleAccess = (to, authStore) => {
  const { meta } = to
  const user = authStore.user
  
  if (!user) return false

  // Vérification des rôles avec logique améliorée
  if (meta.requiresStudent) {
    return user.role === 'student' || authStore.isStudent
  }
  
  if (meta.requiresTeacher) {
    return user.role === 'teacher' || authStore.isTeacher
  }
  
  if (meta.requiresAdmin) {
    return user.role === 'admin' || user.isAdmin === true
  }
  
  return true
}

// ✅ GARDE DE NAVIGATION AMÉLIORÉE
router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()
  
  try {
    // Vérifier l'authentification au début
    await authStore.checkAuth()

    // Mettre à jour le titre de la page
    if (to.meta.title) {
      document.title = to.meta.title
    }

    // ✅ Vérifier si la route nécessite une authentification
    if (to.meta.requiresAuth && !authStore.isAuthenticated) {
      const returnUrl = to.fullPath
      console.log('🔒 Redirection vers login - Route protégée:', to.name)
      next(`/login?returnUrl=${encodeURIComponent(returnUrl)}`)
      return
    }

    // ✅ Vérifier si la route est réservée aux invités (non connectés)
    if (to.meta.requiresGuest && authStore.isAuthenticated) {
      console.log('🔄 Redirection - Utilisateur déjà connecté:', authStore.user?.role)
      
      // Rediriger vers le dashboard approprié selon le rôle
      if (authStore.isStudent) {
        next('/dashboard/student')
      } else if (authStore.isTeacher) {
        next('/dashboard/teacher')
      } else if (authStore.user?.role === 'admin' || authStore.user?.isAdmin) {
        next('/admin')
      } else {
        next('/profile')
      }
      return
    }

    // ✅ Vérifier les permissions de rôle avec logique améliorée
    if (to.meta.requiresAuth && authStore.isAuthenticated) {
      const hasAccess = checkRoleAccess(to, authStore)
      
      if (!hasAccess) {
        console.warn('❌ Accès refusé - Permissions insuffisantes pour:', to.name)
        console.log('👤 Rôle utilisateur:', authStore.user?.role)
        console.log('🎯 Rôle requis:', {
          student: to.meta.requiresStudent,
          teacher: to.meta.requiresTeacher,
          admin: to.meta.requiresAdmin
        })
        
        next('/unauthorized')
        return
      }
    }

    // ✅ Gestion spéciale pour la route /dashboard
    if (to.path === '/dashboard' && authStore.isAuthenticated) {
      if (authStore.isStudent) {
        next('/dashboard/student')
        return
      } else if (authStore.isTeacher) {
        next('/dashboard/teacher')
        return
      }
      // Pour les autres rôles, laisser la route /dashboard normale
    }

    // ✅ Navigation autorisée
    console.log('✅ Navigation autorisée vers:', to.name, {
      user: authStore.user?.role,
      requiresAuth: to.meta.requiresAuth,
      requiresStudent: to.meta.requiresStudent,
      requiresTeacher: to.meta.requiresTeacher,
      requiresAdmin: to.meta.requiresAdmin
    })
    next()

  } catch (error) {
    console.error('❌ Erreur lors de la vérification d\'authentification:', error)
    
    // En cas d'erreur, permettre l'accès aux routes publiques
    if (!to.meta.requiresAuth) {
      next()
    } else {
      // Pour les routes protégées, rediriger vers login
      const returnUrl = to.fullPath
      next(`/login?returnUrl=${encodeURIComponent(returnUrl)}&error=auth_check_failed`)
    }
  }
})

// ✅ NAVIGATION GUARD POUR LES TRANSITIONS
router.afterEach((to, from) => {
  // Réinitialiser le scroll de la page
  window.scrollTo({ top: 0, behavior: 'smooth' })
  
  // Animation de transition
  const app = document.getElementById('app')
  if (app) {
    app.classList.add('page-transition')
    setTimeout(() => {
      app.classList.remove('page-transition')
    }, 300)
  }

  // Analytics ou tracking (optionnel)
  if (process.env.NODE_ENV === 'production') {
    console.log('📊 Navigation:', from.name, '→', to.name)
  }
})

// ✅ GESTION DES ERREURS DE NAVIGATION
router.onError((error, to, from) => {
  console.error('❌ Erreur de navigation:', error)
  
  if (error.message.includes('Failed to fetch dynamically imported module')) {
    console.error('📦 Composant non trouvé:', to.path)
    // Rediriger vers 404
    router.push('/404')
  } else if (error.message.includes('ChunkLoadError')) {
    console.error('🚨 Erreur de chargement du chunk:', error)
    // Recharger la page
    window.location.reload()
  }
})

// ✅ GESTION DES ERREURS GLOBALES
const originalPush = router.push
router.push = function push(location) {
  return originalPush.call(this, location).catch(err => {
    if (err.name !== 'NavigationDuplicated') {
      console.error('❌ Erreur de navigation push:', err)
      // Rediriger vers la page d'erreur appropriée
      if (err.message.includes('not found')) {
        router.push('/404')
      } else {
        router.push('/maintenance')
      }
    }
    // Pour NavigationDuplicated, on ignore silencieusement
  })
}

// ✅ EXPORT GLOBAL POUR LE DÉBOGAGE
if (process.env.NODE_ENV === 'development') {
  window.router = router
  console.log('🚀 Router chargé avec', routes.length, 'routes')
  
  // Fonction utilitaire pour debuguer les routes
  router.debugRoutes = () => {
    console.log('🔍 Routes disponibles:')
    routes.forEach(route => {
      console.log(`- ${route.path} (${route.name})`, {
        requiresAuth: route.meta?.requiresAuth,
        requiresStudent: route.meta?.requiresStudent,
        requiresTeacher: route.meta?.requiresTeacher,
        requiresAdmin: route.meta?.requiresAdmin
      })
    })
  }
}

export default router