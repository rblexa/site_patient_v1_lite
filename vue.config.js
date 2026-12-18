const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  publicPath: '/site_patient_v1_lite/',
  transpileDependencies: [
    'vuetify'
  ]
})
