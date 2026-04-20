// Dans src/stores/courses.js
import { defineStore } from 'pinia'

// ✅ FONCTION POUR CONVERTIR UN FICHIER EN BASE64
const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => resolve(reader.result)
    reader.onerror = error => reject(error)
  })
}

// ✅ FONCTION CORRIGÉE POUR VISUALISER LES FICHIERS
const viewFile = (course) => {
  return new Promise((resolve, reject) => {
    try {
      console.log('🚀 Visualisation du cours:', course?.title, 'Type:', course?.type)
      
      if (!course) {
        throw new Error('Aucun cours fourni')
      }

      // Si c'est une vidéo
      if (course.type === 'video' && course.url) {
        console.log('🎥 Ouverture vidéo:', course.url)
        if (course.url.startsWith('http')) {
          window.open(course.url, '_blank')
          resolve()
          return
        } else {
          alert('🎥 Ceci est une démo vidéo. En production, une vraie URL serait utilisée.')
          resolve()
          return
        }
      }
      
      // ✅ CORRECTION: Vérifier si le fichier existe
      if (course.fileData && course.fileData.startsWith('data:')) {
        console.log('📄 Fichier disponible, type:', course.type)
        
        // Pour les PDF, images et audio, ouvrir dans un nouvel onglet
        if (['pdf', 'image', 'audio'].includes(course.type)) {
          console.log('📄 Ouverture directe du fichier')
          const newWindow = window.open(course.fileData, '_blank')
          if (!newWindow) {
            throw new Error('Le navigateur a bloqué la fenêtre popup. Autorisez les popups pour ce site.')
          }
          resolve(course.fileData)
          return
        }
        
        // Pour les autres types, essayer de les ouvrir
        console.log('📄 Tentative d\'ouverture pour type:', course.type)
        const newWindow = window.open(course.fileData, '_blank')
        if (newWindow) {
          resolve(course.fileData)
        } else {
          throw new Error('Impossible d\'ouvrir le fichier dans un nouvel onglet')
        }
        return
      }
      
      // Si pas de fileData, vérifier s'il y a une URL
      if (course.url) {
        console.log('🔗 Ouverture URL:', course.url)
        window.open(course.url, '_blank')
        resolve()
        return
      }
      
      throw new Error('Aucun fichier disponible pour la visualisation')
      
    } catch (error) {
      console.error('❌ Erreur viewFile:', error)
      reject(new Error(`Impossible d'ouvrir le fichier: ${error.message}`))
    }
  })
}

// ✅ STORE CORRIGÉ POUR LES VRAIS FICHIERS AVEC FONCTIONNALITÉS FAVORIS
export const useCoursesStore = defineStore('courses', {
  state: () => ({
    courses: [],
    currentCourse: null,
    isLoading: false,
    error: null,
    comments: [],
    submissions: [],
    downloads: [],
    // ✅ NOUVEAU: Stockage des favoris
    favorites: JSON.parse(localStorage.getItem('courseFavorites')) || []
  }),

  getters: {
    getCourseById: (state) => (id) => {
      return state.courses.find(course => course.id === id)
    },
    
    publishedCourses: (state) => state.courses.filter(course => course.published),
    videoCourses: (state) => state.courses.filter(course => course.type === 'video'),
    documentCourses: (state) => state.courses.filter(course => course.type !== 'video'),
    
    getCommentsByCourseId: (state) => (courseId) => {
      return state.comments.filter(comment => comment.courseId === courseId)
    },

    // ✅ NOUVEAU: Getter pour les cours favoris
    favoriteCourses: (state) => {
      return state.courses.filter(course => 
        state.favorites.includes(course.id)
      )
    },
    
    // ✅ NOUVEAU: Vérifier si un cours est en favori
    isCourseFavorite: (state) => (courseId) => {
      return state.favorites.includes(courseId)
    },

    // ✅ Getter pour debug
    debugCourses: (state) => {
      return state.courses.map(course => ({
        id: course.id,
        title: course.title,
        type: course.type,
        hasFileData: !!course.fileData,
        fileDataLength: course.fileData ? course.fileData.length : 0,
        fileName: course.fileName,
        fileSize: course.fileSize,
        isFavorite: state.favorites.includes(course.id)
      }))
    }
  },

  actions: {
    // ✅ MÉTHODE ADDCourse CORRIGÉE POUR LES VRAIS FICHIERS
    async addCourse(courseData) {
      try {
        this.isLoading = true
        this.error = null
        
        console.log('📤 Ajout cours avec données:', {
          title: courseData.title,
          type: courseData.type,
          hasFile: !!courseData.file,
          hasUrl: !!courseData.url
        })

        // ✅ CORRECTION: Convertir le vrai fichier en base64
        let fileData = null
        let fileName = ''
        let fileSize = 0

        if (courseData.file) {
          console.log('📁 Conversion du fichier en base64:', courseData.file.name)
          fileData = await fileToBase64(courseData.file)
          fileName = courseData.file.name
          fileSize = courseData.file.size
          console.log('✅ Fichier converti en base64:', fileName, 'Taille:', fileSize, 'bytes')
        }

        const newCourse = {
          id: Date.now(),
          title: courseData.title,
          description: courseData.description,
          type: courseData.type,
          category: courseData.category,
          fileData: fileData, // ✅ Le VRAI fichier en base64
          url: courseData.url || null,
          fileName: fileName,
          fileSize: fileSize,
          uploader: courseData.uploader || 'Vous',
          uploadDate: new Date().toISOString(),
          published: true,
          deadline: courseData.deadline || null,
          duration: courseData.duration || '30:00',
          instructor: courseData.instructor || 'Professeur',
          pages: courseData.pages || 1,
          comments: courseData.comments || [] // ✅ S'assurer que les commentaires existent
        }
        
        this.courses.push(newCourse)
        console.log('✅ Nouveau cours ajouté:', {
          title: newCourse.title,
          type: newCourse.type,
          hasFileData: !!newCourse.fileData,
          fileSize: newCourse.fileSize
        })
        return newCourse
        
      } catch (error) {
        this.error = error.message
        console.error('❌ Erreur addCourse:', error)
        throw error
      } finally {
        this.isLoading = false
      }
    },

    // ✅ MÉTHODE OPENCOURSE CORRIGÉE POUR LES VRAIS FICHIERS
    async openCourse(course) {
      try {
        this.isLoading = true
        this.error = null
        
        console.log('👁️ Tentative d\'ouverture du cours:', {
          title: course?.title,
          type: course?.type,
          hasFileData: !!course?.fileData,
          hasUrl: !!course?.url
        })
        
        if (!course) {
          throw new Error('Aucun cours spécifié')
        }

        // Vérifier les données disponibles
        if (!course.fileData && !course.url) {
          throw new Error('Aucun fichier ou URL disponible pour ce cours')
        }

        await viewFile(course)
        console.log('✅ Visualisation réussie pour:', course.title)
        
      } catch (error) {
        this.error = `Impossible d'ouvrir le fichier: ${error.message}`
        console.error('❌ Erreur openCourse:', error)
        throw error
      } finally {
        this.isLoading = false
      }
    },

    // ✅ MÉTHODE DOWNLOADFILE CORRIGÉE POUR LES VRAIS FICHIERS
    async downloadFile(course) {
      try {
        this.isLoading = true
        this.error = null
        
        console.log('📥 Téléchargement du cours:', {
          title: course?.title,
          type: course?.type,
          hasFileData: !!course?.fileData
        })
        
        if (!course) {
          throw new Error('Aucun cours spécifié')
        }

        if (!course.fileData) {
          throw new Error('Aucun fichier disponible pour le téléchargement')
        }

        // Créer un lien de téléchargement
        const link = document.createElement('a')
        link.href = course.fileData
        
        // Déterminer l'extension du fichier
        let extension = '.pdf'
        if (course.fileName) {
          extension = course.fileName.substring(course.fileName.lastIndexOf('.'))
        } else if (course.type === 'image') {
          extension = '.jpg'
        } else if (course.type === 'audio') {
          extension = '.mp3'
        }
        
        link.download = course.fileName || `${course.title.replace(/[^a-z0-9]/gi, '_')}${extension}`
        
        console.log('📥 Déclenchement du téléchargement:', link.download)
        
        // Déclencher le téléchargement
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        
        // Enregistrer le téléchargement
        this.downloads.push({
          courseId: course.id,
          courseTitle: course.title,
          downloadedAt: new Date().toISOString(),
          type: course.type
        })
        
        console.log('✅ Téléchargement réussi:', course.title)
        
      } catch (error) {
        this.error = `Échec du téléchargement: ${error.message}`
        console.error('❌ Erreur downloadFile:', error)
        throw error
      } finally {
        this.isLoading = false
      }
    },

    // ✅ NOUVEAU: Ajouter/retirer des favoris
    async toggleFavorite(courseId) {
      try {
        const index = this.favorites.indexOf(courseId)
        
        if (index > -1) {
          // Retirer des favoris
          this.favorites.splice(index, 1)
          console.log('❌ Cours retiré des favoris:', courseId)
        } else {
          // Ajouter aux favoris
          this.favorites.push(courseId)
          console.log('⭐ Cours ajouté aux favoris:', courseId)
        }
        
        // Sauvegarder dans le localStorage
        localStorage.setItem('courseFavorites', JSON.stringify(this.favorites))
        
        console.log('📋 Favoris mis à jour:', this.favorites)
        return this.favorites
      } catch (error) {
        this.error = error.message
        console.error('❌ Erreur toggleFavorite:', error)
        throw error
      }
    },
    
    // ✅ NOUVEAU: Récupérer les favoris
    async getFavorites() {
      return this.favorites
    },
    
    // ✅ NOUVEAU: Vérifier si un cours est favori
    async checkIsFavorite(courseId) {
      return this.favorites.includes(courseId)
    },

    // ✅ MÉTHODE POUR DÉBOGUER LES COURS
    debugCoursesInfo() {
      console.log('=== 🐛 DÉBOGAGE COURS ===')
      this.courses.forEach((course, index) => {
        console.log(`Cours ${index + 1}:`, {
          id: course.id,
          title: course.title,
          type: course.type,
          hasFileData: !!course.fileData,
          fileDataLength: course.fileData ? course.fileData.length : 0,
          fileName: course.fileName,
          fileSize: course.fileSize,
          hasUrl: !!course.url,
          url: course.url,
          isFavorite: this.favorites.includes(course.id)
        })
        
        if (course.fileData) {
          console.log('   📄 Données fichier (début):', course.fileData.substring(0, 100) + '...')
        }
      })
      console.log('📋 Favoris actuels:', this.favorites)
      console.log('=== FIN DÉBOGAGE ===')
    },

    async loadCourses() {
      try {
        this.isLoading = true
        this.error = null
        
        console.log('📚 Chargement des cours...')
        
        // Charger seulement les cours existants (pas de données mockées)
        console.log(`✅ ${this.courses.length} cours chargés`)
        
        // Debug des cours chargés
        this.debugCoursesInfo()
        
        return this.courses
        
      } catch (error) {
        this.error = error.message
        console.error('❌ Erreur loadCourses:', error)
        throw error
      } finally {
        this.isLoading = false
      }
    },

    async loadCourseById(id) {
      try {
        this.isLoading = true
        this.error = null
        
        const course = this.courses.find(c => c.id === parseInt(id))
        if (!course) {
          throw new Error(`Cours avec l'ID ${id} non trouvé`)
        }
        
        this.currentCourse = course
        return course
        
      } catch (error) {
        this.error = error.message
        console.error('❌ Erreur loadCourseById:', error)
        throw error
      } finally {
        this.isLoading = false
      }
    },

    async updateCourse(id, courseData) {
      try {
        this.isLoading = true
        this.error = null
        
        const index = this.courses.findIndex(c => c.id === parseInt(id))
        if (index === -1) {
          throw new Error(`Cours avec l'ID ${id} non trouvé`)
        }
        
        this.courses[index] = {
          ...this.courses[index],
          ...courseData,
          updatedAt: new Date().toISOString()
        }
        
        console.log('✅ Cours mis à jour:', this.courses[index].title)
        return this.courses[index]
        
      } catch (error) {
        this.error = error.message
        console.error('❌ Erreur updateCourse:', error)
        throw error
      } finally {
        this.isLoading = false
      }
    },

    async deleteCourse(id) {
      try {
        this.isLoading = true
        this.error = null
        
        const index = this.courses.findIndex(c => c.id === parseInt(id))
        if (index === -1) {
          throw new Error(`Cours avec l'ID ${id} non trouvé`)
        }
        
        // ✅ Retirer aussi des favoris si présent
        const favoriteIndex = this.favorites.indexOf(parseInt(id))
        if (favoriteIndex > -1) {
          this.favorites.splice(favoriteIndex, 1)
          localStorage.setItem('courseFavorites', JSON.stringify(this.favorites))
          console.log('✅ Cours retiré des favoris lors de la suppression')
        }
        
        const deletedCourse = this.courses.splice(index, 1)[0]
        console.log('✅ Cours supprimé:', deletedCourse.title)
        return deletedCourse
        
      } catch (error) {
        this.error = error.message
        console.error('❌ Erreur deleteCourse:', error)
        throw error
      } finally {
        this.isLoading = false
      }
    },

    // Méthodes pour les commentaires
    async addComment(courseId, commentData) {
      try {
        const course = this.courses.find(c => c.id === courseId)
        if (!course) {
          throw new Error('Cours non trouvé')
        }

        const newComment = {
          id: Date.now(),
          ...commentData,
          createdAt: new Date().toISOString()
        }
        
        if (!course.comments) {
          course.comments = []
        }
        
        course.comments.push(newComment)
        console.log('✅ Commentaire ajouté au cours:', course.title)
        return newComment
        
      } catch (error) {
        this.error = error.message
        throw error
      }
    },

    async deleteComment(courseId, commentId) {
      try {
        const course = this.courses.find(c => c.id === courseId)
        if (!course || !course.comments) {
          throw new Error('Commentaire non trouvé')
        }
        
        const index = course.comments.findIndex(c => c.id === commentId)
        if (index === -1) {
          throw new Error('Commentaire non trouvé')
        }
        
        course.comments.splice(index, 1)
        console.log('✅ Commentaire supprimé')
        return true
        
      } catch (error) {
        this.error = error.message
        throw error
      }
    },

    // Alias pour compatibilité
    async fetchCourses() {
      return this.loadCourses()
    },

    setCurrentCourse(course) {
      this.currentCourse = course
    },

    clearError() {
      this.error = null
    },

    // ✅ MÉTHODE POUR RÉINITIALISER (développement)
    resetStore() {
      this.courses = []
      this.currentCourse = null
      this.comments = []
      this.submissions = []
      this.downloads = []
      this.favorites = []
      this.error = null
      localStorage.removeItem('courseFavorites')
      console.log('🔄 Store réinitialisé')
    }
  }
})

export { viewFile, fileToBase64 }