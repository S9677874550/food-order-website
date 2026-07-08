import React from 'react'

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container about__inner">
        <div className="about__art" aria-hidden="true">
          <span>🧑‍🍳</span>
        </div>

        <div className="about__text">
          <span className="hero__eyebrow">Our story</span>
          <h2>Cooked the way your ammavu makes it</h2>
          <p>
            OoruEats started with one simple idea -- everyone misses the
            food from their ooru. We work with home-style cooks who use the
            same recipes, the same slow methods, and the same love that goes
            into a family kitchen, so every order feels like a trip back
            home.
          </p>

          <div className="about__stats">
            <div>
              <strong>50k+</strong>
              <span>Orders delivered</span>
            </div>
            <div>
              <strong>120+</strong>
              <span>Home-style dishes</span>
            </div>
            <div>
              <strong>4.8★</strong>
              <span>Average rating</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
