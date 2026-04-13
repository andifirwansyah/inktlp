<template>
  <footer class="relative overflow-hidden bg-white font-sans">
    <!-- background inkote -->
    <img
      src="/images/4082072659.svg"
      alt="Inkote Background"
      class="pointer-events-none absolute left-[-120px] top-[150px] z-0 w-[1150px] max-w-none md:left-[-40px] md:top-[120px] md:w-[1300px] xl:left-[-20px] xl:top-[120px] xl:w-[1500px]"
    />

    <div class="relative z-10 mx-auto max-w-[1440px] px-6 py-14 md:px-10 md:py-16 xl:px-16 xl:py-20">
      <!-- logo -->
      <div class="mb-14 md:mb-20">
        <img
          src="/images/3594345115.svg"
          alt="Inkote"
          class="h-auto w-34 md:w-34 xl:w-56"
        />
      </div>

      <!-- content -->
      <div class="grid gap-10 xl:grid-cols-[300px_260px_1fr] xl:gap-16 xl:items-start mt-40">
        <!-- left -->
        <div>
          <h3 class="font-semibold leading-none text-[#1f1f1f] text-xl md:text-2xl">
            Contact Info
          </h3>

          <div class="mt-8 space-y-4">
            <div class="flex items-center gap-3 text-[#0a3b73]">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="h-5 w-5 shrink-0">
                <path
                  d="M1.5 6.75A2.25 2.25 0 013.75 4.5h16.5A2.25 2.25 0 0122.5 6.75v10.5a2.25 2.25 0 01-2.25 2.25H3.75A2.25 2.25 0 011.5 17.25V6.75zm2.437-.75 8.063 5.484L20.063 6H3.937zm16.563 1.435-7.922 5.387a1.125 1.125 0 01-1.266 0L3.39 7.435V17.25c0 .414.336.75.75.75h15.75a.75.75 0 00.75-.75V7.435z"
                />
              </svg>

              <a
                href="mailto:marketing@inkote.co.id"
                class="text-base font-medium text-[#1f1f1f] transition hover:text-[#e26c1a] md:text-lg"
              >
                marketing@inkote.co.id
              </a>
            </div>

            <div class="flex items-center gap-3 text-[#0a3b73]">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="h-5 w-5 shrink-0">
                <path
                  d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM4.793 9.75h3.081c.147-1.707.557-3.287 1.179-4.616A8.27 8.27 0 004.793 9.75zm0 2.25a8.27 8.27 0 004.26 4.616c-.622-1.329-1.032-2.909-1.179-4.616H4.793zm5.34 0c.19 2.06.78 3.903 1.617 5.222.837-1.319 1.427-3.162 1.617-5.222h-3.234zm3.234-2.25c-.19-2.06-.78-3.903-1.617-5.222-.837 1.319-1.427 3.162-1.617 5.222h3.234zm1.26 6.866a8.27 8.27 0 004.26-4.616h-3.081c-.147 1.707-.557 3.287-1.179 4.616zm1.179-6.866h3.081a8.27 8.27 0 00-4.26-4.616c.622 1.329 1.032 2.909 1.179 4.616z"
                />
              </svg>

              <a
                href="https://www.inkote.co.id"
                target="_blank"
                rel="noopener noreferrer"
                class="text-base font-medium text-[#1f1f1f] transition hover:text-[#e26c1a] md:text-lg"
              >
                www.inkote.co.id
              </a>
            </div>
          </div>

          <button
            class="mt-8 inline-flex h-14 items-center justify-center gap-3 rounded-[12px] bg-[#e26c1a] px-6 text-base font-regular text-white transition hover:opacity-90"
          >
            <span>Contacts Us</span>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" class="h-6 w-6">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
            </svg>
          </button>
        </div>

        <!-- middle -->
        <div>
          <h3 class="font-semibold leading-none text-[#1f1f1f] text-xl md:text-2xl">
            Explore our site
          </h3>

          <div class="mt-8 flex flex-col gap-3">
            <a href="#" class="w-fit text-xl font-medium text-[#e26c1a] underline underline-offset-[5px]">
              About
            </a>
            <a href="#" class="w-fit text-xl font-medium text-[#e26c1a] underline underline-offset-[5px]">
              Locations
            </a>
            <a href="#" class="w-fit text-xl font-medium text-[#e26c1a] underline underline-offset-[5px]">
              Products
            </a>
          </div>
        </div>

        <!-- right newsletter -->
        <div class="flex xl:justify-end">
          <div class="w-full max-w-[460px] rounded-[28px] bg-[#e26c1a] px-6 py-7 text-white md:px-8 md:py-8">
            <h3 class="text-xl font-semibold leading-[1.05] md:text-2xl">
              Keep up with our news
            </h3>

            <p class="mt-6 text-base font-regular leading-[1.45] text-white/95 md:text-md">
              Receive news and updates from Inkote
            </p>

            <div class="mt-7 flex py-2 items-center rounded-full bg-[#E67846] px-5">
              <input
                type="email"
                placeholder="Email"
                class="h-full w-full bg-transparent text-base italic text-white placeholder:text-white/85 focus:outline-none"
              />

              <button
                type="button"
                class="ml-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" class="h-6 w-6">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
                </svg>
              </button>
            </div>

            <label class="mt-6 flex items-start gap-3 text-[16px] leading-[1.35] text-[#3a3a3a] md:text-[17px]">
              <input
                type="checkbox"
                class="mt-1 h-5 w-5 shrink-0 rounded-[6px] border-2 border-[#484848] accent-white"
              />
              <span class="text-[#484848]">
                I agree to this terms &amp; conditions laid out the Privacy Policy.
              </span>
            </label>
          </div>
        </div>
      </div>

      <!-- copyright -->
      <div class="mt-16 text-[14px] text-[#9da3ad] md:mt-20 md:text-[16px]">
        © 2026 Inkote. All rights reserved.
      </div>
    </div>
  </footer>
</template>