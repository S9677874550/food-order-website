import React from 'react'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero__inner">
        <div className="hero__text">
          <span className="hero__eyebrow">Homestyle food, ready in minutes</span>
          <h1>
            Taste of your <span className="highlight">ooru</span>,
            <br /> delivered hot.
          </h1>
          <p>
            From steaming idlis to Sunday biryani -- order the food you grew up
            with, cooked fresh and dropped straight to your door.
          </p>
          <a href="#menu" className="btn btn--primary">
            See the menu
          </a>
        </div>

        <div className="hero__art" aria-hidden="true">
          <div className="hero__plate">🍛</div>
          <div className="hero__steam s1"></div>
          <div className="hero__steam s2"></div>
          <div className="hero__steam s3"></div>
        </div>
      </div>
    </section>
  )
}
