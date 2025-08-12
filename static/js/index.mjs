import JsonEditor from './json-editor.mjs'
import importJson from './import-json.mjs'

const coms = new Map([
  ['left-panel', {
    data() {
      return {
        template: '',
        schema: null,
        query: {},
        templates: [],
        showData: false,
      }
    },
    mounted() {
      importJson('templates.json').then(templates => {
        this.templates = templates
        this.template = this.templates[0]
        this.schema = null
        this.query = {}
      })
    },
    watch: {
      template(tpl) {
        this.loadSchema(tpl)
      }
    },
    methods: {
      submit() {
        this.$emit('change-url', `/static/tpls/${this.template}.ftl?data=${encodeURIComponent(JSON.stringify(this.query))}`)
      },
      loadSchema(tpl = this.template) {
        this.schema = null
        this.query = {}
        importJson(`schema/${tpl}.json`).then(schema => {
          this.schema = schema
          this.query = {}
          this.$nextTick(() => this.submit())
        }).catch(err => {
          console.error(err)
          this.$message.error(`获取 ${tpl} Schema 信息失败`)
        })
      }
    }
  }]
])

for (const [name, com] of coms) {
  Vue.component(name, Object.assign({
    template: `#t-${name}`
  }, com))
}

Vue.component('json-editor', JsonEditor)

const app = new Vue({
  el: '#app',
  template: '#t-app',
  data: {
    url: ''
  },
  methods: {
    updateUrl(url) {
      if (this.url === url) {
        this.$refs.web.contentWindow.location.reload()
      } else {
        this.url = url
      }
    }
  }
})