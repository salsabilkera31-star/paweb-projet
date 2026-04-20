export const formatDate = (dateString) => {
  if (!dateString) return 'Date invalide'
  
  try {
    const date = new Date(dateString)
    
    // Vérifier si la date est valide
    if (isNaN(date.getTime())) {
      return 'Date invalide'
    }
    
    return date.toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  } catch (error) {
    console.error('Erreur de formatage de date:', error)
    return 'Date invalide'
  }
}

export const truncateText = (text, maxLength) => {
  if (!text || typeof text !== 'string') return ''
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength) + '...'
}

// Version alternative avec élision plus propre
export const truncateTextSmart = (text, maxLength) => {
  if (!text || typeof text !== 'string') return ''
  if (text.length <= maxLength) return text
  
  // S'assurer de ne pas couper au milieu d'un mot
  const truncated = text.substring(0, maxLength)
  const lastSpace = truncated.lastIndexOf(' ')
  
  if (lastSpace > maxLength * 0.7) { // Si on a un espace pas trop loin de la fin
    return truncated.substring(0, lastSpace) + '...'
  }
  
  return truncated + '...'
}