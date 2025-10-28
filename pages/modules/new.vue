<script setup lang="ts">
const activeTab = ref('general');
const showTemplatesDrawer = ref(false);

const formData = ref({
  ruleNameTranslation: '',
  difficulty: 1,
  category: 'Grammar',
  highlights: '',
  symbol: '',
  content: ''
});

const handleSubmit = async () => {
  // Handle form submission here
  console.log('Form data:', formData.value);
};

const menuItems = [
  { id: 'general', label: 'General' },
  { id: 'content', label: 'Content' }
];

const introductionTemplate = `<div class="border border-gray-200 border-primary bg-primary text-white rounded-lg p-4">
    <div class="flex items-start gap-3">
    <div
        class="w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1"
    >
        <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke-width="1.5"
        stroke="currentColor"
        class="h-5 w-5 mr-2 text-white"
        >
        <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0 moyenne 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18"
        />
        </svg>
    </div>
    <div>
        <p class="text-white/90 leading-relaxed font-semibold">
        In Turkish, words are built in a way that
        <span class="underline">the vowels follow a specific pattern.</span>
        Vowels are grouped into two sets and we use the vowel harmony to
        know which suffix to add to a word.
        </p>
    </div>
    </div>
</div>`;

const howToTemplate = `    <!-- How to Form -->
    <div class="bg-primary/10 rounded-lg p-5 border border-gray-200">
        <div class="flex items-center mb-3">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
            class="h-5 w-5 text-primary mr-2"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
            />
          </svg>
  
          <h2 class="text-lg font-semibold text-gray-900">
            How to ... ?
          </h2>
        </div>
        <ul class="space-y-2 text-gray-700">
          <li class="flex items-start gap-2">
            <span
              class="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"
            ></span>
            <span> <strong>Step 1:</strong> Txt</span>
          </li>
          <li class="flex items-start gap-2">
            <span
              class="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"
            ></span>
            <span>
              <strong>Step 2:</strong> Txt
            </span>
          </li>
        </ul>
      </div>`;

const copyToClipboard = (text: string) => {
  navigator.clipboard.writeText(text).then(() => {
    // You can add a toast notification here
    console.log('Copied to clipboard');
  });
};
</script>

<template>
  <div class="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
    <h1 class="text-2xl font-bold text-gray-900 mb-6">New Module</h1>
    
    <div class="flex gap-6">
      <!-- Left Sidebar Menu -->
      <div class="w-40 flex-shrink-0">
        <div class="bg-white shadow rounded-lg p-4">
          <nav class="space-y-2">
            <button
              v-for="item in menuItems"
              :key="item.id"
              @click="activeTab = item.id"
              :class="[
                'w-full text-left px-4 py-2 rounded-md text-sm font-medium transition-colors',
                activeTab === item.id
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-700 hover:bg-gray-100'
              ]"
            >
              {{ item.label }}
            </button>
          </nav>
        </div>
      </div>

      <!-- Right Content Area -->
      <div class="flex-1">
        <div class="bg-white shadow rounded-lg p-6">
          <!-- General Form -->
          <form v-if="activeTab === 'general'" @submit.prevent="handleSubmit" class="space-y-4">
            <!-- Rule Name Translation -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Rule Name Translation</label>
              <input 
                v-model="formData.ruleNameTranslation"
                type="text" 
                class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter rule name translation"
              />
            </div>

            <!-- Symbol -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Symbol</label>
              <input 
                v-model="formData.symbol"
                type="text" 
                class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter symbol"
              />
            </div>

            <!-- Difficulty -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Difficulty</label>
              <select 
                v-model="formData.difficulty"
                class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option :value="1">Beginner</option>
                <option :value="2">Intermediate</option>
                <option :value="3">Advanced</option>
              </select>
            </div>

            <!-- Category -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select 
                v-model="formData.category"
                class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Grammar">Grammar</option>
                <option value="Conjugation">Conjugation</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <!-- Highlights -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Highlights</label>
              <textarea 
                v-model="formData.highlights"
                rows="5" 
                class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter highlights"
              ></textarea>
            </div>

            <button type="submit" class="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">Create Module</button>
          </form>

          <!-- Content Form -->
          <div v-if="activeTab === 'content'" class="relative">
            <form @submit.prevent="handleSubmit" class="space-y-4">
              <div class="flex items-center justify-between mb-2">
                <label class="block text-sm font-medium text-gray-700">Content</label>
                <button
                  type="button"
                  @click="showTemplatesDrawer = true"
                  class="flex items-center gap-2 px-3 py-2 text-sm font-medium text-blue-600 border border-blue-600 rounded-md hover:bg-blue-50 transition-colors"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                  </svg>
                  Templates
                </button>
              </div>
              <textarea 
                v-model="formData.content"
                rows="15" 
                class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter content"
              ></textarea>
              <button type="submit" class="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">Save Content</button>
            </form>

            <!-- Templates Drawer -->
            <div 
              v-if="showTemplatesDrawer"
              class="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end"
              @click="showTemplatesDrawer = false"
            >
              <div 
                class="bg-white w-[600px] h-full shadow-xl overflow-y-auto"
                @click.stop
              >
                <div class="p-6 border-b border-gray-200">
                  <div class="flex items-center justify-between">
                    <h2 class="text-xl font-semibold text-gray-900">Templates</h2>
                    <button
                      @click="showTemplatesDrawer = false"
                      class="text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div class="p-6 space-y-6">
                  <!-- Introduction Section -->
                  <div class="mb-6">
                    <div class="flex items-center justify-between mb-3">
                      <h3 class="text-lg font-semibold text-gray-900">Introduction</h3>
                      <button
                        @click="copyToClipboard(introductionTemplate)"
                        class="px-3 py-1 text-sm text-blue-600 border border-blue-600 rounded-md hover:bg-blue-50 transition-colors"
                      >
                        Copy
                      </button>
                    </div>
                    <div class="overflow-auto max-h-64">
                      <div v-html="introductionTemplate"></div>
                    </div>
                  </div>

                  <!-- How To Section -->
                  <div>
                    <div class="flex items-center justify-between mb-3">
                      <h3 class="text-lg font-semibold text-gray-900">How To ?</h3>
                      <button
                        @click="copyToClipboard(howToTemplate)"
                        class="px-3 py-1 text-sm text-blue-600 border border-blue-600 rounded-md hover:bg-blue-50 transition-colors"
                      >
                        Copy
                      </button>
                    </div>
                    <div class="overflow-auto max-h-64">
                      <div v-html="howToTemplate"></div>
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
</template>

