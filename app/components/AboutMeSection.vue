<template>
    <section class="about-me-section">
        <h2>About Me</h2>
        <p>Front-End Version</p>
        <div class="about-content">
            <div class="content-icon">
                <i class="mdi mdi-code-tags"></i>
            </div>
            <div class="content">
                <p>I am a creative and detail-oriented Front-End Developer with strong expertise in HTML, CSS,
                    JavaScript, Tailwind CSS, SASS(Preprocessor), Vue.js, and Nuxt.js.
                    I love transforming designs into fully functional, responsive, and interactive websites. My workflow
                    focuses on clean code, performance optimization, and modern UI standards.
                    I also work closely with Figma designs, ensuring pixel-perfect implementation and smooth user
                    experiences across all devices.</p>
                <button>Download CV</button>
            </div>
        </div>
    </section>
</template>

<style scoped>
.about-me-section {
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

.about-content {
    margin-top: 50px;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    place-items: center;
}

.content-icon {
    font-size: 200px;
}

.content {

    &> :first-child {
        font-size: 20px;
        color: var(--gray-dark-active-color);
        text-align: start;
    }

    &> :last-child {
        margin-top: 40px;
        font-size: 16px;
        padding: 12px 40px;
        border-radius: 8px;
        border: 0;
        font-weight: bold;
        background-color: var(--base-color);
        color: var(--white-color);
        float: left;

        &:hover {
            background-color: var(--base-hover-color);
        }

        &:active {
            background-color: var(--base-active-color);
        }
    }
}

@media (width < 870px) {
    .content {
        &> :first-child {
            text-align: center;
        }

        &> :last-child {
            float: none;
        }
    }
}
</style>
