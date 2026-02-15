<template>
    <div class="footer">
        <h2 class="footer-title">Muhammad Saad Afzal - Front-End Developer</h2>
        <ul class="footer-nav">
            <li>Home</li>
            <li>Services</li>
            <li>About me</li>
            <li>Portfolio</li>
            <li>Contact me</li>
        </ul>
        <div class="footer-name">
            <div>
                <i class="mdi mdi-home"></i>
                <h4>sa6889772@gmail.com</h4>
            </div>
            <div>
                <i class="mdi mdi-phone"></i>
                <h4>+92 3226889772</h4>
            </div>
        </div>
        <div class="footer-end">
            <hr>
            <h5>Designed by Muhammad Saad Afzal (Front-End Developer)</h5>
        </div>
    </div>
</template>

<style scoped>
.footer {
    padding: 0;
    padding-top: 50px;
    margin-top: 50px;
    text-align: center;
    background-color: hsl(from var(--gray-dark-active-color) h s calc(l - 35));
    display: flex;
    flex-direction: column;
    gap: 50px;

    h2 {
        color: var(--base-color);
        font-size: clamp(24px, 2.3vw, 30px);
    }
}

.footer-nav {
    display: flex;
    justify-content: center;
    gap: clamp(24px, 4.5vw, 60px);
    list-style-type: none;
    font-size: clamp(16px, 1.5vw, 20px);
    color: var(--gray-dark-active-color);
}

@media (width < 655px) {
    .footer-nav {
        flex-direction: column;
    }
}

.footer-name {
    display: flex;
    justify-content: center;
    color: var(--gray-dark-active-color);
    font-size: clamp(16px, 1.5vw, 20px);
    gap: 40px;
    &> :first-child {
        display: flex;
        gap: 16px;
    }
    &> :last-child {
        display: flex;
        gap: 16px;
    }
}

@media (width < 655px) {
    .footer-name {
       flex-direction: column;
       align-items: center;
    }
}

.footer-end {
    hr {
        color: var(--gray-dark-active-color);
        margin: 0px 20%;
    }
    h5 {
        font-size: clamp(14px, 1.2vw, 16px);
        color: var(--gray-dark-active-color);
        font-weight: 100;
    }
}
</style>