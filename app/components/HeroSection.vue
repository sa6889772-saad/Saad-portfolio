<template>
  <section class="hero-section">
    <div class="container-1">
      <div class="title">
        <h3>Hi I am</h3>
        <h2>Muhammad Saad Afzal</h2>
        <h1>Front-End Developer</h1>
      </div>
      <p class="desc">A passionate Front-End Developer specializing in Vue.js & Nuxt.js, crafting clean UI, smooth
        interactions, and
        high-performance web experiences.</p>
      <div class="actions">
        <button>Hire Me</button>
        <button>Download CV</button>
      </div>
    </div>
    <div class="container-2">
      <div class="cards">
        <div class="card">
          <h2>Experience</h2>
          <h3>Y5+</h3>
        </div>
        <div class="card">
          <h2>Project Done</h2>
          <h3>20+</h3>
        </div>
        <div class="card">
          <h2>Happy Clients</h2>
          <h3>5+</h3>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  margin-top: 80px;
  justify-items: end;
  align-items: center;
  gap: 80px;
}

.container-1 {
  display: flex;
  flex-direction: column;
  gap: 50px;

  .title {
    display: flex;
    flex-direction: column;

    &> :first-child {
      font-size: clamp(16px, 1.7vw, 24px);
      color: var(--gray-dark-active-color);
    }

    &> :nth-child(2) {
      font-size: clamp(20px, 2vw, 28px);
      color: var(--gray-dark-hover-color);
    }

    &> :nth-child(3) {
      font-size: clamp(40px, 5vw, 60px);
      color: var(--base-color);
    }
  }

  .desc {
    font-size: clamp(20px, 2vw, 28px);
    font-weight: bold;
    color: var(--gray-dark-hover-color);
  }

  .actions {
    display: flex;
    gap: 24px;

    button {
      font-size: clamp(14px, 1.3vw, 16px);
      padding: clamp(8px, 1vw, 12px) clamp(16px, 3vw, 40px);
      border-radius: clamp(6px, 1vw, 8px);
      border: 0;
      font-weight: bold;
    }

    &> :nth-child(1) {
      background-color: var(--base-color);
      color: var(--white-color);

      &:hover {
        background-color: var(--base-hover-color);
      }

      &:active {
        background-color: var(--base-active-color);
      }
    }

    &> :nth-child(2) {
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
}

@media (width < 772px) {
  .container-1 {
    text-align: center;
    place-items: center;
    .actions {
      width: 100%;
      button {
        width: 100%;
      }
    }
  }
  
}

.container-2 {
  width: 100%;

  .cards {
    display: flex;
    flex-direction: column;
    gap: 10px;

    .card {
      width: auto;
      height: auto;
      background-color: hsl(from var(--gray-dark-active-color) h s calc(l - 35));
      padding: 10px 20px;
      border-radius: 12px;
      color: var(--white-color);

      &> :first-child {
        font-size: clamp(20px, 2vw, 24px);
      }

      &> :nth-child(2) {
        margin-top: 12px;
        font-size: clamp(40px, 4vw, 50px);
      }

      &:hover {
        background-color: hsl(from var(--gray-dark-active-color) h s calc(l - 30));
      }
    }
  }
}
</style>
