<template>
  <div class="relative min-h-screen bg-slate-50 flex flex-col md:flex-row w-full" v-if="activity">
    
    <!-- Left Navigation Rail -->
    <nav class="hidden md:flex flex-col items-center w-20 border-r border-slate-200 bg-white shadow-sm fixed top-0 left-0 h-screen z-10 pt-20">
      <div class="flex flex-col gap-8 flex-grow">
        <a href="#overview" class="flex flex-col items-center gap-1 text-slate-400 hover:text-[#277FCB] transition-colors group">
          <svg class="w-6 h-6 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
          <span class="text-[9px] font-bold uppercase tracking-widest text-[#277FCB]">Overview</span>
        </a>
        <a v-if="isAccredited" href="#cme" class="flex flex-col items-center gap-1 text-slate-400 hover:text-[#277FCB] transition-colors group">
          <svg class="w-6 h-6 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>
          <span class="text-[9px] font-bold uppercase tracking-widest mt-1">CME</span>
        </a>
        <a href="#faculty" class="flex flex-col items-center gap-1 text-slate-400 hover:text-[#277FCB] transition-colors group">
          <svg class="w-6 h-6 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
          <span class="text-[9px] font-bold uppercase tracking-widest mt-1">Faculty</span>
        </a>
        <a href="#agenda" class="flex flex-col items-center gap-1 text-slate-400 hover:text-[#277FCB] transition-colors group">
          <svg class="w-6 h-6 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
          <span class="text-[9px] font-bold uppercase tracking-widest mt-1">Agenda</span>
        </a>
        <a href="#goals" class="flex flex-col items-center gap-1 text-slate-400 hover:text-[#277FCB] transition-colors group">
          <svg class="w-6 h-6 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
          <span class="text-[9px] font-bold uppercase tracking-widest mt-1">Goals</span>
        </a>
      </div>
    </nav>

    <!-- Main Content Area -->
    <div class="flex-grow flex flex-col md:ml-20">
      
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
              <h1 class="font-['Inter'] text-2xl md:text-3xl font-extrabold tracking-tight text-[#0F172A] mb-3 leading-tight">
                {{ activity.title }}
              </h1>
              <p v-if="isLiveActivity && activity.liveDate" class="text-sm font-medium text-slate-600 mb-5">
                {{ activity.liveDate }} at {{ activity.liveStartTime }}
              </p>
              <div class="flex flex-wrap gap-3">
                <span v-if="isAccredited" class="bg-[#065184] text-white text-[10px] uppercase font-bold tracking-widest px-2.5 py-1.5 rounded shadow-sm">
                    {{ activity.ceAmount }}
                </span>
                <span class="bg-[#065184] text-white text-[10px] uppercase font-bold tracking-widest px-2.5 py-1.5 rounded shadow-sm">
                    Released: {{ activity.releaseDate }}
                </span>
                <span class="bg-[#065184] text-white text-[10px] uppercase font-bold tracking-widest px-2.5 py-1.5 rounded shadow-sm">
                    {{ activity.type }}
                </span>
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
               <div class="flex flex-wrap gap-2">
                <span class="bg-slate-100 text-slate-700 text-xs font-bold px-3 py-1 rounded-full" v-if="isAccredited && activity.ceAmount">{{ activity.ceAmount }}</span>
                <span class="bg-slate-100 text-slate-700 text-xs font-bold px-3 py-1 rounded-full" v-if="activity.releaseDate">Released: {{ activity.releaseDate }}</span>
                <span class="bg-slate-100 text-slate-700 text-xs font-bold px-3 py-1 rounded-full" v-if="activity.type">{{ activity.type }}</span>
              </div>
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

                    <div v-if="isAccredited && activity.credits?.length" class="mb-5">
                      <div class="text-sm font-normal text-slate-600 mb-2">Continue Education Credits:</div>
                      <ul class="space-y-1.5 pl-4 text-xs text-slate-700">
                        <li v-for="credit in activity.credits" :key="credit.audience">
                          {{ credit.amount }} for <strong class="font-bold text-slate-900">{{ credit.audience }}</strong>
                          <span class="text-[#1a66b3]"> ({{ credit.accreditor }})</span>
                        </li>
                      </ul>
                    </div>

                    <div class="grid grid-cols-[130px_1fr] gap-y-3 gap-x-3 text-sm mb-7 items-center">
                      <div class="font-normal text-slate-600">Duration:</div>
                      <div class="font-bold text-slate-900">{{ activity.duration }}</div>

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

                  <button
                    @click="startActivity"
                    class="w-full bg-[#215B21] hover:bg-[#194719] text-white font-bold tracking-wider uppercase p-2 rounded-xl transition-colors flex items-center shadow-md cursor-pointer"
                  >
                    <span class="w-11 h-11 rounded-lg bg-white text-[#215B21] flex items-center justify-center shrink-0">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                    <span class="flex-1 text-center text-sm pr-5">
                      {{ isLiveActivity ? (registeredActivityIds.has(activity.id) ? 'Registered · Enter Session' : 'Register') : 'Start Activity' }}
                    </span>
                  </button>

                  <p v-if="isAccredited" class="text-xs text-center text-slate-600 mt-5 leading-relaxed">
                    Click above to begin the activity and earn {{ activity.ceAmount }} credits.
                  </p>

                  <div
                    v-if="isSoftSignedIn"
                    class="mt-5 rounded-lg border border-sky-200 bg-sky-50/80 px-3.5 py-3 text-xs text-slate-700"
                    role="status"
                  >
                    <p class="leading-snug">
                      Continuing via email link as
                      <span class="font-semibold text-slate-900">{{ obfuscatedSoftEmail }}</span>.
                    </p>
                    <div class="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                      <button
                        type="button"
                        class="font-semibold text-[#065184] underline hover:text-[#277FCB] cursor-pointer"
                        @click="switchFromSoftLogin"
                      >
                        Not you? Sign in with another account
                      </button>
                    </div>
                  </div>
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
import { mockSegments } from '../data/activities';
import RegistrationModal from '../components/auth/RegistrationModal.vue';

const route = useRoute();
const router = useRouter();
const { getActivityById, loadActivityAndPlay } = useActivities();
const { isFullySignedIn, isSoftSignedIn, logout } = useAuth();
const { isPrism } = usePrismContext();
const { isAccredited } = useAccreditation();

const activity = ref(null);
const isRegistrationModalOpen = ref(false);
const registrationInitialMode = ref('register');
const registrationInitialStep = ref('auth');
const registeredActivityIds = ref(new Set());
const obfuscatedSoftEmail = 'l***z@primeinc.org';
const showLocalTime = ref(false);
const localStartTime = computed(() => {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local';
  return `6:00 PM (${tz})`;
});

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
  registeredActivityIds.value.add(activity.value.id);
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
