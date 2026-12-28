# Green Cloud Picker

Compare the estimated monthly carbon dioxide emissions from electricity for the same workload across example grid regions. The fixed illustrative grid-intensity factors have no cited year or source in the interactive table; region codes are not measured cloud facilities. This is not live data, a full CO₂e footprint or a provider ranking. The calculator runs locally in the browser. Verify actual energy and applicable factors before selecting a region.

- [English](https://ziontechgroup.com/green-cloud-picker/)
- [Português (Brasil)](https://ziontechgroup.com/green-cloud-picker/index-pt-br.html)
- [Español](https://ziontechgroup.com/green-cloud-picker/index-es.html)
- [Français](https://ziontechgroup.com/green-cloud-picker/index-fr.html)
- [Deutsch](https://ziontechgroup.com/green-cloud-picker/index-de.html)

The model multiplies workload power (kW), hours per month, and data center PUE to estimate monthly energy use. It applies each region’s fixed grid factor in g CO₂/kWh and displays whole kg CO₂ per month. The default example (3 kW, 730 hours, 1.2 PUE) spans 66–1,761 kg across the examples, with a 1,695 kg difference.

Free online Discovery: [English](https://ziontechgroup.com/en/discovery/#dq) · [Português (Brasil)](https://ziontechgroup.com/pt/discovery/#dq) · [Español](https://ziontechgroup.com/es/discovery/#dq) · [Français](https://ziontechgroup.com/fr/discovery/#dq) · [Deutsch](https://ziontechgroup.com/de/discovery/#dq). The planner does not transfer calculator inputs to Discovery.

## Related tools
- [Zion AI Energy Sentinel](https://ziontechgroup.com/zion-ai-energy-sentinel/)
- [Energy Usage Optimizer](https://ziontechgroup.com/energy-usage-optimizer/)
- [AI ROI Calculator](https://ziontechgroup.com/roi-calculator/)

## Part of the Zion App Network
- [Zion App Network](https://ziontechgroup.com/zion-app-network/) ([source](https://github.com/Zion-support/zion-app-network))
- [Developer & SRE Tools Suite](https://github.com/Zion-support/zion-app-network/blob/main/docs/DEV_SRE_TOOLS_SUITE.md)

[Tools](https://ziontechgroup.com/tools/) · [Plans](https://ziontechgroup.com/en/plans/) · commercial@ziontechgroup.com

## Maintain translations
Edit `locales.json` and regenerate with `node scripts/render.mjs`. Check generated files with `node scripts/render.mjs --check` and verify original numerical behavior with `node --test tests/numerical.test.mjs`. The browser check uses the assembled HTML and assets at the normal public paths via local fixtures (no application requests leave the browser test).

© 2026 Zion Tech Group
