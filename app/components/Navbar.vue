<template>
    <nav>
        <i class="mdi mdi-menu"></i>
        <h2 class="logo">LOGO</h2>
        <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#about_me">About me</a></li>
            <li><a href="#portfolio">Portfolio</a></li>
            <li><a href="#contact_me">Contact me</a></li>
        </ul>
        <button>Hire Me</button>
    </nav>
</template>

<style scoped>
nav {
    position: relative;
    display: flex;
    justify-content: space-between;
    align-items: center;

    i {
        font-size: 24px;
        color: var(--gray-dark-active-color);
    }

    .logo {
        font-size: clamp(24px, 3vw, 30px);
        color: var(--base-color);
        cursor: pointer;
    }

    ul {
        display: flex;
        list-style-type: none;
        gap: 60px;
        font-size: 20px;
        font-weight: normal;
        cursor: pointer;

        a {
            color: var(--gray-dark-color);
            text-decoration: none;

            &:hover {
                color: var(--gray-dark-hover-color);
            }

            &:focus {
                color: var(--base-color);
            }
        }

    }

    button {
        font-size: clamp(14px, 1.3vw, 16px);
        padding: clamp(8px, 1vw, 12px) clamp(16px, 3vw, 40px);
        border-radius: clamp(6px, 1vw, 8px);
        border: 0;
        font-weight: bold;
        background-color: var(--base-color);
        color: var(--white-color);
        cursor: pointer;

        &:hover {
            background-color: var(--base-hover-color);
        }

        &:active {
            background-color: var(--base-active-color);
        }
    }

}

@media (width < 1024px) {
    nav {
        ul {
            display: none;
        }
    }
}

@media (width > 1024px) {
    nav {
        i {
            display: none;
        }
    }
}
</style>