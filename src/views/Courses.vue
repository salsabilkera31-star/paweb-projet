<template>
  <div class="courses-page">
    <div class="container">
      
      <!-- 🎯 TITRE PRINCIPAL -->
      <h1 class="page-title">📚 Gestion des Cours Multimédia</h1>

      <!-- 🔐 SECTION AUTHENTIFICATION -->
      <div v-if="!authStore.isAuthenticated" class="auth-alert">
        <p>🔒 Vous devez être connecté pour accéder aux cours</p>
        <button @click="$router.push('/profile')" class="btn btn-primary">
          Se connecter
        </button>
      </div>

      <!-- 📤 UPLOAD DE CONTENU (PROFESSEURS SEULEMENT) -->
      <div v-if="authStore.isAuthenticated && authStore.isTeacher" class="upload-section">
        <h2>📤 Ajouter un nouveau contenu</h2>
        <form @submit.prevent="handleUpload" class="upload-form">
          <div class="form-row">
            <input 
              v-model="courseData.title" 
              type="text" 
              placeholder="📝 Titre du cours"
              required
              class="form-input"
            >
            <select v-model="courseData.type" class="form-select" required @change="resetFileInput">
              <option value="">📁 Type de contenu</option>
              <option value="pdf">📄 PDF/Document</option>
              <option value="word">📝 Document Word</option>
              <option value="excel">📊 Fichier Excel</option>
              <option value="powerpoint">📽️ Présentation PowerPoint</option>
              <option value="audio">🎧 Fichier Audio</option>
              <option value="video">🎥 Lien Vidéo</option>
              <option value="assignment">📋 Devoir</option>
              <option value="archive">🗂️ Archive (ZIP/RAR)</option>
              <option value="code">💻 Code Source</option>
              <option value="image">🖼️ Image</option>
            </select>
          </div>
          
          <textarea 
            v-model="courseData.description" 
            placeholder="📄 Description du cours"
            class="form-textarea"
          ></textarea>
          
          <!-- 📁 SELECTION DE FICHIER (Types fichiers) -->
          <div v-if="showFileInput" class="file-upload">
            <input 
              type="file" 
              @change="handleFileSelect"
              :accept="getFileAccept()"
              required
              class="file-input"
              :id="`file-upload-${courseData.type}`"
            >
            <label :for="`file-upload-${courseData.type}`" class="file-label">
              {{ getFileLabel() }}
            </label>
            <span v-if="courseData.file" class="file-name">
              ✅ {{ courseData.file.name }}
            </span>
          </div>

          <!-- 🔗 CHAMP URL (pour les vidéos) -->
          <div v-if="courseData.type === 'video'" class="url-input">
            <input 
              v-model="courseData.url"
              type="url" 
              placeholder="🔗 Coller le lien de la vidéo (YouTube, Vimeo, etc.)"
              required
              class="form-input"
            >
          </div>

          <!-- 📅 DATE LIMITE (pour les devoirs) -->
          <div v-if="courseData.type === 'assignment'" class="deadline-input">
            <label>📅 Date limite de soumission</label>
            <input 
              v-model="courseData.deadline"
              type="datetime-local"
              required
              class="form-input"
            >
          </div>

          <!-- 🏷️ CATÉGORIE -->
          <div class="form-group">
            <label>🏷️ Catégorie</label>
            <select v-model="courseData.category" class="form-select" required>
              <option value="">Choisir une catégorie</option>
              <option value="Développement Web">Développement Web</option>
              <option value="Programmation">Programmation</option>
              <option value="Design">Design</option>
              <option value="Réseaux">Réseaux</option>
              <option value="Base de données">Base de données</option>
              <option value="Sécurité">Sécurité</option>
              <option value="Mathématiques">Mathématiques</option>
              <option value="Physique">Physique</option>
              <option value="Langues">Langues</option>
              <option value="Fichier">Fichier</option>
              <option value="Autre">Autre</option>
            </select>
          </div>

          <button 
            type="submit" 
            :disabled="coursesStore.isLoading" 
            class="btn btn-upload"
          >
            {{ coursesStore.isLoading ? '⏳ Publication en cours...' : '🚀 Publier le contenu' }}
          </button>
        </form>

        <!-- 📢 MESSAGE DE STATUT -->
        <div v-if="uploadMessage" class="message" :class="{ error: uploadError, success: !uploadError }">
          {{ uploadMessage }}
        </div>
      </div>

      <!-- 🔧 FILTRES -->
      <div v-if="authStore.isAuthenticated" class="filters">
        <input 
          type="text" 
          v-model="searchQuery"
          placeholder="🔍 Rechercher un cours..."
          class="search-input"
        >
        
        <select v-model="selectedType" class="type-select">
          <option value="">📂 Tous les types</option>
          <option value="pdf">📄 PDF/Document</option>
          <option value="word">📝 Word</option>
          <option value="excel">📊 Excel</option>
          <option value="powerpoint">📽️ PowerPoint</option>
          <option value="audio">🎧 Audio</option>
          <option value="video">🎥 Vidéo</option>
          <option value="assignment">📋 Devoir</option>
          <option value="archive">🗂️ Archive</option>
          <option value="code">💻 Code</option>
          <option value="image">🖼️ Image</option>
        </select>

        <select v-model="selectedCategory" class="category-select">
          <option value="">📚 Toutes les catégories</option>
          <option v-for="category in categories" :key="category">
            {{ category }}
          </option>
        </select>

        <!-- ✅ NOUVEAU: Filtre favoris -->
        <button 
          @click="toggleFavoritesFilter"
          class="favorites-filter-btn"
          :class="{ active: showFavoritesOnly }"
        >
          <span v-if="showFavoritesOnly">⭐</span>
          <span v-else>☆</span>
          Favoris
        </button>
      </div>

      <!-- 📦 GRILLE DES COURS -->
      <div v-if="authStore.isAuthenticated" class="courses-section">
        <h2>
          <span v-if="showFavoritesOnly">⭐ Mes Cours Favoris</span>
          <span v-else>📂 Contenus Disponibles</span>
          ({{ filteredCourses.length }})
          <span v-if="authStore.isTeacher" class="teacher-badge">👨‍🏫 Mode Professeur</span>
          <span v-else class="student-badge">🎓 Mode Étudiant</span>
        </h2>

        <!-- ✅ NOUVEAU: Section navigation favoris -->
        <div v-if="!showFavoritesOnly && favoriteCourses.length > 0" class="favorites-quick-access">
          <div class="favorites-header">
            <h3>⭐ Mes Favoris ({{ favoriteCourses.length }})</h3>
            <button @click="showFavoritesOnly = true" class="btn-view-all-favorites">
              Voir tous mes favoris →
            </button>
          </div>
          <div class="favorites-preview">
            <div 
              v-for="course in favoriteCourses.slice(0, 3)" 
              :key="course.id"
              class="favorite-course-preview"
            >
              <div class="favorite-preview-content">
                <span class="favorite-icon">⭐</span>
                <span class="favorite-title">{{ course.title }}</span>
                <button 
                  @click="toggleFavorite(course.id)"
                  class="btn-remove-favorite"
                  title="Retirer des favoris"
                >
                  ❌
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div v-if="filteredCourses.length === 0" class="empty-state">
          <div v-if="showFavoritesOnly" class="empty-favorites">
            <div class="empty-favorites-icon">⭐</div>
            <h3>Aucun cours favori</h3>
            <p>Commencez par ajouter des cours à vos favoris !</p>
            <button @click="showFavoritesOnly = false" class="btn btn-primary">
              📚 Explorer les cours
            </button>
          </div>
          <div v-else>
            <p>📭 Aucun contenu disponible pour le moment</p>
            <p class="empty-subtitle" v-if="authStore.isTeacher">
              Commencez par ajouter votre premier contenu !
            </p>
          </div>
        </div>

        <div v-else class="courses-grid">
          
          <!-- 🎴 CARTE DE CONTENU -->
          <div 
            v-for="course in filteredCourses" 
            :key="course.id"
            class="course-card"
            :class="course.type"
          >
            
            <!-- 🖼️ ICONE TYPE -->
            <div class="course-icon">
              {{ getTypeIcon(course.type) }}
            </div>

            <!-- ✅ NOUVEAU: Bouton favori -->
            <button 
              @click="toggleFavorite(course.id)"
              class="favorite-btn"
              :class="{ favorited: isCourseFavorite(course.id) }"
              :title="isCourseFavorite(course.id) ? 'Retirer des favoris' : 'Ajouter aux favoris'"
            >
              <span v-if="isCourseFavorite(course.id)">⭐</span>
              <span v-else>☆</span>
            </button>

            <!-- 📝 CONTENU -->
            <div class="course-content">
              <div class="course-header">
                <span class="course-type">{{ getTypeLabel(course.type) }}</span>
                <span class="course-category">{{ course.category || 'Général' }}</span>
                <span v-if="authStore.isTeacher" class="uploader-badge">
                  👤 {{ course.uploader }}
                </span>
              </div>
              
              <h3 class="course-title">{{ course.title }}</h3>
              <p class="course-description">{{ course.description }}</p>
              
              <!-- 📊 MÉTADONNÉES -->
              <div class="course-meta">
                <span v-if="course.fileName">📁 {{ course.fileName }}</span>
                <span v-if="course.fileSize">💾 {{ formatFileSize(course.fileSize) }}</span>
                <span>📅 {{ formatDate(course.uploadDate) }}</span>
                <span v-if="course.deadline" class="deadline">
                  ⏰ {{ formatDate(course.deadline) }}
                </span>
                <span v-if="course.url" class="url-preview">
                  🔗 {{ getDomainFromUrl(course.url) }}
                </span>
              </div>

              <!-- 📊 STATUT DEVOIR (ÉTUDIANTS) -->
              <div v-if="course.type === 'assignment' && authStore.isStudent" class="assignment-status">
                <span v-if="getSubmissionStatus(course.id)" class="submitted">
                  ✅ Devoir soumis
                </span>
                <span v-else-if="isAssignmentExpired(course)" class="expired">
                  ❌ Temps écoulé
                </span>
                <span v-else class="pending">
                  ⏳ En attente de soumission
                </span>
              </div>

              <!-- 💬 COMMENTAIRES -->
              <div class="comments-section" v-if="course.comments && course.comments.length > 0">
                <div class="comments-header">
                  <span>💬 {{ course.comments.length }} commentaire(s)</span>
                </div>
                <div class="comments-list">
                  <div 
                    v-for="comment in course.comments.slice(0, 2)" 
                    :key="comment.id"
                    class="comment"
                  >
                    <strong>{{ comment.author }}:</strong> {{ comment.text }}
                  </div>
                  <button 
                    v-if="course.comments.length > 2"
                    @click="viewAllComments(course)"
                    class="btn-view-comments"
                  >
                    Voir tous les commentaires
                  </button>
                </div>
              </div>

              <!-- 🎯 ACTIONS PROFESSEURS -->
              <div v-if="authStore.isTeacher" class="course-actions">
                <button 
                  class="btn btn-view"
                  @click="viewContent(course)"
                >
                  {{ getViewButtonText(course.type) }}
                </button>

                <button 
                  v-if="course.type !== 'video'"
                  class="btn btn-download"
                  @click="downloadContent(course)"
                >
                  📥 Télécharger
                </button>
                
                <button 
                  class="btn btn-edit"
                  @click="editContent(course)"
                >
                  ✏️ Modifier
                </button>

                <button 
                  class="btn btn-comment"
                  @click="openCommentsModal(course)"
                >
                  💬 Commenter
                </button>

                <!-- 📊 BOUTON SOUMISSIONS AMÉLIORÉ -->
                <button 
                  v-if="course.type === 'assignment'"
                  class="btn btn-submissions"
                  @click="viewSubmissions(course)"
                  :title="`Voir les ${getSubmissionCount(course.id)} soumissions`"
                >
                  📋 Soumissions ({{ getSubmissionCount(course.id) }})
                </button>

                <button 
                  class="btn btn-delete"
                  @click="deleteContent(course.id)"
                >
                  🗑️ Supprimer
                </button>
              </div>

              <!-- 🎯 ACTIONS ÉTUDIANTS -->
              <div v-else class="course-actions">
                <button 
                  class="btn btn-view"
                  @click="viewContent(course)"
                  :disabled="course.type === 'assignment' && isAssignmentExpired(course)"
                >
                  {{ getViewButtonText(course.type) }}
                </button>

                <button 
                  v-if="course.type !== 'video' && course.type !== 'assignment'"
                  class="btn btn-download"
                  @click="downloadContent(course)"
                >
                  📥 Télécharger
                </button>
                
                <button 
                  v-if="course.type === 'assignment' && !getSubmissionStatus(course.id) && !isAssignmentExpired(course)"
                  class="btn btn-submit"
                  @click="openSubmissionModal(course)"
                >
                  📤 Soumettre
                </button>
                
                <button 
                  v-if="course.type === 'assignment' && getSubmissionStatus(course.id)"
                  class="btn btn-view-submission"
                  @click="viewSubmission(course.id)"
                >
                  👁️ Voir soumission
                </button>

                <button 
                  class="btn btn-comment"
                  @click="openCommentsModal(course)"
                >
                  💬 Commenter
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>

      <!-- 📚 COURS EXEMPLES (visibles sans connexion) -->
      <div v-else class="demo-courses">
        <h2>🎯 Cours Disponibles</h2>
        <div class="courses-grid">
          <div 
            v-for="course in demoCourses" 
            :key="course.id"
            class="course-card demo"
          >
            <div class="course-icon">
              {{ course.emoji }}
            </div>
            <div class="course-content">
              <span class="course-category">{{ course.category }}</span>
              <h3 class="course-title">{{ course.title }}</h3>
              <p class="course-description">{{ course.description }}</p>
              <div class="course-meta">
                <span>⏱️ {{ course.duration }}</span>
                <span>👥 {{ course.students }} étudiants</span>
              </div>
              <div class="course-price">{{ course.price }}</div>
              <button 
                class="btn btn-primary"
                @click="requireAuth"
              >
                🔒 S'inscrire
              </button>
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- 🎯 MODALES -->
    
    <!-- 💬 MODALE COMMENTAIRES -->
    <div v-if="showCommentsModal" class="modal-overlay">
      <div class="modal">
        <div class="modal-header">
          <h3>💬 Commentaires - {{ selectedCourse?.title }}</h3>
          <button @click="closeCommentsModal" class="btn-close">✕</button>
        </div>
        <div class="modal-body">
          <div class="comments-list">
            <div v-if="!selectedCourse?.comments || selectedCourse.comments.length === 0" class="no-comments">
              <p>Aucun commentaire pour le moment</p>
            </div>
            <div 
              v-for="comment in selectedCourse?.comments || []" 
              :key="comment.id"
              class="comment-item"
            >
              <div class="comment-header">
                <strong>{{ comment.author }}</strong>
                <span class="comment-date">{{ formatDate(comment.date) }}</span>
                <span v-if="comment.author === authStore.user?.name" class="your-comment">(Vous)</span>
              </div>
              <p class="comment-text">{{ comment.text }}</p>
              <button 
                v-if="comment.author === authStore.user?.name"
                @click="deleteComment(selectedCourse.id, comment.id)"
                class="btn-delete-comment"
              >
                🗑️
              </button>
            </div>
          </div>
          
          <!-- 📝 AJOUTER UN COMMENTAIRE -->
          <div class="add-comment">
            <textarea 
              v-model="newComment"
              placeholder="Ajouter un commentaire..."
              class="comment-textarea"
            ></textarea>
            <button 
              @click="addComment"
              :disabled="!newComment.trim()"
              class="btn btn-add-comment"
            >
              💬 Publier
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 📤 MODALE SOUMISSION DEVOIR (ÉTUDIANTS) -->
    <div v-if="showSubmissionModal" class="modal-overlay">
      <div class="modal">
        <div class="modal-header">
          <h3>📤 Soumettre le devoir - {{ selectedCourse?.title }}</h3>
          <button @click="closeSubmissionModal" class="btn-close">✕</button>
        </div>
        <div class="modal-body">
          <div class="deadline-info" :class="{ 'expired': isAssignmentExpired(selectedCourse) }">
            <p>📅 Date limite: <strong>{{ formatDate(selectedCourse?.deadline) }}</strong></p>
            <p v-if="isAssignmentExpired(selectedCourse)" class="expired-message">
              ❌ La date limite est dépassée
            </p>
          </div>
          
          <div class="file-upload">
            <input 
              type="file" 
              @change="handleSubmissionFileSelect"
              class="file-input"
              id="submission-upload"
              multiple
              :disabled="isAssignmentExpired(selectedCourse)"
            >
            <label for="submission-upload" class="file-label" :class="{ 'disabled': isAssignmentExpired(selectedCourse) }">
              📎 Choisir les fichiers à soumettre
            </label>
            <div v-if="submissionFiles.length > 0" class="submission-files">
              <p>📁 Fichiers sélectionnés:</p>
              <ul>
                <li v-for="(file, index) in submissionFiles" :key="index">
                  ✅ {{ file.name }} ({{ formatFileSize(file.size) }})
                </li>
              </ul>
            </div>
          </div>

          <textarea 
            v-model="submissionComment"
            placeholder="Commentaire (optionnel)..."
            class="form-textarea"
            :disabled="isAssignmentExpired(selectedCourse)"
          ></textarea>

          <button 
            @click="submitAssignment"
            :disabled="submissionFiles.length === 0 || isAssignmentExpired(selectedCourse)"
            class="btn btn-submit-assignment"
            :class="{ 'disabled': isAssignmentExpired(selectedCourse) }"
          >
            📤 Soumettre le devoir
          </button>
        </div>
      </div>
    </div>

    <!-- 📋 MODALE SOUMISSIONS (PROFESSEURS) -->
    <div v-if="showSubmissionsModal" class="modal-overlay">
      <div class="modal large">
        <div class="modal-header">
          <h3>📋 Soumissions - {{ selectedCourse?.title }}</h3>
          <button @click="closeSubmissionsModal" class="btn-close">✕</button>
        </div>
        <div class="modal-body">
          <div class="submissions-info">
            <p>📅 Date limite: <strong>{{ formatDate(selectedCourse?.deadline) }}</strong></p>
            <p>👥 Total des soumissions: <strong>{{ getCourseSubmissions(selectedCourse?.id).length }}</strong></p>
          </div>
          
          <div v-if="getCourseSubmissions(selectedCourse?.id).length === 0" class="no-submissions">
            <div class="empty-icon">📭</div>
            <h4>Aucune soumission pour le moment</h4>
            <p>Les étudiants n'ont pas encore soumis ce devoir.</p>
          </div>
          
          <div v-else class="submissions-list">
            <div 
              v-for="submission in getCourseSubmissions(selectedCourse?.id)" 
              :key="submission.id"
              class="submission-item"
              :class="{ 'graded': submission.graded }"
            >
              <div class="submission-header">
                <div class="student-info">
                  <strong>👤 {{ submission.studentName }}</strong>
                  <span class="student-email">{{ submission.studentEmail }}</span>
                </div>
                <div class="submission-meta">
                  <span class="submission-date">📅 {{ formatDate(submission.submissionDate) }}</span>
                  <span v-if="submission.graded" class="grade-badge" :class="getGradeClass(submission.grade)">
                    🎯 {{ submission.grade }}/20
                  </span>
                  <span v-else class="status-pending">⏳ En attente</span>
                </div>
              </div>
              
              <div v-if="submission.comment" class="submission-comment">
                <strong>💬 Commentaire étudiant:</strong>
                <p>{{ submission.comment }}</p>
              </div>
              
              <div class="submission-files">
                <p><strong>📁 Fichiers soumis ({{ submission.files.length }}):</strong></p>
                <ul>
                  <li v-for="(file, index) in submission.files" :key="index">
                    📄 {{ file.name }} <span class="file-size">({{ formatFileSize(file.size) }})</span>
                  </li>
                </ul>
              </div>
              
              <div v-if="submission.feedback" class="submission-feedback">
                <strong>📝 Feedback:</strong>
                <p>{{ submission.feedback }}</p>
              </div>
              
              <div class="submission-actions">
                <button class="btn btn-download" @click="downloadSubmission(submission)">
                  📥 Télécharger
                </button>
                <button class="btn btn-grade" @click="gradeSubmission(submission)">
                  {{ submission.graded ? '📝 Modifier note' : '🎯 Noter' }}
                </button>
                <button 
                  v-if="submission.graded" 
                  class="btn btn-view-grade"
                  @click="viewGradeDetails(submission)"
                >
                  📊 Détails
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 📄 MODALE VISIONNAGE PDF -->
    <div v-if="showPdfModal" class="modal-overlay">
      <div class="modal large">
        <div class="modal-header">
          <h3>📄 {{ selectedCourse?.title }}</h3>
          <button @click="closePdfModal" class="btn-close">✕</button>
        </div>
        <div class="modal-body pdf-viewer">
          <iframe 
            v-if="selectedCourse?.fileData"
            :src="selectedCourse.fileData"
            width="100%"
            height="600"
            frameborder="0"
          ></iframe>
          <div v-else class="no-preview">
            <p>📄 Aperçu non disponible</p>
            <button @click="downloadContent(selectedCourse)" class="btn btn-download">
              📥 Télécharger le PDF
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 🖼️ MODALE VISIONNAGE IMAGE -->
    <div v-if="showImageModal" class="modal-overlay">
      <div class="modal large">
        <div class="modal-header">
          <h3>🖼️ {{ selectedCourse?.title }}</h3>
          <button @click="closeImageModal" class="btn-close">✕</button>
        </div>
        <div class="modal-body image-viewer">
          <img 
            v-if="selectedCourse?.fileData"
            :src="selectedCourse.fileData" 
            :alt="selectedCourse.title"
            class="image-preview"
          >
          <div v-else class="no-preview">
            <p>🖼️ Aperçu non disponible</p>
            <button @click="downloadContent(selectedCourse)" class="btn btn-download">
              📥 Télécharger l'image
            </button>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script>
import { useAuthStore } from '@/stores/auth'
import { useCoursesStore } from '@/stores/courses'

export default {
  name: 'Courses',
  data() {
    return {
      searchQuery: '',
      selectedType: '',
      selectedCategory: '',
      uploadMessage: '',
      uploadError: false,
      courseData: {
        title: '',
        description: '',
        type: '',
        file: null,
        url: '',
        deadline: '',
        category: ''
      },
      // Modales
      showCommentsModal: false,
      showSubmissionModal: false,
      showSubmissionsModal: false,
      showPdfModal: false,
      showImageModal: false,
      selectedCourse: null,
      newComment: '',
      submissionFiles: [],
      submissionComment: '',
      // ✅ NOUVEAU: Filtre favoris
      showFavoritesOnly: false,
      // ✅ STOCKAGE DES SOUMISSIONS
      submissions: JSON.parse(localStorage.getItem('courseSubmissions')) || [],
      // 📚 COURS DE DÉMONSTRATION
      demoCourses: [
        {
          id: 1,
          emoji: '⚡',
          title: 'Vue.js Débutant',
          description: 'Apprenez les bases de Vue.js en pratiquant',
          category: 'Développement Web',
          duration: '10h',
          students: '1,250',
          price: '💰 Gratuit'
        },
        {
          id: 2,
          emoji: '🎨',
          title: 'JavaScript Moderne',
          description: 'Maîtrisez ES6+ et les nouvelles fonctionnalités',
          category: 'Développement Web', 
          duration: '15h',
          students: '890',
          price: '💳 29.99€'
        },
        {
          id: 3,
          emoji: '🔧',
          title: 'Node.js & Express',
          description: 'Créez des APIs RESTful robustes',
          category: 'Backend',
          duration: '20h', 
          students: '670',
          price: '💳 39.99€'
        }
      ],
      // ✅ AJOUT: Stockage local pour les commentaires
      localComments: []
    }
  },
  setup() {
    const authStore = useAuthStore()
    const coursesStore = useCoursesStore()
    return { authStore, coursesStore }
  },
  computed: {
    // 🎯 CATÉGORIES UNIQUES
    categories() {
      return [...new Set(this.coursesStore.courses.map(course => course.category))]
    },
    
    // ✅ NOUVEAU: Cours favoris
    favoriteCourses() {
      return this.coursesStore.favoriteCourses
    },
    
    // 🔍 COURS FILTRÉS AVEC FAVORIS
    filteredCourses() {
      let courses = this.showFavoritesOnly 
        ? this.coursesStore.favoriteCourses 
        : this.coursesStore.courses
        
      return courses.filter(course => {
        const matchesSearch = course.title
          .toLowerCase()
          .includes(this.searchQuery.toLowerCase()) ||
          course.description.toLowerCase().includes(this.searchQuery.toLowerCase())
        
        const matchesType = !this.selectedType || 
          (course.type === this.selectedType)
        
        const matchesCategory = !this.selectedCategory || 
          (course.category === this.selectedCategory)
        
        return matchesSearch && matchesType && matchesCategory
      })
    },

    // 📁 AFFICHER INPUT FICHIER
    showFileInput() {
      return this.courseData.type && this.courseData.type !== 'video'
    }
  },
  methods: {
    // 📁 SÉLECTION DE FICHIER
    handleFileSelect(event) {
      const file = event.target.files[0]
      if (file) {
        this.courseData.file = file
        this.uploadMessage = ''
        this.uploadError = false
      }
    },

    // 🔄 RÉINITIALISER INPUT FICHIER
    resetFileInput() {
      this.courseData.file = null
      this.courseData.url = ''
      this.courseData.deadline = ''
      this.uploadMessage = ''
      this.uploadError = false
    },

    // 📋 GET FILE ACCEPT
    getFileAccept() {
      const acceptTypes = {
        pdf: '.pdf',
        word: '.doc,.docx,.txt,.rtf',
        excel: '.xls,.xlsx,.csv',
        powerpoint: '.ppt,.pptx',
        audio: 'audio/*',
        archive: '.zip,.rar,.7z',
        code: '.js,.ts,.html,.css,.py,.java,.cpp,.c,.php,.json,.xml',
        image: 'image/*',
        assignment: '*'
      }
      return acceptTypes[this.courseData.type] || '*'
    },

    // 🏷️ GET FILE LABEL
    getFileLabel() {
      const labels = {
        pdf: '📎 Choisir un fichier PDF',
        word: '📝 Choisir un document texte',
        excel: '📊 Choisir un fichier Excel',
        powerpoint: '📽️ Choisir une présentation PowerPoint',
        audio: '🎵 Choisir un fichier audio',
        archive: '🗂️ Choisir une archive',
        code: '💻 Choisir des fichiers code',
        image: '🖼️ Choisir une image',
        assignment: '📋 Choisir les fichiers du devoir'
      }
      return labels[this.courseData.type] || '📁 Choisir un fichier'
    },

    // 🚀 UPLOAD DU CONTENU
    async handleUpload() {
      try {
        // Validation selon le type
        if (this.courseData.type === 'video') {
          if (!this.courseData.url) {
            throw new Error('Veuillez entrer une URL de vidéo')
          }
        } else if (this.courseData.type === 'assignment') {
          if (!this.courseData.deadline) {
            throw new Error('Veuillez définir une date limite')
          }
        } else if (!this.courseData.file) {
          throw new Error('Veuillez sélectionner un fichier')
        }

        const uploadData = {
          ...this.courseData,
          uploader: this.authStore.user?.name || 'Professeur',
          uploadDate: new Date().toISOString(),
          fileName: this.courseData.file?.name || '',
          fileSize: this.courseData.file?.size || 0,
          fileUrl: this.courseData.url || null,
          comments: [],
          published: true
        }

        await this.coursesStore.addCourse(uploadData)
        
        this.uploadMessage = '✅ Contenu publié avec succès !'
        this.uploadError = false
        
        // Réinitialiser le formulaire
        this.courseData = {
          title: '',
          description: '',
          type: '',
          file: null,
          url: '',
          deadline: '',
          category: ''
        }
        document.querySelectorAll('input[type="file"]').forEach(input => input.value = '')
        
      } catch (error) {
        this.uploadMessage = '❌ Erreur: ' + error.message
        this.uploadError = true
      }
    },

    // 👁️ VISUALISER LE CONTENU - SOLUTION DIRECTE
    async viewContent(course) {
      try {
        console.log('🔄 Tentative de visualisation:', course.type, course.title)
        
        // 🐛 DEBUG: Vérifier ce qu'il y a dans le cours
        console.log('Données du cours:', {
          type: course.type,
          hasFileData: !!course.fileData,
          fileDataLength: course.fileData ? course.fileData.length : 0,
          hasUrl: !!course.url,
          url: course.url
        })

        if (course.type === 'video') {
          if (course.url && course.url.startsWith('http')) {
            window.open(course.url, '_blank')
          } else {
            // Simulation pour les démos
            alert('🎥 Ceci est une démo vidéo. En production, une vraie URL serait utilisée.\n\nURL simulée: ' + (course.url || 'https://exemple.com/video'))
          }
          return
        }

        // Pour tous les autres types avec fichier
        if (course.fileData && course.fileData.startsWith('data:')) {
          console.log('📄 Ouverture directe du fichier base64')
          
          // ✅ SOLUTION SIMPLE : Ouvrir directement le data URL
          const newWindow = window.open('', '_blank')
          if (!newWindow) {
            throw new Error('Le navigateur a bloqué la fenêtre popup. Autorisez les popups pour ce site.')
          }

          // Créer une page simple pour afficher le fichier
          if (course.type === 'pdf') {
            newWindow.document.write(`
              <!DOCTYPE html>
              <html>
                <head>
                  <title>${course.title}</title>
                  <style>
                    body { margin: 0; padding: 20px; background: #2c3e50; color: white; }
                    .container { max-width: 1200px; margin: 0 auto; background: white; color: black; border-radius: 10px; overflow: hidden; }
                    .header { background: #3498db; color: white; padding: 20px; text-align: center; }
                    .content { padding: 20px; }
                    iframe { width: 100%; height: 80vh; border: none; }
                    .download-btn { display: inline-block; background: #27ae60; color: white; padding: 10px 20px; border-radius: 5px; text-decoration: none; margin: 10px 0; }
                  </style>
                </head>
                <body>
                  <div class="container">
                    <div class="header">
                      <h1>${course.title}</h1>
                      <p>📄 Document PDF - Visualisation</p>
                    </div>
                    <div class="content">
                      <iframe src="${course.fileData}"></iframe>
                      <br>
                      <a href="${course.fileData}" download="${course.title || 'document'}.pdf" class="download-btn">
                        📥 Télécharger le PDF
                      </a>
                    </div>
                  </div>
                </body>
              </html>
            `)
          }
          else if (course.type === 'image') {
            newWindow.document.write(`
              <!DOCTYPE html>
              <html>
                <head>
                  <title>${course.title}</title>
                  <style>
                    body { margin: 0; padding: 40px; background: #34495e; display: flex; justify-content: center; align-items: center; min-height: 100vh; }
                    .container { background: white; padding: 30px; border-radius: 15px; box-shadow: 0 10px 30px rgba(0,0,0,0.3); text-align: center; max-width: 90vw; }
                    h1 { color: #2c3e50; margin-bottom: 20px; }
                    img { max-width: 100%; max-height: 70vh; border-radius: 10px; box-shadow: 0 5px 15px rgba(0,0,0,0.2); }
                    .download-btn { display: inline-block; background: #e74c3c; color: white; padding: 12px 25px; border-radius: 8px; text-decoration: none; margin-top: 20px; font-weight: bold; }
                  </style>
                </head>
                <body>
                  <div class="container">
                    <h1>${course.title}</h1>
                    <img src="${course.fileData}" alt="${course.title}" />
                    <br>
                    <a href="${course.fileData}" download="${course.title || 'image'}.jpg" class="download-btn">
                      📥 Télécharger l'image
                    </a>
                  </div>
                </body>
              </html>
            `)
          }
          else {
            // Pour les autres types, afficher un message avec option de téléchargement
            newWindow.document.write(`
              <!DOCTYPE html>
              <html>
                <head>
                  <title>${course.title}</title>
                  <style>
                    body { margin: 0; padding: 40px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; font-family: Arial, sans-serif; }
                    .container { max-width: 600px; margin: 0 auto; background: rgba(255,255,255,0.1); padding: 40px; border-radius: 20px; backdrop-filter: blur(10px); text-align: center; }
                    h1 { margin-bottom: 20px; }
                    .icon { font-size: 4rem; margin-bottom: 20px; }
                    .download-btn { display: inline-block; background: #27ae60; color: white; padding: 15px 30px; border-radius: 10px; text-decoration: none; margin: 20px 0; font-size: 1.1rem; font-weight: bold; }
                    .info { background: rgba(255,255,255,0.2); padding: 20px; border-radius: 10px; margin: 20px 0; }
                  </style>
                </head>
                <body>
                  <div class="container">
                    <div class="icon">📁</div>
                    <h1>${course.title}</h1>
                    <div class="info">
                      <p><strong>Type:</strong> ${course.type}</p>
                      <p><strong>Fichier:</strong> ${course.fileName || 'Non spécifié'}</p>
                      <p><strong>Taille:</strong> ${this.formatFileSize(course.fileSize)}</p>
                    </div>
                    <p>Ce type de fichier est mieux visualisé après téléchargement.</p>
                    <a href="${course.fileData}" download="${course.fileName || course.title}" class="download-btn">
                      📥 Télécharger le fichier
                    </a>
                  </div>
                </body>
              </html>
            `)
          }
          
          newWindow.document.close()
          console.log('✅ Fenêtre ouverte avec succès')
          
        } else if (course.url) {
          // Si pas de fileData mais une URL
          window.open(course.url, '_blank')
        } else {
          throw new Error('Aucun fichier ou URL disponible pour ce cours')
        }

      } catch (error) {
        console.error('❌ Erreur viewContent:', error)
        
        // Message d'erreur plus explicite
        let errorMessage = 'Impossible d\'ouvrir le fichier. '
        
        if (error.message.includes('popup')) {
          errorMessage += 'Veuillez autoriser les fenêtres popup pour ce site.'
        } else if (!course.fileData) {
          errorMessage += 'Le fichier n\'est pas disponible.'
        } else {
          errorMessage += error.message
        }
        
        alert(`❌ ${errorMessage}`)
      }
    },

    // 📖 VOIR DÉTAILS DEVOIR
    viewAssignmentDetails(course) {
      const details = `
📋 ${course.title}
📄 ${course.description}
📅 Date limite: ${this.formatDate(course.deadline)}
👤 Uploadé par: ${course.uploader}
📁 Fichier: ${course.fileName || 'Aucun fichier'}
💾 Taille: ${this.formatFileSize(course.fileSize)}
      `.trim()

      alert(details)
    },

    // 📥 TÉLÉCHARGER LE CONTENU - FONCTION CORRIGÉE
    async downloadContent(course) {
      try {
        console.log('📥 Téléchargement:', course.title)
        
        // ✅ CORRECTION: Utiliser la méthode du store
        await this.coursesStore.downloadFile(course)
        
      } catch (error) {
        console.error('❌ Erreur téléchargement:', error)
        alert('Erreur lors du téléchargement: ' + error.message)
      }
    },

    // ✏️ MODIFIER LE CONTENU (PROFESSEURS)
    editContent(course) {
      this.courseData = { ...course }
      this.uploadMessage = '✏️ Modifiez le contenu ci-dessus'
    },

    // 🗑️ SUPPRIMER LE CONTENU (PROFESSEURS)
    async deleteContent(courseId) {
      if (confirm('Êtes-vous sûr de vouloir supprimer ce contenu ?')) {
        try {
          await this.coursesStore.deleteCourse(courseId)
        } catch (error) {
          alert('Erreur lors de la suppression: ' + error.message)
        }
      }
    },

    // 🔒 EXIGER L'AUTHENTIFICATION
    requireAuth() {
      alert('🔒 Veuillez vous connecter pour accéder à cette fonctionnalité')
      this.$router.push('/profile')
    },

    // 💾 FORMATAGE TAILLE FICHIER
    formatFileSize(bytes) {
      if (!bytes) return '0 Bytes'
      const k = 1024
      const sizes = ['Bytes', 'KB', 'MB', 'GB']
      const i = Math.floor(Math.log(bytes) / Math.log(k))
      return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
    },

    // 📅 FORMATAGE DATE
    formatDate(dateString) {
      if (!dateString) return ''
      return new Date(dateString).toLocaleDateString('fr-FR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    },

    // 🎯 ICONES PAR TYPE
    getTypeIcon(type) {
      const icons = {
        pdf: '📄',
        word: '📝',
        excel: '📊',
        powerpoint: '📽️',
        audio: '🎧',
        video: '🎥',
        assignment: '📋',
        archive: '🗂️',
        code: '💻',
        image: '🖼️'
      }
      return icons[type] || '📁'
    },

    // 🏷️ LABELS PAR TYPE
    getTypeLabel(type) {
      const labels = {
        pdf: 'PDF',
        word: 'Document',
        excel: 'Excel',
        powerpoint: 'PowerPoint',
        audio: 'Audio',
        video: 'Vidéo',
        assignment: 'Devoir',
        archive: 'Archive',
        code: 'Code',
        image: 'Image'
      }
      return labels[type] || 'Fichier'
    },

    // 👁️ TEXTE BOUTON VISIONNAGE
    getViewButtonText(type) {
      const texts = {
        pdf: '👁️ Voir',
        word: '📥 Télécharger',
        excel: '📥 Télécharger',
        powerpoint: '📥 Télécharger',
        audio: '🎵 Écouter',
        video: '🎥 Regarder',
        assignment: '📖 Consulter',
        archive: '📥 Télécharger',
        code: '📥 Télécharger',
        image: '🖼️ Voir'
      }
      return texts[type] || '👁️ Voir'
    },

    // 🔗 EXTRACTION DOMAINE URL
    getDomainFromUrl(url) {
      try {
        const domain = new URL(url).hostname
        return domain.replace('www.', '')
      } catch {
        return url.substring(0, 30) + '...'
      }
    },

    // ⏰ VÉRIFIER SI DEVOIR EXPIRÉ
    isAssignmentExpired(course) {
      if (!course || course.type !== 'assignment' || !course.deadline) return false
      return new Date() > new Date(course.deadline)
    },

    // 💬 GESTION COMMENTAIRES - FONCTIONS CORRIGÉES
    openCommentsModal(course) {
      this.selectedCourse = course
      this.showCommentsModal = true
    },

    closeCommentsModal() {
      this.showCommentsModal = false
      this.selectedCourse = null
      this.newComment = ''
    },

    addComment() {
      if (this.newComment.trim() && this.selectedCourse) {
        const comment = {
          id: Date.now(),
          author: this.authStore.user?.name || 'Utilisateur',
          text: this.newComment,
          date: new Date().toISOString()
        }
        
        // ✅ CORRECTION: Ajouter le commentaire au cours
        if (!this.selectedCourse.comments) {
          this.selectedCourse.comments = []
        }
        this.selectedCourse.comments.push(comment)
        
        this.newComment = ''
        alert('💬 Commentaire ajouté avec succès!')
      }
    },

    deleteComment(courseId, commentId) {
      if (this.selectedCourse && this.selectedCourse.comments) {
        this.selectedCourse.comments = this.selectedCourse.comments.filter(
          comment => comment.id !== commentId
        )
      }
    },

    viewAllComments(course) {
      this.openCommentsModal(course)
    },

    // 📤 GESTION DEVOIRS ÉTUDIANTS - FONCTIONS CORRIGÉES
    getSubmissionStatus(courseId) {
      return this.submissions.some(
        submission => submission.courseId === courseId && 
        submission.studentId === this.authStore.user?.id
      )
    },

    openSubmissionModal(course) {
      this.selectedCourse = course
      this.showSubmissionModal = true
    },

    closeSubmissionModal() {
      this.showSubmissionModal = false
      this.selectedCourse = null
      this.submissionFiles = []
      this.submissionComment = ''
    },

    handleSubmissionFileSelect(event) {
      this.submissionFiles = Array.from(event.target.files)
    },

    // 📤 SOUMETTRE UN DEVOIR - CORRIGÉ
    submitAssignment() {
      if (this.submissionFiles.length === 0) {
        alert('Veuillez sélectionner au moins un fichier')
        return
      }

      if (this.isAssignmentExpired(this.selectedCourse)) {
        alert('❌ La date limite est dépassée. Vous ne pouvez plus soumettre ce devoir.')
        return
      }

      try {
        const submission = {
          id: Date.now(),
          courseId: this.selectedCourse.id,
          courseTitle: this.selectedCourse.title,
          studentId: this.authStore.user?.id,
          studentName: this.authStore.user?.name || 'Étudiant',
          studentEmail: this.authStore.user?.email,
          files: this.submissionFiles.map(file => ({
            name: file.name,
            size: file.size,
            type: file.type,
            lastModified: file.lastModified
          })),
          comment: this.submissionComment,
          submissionDate: new Date().toISOString(),
          status: 'submitted',
          graded: false,
          grade: null,
          feedback: null
        }
        
        // ✅ AJOUTER À LA LISTE DES SOUMISSIONS
        this.submissions.push(submission)
        
        // ✅ SAUVEGARDER DANS LE LOCALSTORAGE
        localStorage.setItem('courseSubmissions', JSON.stringify(this.submissions))
        
        console.log('✅ Devoir soumis:', submission)
        
        this.closeSubmissionModal()
        
        // ✅ MESSAGE DE CONFIRMATION
        alert(`✅ Devoir soumis avec succès !
📅 Soumis le: ${new Date().toLocaleString('fr-FR')}
📁 Fichiers: ${this.submissionFiles.length}
💬 Commentaire: ${this.submissionComment || 'Aucun'}`)
        
      } catch (error) {
        console.error('❌ Erreur soumission:', error)
        alert('❌ Erreur lors de la soumission: ' + error.message)
      }
    },

    viewSubmission(courseId) {
      const submission = this.submissions.find(
        s => s.courseId === courseId && s.studentId === this.authStore.user?.id
      )
      if (submission) {
        alert(`Votre soumission du ${this.formatDate(submission.submissionDate)}\nCommentaire: ${submission.comment || 'Aucun'}`)
      }
    },

    // 📋 GESTION SOUMISSIONS PROFESSEURS - FONCTIONS CORRIGÉES
    getSubmissionCount(courseId) {
      return this.submissions.filter(
        submission => submission.courseId === courseId
      ).length
    },

    getCourseSubmissions(courseId) {
      return this.submissions.filter(
        submission => submission.courseId === courseId
      )
    },

    // 👁️ VOIR LES SOUMISSIONS (PROFESSEURS)
    viewSubmissions(course) {
      this.selectedCourse = course
      const submissions = this.getCourseSubmissions(course.id)
      
      console.log('📋 Soumissions pour le cours:', course.title, submissions)
      
      if (submissions.length === 0) {
        alert('📭 Aucune soumission pour ce devoir pour le moment.')
        return
      }
      
      this.showSubmissionsModal = true
    },

    closeSubmissionsModal() {
      this.showSubmissionsModal = false
      this.selectedCourse = null
    },

    // 📥 TÉLÉCHARGER UNE SOUMISSION (SIMULATION)
    downloadSubmission(submission) {
      try {
        // Simulation de téléchargement
        const fileList = submission.files.map(f => `• ${f.name} (${this.formatFileSize(f.size)})`).join('\n')
        
        alert(`📥 Téléchargement de la soumission de ${submission.studentName}
        
📅 Soumis le: ${this.formatDate(submission.submissionDate)}
📁 Fichiers:
${fileList}
💬 Commentaire: ${submission.comment || 'Aucun'}

En production, les fichiers seraient téléchargés depuis le serveur.`)
        
      } catch (error) {
        alert('❌ Erreur de téléchargement: ' + error.message)
      }
    },

    // 🎯 NOTER UNE SOUMISSION
    gradeSubmission(submission) {
      const grade = prompt(`📝 Noter la soumission de ${submission.studentName} (0-20):`, submission.grade || '')
      
      if (grade !== null && grade !== '') {
        const numericGrade = parseFloat(grade)
        if (isNaN(numericGrade) || numericGrade < 0 || numericGrade > 20) {
          alert('❌ Veuillez entrer une note valide entre 0 et 20')
          return
        }
        
        // ✅ METTRE À JOUR LA NOTE
        submission.grade = numericGrade
        submission.graded = true
        submission.feedback = prompt('💬 Commentaire (optionnel):', submission.feedback || '') || null
        
        // ✅ SAUVEGARDER LES MODIFICATIONS
        localStorage.setItem('courseSubmissions', JSON.stringify(this.submissions))
        
        alert(`✅ Note ${numericGrade}/20 attribuée à ${submission.studentName}`)
        
        // ✅ RAFRAÎCHIR L'AFFICHAGE
        this.showSubmissionsModal = false
        setTimeout(() => {
          this.showSubmissionsModal = true
        }, 100)
      }
    },

    // 🎯 CLASSIFICATION DES NOTES
    getGradeClass(grade) {
      if (grade >= 16) return 'grade-excellent'
      if (grade >= 14) return 'grade-good'
      if (grade >= 10) return 'grade-average'
      return 'grade-poor'
    },

    // 📊 VOIR LES DÉTAILS D'UNE NOTE
    viewGradeDetails(submission) {
      alert(`📊 Détails de la note - ${submission.studentName}

🎯 Note: ${submission.grade}/20
📝 Feedback: ${submission.feedback || 'Aucun'}
📅 Soumis le: ${this.formatDate(submission.submissionDate)}
📁 Fichiers: ${submission.files.length}

${submission.comment ? `💬 Commentaire étudiant: ${submission.comment}` : ''}`)
    },

    // 📄 GESTION MODALES PDF/IMAGE
    closePdfModal() {
      this.showPdfModal = false
      this.selectedCourse = null
    },

    closeImageModal() {
      this.showImageModal = false
      this.selectedCourse = null
    },

    // ✅ NOUVEAU: Basculer favori
    async toggleFavorite(courseId) {
      try {
        await this.coursesStore.toggleFavorite(courseId)
        
        // Feedback visuel
        const course = this.coursesStore.courses.find(c => c.id === courseId)
        if (course) {
          if (this.coursesStore.isCourseFavorite(courseId)) {
            console.log(`⭐ Cours "${course.title}" ajouté aux favoris`)
          } else {
            console.log(`📝 Cours "${course.title}" retiré des favoris`)
          }
        }
      } catch (error) {
        console.error('Erreur gestion favoris:', error)
        alert('Erreur lors de la gestion des favoris: ' + error.message)
      }
    },
    
    // ✅ NOUVEAU: Vérifier si cours favori
    isCourseFavorite(courseId) {
      return this.coursesStore.isCourseFavorite(courseId)
    },
    
    // ✅ NOUVEAU: Basculer filtre favoris
    toggleFavoritesFilter() {
      this.showFavoritesOnly = !this.showFavoritesOnly
    },

    // 🐛 MÉTHODE DE DÉBOGAGE TEMPORAIRE
    debugCourseFiles() {
      console.log('=== DÉBOGAGE COURS ===')
      this.coursesStore.courses.forEach((course, index) => {
        console.log(`Cours ${index + 1}:`, {
          title: course.title,
          type: course.type,
          hasFileData: !!course.fileData,
          fileDataLength: course.fileData ? course.fileData.length : 0,
          fileName: course.fileName,
          fileSize: course.fileSize
        })
      })
    }
  },
  async mounted() {
    try {
      await this.coursesStore.loadCourses()
      this.debugCourseFiles() // 🐛 Débogage temporaire
    } catch (error) {
      console.error('Erreur chargement cours:', error)
    }
  }
}
</script>

<style scoped>
/* VOTRE CSS EXISTANT RESTE IDENTIQUE */
.courses-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 2rem 0;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.page-title {
  text-align: center;
  color: white;
  font-size: 2.5rem;
  margin-bottom: 2rem;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
}

/* 🔐 SECTION AUTHENTIFICATION */
.auth-alert {
  background: white;
  padding: 2rem;
  border-radius: 15px;
  text-align: center;
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
  margin-bottom: 2rem;
}

.auth-alert p {
  font-size: 1.2rem;
  margin-bottom: 1rem;
  color: #4a5568;
}

/* 📤 SECTION UPLOAD */
.upload-section {
  background: white;
  padding: 2rem;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
  margin-bottom: 2rem;
}

.upload-section h2 {
  color: #2d3748;
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
}

.upload-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.form-input, .form-select, .form-textarea {
  padding: 0.75rem;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.form-input:focus, .form-select:focus, .form-textarea:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.form-textarea {
  min-height: 100px;
  resize: vertical;
}

/* 📁 UPLOAD DE FICHIER */
.file-upload {
  position: relative;
}

.file-input {
  position: absolute;
  opacity: 0;
  width: 0.1px;
  height: 0.1px;
}

.file-label {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  background: #667eea;
  color: white;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;
  border: 2px dashed #667eea;
}

.file-label:hover {
  background: #5a67d8;
  transform: translateY(-2px);
}

.file-name {
  display: block;
  margin-top: 0.5rem;
  color: #48bb78;
  font-weight: 500;
}

/* 🔧 FILTRES */
.filters {
  display: grid;
  grid-template-columns: 1fr auto auto auto;
  gap: 1rem;
  margin-bottom: 2rem;
  background: white;
  padding: 1.5rem;
  border-radius: 15px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

.search-input, .type-select, .category-select {
  padding: 0.75rem;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 1rem;
}

/* ✅ NOUVEAU: Bouton filtre favoris */
.favorites-filter-btn {
  padding: 0.75rem 1.5rem;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  background: white;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 500;
  font-size: 0.9rem;
}

.favorites-filter-btn:hover {
  border-color: #667eea;
  transform: translateY(-2px);
}

.favorites-filter-btn.active {
  background: #fff3cd;
  border-color: #ffc107;
  color: #856404;
}

/* ✅ NOUVEAU: Section aperçu favoris */
.favorites-quick-access {
  background: linear-gradient(135deg, #fff3cd, #ffeaa7);
  border: 2px solid #ffd43b;
  border-radius: 15px;
  padding: 1.5rem;
  margin-bottom: 2rem;
}

.favorites-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.favorites-header h3 {
  color: #856404;
  margin: 0;
  font-size: 1.3rem;
}

.btn-view-all-favorites {
  background: #ffc107;
  color: #856404;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;
}

.btn-view-all-favorites:hover {
  background: #ffca2c;
  transform: translateY(-2px);
}

.favorites-preview {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.favorite-course-preview {
  background: white;
  border-radius: 8px;
  padding: 1rem;
  border: 1px solid #ffeaa7;
  transition: all 0.3s ease;
}

.favorite-course-preview:hover {
  transform: translateX(5px);
  box-shadow: 0 4px 12px rgba(255, 193, 7, 0.2);
}

.favorite-preview-content {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.favorite-icon {
  font-size: 1.2rem;
  color: #ffc107;
}

.favorite-title {
  flex: 1;
  color: #2c3e50;
  font-weight: 500;
}

.btn-remove-favorite {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 0.9rem;
  opacity: 0.7;
  transition: opacity 0.3s ease;
}

.btn-remove-favorite:hover {
  opacity: 1;
  transform: scale(1.1);
}

/* ✅ NOUVEAU: Bouton favori dans les cartes */
.favorite-btn {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: rgba(255, 255, 255, 0.9);
  border: 2px solid #e2e8f0;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 1.2rem;
  z-index: 10;
}

.favorite-btn:hover {
  background: white;
  border-color: #ffc107;
  transform: scale(1.1);
}

.favorite-btn.favorited {
  background: #fff3cd;
  border-color: #ffc107;
  color: #ffc107;
}

/* ✅ NOUVEAU: Animation pour l'ajout aux favoris */
@keyframes favoritePop {
  0% { transform: scale(1); }
  50% { transform: scale(1.3); }
  100% { transform: scale(1); }
}

.favorite-btn.favorited {
  animation: favoritePop 0.3s ease;
}

/* ✅ NOUVEAU: État vide pour les favoris */
.empty-favorites {
  text-align: center;
  padding: 3rem;
  color: #7f8c8d;
}

.empty-favorites-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
  opacity: 0.5;
}

/* 📦 GRILLE DES COURS */
.courses-section {
  background: white;
  padding: 2rem;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
}

.courses-section h2 {
  color: #2d3748;
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
}

.teacher-badge, .student-badge {
  font-size: 0.8rem;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-weight: 500;
}

.teacher-badge {
  background: #ed8936;
  color: white;
}

.student-badge {
  background: #4299e1;
  color: white;
}

.courses-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 1.5rem;
}

/* 🎴 CARTE DE COURS */
.course-card {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  border-left: 4px solid #667eea;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.course-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.15);
}

.course-card.pdf {
  border-left-color: #e53e3e;
}

.course-card.word {
  border-left-color: #2b6cb0;
}

.course-card.excel {
  border-left-color: #22543d;
}

.course-card.powerpoint {
  border-left-color: #c05621;
}

.course-card.audio {
  border-left-color: #805ad5;
}

.course-card.video {
  border-left-color: #d69e2e;
}

.course-card.assignment {
  border-left-color: #e53e3e;
}

.course-card.archive {
  border-left-color: #744210;
}

.course-card.code {
  border-left-color: #1a365d;
}

.course-card.image {
  border-left-color: #b83280;
}

.course-icon {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #667eea, #764ba2);
}

.course-card.pdf .course-icon {
  background: linear-gradient(135deg, #e53e3e, #c53030);
}

.course-card.word .course-icon {
  background: linear-gradient(135deg, #2b6cb0, #2c5282);
}

.course-card.excel .course-icon {
  background: linear-gradient(135deg, #22543d, #1a4731);
}

.course-card.powerpoint .course-icon {
  background: linear-gradient(135deg, #c05621, #9c4221);
}

.course-card.audio .course-icon {
  background: linear-gradient(135deg, #805ad5, #6b46c1);
}

.course-card.video .course-icon {
  background: linear-gradient(135deg, #d69e2e, #b7791f);
}

.course-card.assignment .course-icon {
  background: linear-gradient(135deg, #e53e3e, #c53030);
}

.course-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.course-type {
  background: #e2e8f0;
  color: #4a5568;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
}

.course-category {
  background: #bee3f8;
  color: #2b6cb0;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
}

.uploader-badge {
  background: #fed7d7;
  color: #c53030;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
}

.course-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 0.5rem;
}

.course-description {
  color: #718096;
  margin-bottom: 1rem;
  line-height: 1.5;
}

.course-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1rem;
  font-size: 0.85rem;
  color: #718096;
}

.course-meta span {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.deadline {
  color: #e53e3e;
  font-weight: 500;
}

/* 🎯 ACTIONS */
.course-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
}

.btn {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 6px;
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
}

.btn:hover {
  transform: translateY(-2px);
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.btn-primary {
  background: #667eea;
  color: white;
}

.btn-upload {
  background: #48bb78;
  color: white;
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
}

.btn-view {
  background: #4299e1;
  color: white;
}

.btn-download {
  background: #38a169;
  color: white;
}

.btn-edit {
  background: #ed8936;
  color: white;
}

.btn-delete {
  background: #e53e3e;
  color: white;
}

.btn-comment {
  background: #9f7aea;
  color: white;
}

.btn-submit {
  background: #48bb78;
  color: white;
}

.btn-submissions {
  background: #ed64a6;
  color: white;
}

.btn-grade {
  background: #48bb78;
  color: white;
}

/* 📚 COURS DÉMO */
.demo-courses {
  background: white;
  padding: 2rem;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
}

.demo-courses h2 {
  color: #2d3748;
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
}

.course-card.demo {
  border-left-color: #d69e2e;
}

.course-price {
  font-size: 1.25rem;
  font-weight: 600;
  color: #48bb78;
  margin: 1rem 0;
}

/* 🎯 MODALES */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1rem;
}

.modal {
  background: white;
  border-radius: 15px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.3);
  max-width: 500px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
}

.modal.large {
  max-width: 800px;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 1px solid #e2e8f0;
}

.modal-header h3 {
  color: #2d3748;
  margin: 0;
}

.btn-close {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #718096;
  padding: 0;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-close:hover {
  color: #e53e3e;
}

.modal-body {
  padding: 1.5rem;
}

/* 📄 VISIONNEUSE PDF */
.pdf-viewer {
  min-height: 400px;
  display: flex;
  flex-direction: column;
}

.pdf-viewer iframe {
  border: 1px solid #e2e8f0;
  border-radius: 8px;
}

.no-preview {
  text-align: center;
  padding: 2rem;
  color: #718096;
}

/* 🖼️ VISIONNEUSE IMAGE */
.image-viewer {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
}

.image-preview {
  max-width: 100%;
  max-height: 70vh;
  object-fit: contain;
  border-radius: 8px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.2);
}

/* 💬 COMMENTAIRES */
.comment-item {
  background: #f7fafc;
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 1rem;
  position: relative;
}

.comment-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
  flex-wrap: wrap;
}

.comment-date {
  color: #718096;
  font-size: 0.8rem;
}

.your-comment {
  color: #667eea;
  font-size: 0.8rem;
  font-weight: 500;
}

.comment-text {
  color: #4a5568;
  margin: 0;
}

.btn-delete-comment {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  background: none;
  border: none;
  cursor: pointer;
  color: #e53e3e;
  padding: 0.25rem;
}

.add-comment {
  margin-top: 1.5rem;
}

.comment-textarea {
  width: 100%;
  min-height: 80px;
  padding: 0.75rem;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  resize: vertical;
  margin-bottom: 1rem;
}

.btn-add-comment {
  background: #667eea;
  color: white;
  padding: 0.75rem 1.5rem;
}

/* 🎯 STYLES POUR LES SOUMISSIONS */
.submissions-info {
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 1.5rem;
  border-left: 4px solid #3498db;
}

.submission-item {
  border: 2px solid #e9ecef;
  border-radius: 10px;
  padding: 1.5rem;
  margin-bottom: 1rem;
  transition: all 0.3s ease;
}

.submission-item.graded {
  border-color: #27ae60;
  background: #f8fff9;
}

.submission-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.student-info {
  flex: 1;
}

.student-email {
  display: block;
  color: #7f8c8d;
  font-size: 0.9rem;
  margin-top: 0.25rem;
}

.submission-meta {
  text-align: right;
}

.submission-date {
  color: #7f8c8d;
  font-size: 0.9rem;
}

.grade-badge {
  display: inline-block;
  padding: 0.3rem 0.8rem;
  border-radius: 15px;
  font-weight: bold;
  margin-left: 0.5rem;
}

.grade-excellent { background: #27ae60; color: white; }
.grade-good { background: #3498db; color: white; }
.grade-average { background: #f39c12; color: white; }
.grade-poor { background: #e74c3c; color: white; }

.status-pending {
  color: #f39c12;
  font-weight: 500;
}

.submission-comment,
.submission-feedback {
  background: white;
  padding: 1rem;
  border-radius: 8px;
  margin: 1rem 0;
  border-left: 3px solid #3498db;
}

.submission-feedback {
  border-left-color: #27ae60;
}

.submission-files ul {
  margin: 0.5rem 0;
  padding-left: 1rem;
}

.submission-files li {
  margin-bottom: 0.5rem;
  padding: 0.5rem;
  background: white;
  border-radius: 5px;
  border: 1px solid #e9ecef;
}

.file-size {
  color: #7f8c8d;
  font-size: 0.8rem;
}

.submission-actions {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
  flex-wrap: wrap;
}

.no-submissions {
  text-align: center;
  padding: 3rem;
  color: #7f8c8d;
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

/* 📤 SOUMISSIONS */
.submission-item {
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
}

.submission-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.submission-date {
  color: #a0aec0;
  font-size: 0.8rem;
}

.submission-comment {
  margin: 0.5rem 0;
  color: #4a5568;
  font-style: italic;
}

.submission-files ul {
  margin: 0.5rem 0;
  padding-left: 1rem;
}

.submission-files li {
  color: #4a5568;
  margin-bottom: 0.25rem;
}

.submission-actions {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
}

/* 📱 RESPONSIVE */
@media (max-width: 768px) {
  .form-row {
    grid-template-columns: 1fr;
  }
  
  .filters {
    grid-template-columns: 1fr;
  }
  
  .courses-grid {
    grid-template-columns: 1fr;
  }
  
  .course-header {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .course-actions {
    flex-direction: column;
  }
  
  .btn {
    width: 100%;
    justify-content: center;
  }
}

/* ✨ ANIMATIONS */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.course-card {
  animation: fadeIn 0.5s ease-out;
}

/* 🎨 ÉTATS VIDES */
.empty-state {
  text-align: center;
  padding: 3rem 2rem;
  color: #718096;
}

.empty-state p {
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
}

.empty-subtitle {
  font-size: 0.9rem !important;
  color: #a0aec0;
}

/* 📢 MESSAGES */
.message {
  padding: 1rem;
  border-radius: 8px;
  margin-top: 1rem;
  font-weight: 500;
}

.message.success {
  background: #c6f6d5;
  color: #22543d;
  border: 1px solid #9ae6b4;
}

.message.error {
  background: #fed7d7;
  color: #c53030;
  border: 1px solid #feb2b2;
}

/* 🔗 PRÉVISUALISATION URL */
.url-preview {
  background: #e6fffa;
  color: #234e52;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.8rem;
}

/* 📊 STATUT DEVOIR */
.assignment-status {
  margin: 1rem 0;
  padding: 0.75rem;
  border-radius: 8px;
  font-weight: 500;
}

.assignment-status .submitted {
  background: #c6f6d5;
  color: #22543d;
  padding: 0.5rem;
  border-radius: 6px;
  display: block;
}

.assignment-status .expired {
  background: #fed7d7;
  color: #c53030;
  padding: 0.5rem;
  border-radius: 6px;
  display: block;
}

.assignment-status .pending {
  background: #feebc8;
  color: #744210;
  padding: 0.5rem;
  border-radius: 6px;
  display: block;
}

/* 💬 SECTION COMMENTAIRES */
.comments-section {
  margin: 1rem 0;
  padding: 1rem;
  background: #f7fafc;
  border-radius: 8px;
}

.comments-header {
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: #4a5568;
}

.comment {
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
  color: #4a5568;
}

.btn-view-comments {
  background: none;
  border: none;
  color: #667eea;
  cursor: pointer;
  font-size: 0.85rem;
  text-decoration: underline;
}

.btn-view-comments:hover {
  color: #5a67d8;
}
</style>