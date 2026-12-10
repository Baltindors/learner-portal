<template>
  <div class="relative min-h-screen bg-slate-50 flex flex-col md:flex-row w-full" v-if="activity">
    
    <!-- Left Navigation Rail -->
    <nav class="hidden md:flex flex-col w-24 border-r border-slate-200 bg-[#f8f9fa] shadow-sm fixed top-0 left-0 h-screen z-10 pt-16">
      <div class="flex flex-col divide-y divide-slate-200 border-b border-slate-200">
        <a
          href="#overview"
          :class="[
            'flex flex-col items-center justify-center gap-1.5 py-5 px-2 transition-colors hover:bg-white group',
            isPrism ? 'text-[#0b1f5e]' : 'text-[#065184]'
          ]"
        >
          <svg class="w-7 h-7 group-hover:scale-105 transition-transform" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path stroke-linecap="round" stroke-linejoin="round" d="M14.8 9.2l-1.6 4.8-4.8 1.6 1.6-4.8 4.8-1.6z" /></svg>
          <span class="text-xs font-medium text-center leading-tight">Overview</span>
        </a>
        <a
          v-if="isAccredited"
          href="#cme"
          :class="[
            'flex flex-col items-center justify-center gap-1.5 py-5 px-2 transition-colors hover:bg-white group',
            isPrism ? 'text-[#0b1f5e]' : 'text-[#065184]'
          ]"
        >
          <svg class="w-7 h-7 group-hover:scale-105 transition-transform" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="9" r="5" /><path stroke-linecap="round" stroke-linejoin="round" d="M9.5 13.5L8 21l4-2 4 2-1.5-7.5" /></svg>
          <span class="text-xs font-medium text-center leading-tight">CME</span>
        </a>
        <a
          href="#faculty"
          :class="[
            'flex flex-col items-center justify-center gap-1.5 py-5 px-2 transition-colors hover:bg-white group',
            isPrism ? 'text-[#0b1f5e]' : 'text-[#065184]'
          ]"
        >
          <svg class="w-7 h-7 group-hover:scale-105 transition-transform" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3l7 4v5c0 4.5-3 8.2-7 9-4-.8-7-4.5-7-9V7l7-4z" /><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v6M9 11h6" /></svg>
          <span class="text-xs font-medium text-center leading-tight">Faculty</span>
        </a>
        <a
          href="#agenda"
          :class="[
            'flex flex-col items-center justify-center gap-1.5 py-5 px-2 transition-colors hover:bg-white group',
            isPrism ? 'text-[#0b1f5e]' : 'text-[#065184]'
          ]"
        >
          <svg class="w-7 h-7 group-hover:scale-105 transition-transform" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
          <span class="text-xs font-medium text-center leading-tight">Agenda</span>
        </a>
        <a
          href="#goals"
          :class="[
            'flex flex-col items-center justify-center gap-1.5 py-5 px-2 transition-colors hover:bg-white group',
            isPrism ? 'text-[#0b1f5e]' : 'text-[#065184]'
          ]"
        >
          <svg class="w-7 h-7 group-hover:scale-105 transition-transform" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /><path stroke-linecap="round" d="M12 2v2m0 16v2M2 12h2m16 0h2" /></svg>
          <span class="text-xs font-medium text-center leading-tight">Learning Objectives</span>
        </a>
      </div>
    </nav>

    <!-- Main Content Area -->
    <div class="flex-grow flex flex-col md:ml-24">
      
      <!-- Banner / Header Area -->
      <div class="container mx-auto max-w-7xl px-6 lg:px-8 pt-8 pb-4">
        <div class="relative w-full min-h-[260px] md:h-[280px] overflow-hidden bg-white border border-slate-200 flex rounded-2xl shadow-sm">
        
          <div v-if="activity.thumbnail" class="absolute inset-0 md:inset-auto md:right-0 md:top-0 w-full md:w-3/5 h-full">
            <img :src="activity.thumbnail" class="absolute inset-0 w-full h-full object-cover object-center md:object-right" />
            <div class="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/20 md:hidden"></div>
            <div class="hidden md:block absolute inset-0 bg-gradient-to-r from-white from-0% via-white/40 via-30% to-transparent to-50%"></div>
          </div>

          <div class="relative z-10 flex flex-col justify-center py-6 px-10">
            <div class="max-w-xl">
              <h1 class="font-['Inter'] text-2xl md:text-3xl font-extrabold tracking-tight text-[#0F172A] mb-5 leading-tight">
                {{ activity.title }}
              </h1>
              <div class="flex flex-wrap items-center gap-2.5">
                <span
                  v-if="isAccredited"
                  :class="['inline-flex items-center gap-1.5 rounded-full border bg-white/95 px-3 py-1 text-xs font-semibold text-slate-800 shadow-sm', isPrism ? 'border-[#0b1f5e]' : 'border-[#065184]']"
                >
                  <svg class="w-3.5 h-3.5 text-[#065184]" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  {{ activity.ceAmount }}
                </span>

                <template v-if="isLiveActivity">
                  <span :class="['inline-flex items-center gap-1.5 rounded-full border bg-white/95 px-3 py-1 text-xs font-semibold text-slate-800 shadow-sm', isPrism ? 'border-[#0b1f5e]' : 'border-[#065184]']">
                    <svg class="w-3.5 h-3.5 text-[#065184]" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    {{ activity.liveDate }}
                  </span>
                  <span :class="['inline-flex items-center gap-1.5 rounded-full border bg-white/95 px-3 py-1 text-xs font-semibold text-slate-800 shadow-sm', isPrism ? 'border-[#0b1f5e]' : 'border-[#065184]']">
                    <svg class="w-3.5 h-3.5 text-[#065184]" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    {{ activity.liveStartTime }}
                  </span>
                  <span :class="['inline-flex items-center gap-1.5 rounded-full border bg-white/95 px-3 py-1 text-xs font-semibold text-slate-800 shadow-sm', isPrism ? 'border-[#0b1f5e]' : 'border-[#065184]']">
                    <svg class="w-3.5 h-3.5 text-[#065184]" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                    {{ activity.participationMode || 'Virtual' }}
                  </span>
                </template>

                <template v-else>
                  <span :class="['inline-flex items-center gap-1.5 rounded-full border bg-white/95 px-3 py-1 text-xs font-semibold text-slate-800 shadow-sm', isPrism ? 'border-[#0b1f5e]' : 'border-[#065184]']">
                    <svg class="w-3.5 h-3.5 text-[#065184]" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    {{ activity.releaseDate }}
                  </span>
                  <span :class="['inline-flex items-center gap-1.5 rounded-full border bg-white/95 px-3 py-1 text-xs font-semibold text-slate-800 shadow-sm', isPrism ? 'border-[#0b1f5e]' : 'border-[#065184]']">
                    <svg class="w-3.5 h-3.5 text-[#065184]" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    {{ activity.duration || '15:00' }} mins
                  </span>
                  <span :class="['inline-flex items-center gap-1.5 rounded-full border bg-white/95 px-3 py-1 text-xs font-semibold text-slate-800 shadow-sm', isPrism ? 'border-[#0b1f5e]' : 'border-[#065184]']">
                    <svg class="w-3.5 h-3.5 text-[#065184]" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 18v-6a9 9 0 0118 0v6M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3v5zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3v5z" /></svg>
                    {{ activity.type }}
                  </span>
                </template>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Centered Content -->
      <div class="container mx-auto max-w-7xl px-6 lg:px-8 pb-10">
        
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          <!-- Left Column (Clinical Content) -->
          <div class="lg:col-span-8 space-y-8 bg-white p-8 rounded-xl shadow-sm border border-slate-200">
            
            <!-- Mobile Header Content -->
            <div class="md:hidden block mb-6">
              <h1 class="text-2xl font-bold mb-4 text-slate-800">{{ activity.title }}</h1>
              <div class="flex flex-wrap gap-2 mb-2">
                <span v-if="isAccredited && activity.ceAmount" class="inline-flex items-center gap-1.5 rounded-full border border-[#065184] bg-white px-3 py-1 text-xs font-semibold text-slate-800">{{ activity.ceAmount }}</span>
                <template v-if="isLiveActivity">
                  <span class="inline-flex items-center rounded-full border border-[#065184] bg-white px-3 py-1 text-xs font-semibold text-slate-800">{{ activity.liveDate }}</span>
                  <span class="inline-flex items-center rounded-full border border-[#065184] bg-white px-3 py-1 text-xs font-semibold text-slate-800">{{ activity.liveStartTime }}</span>
                  <span class="inline-flex items-center rounded-full border border-[#065184] bg-white px-3 py-1 text-xs font-semibold text-slate-800">{{ activity.participationMode || 'Virtual' }}</span>
                </template>
                <template v-else>
                  <span v-if="activity.releaseDate" class="inline-flex items-center rounded-full border border-[#065184] bg-white px-3 py-1 text-xs font-semibold text-slate-800">{{ activity.releaseDate }}</span>
                  <span v-if="activity.type" class="inline-flex items-center rounded-full border border-[#065184] bg-white px-3 py-1 text-xs font-semibold text-slate-800">{{ activity.type }}</span>
                </template>
              </div>
            </div>

            <!-- Live Registration Confirmation Card (shown after registering) -->
            <div
              v-if="isLiveActivity && isRegisteredForLive"
              class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div class="flex items-center gap-2.5 border-b-2 border-[#065184] pb-2.5 mb-5">
                <svg class="w-5 h-5 text-[#065184]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
                <h2 class="text-sm font-bold text-slate-900">Registration Confirmation</h2>
              </div>

              <div class="flex items-center gap-4 mb-5">
                <div class="w-14 h-14 rounded-full border-2 border-[#277FCB] bg-sky-50/40 flex items-center justify-center text-[#277FCB] shrink-0">
                  <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p class="text-xs text-slate-500">Event starts in</p>
                  <p class="text-xl font-extrabold text-slate-900 leading-tight">{{ daysUntilEvent }} days</p>
                </div>
              </div>

              <div class="space-y-2.5 text-sm text-slate-700 mb-4">
                <div class="flex items-center gap-2.5">
                  <svg class="w-4 h-4 text-slate-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>{{ activity.liveDate }} at {{ activity.liveStartTime }}</span>
                </div>
                <div class="flex items-center gap-2.5">
                  <svg class="w-4 h-4 text-slate-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  <span>Participation Mode: <strong class="font-bold text-slate-900">{{ activity.participationMode || 'Virtual' }}</strong></span>
                </div>
              </div>

              <button
                type="button"
                class="text-xs text-slate-600 underline hover:text-red-600 transition-colors cursor-pointer"
                @click="cancelLiveRegistration"
              >
                Cancel Registration
              </button>
            </div>

            <!-- Funding Disclosure -->
            <div class="flex items-start gap-4 p-4 rounded-lg bg-slate-50 border border-slate-100 text-sm text-slate-600">
              <div class="flex-shrink-0 mt-0.5 text-slate-400">
                 <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <div>
                <span class="font-bold text-slate-800 uppercase tracking-wider text-xs block mb-1">Funding Disclosure</span>
                {{ activity.fundingDisclosure || 'This activity is provided by PRIME Education. There is no fee to participate. This activity is supported by educational grants from PRIME Education.' }}
              </div>
            </div>

            <!-- Accordion Sections -->
            <div class="space-y-4">
              
              <!-- Program Overview -->
              <div id="overview" class="border border-slate-200 rounded-lg overflow-hidden">
                <button @click="toggleSection('overview')" class="w-full flex items-center justify-between p-5 bg-white hover:bg-slate-50 transition-colors">
                  <div class="flex items-center gap-4">
                    <span class="w-8 h-8 rounded-full bg-[#EAF2F8] text-[#277FCB] font-bold text-xs flex items-center justify-center">01</span>
                    <h2 class="text-sm font-bold uppercase tracking-widest text-slate-800">Program Overview</h2>
                  </div>
                  <svg class="w-5 h-5 text-slate-400 transform transition-transform" :class="{'rotate-180': openSections.overview}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                </button>
                <div v-show="openSections.overview" class="p-6 pt-4 text-sm text-slate-600 space-y-4 border-t border-slate-100 bg-white">
                  <template v-if="activity.overview?.length">
                    <p v-for="(paragraph, idx) in activity.overview" :key="idx">{{ paragraph }}</p>
                  </template>
                  <template v-else>
                    <p><strong>Intended Audience:</strong> Oncologists, surgeons, radiologists, and their clinical teams (including NPs/PAs, nurses, and pharmacists) caring for patients with early-stage NSCLC.</p>
                    <p>As multimodal treatment options for resectable NSCLC expand, oncology teams face growing complexity in multidisciplinary care and adverse event management. In this podcast, expert faculty explore the practical integration of systemic therapies into treatment planning for resectable NSCLC.</p>
                  </template>
                </div>
              </div>

              <!-- CME Information -->
              <div v-if="isAccredited" id="cme" class="border border-slate-200 rounded-lg overflow-hidden">
                <button @click="toggleSection('cme')" class="w-full flex items-center justify-between p-5 bg-white hover:bg-slate-50 transition-colors">
                  <div class="flex items-center gap-4">
                    <span class="w-8 h-8 rounded-full bg-[#EAF2F8] text-[#277FCB] font-bold text-xs flex items-center justify-center">02</span>
                    <h2 class="text-sm font-bold uppercase tracking-widest text-slate-800">CME/CE Information & Instructions</h2>
                  </div>
                  <svg class="w-5 h-5 text-slate-400 transform transition-transform" :class="{'rotate-180': openSections.cme}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                </button>
                <div v-show="openSections.cme" class="p-6 pt-0 text-sm text-slate-600 space-y-4 border-t border-slate-100 bg-white">
                  <div class="bg-indigo-50/50 border border-indigo-100 p-4 rounded text-xs space-y-2">
                    <p class="font-bold text-slate-800">Joint Accreditation Statement</p>
                    <p>In support of improving patient care, PRIME® is jointly accredited by the Accreditation Council for Continuing Medical Education (ACCME), the Accreditation Council for Pharmacy Education (ACPE), and the American Nurses Credentialing Center (ANCC).</p>
                  </div>
                  <p><strong>Interprofessional Teams</strong><br/>Learners will receive {{ activity.ceAmount }} Interprofessional Continuing Education (IPCE) credits.</p>
                  <p><strong>Physician Credit Designation</strong><br/>Maximum of {{ activity.ceAmount }} AMA PRA Category 1 Credits&trade;.</p>
                  <p><strong>Pharmacist Accreditation</strong><br/>UAN: JA0007144-0000-26-123-H01-P. Approved for {{ activity.ceAmount }} contact hour.</p>
                  
                  <div class="mt-4">
                    <p class="font-bold text-xs uppercase tracking-wider mb-2">Obtaining CE Credit</p>
                    <ol class="list-decimal list-inside space-y-1 ml-1 text-slate-500">
                      <li>Complete the pre-activity evaluation</li>
                      <li>Complete the activity in its entirety</li>
                      <li>Complete a post-activity evaluation</li>
                      <li>Download and/or print a certificate</li>
                    </ol>
                  </div>
                </div>
              </div>

               <!-- Faculty -->
              <div id="faculty" class="border border-slate-200 rounded-lg overflow-hidden">
                <button @click="toggleSection('faculty')" class="w-full flex items-center justify-between p-5 bg-white hover:bg-slate-50 transition-colors">
                  <div class="flex items-center gap-4">
                    <span class="w-8 h-8 rounded-full bg-[#EAF2F8] text-[#277FCB] font-bold text-xs flex items-center justify-center">{{ isAccredited ? '03' : '02' }}</span>
                    <h2 class="text-sm font-bold uppercase tracking-widest text-slate-800">Faculty</h2>
                  </div>
                  <svg class="w-5 h-5 text-slate-400 transform transition-transform" :class="{'rotate-180': openSections.faculty}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                </button>
                <div v-show="openSections.faculty" class="p-6 pt-4 text-sm text-slate-600 border-t border-slate-100 bg-white">
                  <div v-if="activity.faculty?.length" class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div
                      v-for="member in activity.faculty"
                      :key="member.name"
                      class="flex gap-4 border border-slate-100 p-4 rounded hover:shadow-sm transition-shadow"
                    >
                      <img
                        :src="member.photo"
                        :alt="member.name"
                        class="w-14 h-14 rounded-md object-cover flex-shrink-0 bg-slate-200"
                      />
                      <div>
                        <div class="font-bold text-slate-800 mb-0.5">{{ member.name }}</div>
                        <div class="text-[9px] font-bold uppercase tracking-wider text-[#277FCB] mb-1">{{ member.role }}</div>
                        <div class="text-xs text-slate-500 leading-snug">{{ member.bio }}</div>
                      </div>
                    </div>
                  </div>
                  <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <!-- Faculty Card 1 -->
                    <div class="flex gap-4 border border-slate-100 p-4 rounded hover:shadow-sm transition-shadow">
                      <div class="w-12 h-12 bg-slate-200 rounded-md flex-shrink-0"></div>
                      <div>
                        <div class="font-bold text-slate-800 mb-0.5">Jessica Donington, MD</div>
                        <div class="text-[9px] font-bold uppercase tracking-wider text-[#277FCB] mb-1">Speaker</div>
                        <div class="text-xs text-slate-500 leading-snug">Chief, Section of Thoracic Surgery, UChicago Medicine</div>
                      </div>
                    </div>
                    <!-- Faculty Card 2 -->
                    <div class="flex gap-4 border border-slate-100 p-4 rounded hover:shadow-sm transition-shadow">
                      <div class="w-12 h-12 bg-slate-200 rounded-md flex-shrink-0"></div>
                      <div>
                        <div class="font-bold text-slate-800 mb-0.5">Heather Wakelee, MD</div>
                        <div class="text-[9px] font-bold uppercase tracking-wider text-[#277FCB] mb-1">Speaker</div>
                        <div class="text-xs text-slate-500 leading-snug">Chief, Division of Oncology, Stanford University</div>
                      </div>
                    </div>
                    <!-- Faculty Card 3 -->
                    <div class="flex gap-4 border border-slate-100 p-4 rounded hover:shadow-sm transition-shadow md:col-span-2 lg:col-span-1">
                      <div class="w-12 h-12 bg-slate-200 rounded-md flex-shrink-0"></div>
                      <div>
                        <div class="font-bold text-slate-800 mb-0.5">Douglas S Burgoyne, PharmD</div>
                        <div class="text-[9px] font-bold uppercase tracking-wider text-[#065184] mb-1">Moderator</div>
                        <div class="text-xs text-slate-500 leading-snug">University of Utah College of Pharmacy</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

               <!-- Agenda -->
              <div id="agenda" class="border border-slate-200 rounded-lg overflow-hidden">
                <button @click="toggleSection('agenda')" class="w-full flex items-center justify-between p-5 bg-white hover:bg-slate-50 transition-colors">
                  <div class="flex items-center gap-4">
                    <span class="w-8 h-8 rounded-full bg-[#EAF2F8] text-[#277FCB] font-bold text-xs flex items-center justify-center">{{ isAccredited ? '04' : '03' }}</span>
                    <h2 class="text-sm font-bold uppercase tracking-widest text-slate-800">Agenda</h2>
                  </div>
                  <svg class="w-5 h-5 text-slate-400 transform transition-transform" :class="{'rotate-180': openSections.agenda}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                </button>
                <div v-show="openSections.agenda" class="p-6 pt-4 text-sm text-slate-600 border-t border-slate-100 bg-white">
                  <ul class="list-disc list-outside ml-4 space-y-2">
                    <li>Integrating Systemic Therapies for Resectable NSCLC</li>
                    <li v-for="seg in mockSegments" :key="seg.label">{{ seg.label }} (Approx. {{ seg.time }})</li>
                  </ul>
                </div>
              </div>
              <div id="goals" class="border border-slate-200 rounded-lg overflow-hidden">
                <button @click="toggleSection('goals')" class="w-full flex items-center justify-between p-5 bg-white hover:bg-slate-50 transition-colors">
                  <div class="flex items-center gap-4">
                    <span class="w-8 h-8 rounded-full bg-[#EAF2F8] text-[#277FCB] font-bold text-xs flex items-center justify-center">{{ isAccredited ? '05' : '04' }}</span>
                    <h2 class="text-sm font-bold uppercase tracking-widest text-slate-800">Learning Objectives</h2>
                  </div>
                  <svg class="w-5 h-5 text-slate-400 transform transition-transform" :class="{'rotate-180': openSections.goals}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div v-show="openSections.goals" class="p-6 pt-4 text-sm text-slate-600 border-t border-slate-100 bg-white">
                  <p class="mb-4">Upon completion of this activity, participants should be able to:</p>
                  <ul class="list-disc list-outside ml-4 space-y-3">
                    <li>Recognize the clinical presentations, epidemiology, and risk factors associated with pancreatic cancer.</li>
                    <li>Evaluate current strategies for early detection and surveillance in high-risk populations.</li>
                    <li>Describe how multidisciplinary care models contribute to improved patient outcomes.</li>
                  </ul>
                </div>
              </div>

            </div>
          </div>

          <!-- Right Column (Snapshot Card) -->
          <div class="lg:col-span-4">
            <div class="sticky top-8">
              <div class="rounded-lg overflow-hidden shadow-sm border border-slate-300 bg-white flex flex-col">

                <div
                  v-if="isLiveActivity && isRegisteredForLive"
                  class="bg-[#00c853] text-white px-4 py-3 flex items-center justify-center gap-2 text-sm font-bold"
                >
                  <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>You're registered ({{ (activity.participationMode || 'virtual').toLowerCase() }})</span>
                </div>

                <div
                  v-if="isLiveActivity"
                  class="bg-[#f8f9fa] border-b border-slate-100 px-5 py-3.5 flex items-center justify-center"
                >
                  <div class="flex items-center gap-2.5 w-full max-w-[260px] justify-center">
                    <span class="h-[3px] flex-1 rounded-full bg-gradient-to-r from-transparent to-[#00AEEF]"></span>
                    <span class="text-xl tracking-wide leading-none flex items-baseline gap-1.5">
                      <span v-if="!isPrism" class="font-semibold text-slate-900">PRIME</span>
                      <span v-else class="font-semibold text-slate-900">PRISM</span>
                      <span class="font-bold text-[#00AEEF]">LIVE</span>
                    </span>
                    <span class="h-[3px] flex-1 rounded-full bg-gradient-to-l from-transparent to-[#00AEEF]"></span>
                  </div>
                </div>

                <div class="p-6">
                  <!-- Live Activity Snapshot Fields -->
                  <template v-if="isLiveActivity">
                    <div class="grid grid-cols-[130px_1fr] gap-y-3 gap-x-3 text-sm mb-4">
                      <div class="font-normal text-slate-600">Activity Type:</div>
                      <div class="font-bold text-slate-900">{{ activity.type }}</div>

                      <div class="font-normal text-slate-600">Participation Mode:</div>
                      <div class="font-bold text-slate-900">{{ activity.participationMode || 'Virtual' }}</div>

                      <div class="font-normal text-slate-600">Total Price:</div>
                      <div class="font-bold text-slate-900">Free</div>
                    </div>

                    <div v-if="isAccredited && activity.credits?.length && !isRegisteredForLive" class="mb-5">
                      <div class="text-sm font-normal text-slate-600 mb-2">Continue Education Credits:</div>
                      <ul class="space-y-1.5 pl-4 text-xs text-slate-700">
                        <li v-for="credit in activity.credits" :key="credit.audience">
                          {{ credit.amount }} for <strong class="font-bold text-slate-900">{{ credit.audience }}</strong>
                          <span class="text-[#1a66b3]"> ({{ credit.accreditor }})</span>
                        </li>
                      </ul>
                    </div>

                    <div class="grid grid-cols-[130px_1fr] gap-y-3 gap-x-3 text-sm mb-7 items-center">
                      <template v-if="!isRegisteredForLive">
                        <div class="font-normal text-slate-600">Duration:</div>
                        <div class="font-bold text-slate-900">{{ activity.duration }}</div>
                      </template>

                      <div class="font-normal text-slate-600">Date:</div>
                      <div class="font-bold text-slate-900">{{ activity.liveDate }}</div>

                      <div class="font-normal text-slate-600">Start Time:</div>
                      <div class="flex flex-wrap items-center gap-2">
                        <span class="font-bold text-slate-900">
                          {{ showLocalTime ? localStartTime : activity.liveStartTime }}
                        </span>
                        <button
                          type="button"
                          class="rounded-full bg-[#1976d2] hover:bg-[#1565c0] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white transition-colors cursor-pointer"
                          @click="showLocalTime = !showLocalTime"
                        >
                          {{ showLocalTime ? 'Show Eastern' : 'Show My Time' }}
                        </button>
                      </div>
                    </div>
                  </template>

                  <!-- On-Demand Activity Snapshot Fields -->
                  <div v-else class="grid grid-cols-[130px_1fr] gap-y-3.5 gap-x-3 text-[15px] mb-7">
                    <div class="font-normal text-slate-600">Activity Type:</div>
                    <div class="font-bold text-slate-900">{{ activity.type }}</div>

                    <div class="font-normal text-slate-600">Release Date:</div>
                    <div class="font-bold text-slate-900">{{ activity.releaseDate }}</div>

                    <div class="font-normal text-slate-600">Expiration Date:</div>
                    <div class="font-bold text-slate-900">Feb 26, 2027</div>

                    <div class="font-normal text-slate-600">Activity Price:</div>
                    <div class="font-bold text-slate-900">Free</div>

                    <div class="font-normal text-slate-600">Duration:</div>
                    <div class="font-bold text-slate-900">{{ activity.duration || '15:00' }} mins</div>
                  </div>

                  <!-- Registered Live Countdown + Calendar + Support -->
                  <template v-if="isLiveActivity && isRegisteredForLive && !isSupporterPreview">
                    <div class="w-full rounded-lg bg-[#648863] text-white font-bold uppercase tracking-wider text-xs py-3.5 px-4 flex items-center justify-center gap-2 shadow-sm">
                      <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>Event starts in {{ daysUntilEvent }} days</span>
                    </div>

                    <div class="mt-6">
                      <p class="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2.5">Save to Calendar</p>
                      <div class="grid grid-cols-3 gap-1.5">
                        <button
                          type="button"
                          class="inline-flex items-center justify-center gap-1 rounded-full border border-slate-200 bg-white px-2 py-1.5 text-[11px] font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer"
                          @click="snapshotNotice = 'iCal invite downloaded (prototype)'"
                        >
                          <svg class="w-3.5 h-3.5 text-slate-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          Add iCal
                        </button>
                        <button
                          type="button"
                          class="inline-flex items-center justify-center gap-1 rounded-full border border-slate-200 bg-white px-2 py-1.5 text-[11px] font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer"
                          @click="snapshotNotice = 'Opened Google Calendar (prototype)'"
                        >
                          <span class="font-bold text-slate-700">G</span>
                          Add Google
                        </button>
                        <button
                          type="button"
                          class="inline-flex items-center justify-center gap-1 rounded-full border border-slate-200 bg-white px-2 py-1.5 text-[11px] font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer"
                          @click="snapshotNotice = 'Opened Outlook Calendar (prototype)'"
                        >
                          <svg class="w-3.5 h-3.5 text-slate-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                          Add Outlook
                        </button>
                      </div>
                    </div>

                    <div class="mt-6">
                      <p class="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2.5">Support</p>
                      <div class="grid grid-cols-2 gap-y-2.5 gap-x-3 text-xs">
                        <button
                          type="button"
                          class="inline-flex items-center gap-1.5 text-[#1a66b3] underline hover:text-[#065184] text-left cursor-pointer"
                          @click="snapshotNotice = 'System check passed: audio & video ready (prototype)'"
                        >
                          <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                          </svg>
                          Test my setup
                        </button>

                        <button
                          v-if="!isPrism"
                          type="button"
                          class="inline-flex items-center gap-1.5 text-[#1a66b3] underline hover:text-[#065184] text-left cursor-pointer"
                          @click="snapshotNotice = 'Support ticket form opened (prototype)'"
                        >
                          <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                          </svg>
                          Contact support
                        </button>

                        <button
                          type="button"
                          class="col-span-2 inline-flex items-center gap-1.5 text-[#1a66b3] underline hover:text-[#065184] text-left cursor-pointer"
                          @click="snapshotNotice = 'Confirmation email resent (prototype)'"
                        >
                          <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                          Resend confirmation email
                        </button>
                      </div>
                    </div>

                    <p v-if="snapshotNotice" class="mt-3 text-xs font-medium text-emerald-700">
                      {{ snapshotNotice }}
                    </p>
                  </template>

                  <button
                    v-else
                    @click="startActivity"
                    class="w-full bg-[#215B21] hover:bg-[#194719] text-white font-bold tracking-wider uppercase p-2 rounded-xl transition-colors flex items-center shadow-md cursor-pointer"
                  >
                    <span class="w-11 h-11 rounded-lg bg-white text-[#215B21] flex items-center justify-center shrink-0">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                    <span class="flex-1 text-center text-sm pr-5">
                      {{ isSupporterPreview ? 'Preview Activity' : isLiveActivity ? 'Register' : 'Start Activity' }}
                    </span>
                  </button>

                  <p v-if="isAccredited && !isSupporterPreview && !(isLiveActivity && isRegisteredForLive) && (isFullySignedIn || isSoftSignedIn)" class="text-xs text-center text-slate-600 mt-5 leading-relaxed">
                    Click above to begin the activity and earn {{ activity.ceAmount }} credits.
                  </p>

                  <p
                    v-if="!isFullySignedIn && !isSoftSignedIn && !isSupporterPreview && !(isLiveActivity && isRegisteredForLive)"
                    class="text-xs text-center text-slate-600 mt-5 leading-relaxed"
                  >
                    You'll create a free {{ isPrism ? 'PRISM' : 'PRIME' }} account to {{ isLiveActivity ? 'register' : 'participate' }}. You'll agree to the {{ isPrism ? 'PRISM' : 'PRIME' }}
                    <a href="#" class="text-[#1a66b3] underline hover:text-[#065184]" @click.prevent>Privacy Policy</a>
                    and
                    <a href="#" class="text-[#1a66b3] underline hover:text-[#065184]" @click.prevent>Terms of Use</a>
                    in the next step.
                  </p>

                  <div
                    v-if="isSupporterPreview"
                    class="mt-5 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-3 text-xs text-amber-950"
                    role="status"
                  >
                    <p class="font-bold mb-0.5">Supporter Preview Mode</p>
                    <p class="leading-snug text-amber-900/90">
                      You are viewing this activity via a supporter preview link. Pre- and post-activity surveys are bypassed so outcomes data is not impacted<template v-if="isAccredited">, and this preview is not eligible for CME/CE credit</template>.
                    </p>
                  </div>

                  <p
                    v-if="isSoftSignedIn && !isSupporterPreview"
                    class="mt-4 pt-3 border-t border-slate-100 text-center text-xs text-slate-500 leading-snug"
                    role="status"
                  >
                    {{ isLiveActivity ? 'Registering' : 'Continuing' }} as
                    <span class="font-semibold text-slate-700">{{ obfuscatedSoftEmail }}</span>
                    <span class="mx-1.5">&bull;</span>
                    <button
                      type="button"
                      class="font-semibold text-[#065184] underline hover:text-[#277FCB] cursor-pointer"
                      @click="switchFromSoftLogin"
                    >
                      Not you?
                    </button>
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  </div>
  
  <div v-else class="min-h-screen flex items-center justify-center bg-slate-50 w-full">
    <div class="animate-pulse flex flex-col items-center">
      <div class="w-12 h-12 bg-slate-200 rounded-full mb-4"></div>
      <div class="text-slate-400 font-bold uppercase tracking-widest text-xs">Loading Activity...</div>
    </div>
  </div>

  <RegistrationModal
    :open="isRegistrationModalOpen"
    :activity="activity"
    :is-live="isLiveActivity"
    :is-on-demand="isOnDemandActivity"
    :participation-mode="activity?.participationMode || 'Virtual'"
    :live-schedule="activity?.liveSchedule || 'MONDAY, JANUARY 11, 2027 AT 06:00 PM EASTERN'"
    :initial-mode="registrationInitialMode"
    :initial-step="registrationInitialStep"
    @close="isRegistrationModalOpen = false"
    @completed="onRegistrationCompleted"
  />
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useActivities } from '../composables/useActivities';
import { useAuth } from '../composables/useAuth';
import { usePrismContext } from '../composables/usePrismContext';
import { useAccreditation } from '../composables/useAccreditation';
import { useSupporterPreview } from '../composables/useSupporterPreview';
import { mockSegments } from '../data/activities';
import RegistrationModal from '../components/auth/RegistrationModal.vue';

const route = useRoute();
const router = useRouter();
const { getActivityById, loadActivityAndPlay } = useActivities();
const { isFullySignedIn, isSoftSignedIn, logout } = useAuth();
const { isPrism } = usePrismContext();
const { isAccredited } = useAccreditation();
const { isSupporterPreview } = useSupporterPreview();

const activity = ref(null);
const isRegistrationModalOpen = ref(false);
const registrationInitialMode = ref('register');
const registrationInitialStep = ref('auth');
const registeredActivityIds = ref(new Set());
const obfuscatedSoftEmail = 'l***z@primeinc.org';
const showLocalTime = ref(false);
const snapshotNotice = ref('');
const localStartTime = computed(() => {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local';
  return `6:00 PM (${tz})`;
});

const isRegisteredForLive = computed(
  () => Boolean(activity.value && registeredActivityIds.value.has(activity.value.id))
);

const daysUntilEvent = computed(() => {
  if (!activity.value?.liveDate) return 32;
  const parsed = Date.parse(activity.value.liveDate);
  if (Number.isNaN(parsed)) return 32;
  const diff = Math.ceil((parsed - Date.now()) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 32;
});

const cancelLiveRegistration = () => {
  if (!activity.value) return;
  const next = new Set(registeredActivityIds.value);
  next.delete(activity.value.id);
  registeredActivityIds.value = next;
  snapshotNotice.value = '';
};

const isLiveActivity = computed(() => {
  if (activity.value?.isLive) return true;
  const type = (activity.value?.type || '').toLowerCase();
  return Boolean(type) && !type.includes('podcast') && (type.includes('live') || type.includes('webinar') || type.includes('session'));
});

const isOnDemandActivity = computed(() => !isLiveActivity.value);

const openSections = ref({
  overview: true,
  cme: true,
  faculty: true,
  agenda: true
});

const toggleSection = (section) => {
  openSections.value[section] = !openSections.value[section];
};

const enterActivity = () => {
  if (activity.value) {
    loadActivityAndPlay(activity.value);
    router.push({ name: 'activity', params: { id: activity.value.id } });
  }
};

const startActivity = () => {
  if (!activity.value) return;

  // Supporter preview links bypass registration & pre/post surveys so outcomes are not impacted
  if (isSupporterPreview.value) {
    enterActivity();
    return;
  }

  const alreadyCompleted = registeredActivityIds.value.has(activity.value.id);
  const alreadySignedIn = isFullySignedIn.value || isSoftSignedIn.value;

  if (alreadyCompleted) {
    enterActivity();
    return;
  }

  registrationInitialMode.value = 'register';
  registrationInitialStep.value = alreadySignedIn ? 'survey' : 'auth';
  isRegistrationModalOpen.value = true;
};

const switchFromSoftLogin = () => {
  logout();
  registrationInitialMode.value = 'login';
  registrationInitialStep.value = 'auth';
  isRegistrationModalOpen.value = true;
};

const onRegistrationCompleted = ({ isLive }) => {
  if (!activity.value) return;
  const next = new Set(registeredActivityIds.value);
  next.add(activity.value.id);
  registeredActivityIds.value = next;
  if (!isLive) {
    enterActivity();
  }
};

onMounted(() => {
  if (route.params.id) {
    activity.value = getActivityById(route.params.id);
  }
});
</script>
