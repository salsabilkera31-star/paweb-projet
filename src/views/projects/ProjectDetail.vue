<template>
  <div class="project-detail">
    <h1>{{ project?.title }}</h1>
    <p>{{ project?.description }}</p>
    <!-- Détails du projet -->
  </div>
</template>

<script>
import { api } from '../../services/api'

export default {
  name: 'ProjectDetail',
  data() {
    return {
      project: null
    }
  },
  async mounted() {
    const projectId = this.$route.params.id
    this.project = await api.get(`projects/${projectId}`)
  }
}
</script>