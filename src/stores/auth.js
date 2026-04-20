// src/stores/auth.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(localStorage.getItem('token'))
  const isAuthenticated = computed(() => !!token.value)

  // Base de données simulée pour stocker les utilisateurs inscrits
  const usersDatabase = ref(JSON.parse(localStorage.getItem('usersDatabase')) || [])

  // Sauvegarder la base de données dans le localStorage
  const saveUsersToStorage = () => {
    localStorage.setItem('usersDatabase', JSON.stringify(usersDatabase.value))
  }

  const register = async (userData) => {
    try {
      // Validation des données
      if (!userData.email || !userData.password) {
        throw new Error('Email et mot de passe requis')
      }

      // Vérifier si l'email existe déjà
      const existingUser = usersDatabase.value.find(user => user.email === userData.email)
      if (existingUser) {
        throw new Error('Un compte avec cet email existe déjà')
      }

      // Validation du mot de passe
      if (userData.password.length < 6) {
        throw new Error('Le mot de passe doit contenir au moins 6 caractères')
      }

      // Validation du rôle
      if (!userData.role || !['student', 'teacher'].includes(userData.role)) {
        throw new Error('Rôle utilisateur invalide')
      }

      const response = await new Promise((resolve, reject) => {
        setTimeout(() => {
          try {
            // Créer un nouvel utilisateur avec le rôle
            const newUser = {
              id: Date.now(),
              name: userData.name || userData.email.split('@')[0],
              email: userData.email,
              password: userData.password,
              role: userData.role,
              createdAt: new Date().toISOString(),
              // Champs spécifiques selon le rôle
              ...(userData.role === 'student' && {
                studentProfile: {
                  level: 'débutant',
                  completedCourses: 0,
                  averageGrade: null
                }
              }),
              ...(userData.role === 'teacher' && {
                teacherProfile: {
                  specialization: '',
                  coursesCreated: 0,
                  rating: null
                }
              })
            }

            // Ajouter à la base de données
            usersDatabase.value.push(newUser)
            saveUsersToStorage()

            // Générer un token
            const token = 'fake-jwt-token-' + Date.now()

            resolve({
              user: {
                id: newUser.id,
                name: newUser.name,
                email: newUser.email,
                role: newUser.role,
                createdAt: newUser.createdAt,
                // Inclure les profils spécifiques dans la réponse
                ...(newUser.role === 'student' && {
                  studentProfile: newUser.studentProfile
                }),
                ...(newUser.role === 'teacher' && {
                  teacherProfile: newUser.teacherProfile
                })
              },
              token: token
            })
          } catch (error) {
            reject(error)
          }
        }, 500)
      })

      user.value = response.user
      token.value = response.token
      localStorage.setItem('token', response.token)
      localStorage.setItem('user', JSON.stringify(response.user))

      return response
    } catch (error) {
      throw error
    }
  }

  const login = async (email, password) => {
    try {
      // Vérification basique
      if (!email || !password) {
        throw new Error('Veuillez remplir tous les champs')
      }

      const response = await new Promise((resolve, reject) => {
        setTimeout(() => {
          try {
            // Rechercher l'utilisateur dans la base de données
            const userFound = usersDatabase.value.find(user =>
              user.email === email && user.password === password
            )

            if (!userFound) {
              // Vérifier si l'email existe mais le mot de passe est incorrect
              const emailExists = usersDatabase.value.some(user => user.email === email)
              if (emailExists) {
                reject(new Error('Mot de passe incorrect'))
              } else {
                reject(new Error('Aucun compte trouvé avec cet email'))
              }
              return
            }

            // Générer un token
            const token = 'fake-jwt-token-' + Date.now()

            resolve({
              user: {
                id: userFound.id,
                name: userFound.name,
                email: userFound.email,
                role: userFound.role,
                createdAt: userFound.createdAt,
                // Inclure les profils spécifiques dans la réponse
                ...(userFound.role === 'student' && {
                  studentProfile: userFound.studentProfile
                }),
                ...(userFound.role === 'teacher' && {
                  teacherProfile: userFound.teacherProfile
                })
              },
              token: token
            })
          } catch (error) {
            reject(error)
          }
        }, 500)
      })

      user.value = response.user
      token.value = response.token
      localStorage.setItem('token', response.token)
      localStorage.setItem('user', JSON.stringify(response.user))

      return response
    } catch (error) {
      throw error
    }
  }

  const logout = () => {
    user.value = null
    token.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  const checkAuth = () => {
    const storedToken = localStorage.getItem('token')
    const storedUser = localStorage.getItem('user')

    if (storedToken && storedUser) {
      token.value = storedToken
      try {
        user.value = JSON.parse(storedUser)
      } catch (e) {
        console.error('Erreur parsing user data')
        logout()
      }
    }
  }

  // Méthodes pour gérer les profils utilisateur
  const updateUserProfile = async (updates) => {
    try {
      if (!user.value) {
        throw new Error('Utilisateur non connecté')
      }

      const response = await new Promise((resolve, reject) => {
        setTimeout(() => {
          try {
            // Trouver l'utilisateur dans la base de données
            const userIndex = usersDatabase.value.findIndex(u => u.id === user.value.id)
            if (userIndex === -1) {
              reject(new Error('Utilisateur non trouvé'))
              return
            }

            // Mettre à jour les données
            usersDatabase.value[userIndex] = {
              ...usersDatabase.value[userIndex],
              ...updates,
              // Mettre à jour le nom d'utilisateur si fourni
              ...(updates.name && { name: updates.name })
            }

            // Mettre à jour l'utilisateur dans le store
            user.value = {
              ...user.value,
              ...updates
            }

            // Sauvegarder dans le localStorage
            saveUsersToStorage()
            localStorage.setItem('user', JSON.stringify(user.value))

            resolve(user.value)
          } catch (error) {
            reject(error)
          }
        }, 300)
      })

      return response
    } catch (error) {
      throw error
    }
  }

  // Méthodes spécifiques pour les étudiants
  const updateStudentProgress = async (courseId, progress) => {
    if (!user.value || user.value.role !== 'student') {
      throw new Error('Action réservée aux étudiants')
    }

    // Implémentation de la mise à jour de la progression
    // À adapter selon vos besoins
  }

  // Méthodes spécifiques pour les professeurs
  const updateTeacherProfile = async (specialization, bio) => {
    if (!user.value || user.value.role !== 'teacher') {
      throw new Error('Action réservée aux professeurs')
    }

    // Implémentation de la mise à jour du profil professeur
    // À adapter selon vos besoins
  }

  // Vérifier si l'utilisateur est un étudiant
  const isStudent = computed(() => user.value?.role === 'student')

  // Vérifier si l'utilisateur est un professeur
  const isTeacher = computed(() => user.value?.role === 'teacher')

  // Méthode pour réinitialiser la base de données (pour les tests)
  const resetDatabase = () => {
    usersDatabase.value = []
    localStorage.removeItem('usersDatabase')
    console.log('Base de données réinitialisée')
  }

  // Méthode pour voir tous les utilisateurs (pour le debug)
  const getRegisteredUsers = () => {
    return usersDatabase.value
  }

  // Méthode pour obtenir les statistiques des utilisateurs
  const getUserStats = () => {
    const totalUsers = usersDatabase.value.length
    const students = usersDatabase.value.filter(u => u.role === 'student').length
    const teachers = usersDatabase.value.filter(u => u.role === 'teacher').length

    return {
      totalUsers,
      students,
      teachers,
      studentsPercentage: totalUsers > 0 ? (students / totalUsers * 100).toFixed(1) : 0,
      teachersPercentage: totalUsers > 0 ? (teachers / totalUsers * 100).toFixed(1) : 0
    }
  }

  return {
    user,
    token,
    isAuthenticated,
    isStudent,
    isTeacher,
    login,
    register,
    logout,
    checkAuth,
    updateUserProfile,
    updateStudentProgress,
    updateTeacherProfile,
    resetDatabase,
    getRegisteredUsers,
    getUserStats
  }
})