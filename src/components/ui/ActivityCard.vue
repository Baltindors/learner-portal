<template>
  <div
    @click="handleClick"
    class="flex flex-col gap-3 cursor-pointer group h-full"
  >
    <div class="relative w-full aspect-video rounded-xl overflow-hidden bg-slate-200 flex-shrink-0 shadow-sm">
      <img
        v-if="activity.thumbnail"
        :src="activity.thumbnail"
        alt=""
        class="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      <div class="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none"></div>
      <div class="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-black/55 via-black/20 to-transparent pointer-events-none z-[5]"></div>

      <span
        v-if="activity.ceAmount"
        class="absolute top-2 left-2 bg-white/95 text-slate-800 text-[10px] font-bold px-2 py-0.5 rounded shadow z-10"
      >
        {{ activity.ceAmount }}
      </span>

      <span
        v-if="isLive && isBroadcastingNow"
        class="absolute top-2 right-2 bg-rose-600 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow z-10 flex items-center gap-1.5"
      >
        <span class="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
        Live Now
      </span>

      <span
        v-else-if="isLive"
        class="absolute top-2 right-2 bg-slate-900/90 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow z-10"
      >
        Upcoming
      </span>

      <div v-if="!isLive && activity.progress" class="absolute bottom-0 left-0 right-0 h-1.5 bg-white/40 z-10">
        <div class="h-full bg-[#34A853]" :style="{ width: activity.progress + '%' }"></div>
      </div>

      <!-- Hover Overlay: Live (Register) vs On-Demand (Play) -->
      <div
        v-if="isLive"
        class="absolute inset-0 bg-[#185542]/85 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center px-4 text-center z-20"
      >
        <span class="inline-flex items-center gap-2 rounded-full bg-white text-[#185542] px-4 py-2 text-xs font-extrabold uppercase tracking-wider shadow-lg">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          Register
        </span>
        <span v-if="activity.liveDate" class="mt-2.5 text-white/95 text-[11px] font-semibold">
          {{ activity.liveDate }}
        </span>
      </div>

      <div
        v-else
        class="absolute inset-0 bg-[#065184]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center z-20"
      >
        <svg class="w-14 h-14 text-white mb-2 drop-shadow-lg" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clip-rule="evenodd" />
        </svg>
        <span class="text-white text-xs font-bold uppercase tracking-widest">{{ activity.type || 'Activity' }}</span>
      </div>
    </div>

    <div class="flex flex-col flex-grow px-1">
      <div class="flex items-start justify-between gap-3 mb-1">
        <h3 class="text-[15px] font-bold leading-snug line-clamp-2 group-hover:text-[#277FCB] transition-colors text-slate-900 dark:text-white">
          {{ activity.title }}
        </h3>

        <button
          @click.stop="toggleLibrary"
          class="text-slate-400 hover:text-[#277FCB] transition-colors p-1 flex-shrink-0 mt-0.5"
          title="Add to Library"
        >
          <svg v-if="!activity.inLibrary" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
          <svg v-else class="w-5 h-5 text-[#277FCB]" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path></svg>
        </button>
      </div>

      <div class="text-[10px] text-slate-500 uppercase tracking-widest font-semibold mt-auto flex items-center flex-wrap gap-y-1">
        <template v-if="isLive">
          <span :class="isBroadcastingNow ? 'text-rose-700 font-bold' : 'text-[#065184] font-bold'">
            {{ activity.participationMode || 'Virtual' }} Meeting
          </span>
          <span v-if="activity.releaseDate" class="mx-1.5">&bull;</span>
          <span v-if="activity.releaseDate">{{ activity.releaseDate }}</span>
          <span v-if="activity.duration" class="mx-1.5">&bull;</span>
          <span v-if="activity.duration">{{ activity.duration }}</span>
        </template>
        <template v-else-if="activity.totalEpisodes">
          <span>{{ activity.totalEpisodes }} EPISODES</span>
          <span v-if="activity.currentEpisode" class="mx-1.5">&bull;</span>
          <span v-if="activity.currentEpisode">PART {{ activity.currentEpisode }}</span>
          <span v-if="activity.duration" class="mx-1.5">&bull;</span>
          <span v-if="activity.duration">{{ activity.duration }}</span>
        </template>
        <template v-else>
          <span>{{ activity.releaseDate }}</span>
          <span v-if="activity.duration" class="mx-1.5">&bull;</span>
          <span v-if="activity.duration">{{ activity.duration }}</span>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({
  activity: {
    type: Object,
    required: true
  },
  compact: {
    type: Boolean,
    default: false
  }
})

const router = useRouter()

const isLive = computed(() => {
  if (props.activity?.isLive) return true
  const type = (props.activity?.type || '').toLowerCase()
  return Boolean(type) && !type.includes('podcast') && (type.includes('live') || type.includes('webinar') || type.includes('session'))
})

const isBroadcastingNow = computed(() => Boolean(props.activity?.isBroadcastingNow))

const handleClick = () => {
  router.push({ name: 'activity-frontmatter', params: { id: props.activity.id } })
}

const toggleLibrary = () => {
  props.activity.inLibrary = !props.activity.inLibrary
}
</script>
