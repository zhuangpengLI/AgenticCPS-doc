import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import './style.css'

import DocMeta from './components/DocMeta.vue'
import CommunitySupport from './components/CommunitySupport.vue'
import PlatformVendorMatrix from './components/PlatformVendorMatrix.vue'
import RebateRateSimulator from './components/RebateRateSimulator.vue'
import McpToolExplorer from './components/McpToolExplorer.vue'
import OpenApiSignGenerator from './components/OpenApiSignGenerator.vue'
import FeaturePricingMatrix from './components/FeaturePricingMatrix.vue'

export default {
  extends: DefaultTheme,
  Layout: () => {
    return h(DefaultTheme.Layout, null, {
      'doc-before': () => h(DocMeta),
      'doc-after': () => h(CommunitySupport)
    })
  },
  enhanceApp({ app }) {
    app.component('PlatformVendorMatrix', PlatformVendorMatrix)
    app.component('RebateRateSimulator', RebateRateSimulator)
    app.component('McpToolExplorer', McpToolExplorer)
    app.component('OpenApiSignGenerator', OpenApiSignGenerator)
    app.component('FeaturePricingMatrix', FeaturePricingMatrix)
  }
} satisfies Theme
