<template>
  <div class="container">
    <header>
      <h1 class="title">
        Website Launch Checklist for <strong>{{ $store.state.siteName || '...' }}</strong>
      </h1>
      <a-input
        v-model="siteName"
        size="large"
        placeholder="For Site..."
      />
      <a-button
        type="primary"
        @click="resetData"
      >
        Clear All Data
      </a-button>
      <Progress />
    </header>

    <section class="filters" aria-label="Checklist filters">
      <fieldset>
        <legend>This project:</legend>
        <a-checkbox-group
          :options="projectTagOptions"
          :value="$store.state.projectTags"
          @change="setProjectTags"
        />
      </fieldset>
      <fieldset>
        <legend>Show:</legend>
        <a-radio-group
          :value="$store.state.phaseFilter"
          button-style="solid"
          @change="setPhaseFilter"
        >
          <a-radio-button value="all">
            All phases
          </a-radio-button>
          <a-radio-button
            v-for="phase in phases"
            :key="phase.value"
            :value="phase.value"
          >
            {{ phase.label }}
          </a-radio-button>
        </a-radio-group>
      </fieldset>
    </section>

    <ListGroup
      v-for="section in sections"
      :key="section.key"
      :item-key="section.key"
    >
      {{ section.label }}
    </ListGroup>

    <p v-if="!$store.getters.visibleItems.length" class="empty-state">
      No checklist items match these filters. Try selecting more project options or a different phase.
    </p>
  </div>
</template>

<script>
import Progress from '~/components/Progress'
import ListGroup from '~/components/ListGroup'
import { sections, phases, projectTags } from '~/config/checklist'

export default {
  components: {
    Progress,
    ListGroup
  },
  data () {
    return {
      sections,
      phases,
      projectTagOptions: projectTags.map(t => ({ label: t.label, value: t.value }))
    }
  },
  computed: {
    siteName: {
      get () {
        return this.$store.state.siteName
      },
      set (value) {
        this.$store.dispatch('siteName', value)
      }
    }
  },
  methods: {
    setProjectTags (value) {
      this.$store.dispatch('projectTags', value)
    },
    setPhaseFilter (e) {
      this.$store.dispatch('phaseFilter', e.target.value)
    },
    resetData () {
      this.$store.dispatch('reset')
    }
  },
  head () {
    return {
      title: 'Website Launch Checklist'
    }
  }
}
</script>

<style>
h1 {
  line-height: 1;
  font-size: 4rem !important;
}

header {
  margin-bottom: 2em;
  position: sticky;
  top: 0;
  background-color: white;
  z-index: 10;
  padding: 1em 0;
}

p {
  font-size: 16px;
  padding-left: 1.5em;
  margin-bottom: 2.5em;
}

.container {
  margin: 0 auto;
  min-height: 100vh;
  max-width: 1024px;
  padding: 3em 1.5em;
}

.title {
  font-family: 'Quicksand', 'Source Sans Pro', -apple-system, BlinkMacSystemFont,
    'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  display: block;
  font-weight: 300;
  font-size: 100px;
  color: #35495e;
  letter-spacing: 1px;
}

.subtitle {
  font-weight: 300;
  font-size: 42px;
  color: #526488;
  word-spacing: 5px;
  padding-bottom: 15px;
}

.links {
  padding-top: 15px;
}

ul {
  list-style-type: none;
  margin: 0;
  padding: 0;
}
ul > li {
  font-size: 1em;
  margin-bottom: 1em;
}

label {
  font-size: 16px;
}

input[type="text"] {
  margin-bottom: 1em;
}

.filters {
  margin-bottom: 3em;
  padding: 1.5em;
  border: 1px solid #e8e8e8;
  border-radius: 4px;
}

.filters fieldset {
  border: 0;
  padding: 0;
}

.filters fieldset + fieldset {
  margin-top: 1.25em;
}

.filters legend {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 0.5em;
}

.filters .ant-checkbox-group-item {
  margin-bottom: 0.5em;
}

.empty-state {
  padding-left: 0;
  color: #526488;
}
</style>
