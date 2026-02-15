<template>
    <section class="contact-me-section">
        <h2>Contact Me</h2>
        <p>Let's build something amazing together</p>
        <form action="">
            <input type="text" placeholder="Name">
            <input type="email" placeholder="Email">
            <input type="text" placeholder="Project Type">
            <textarea placeholder="Project Details ..."></textarea>
            <button>Send</button>
        </form>
    </section>
</template>

<style scoped>
.contact-me-section {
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

form {
    margin: 0px clamp(10px, 3vw, 214px);
    margin-top: 50px;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(clamp(270px, 40vw, 491px), 1fr));
    gap: 30px;

    input {
        border: 0;
        height: 54px;
        outline: none;
        background-color: hsl(from var(--gray-dark-active-color) h s calc(l - 35));
        color: var(--white-color);
        font-size: 20px;
        border-radius: 8px;
        padding: 14px 0 14px 24px;

    }

    textarea {
        aspect-ratio: 2.5/1;
        border: 0;
        outline: none;
        background-color: hsl(from var(--gray-dark-active-color) h s calc(l - 35));
        color: var(--white-color);
        font-size: 20px;
        border-radius: 8px;
        padding: 14px 0 14px 24px;
    }

    button {
        width: clamp(120px, 15vw, 180px);
        font-size: 16px;
        padding: 12px 40px;
        border-radius: 8px;
        border: 0;
        font-weight: bold;
        background-color: transparent;
        border: 2px solid var(--gray-dark-hover-color);
        color: var(--gray-dark-hover-color);

        &:hover {
            background-color: hsl(from var(--gray-dark-active-color) h s calc(l - 30));
        }

        &:active {
            background-color: transparent;
        }
    }
}
</style>
