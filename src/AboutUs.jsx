
import React from "react";

export default function AboutUs() {
  return (
    <section className="about">
      <div className="aboutHero">
        <small>OUR STORY · PARADISE NURSERY</small>
        <h1>
          A little more green.
          <br />
          <i>A lot more life.</i>
        </h1>
        <p>
          Paradise Nursery is a plant shop offering thoughtful plants
          for slower mornings, brighter rooms, and everyday little joys.
        </p>
      </div>

      <div className="aboutGrid">
        <img
          src="https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=1000"
          alt="Indoor plants"
        />
        <div>
          <small>GROW WITH US</small>
          <h2>Plants make a place feel like home.</h2>
          <p>
            At Paradise Nursery, we believe everyone deserves a greener
            corner. We curate approachable houseplants for every room,
            routine, and level of experience.
          </p>
          <p>
            From resilient beginner favourites to statement-making leafy
            companions, every plant is selected to help you create a space
            that feels peaceful and personal.
          </p>
          <b>
            ✿ Thoughtfully selected　✿ Beginner friendly　✿ Here to help you grow
          </b>
        </div>
      </div>
    </section>
  );
}
