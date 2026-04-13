<template>
    <div>
        <section id="hero" class="mx-auto bg-white px-20 py-10">
            <img src="/images/3970002175.svg" class="fixed right-0 top-0 z-0 w-[30rem]" alt="">
             <div class="flex items-center justify-center md:justify-start">
                    <img src="/images/3594345115.svg" class="mr-2" alt="">
                    <div class="flex items-center border-l-2 pl-6">
                        <ul class="list-disc flex items-center gap-5 font-sans text-sm font-semibold text-blue200">
                            <li>COATINGS</li>
                            <li>INKS</li>
                            <li>CHECIMALS</li>
                        </ul>
                    </div>
                </div>
                <div class="flex items-center justify-center relative z-10">
                    <h1 class="font-paytone text-4xl md:text-7xl font-bold text-center text-primary mt-16 uppercase leading-normal">From Packaging to Protection <br>We Cover It All.
                    </h1>
                    <img src="/images/7869394522.svg" class="hidden md:block" alt="">
                </div>
        </section>
        <section class="w-full px-0 -mt-20">
            <div class="oval-slider">
                <!-- strip gambar -->
                <div class="slider-window">
                    <div class="slider-track">
                        <!-- set pertama -->
                        <div class="slide">
                            <img src="/images/slide/slide-1.png" alt="">
                        </div>
                        <div class="slide">
                            <img src="/images/slide/slide-2.png" alt="">
                        </div>
                        <div class="slide">
                            <img src="/images/slide/slide-3.png" alt="">
                        </div>
                        <div class="slide">
                            <img src="/images/slide/slide-4.png" alt="">
                        </div>
                        <div class="slide">
                            <img src="/images/slide/slide-5.png" alt="">
                        </div>
                        <div class="slide">
                            <img src="/images/slide/slide-6.png" alt="">
                        </div>

                        <!-- duplikat untuk infinite -->
                        <div class="slide">
                            <img src="/images/slide/slide-1.png" alt="">
                        </div>
                        <div class="slide">
                            <img src="/images/slide/slide-2.png" alt="">
                        </div>
                        <div class="slide">
                            <img src="/images/slide/slide-3.png" alt="">
                        </div>
                        <div class="slide">
                            <img src="/images/slide/slide-4.png" alt="">
                        </div>
                        <div class="slide">
                            <img src="/images/slide/slide-5.png" alt="">
                        </div>
                        <div class="slide">
                            <img src="/images/slide/slide-6.png" alt="">
                        </div>
                    </div>
                </div>

                <!-- masking oval -->
                <div class="oval-top"></div>
                <div class="oval-bottom"></div>
            </div>
        </section>
        <section class="-mt-16 relative">
            <img src="/images/1441622963.svg" class="fixed left-0 top-96 z-0 w-[30rem]" alt="">
            <div class="max-w-5xl mx-auto relative z-10">
                <h4 class="font-sans text-lg mx-6 md:mx-24 text-primary font-semibold text-center">Clearly spans packaging (can, carton, flexible) to industrial uses (drum, LPG, roofing). <br>Total coatings solutions accross industries</h4>
                <img src="/images/8429730308.svg" class="absolute -left-14 top-14 w-14 hidden md:block" alt="">
                <div class="border border-blue200 bg-blue50 mt-10 py-5 md:mx-0 mx-6 rounded-lg font-sans grid grid-cols-4 gap-5">
                    <div>
                        <h1 class="text-primary text-2xl md:text-5xl font-bold text-center">55+</h1>
                        <h6 class="text-blue200 text-center text-base md:text-lg mt-4">Years</h6>
                    </div>
                    <div>
                        <h1 class="text-primary text-2xl md:text-5xl font-bold text-center">4</h1>
                        <h6 class="text-blue200 text-center text-base md:text-lg mt-4">Branches</h6>
                    </div>
                    <div>
                        <h1 class="text-primary text-2xl md:text-5xl font-bold text-center">8+</h1>
                        <h6 class="text-blue200 text-center text-base md:text-lg mt-4">Product Line</h6>
                    </div>
                    <div>
                        <h1 class="text-primary text-2xl md:text-5xl font-bold text-center">ISO+</h1>
                        <h6 class="text-blue200 text-center text-base md:text-lg mt-4">Certified</h6>
                    </div>
                </div>
                <div class="flex items-center justify-center mt-16 space-x-5">
                    <button class="flex items-center justify-center gap-2 px-[10px] w-[164px] h-[58px] rounded-lg text-white font-sans font-medium bg-gradient-to-r from-[#003564] to-[#5486B3] transition-all duration-300 hover:opacity-90 hover:scale-[1.02]">
                        View Products
                    </button>
                    <button class="flex items-center justify-center gap-2 px-[10px] w-[164px] h-[58px] rounded-lg text-primary font-sans font-medium transition-all duration-300 hover:opacity-90 hover:scale-[1.02]">
                        <span>Send Inquiry</span>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
                        </svg>
                    </button>
                </div>
            </div>
        </section>
    </div>
</template>

<style scoped>
.oval-slider {
    position: relative;
    width: 100%;
    max-width: 1800px;
    height: 420px;
    margin: 60px auto;
    overflow: hidden;
    /* background: #000; */
}

/* area gambar tengah */
.slider-window {
    position: absolute;
    inset: 0;
    overflow: hidden;
    z-index: 1;
}

.slider-track {
    display: flex;
    height: 100%;
    width: max-content;
    animation: marquee 30s linear infinite;
    gap: 20px;
}

.slide {
    flex: 0 0 auto;
    width: 320px;
    height: 100%;
    overflow: hidden;
}

.slide img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}

/* oval atas */
.oval-top {
    position: absolute;
    top: -170px;
    left: 50%;
    transform: translateX(-50%);
    width: 120%;
    height: 260px;
    background: #ffffff;
    border-radius: 50%;
    z-index: 2;
    pointer-events: none;
}

/* oval bawah */
.oval-bottom {
    position: absolute;
    bottom: -170px;
    left: 50%;
    transform: translateX(-50%);
    width: 120%;
    height: 260px;
    background: #ffffff;
    border-radius: 50%;
    z-index: 2;
    pointer-events: none;
}

@keyframes marquee {
    0% {
        transform: translateX(0);
    }

    100% {
        transform: translateX(-50%);
    }
}

/* responsive */
@media (max-width: 1024px) {
    .oval-slider {
        height: 320px;
    }

    .slide {
        width: 240px;
    }

    .oval-top,
    .oval-bottom {
        height: 200px;
    }

    .oval-top {
        top: -125px;
    }

    .oval-bottom {
        bottom: -125px;
    }
}

@media (max-width: 640px) {
    .oval-slider {
        height: 220px;
    }

    .slide {
        width: 180px;
    }

    .oval-top,
    .oval-bottom {
        width: 135%;
        height: 150px;
    }

    .oval-top {
        top: -95px;
    }

    .oval-bottom {
        bottom: -95px;
    }
}
</style>