<template>
    <section class="services-section">
        <h2>Services</h2>
        <p>Front-End Focused</p>
        <div class="cards">
            <div class="card">
                <i class="mdi mdi-page-layout-body"></i>
                <h3>Font-End Development</h3>
                <p>Modern, responsive websites using HTML, CSS, JavaScript, Tailwind CSS, optimized for performance and
                    accessibility.</p>
            </div>
            <div class="card">
                <i class="mdi mdi-vuejs"></i>
                <h3>Vue.js Development</h3>
                <p>Single Page Applications (SPA) built with Vue.js, clean component structure, state management, and
                    reusable UI components.</p>
            </div>
            <div class="card">
                <i class="mdi mdi-nuxt"></i>
                <h3>Nuxt.js Applications</h3>
                <p>SEO-friendly, fast & scalable Nuxt.js applications with SSR, routing, and optimized performance.</p>
            </div>
            <div class="card">
                <i class="mdi mdi-view-quilt"></i>
                <h3>UI Implementation</h3>
                <p>Pixel-perfect conversion from Figma to code, ensuring design accuracy and responsiveness.</p>
            </div>
            <div class="card">
                <i class="mdi mdi-tailwind"></i>
                <h3>Tailwind CSS</h3>
                <p>Custom, scalable UI systems using Tailwind CSS with clean utility-first architecture.</p>
            </div>
            <div class="card">
                <i class="mdi mdi-flash"></i>
                <h3>Website Optimization</h3>
                <p>Speed optimization, clean code, SEO basics, and cross-browser compatibility.</p>
            </div>
        </div>
    </section>
</template>

<style scoped>
.services-section {
    text-align: center;
    margin-top: 80px;

    &> :first-child {
        font-size: 40px;
        color: white;
    }

    &> :nth-child(2) {
        margin-top: 18px;
        color: var(--gray-dark-active-color);
        font-size: 20px;
    }
}

.cards {
    margin-top: 50px;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 40px;
}

.card {
    background-color: hsl(from var(--gray-dark-active-color) h s calc(l - 35));
    padding: 34px;
    border-radius: 24px;

    &> :first-child {
        font-size: 50px;
        color: var(--base-color);
    }

    &> :nth-child(2) {
        margin-top: 16px;
        color: var(--base-color);
        font-size: 24px;
    }

    &> :last-child {
        margin-top: 34px;
        font-size: 20px;
        color: var(--gray-dark-active-color);
    }

    &:hover {
        background-color: hsl(from var(--gray-dark-active-color) h s calc(l - 30));
    }
}
</style>
