<template>
    <div>
        <header>
            <Navbar />
        </header>
        <main>
            <slot></slot>
        </main>
        <footer>
            <Footer />
        </footer>
    </div>
</template>

<style scoped>

header {
    padding: clamp(33px, 4vw, 57px) clamp(25px, 5vw, 70px) 0;
}

main {
    padding: 0px clamp(25px, 5vw, 70px);
}

</style>