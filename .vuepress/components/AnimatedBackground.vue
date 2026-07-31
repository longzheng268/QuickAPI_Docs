<template>
  <div class="laser-bg">
    <!-- Laser beams -->
    <div class="laser-bg__beam"></div>
    <div class="laser-bg__glow"></div>

    <!-- Lobsters (GNU/Linux) running right -->
    <svg
      v-for="i in 3"
      :key="'lobster-' + i"
      :class="['svg-creature', 'svg-creature--lobster', `svg-creature--lobster--${i + 1}`]"
      viewBox="0 0 140 70"
      xmlns="http://www.w3.org/2000/svg"
    >
      <!-- Cohesive lobster: claws attached to body via arms -->
      <g>
        <!-- Tail (fan-shaped, segmented) -->
        <path :fill="lobsterColor" d="M12 35 L4 28 Q0 35 4 42 L12 35 Z" />
        <path :fill="lobsterColor" d="M20 34 L10 24 Q5 35 10 46 L20 36 Z" />
        <path :fill="lobsterColor" d="M28 33 L18 20 Q14 35 18 50 L28 37 Z" />
        <!-- Main body (carapace) - single unified shape -->
        <path :fill="lobsterColor" d="M30 35 Q33 18 50 16 Q65 16 68 30 L70 35 L68 40 Q65 54 50 54 Q33 52 30 35 Z" />
        <!-- Head/thorax -->
        <ellipse :fill="lobsterColor" cx="62" cy="34" rx="10" ry="12" />
        <!-- Eyes on stalks -->
        <line :stroke="lobsterColor" x1="64" y1="24" x2="66" y2="18" stroke-width="2" />
        <line :stroke="lobsterColor" x1="68" y1="24" x2="70" y2="18" stroke-width="2" />
        <circle fill="#fff" cx="66" cy="17" r="2.5" />
        <circle fill="#fff" cx="70" cy="17" r="2.5" />
        <circle fill="#1a1a2e" cx="66" cy="17" r="1.2" />
        <circle fill="#1a1a2e" cx="70" cy="17" r="1.2" />
        <!-- Long antennae (two big ones) -->
        <path :stroke="lobsterColor" d="M70 28 Q82 12 98 8" fill="none" stroke-width="2" stroke-linecap="round" />
        <path :stroke="lobsterColor" d="M72 30 Q86 16 102 14" fill="none" stroke-width="2" stroke-linecap="round" />
        <!-- Small antennae -->
        <path :stroke="lobsterColor" d="M68 30 Q74 24 78 22" fill="none" stroke-width="1.2" stroke-linecap="round" />
        <!-- Claw arms (connecting claws to body) -->
        <!-- Upper claw arm -->
        <path :fill="lobsterColor" d="M70 26 L82 22 L92 20 L96 24 L92 28 L82 28 L72 30 Z" />
        <!-- Upper claw pincer -->
        <path :fill="lobsterColor" d="M96 20 L104 16 L108 18 L106 22 L100 24 Z" />
        <path :fill="lobsterColor" d="M96 24 L102 26 L104 30 L100 30 L96 28 Z" />
        <!-- Lower claw arm -->
        <path :fill="lobsterColor" d="M70 42 L82 44 L92 46 L96 44 L92 40 L82 38 L72 38 Z" />
        <!-- Lower claw pincer -->
        <path :fill="lobsterColor" d="M96 42 L104 44 L108 48 L104 50 L100 46 Z" />
        <path :fill="lobsterColor" d="M96 46 L102 50 L104 54 L100 52 L96 50 Z" />
        <!-- Walking legs (attached to body underside) -->
        <path :stroke="lobsterColor" fill="none" d="M40 46 L36 56 L32 62" stroke-width="2" stroke-linecap="round" />
        <path :stroke="lobsterColor" fill="none" d="M46 48 L44 58 L42 64" stroke-width="2" stroke-linecap="round" />
        <path :stroke="lobsterColor" fill="none" d="M52 48 L52 58 L52 64" stroke-width="2" stroke-linecap="round" />
        <path :stroke="lobsterColor" fill="none" d="M58 46 L60 56 L62 62" stroke-width="2" stroke-linecap="round" />
        <!-- Small front legs near claws -->
        <path :stroke="lobsterColor" fill="none" d="M64 42 L66 50" stroke-width="1.5" stroke-linecap="round" />
        <path :stroke="lobsterColor" fill="none" d="M64 28 L66 20" stroke-width="1.5" stroke-linecap="round" />
      </g>
    </svg>

    <!-- Horses (AI) running left -->
    <svg
      v-for="i in 3"
      :key="'horse-' + i"
      :class="['svg-creature', 'svg-creature--horse', `svg-creature--horse--${i + 1}`]"
      viewBox="0 0 130 90"
      xmlns="http://www.w3.org/2000/svg"
    >
      <!-- Realistic stylized horse/AI horse -->
      <g>
        <!-- Body (elongated oval) -->
        <ellipse :fill="horseColor" cx="55" cy="48" rx="28" ry="14" />
        <!-- Chest/shoulder -->
        <ellipse :fill="horseColor" cx="78" cy="44" rx="12" ry="12" />
        <!-- Neck -->
        <path :fill="horseColor" d="M82 36 Q90 20 98 18 L102 28 Q96 38 88 44 Z" />
        <!-- Head -->
        <ellipse :fill="horseColor" cx="104" cy="22" rx="10" ry="7" transform="rotate(-15 104 22)" />
        <!-- Muzzle (nose area) -->
        <ellipse :fill="horseColor" cx="114" cy="24" rx="6" ry="5" transform="rotate(-10 114 24)" />
        <!-- Nostril -->
        <circle fill="#1a1a2e" cx="117" cy="24" r="1" />
        <!-- Ears -->
        <polygon :fill="horseColor" points="98,14 100,6 104,13" />
        <polygon :fill="horseColor" points="104,12 107,5 109,13" />
        <!-- Eye -->
        <circle fill="#fff" cx="108" cy="20" r="2" />
        <circle fill="#1a1a2e" cx="108" cy="20" r="1" />
        <!-- Mane (flowing) -->
        <path :stroke="horseColor" d="M92 14 Q88 22 90 32 Q86 28 84 36 Q80 32 78 40" fill="none" stroke-width="4" stroke-linecap="round" />
        <!-- Front legs -->
        <rect :fill="horseColor" x="72" y="56" width="6" height="22" rx="2" />
        <rect :fill="horseColor" x="78" y="56" width="6" height="22" rx="2" />
        <!-- Back legs -->
        <rect :fill="horseColor" x="36" y="56" width="6" height="22" rx="2" />
        <rect :fill="horseColor" x="42" y="56" width="6" height="22" rx="2" />
        <!-- Hooves -->
        <rect fill="#1a1a2e" x="71" y="76" width="8" height="4" rx="1" />
        <rect fill="#1a1a2e" x="77" y="76" width="8" height="4" rx="1" />
        <rect fill="#1a1a2e" x="35" y="76" width="8" height="4" rx="1" />
        <rect fill="#1a1a2e" x="41" y="76" width="8" height="4" rx="1" />
        <!-- Tail (flowing, animated feel) -->
        <path :stroke="horseColor" d="M28 44 Q18 38 14 46 Q16 42 20 46 Q16 46 12 52" fill="none" stroke-width="3" stroke-linecap="round" />
        <!-- AI circuit pattern on body -->
        <circle fill="#fff" cx="50" cy="46" r="1.5" opacity="0.7" />
        <circle fill="#fff" cx="58" cy="44" r="1.5" opacity="0.7" />
        <circle fill="#fff" cx="55" cy="52" r="1.5" opacity="0.7" />
        <circle fill="#fff" cx="63" cy="48" r="1.5" opacity="0.7" />
        <line stroke="#fff" x1="50" y1="46" x2="58" y2="44" stroke-width="0.8" opacity="0.6" />
        <line stroke="#fff" x1="58" y1="44" x2="63" y2="48" stroke-width="0.8" opacity="0.6" />
        <line stroke="#fff" x1="58" y1="44" x2="55" y2="52" stroke-width="0.8" opacity="0.6" />
      </g>
    </svg>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

// Detect theme color for SVG creatures
const lobsterColor = ref('#ff6b6b')
const horseColor = ref('#00e0a8')

onMounted(() => {
  const updateColors = () => {
    const styles = getComputedStyle(document.documentElement)
    const themeColor = styles.getPropertyValue('--theme-color').trim()
    // Lobster: bright red/coral, Horse: bright cyan/green
    lobsterColor.value = '#ff6b6b'
    horseColor.value = themeColor || '#00e0a8'
  }
  updateColors()
  // Watch for theme changes
  const observer = new MutationObserver(updateColors)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
})
</script>
