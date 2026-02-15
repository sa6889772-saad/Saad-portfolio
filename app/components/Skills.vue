<template>
    <section class="skills-section">
        <h2>Skills</h2>
        <p>Front-End Powers</p>
        <div class="skill-cards">
            <div class="skill-card">
                <i class="mdi mdi-language-html5"></i>
                <div>
                    <h4>100%</h4>
                    <p>Html 5</p>
                </div>
            </div>
            <div class="skill-card">
                <i class="mdi mdi-language-css3"></i>
                <div>
                    <h4>100%</h4>
                    <p>CSS 3</p>
                </div>
            </div>
            <div class="skill-card">
                <i class="mdi mdi-sass"></i>
                <div>
                    <h4>95%</h4>
                    <p>SCSS</p>
                </div>
            </div>
            <div class="skill-card">
                <i class="mdi mdi-language-javascript"></i>
                <div>
                    <h4>85%</h4>
                    <p>JavaScript (ES6+)</p>
                </div>
            </div>
            <div class="skill-card">
                <i class="mdi mdi-tailwind"></i>
                <div>
                    <h4>80%</h4>
                    <p>Tailwind CSS</p>
                </div>
            </div>
            <div class="skill-card">
                <i class="mdi mdi-vuejs"></i>
                <div>
                    <h4>90%</h4>
                    <p>Vue js</p>
                </div>
            </div>
            <div class="skill-card">
                <i class="mdi mdi-nuxt"></i>
                <div>
                    <h4>90%</h4>
                    <p>Nuxt js</p>
                </div>
            </div>
            <div class="skill-card">
                <i class="mdi mdi-github"></i>
                <div>
                    <h4>85%</h4>
                    <p>Git Hub</p>
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
.skills-section {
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

.skill-cards {
    margin-top: 50px;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
    gap: clamp(20px, 3vw, 50px);
}

.skill-card {
    display: flex;
    flex-direction: column;
    padding: 12px;

    i {
        font-size: 50px;
        aspect-ratio: 1/1;
        color: var(--white-color);
    }

    div {
        h4 {
            font-size: 30px;
            color: var(--base-color);
        }

        p {
            font-size: 20px;
            color: var(--gray-dark-active-color);
        }
    }
}
</style>
