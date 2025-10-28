<template>
  <nav class="bg-white shadow-sm border-b">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <div class="flex items-center">
          <h1 class="text-xl font-semibold text-gray-900">ContentTookanAI</h1>
        </div>
        <div class="hidden sm:flex sm:items-center sm:space-x-8">
          <!-- Blog Posts Menu -->
          <div class="relative group">
            <button class="text-gray-900 inline-flex items-center px-1 text-sm font-medium hover:text-gray-700">
              Blog Posts
              <svg class="ml-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div class="absolute left-0 top-full pt-2 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-hover:pointer-events-auto pointer-events-none transition-all duration-200">
              <div class="bg-white rounded-md shadow-lg overflow-hidden">
                <NuxtLink to="/posts/new" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                  New Post
                </NuxtLink>
                <NuxtLink to="/posts/list" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                  Posts
                </NuxtLink>
              </div>
            </div>
          </div>

          <!-- Modules Menu -->
          <div class="relative group">
            <button class="text-gray-900 inline-flex items-center px-1 text-sm font-medium hover:text-gray-700">
              Modules
              <svg class="ml-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div class="absolute left-0 top-full pt-2 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-hover:pointer-events-auto pointer-events-none transition-all duration-200">
              <div class="bg-white rounded-md shadow-lg overflow-hidden">
                <NuxtLink to="/modules/new" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                  New Module
                </NuxtLink>
                <NuxtLink to="/modules/list" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                  Modules
                </NuxtLink>
              </div>
            </div>
          </div>

          <!-- Settings -->
          <NuxtLink to="/settings" class="text-gray-900 inline-flex items-center px-1 text-sm font-medium hover:text-gray-700">
            Settings
          </NuxtLink>
        </div>
      </div>
    </div>
  </nav>
</template>

