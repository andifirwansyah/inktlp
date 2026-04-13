<template>
  <section class="relative z-10 py-16 font-sans md:py-20 xl:py-24">
    <div class="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10 xl:px-16">
      <div class="grid items-center gap-12 xl:grid-cols-[1fr_1.1fr] xl:gap-16">
        <!-- Left content -->
        <div class="flex justify-center xl:justify-start">
          <div class="max-w-[560px] text-center xl:text-left">
            <h2 class="text-[34px] font-extrabold leading-none tracking-[-0.03em] sm:text-[42px] md:text-[56px] xl:text-[72px]">
              <span class="text-[#9d4f16]">OUR</span>
              <span class="text-[#083b73]"> PRODUCTS</span>
            </h2>

            <p
              class="mx-auto mt-6 max-w-[540px] text-[15px] leading-[1.6] text-[#666666] sm:text-[16px] md:mt-8 md:text-[18px] xl:mx-0"
            >
              Lorem ipsum dolor sit amet consectetur. Tempus elit ultricies est
              feugiat. Sem quisque massa nisi id. Adipiscing magna orci suspendisse
              cursus odio. Ornare id cursus vitae scelerisque risus quam porttitor
              sed eu.
            </p>

            <button class="mt-8 inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#003564] to-[#5486B3] px-6 text-sm font-medium text-white transition-all duration-300 hover:scale-[1.02] hover:opacity-90 md:mt-10 md:h-12 md:px-8 md:text-base">
              <span>See more</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="size-5 md:size-6"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3"
                />
              </svg>
            </button>
          </div>
        </div>

        <!-- Right gallery -->
        <div class="flex justify-center xl:justify-end">
          <!-- mobile / tablet -->
          <div class="grid w-full grid-cols-2 gap-3 sm:gap-4 lg:hidden">
            <ProductCard
              title="Metal Packaging Coatings"
              image="/images/products/product-4099.png"
              heightClass="h-[150px] sm:h-[180px]"
            />
            <ProductCard
              title="LPG Cylinder Coatings"
              image="/images/products/product-4102.png"
              heightClass="h-[190px] sm:h-[220px]"
            />
            <ProductCard
              title="Wood Coatings"
              image="/images/products/product-4100.png"
              heightClass="h-[220px] sm:h-[260px]"
            />
            <ProductCard
              title="Roof Coatings"
              image="/images/products/product-4107.png"
              heightClass="h-[150px] sm:h-[180px]"
            />
            <ProductCard
              title="Appliances Coatings"
              image="/images/products/product-4105.png"
              heightClass="h-[160px] sm:h-[190px]"
            />
            <ProductCard
              title="Flexible Packaging Coatings"
              image="/images/products/product-4108.png"
              heightClass="h-[220px] sm:h-[260px]"
            />
            <ProductCard
              title="Consumer Goods Coatings"
              image="/images/products/product-4101.png"
              heightClass="h-[150px] sm:h-[180px]"
            />
            <ProductCard
              title="Paper Bag Coatings"
              image="/images/products/product-4106.png"
              heightClass="h-[180px] sm:h-[210px]"
            />
            <ProductCard
              title="Printing & Finishing Coatings"
              image="/images/products/product-4109.png"
              heightClass="col-span-2 h-[170px] sm:h-[200px]"
            />
          </div>

          <!-- desktop exact layout -->
          <div class="hidden lg:grid lg:grid-cols-[220px_220px_220px] lg:gap-x-[16px] lg:gap-y-[16px] xl:grid-cols-[235px_235px_235px] xl:gap-x-[18px] xl:gap-y-[18px]">
            <!-- col 1 -->
            <div class="flex flex-col gap-[16px] xl:gap-[18px]">
              <ProductCard
                title="Metal Packaging Coatings"
                image="/images/products/product-4099.png"
                heightClass="h-[130px] xl:h-[138px]"
              />

              <ProductCard
                title="Wood Coatings"
                image="/images/products/product-4100.png"
                heightClass="h-[205px] xl:h-[220px]"
              />

              <ProductCard
                title="Consumer Goods Coatings"
                image="/images/products/product-4101.png"
                heightClass="h-[128px] xl:h-[135px]"
              />
            </div>

            <!-- col 2 -->
            <div class="flex flex-col gap-[16px] pt-[16px] xl:gap-[18px] xl:pt-[18px]">
              <ProductCard
                title="LPG Cylinder Coatings"
                image="/images/products/product-4102.png"
                heightClass="h-[165px] xl:h-[176px]"
              />

              <ProductCard
                title="Appliances Coatings"
                image="/images/products/product-4105.png"
                heightClass="h-[132px] xl:h-[140px]"
              />

              <ProductCard
                title="Paper Bag Coatings"
                image="/images/products/product-4106.png"
                heightClass="h-[148px] xl:h-[158px]"
              />
            </div>

            <!-- col 3 -->
            <div class="flex flex-col gap-[16px] xl:gap-[18px]">
              <ProductCard
                title="Roof Coatings"
                image="/images/products/product-4107.png"
                heightClass="h-[130px] xl:h-[138px]"
              />

              <ProductCard
                title="Flexible Packaging Coatings"
                image="/images/products/product-4108.png"
                heightClass="h-[205px] xl:h-[220px]"
              />

              <ProductCard
                title="Printing & Finishing Coatings"
                image="/images/products/product-4109.png"
                heightClass="h-[128px] xl:h-[135px]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import ProductCard from '~/components/sections/ProductCard.vue'
</script>