"use client";
import { useEffect, useId, useRef, useState } from "react";
import "../../styles/About.css";
import room from "/images/gallery/room.webp";
import chef from "/images/gallery/chef.webp";
import friends from "/images/gallery/friends.webp";
import sweets from "/images/gallery/sweets.webp";
import biryani from "/images/gallery/biryani.webp";

// Demo stories and dates. Replace with your restaurant's own memories.
const moments = [
  { src: room, alt: "Pendant lights above wooden tables", title: "Before the doors open", date: "12 September 2025",
    text: "There’s a quiet moment just before dinner, when the lights come on and the first plates hit the pass. This is our favourite view of the room." },
  { src: chef, alt: "A chef tossing a wok over a flame", title: "At the wok", date: "26 October 2025",
    text: "A hot wok, a handful of vegetables and a quick toss. The trick is keeping that little bit of crunch by the time the plate reaches your table." },
  { src: friends, alt: "Friends laughing over dinner", title: "A table for friends", date: "18 December 2025",
    text: "It started with a plate of starters to share. Two hours later, everyone was still at the table, deciding who got the last bite." },
  { src: sweets, alt: "A bowl of Bengali sweets", title: "Something sweet", date: "15 April 2026",
    text: "For Poila Boishakh, we saved a little room for mishti. A bowl of soft rosogollas in light syrup rounded off our Bengali New Year lunch." },
  { src: biryani, alt: "Kolkata chicken biryani in a copper bowl", title: "Kolkata biryani", date: "9 August 2026",
    text: "Lift the lid and the first thing you notice is the aroma of the rice. Dig a little deeper for the tender chicken and the potato that makes this Kolkata’s own." }
];

export default function About({ menuHref = "#menu" }) {
  const [active, setActive] = useState(null);
  const dialog = useRef(null);
  const timer = useRef(null);
  const trigger = useRef(null);
  const titleId = useId();
  const story = moments[active];

  function cancelHover() {
    clearTimeout(timer.current);
  }

  useEffect(() => cancelHover, []);

  function open(index, button) {
    cancelHover();
    trigger.current = button;
    setActive(index);
    dialog.current.showModal();
  }

  function preview(event, index) {
    if (event.pointerType !== "mouse" || event.buttons || dialog.current.open) return;
    const button = event.currentTarget;
    cancelHover();
    timer.current = setTimeout(() => {
      if (button.matches(":hover")) open(index, button);
    }, 320);
  }

  function step(direction) {
    setActive(i => (i + direction + moments.length) % moments.length);
  }

  return (
    <section className="tfp-about" id="about" aria-labelledby={titleId}>
      <div className="tfp-inner">
        <div className="tfp-copy">
          <span className="tfp-location">Eden Pavilion · Bonhooghly</span>
          <h2 id={titleId}>About The Foodplex</h2>
          <p>At The Foodplex, a table of four can order from four different corners of the menu. Start with crispy spring rolls, pass around the Paneer 65, and save room for a Bengali sweet.</p>
          <p>Whether you’re here for a quick dosa or a long family lunch, pull up a chair. There’s plenty to share.</p>
          <a href={menuHref}>Explore Menu <span aria-hidden="true">→</span></a>
        </div>
        <div className="tfp-stack" role="group" aria-label="Photos from The Foodplex">
          {moments.map((item, i) => (
            <button key={item.src} type="button" aria-label={item.title} aria-haspopup="dialog"
              onPointerMove={e => preview(e, i)} onPointerLeave={cancelHover}
              onPointerCancel={cancelHover} onClick={e => open(i, e.currentTarget)}>
              <img src={item.src} alt={item.alt} />
            </button>
          ))}
        </div>
      </div>
      <dialog ref={dialog} aria-labelledby={titleId + "-story"}
        onClick={e => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        onClose={() => {
          setActive(null);
          trigger.current?.focus({ preventScroll: true });
        }}
        onKeyDown={e => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}>
        <article>
          <button type="button" className="tfp-close" aria-label="Close" onClick={() => dialog.current.close()}>×</button>
          {story && <>
            <img src={story.src} alt={story.alt} />
            <div className="tfp-story" aria-live="polite">
              <h3 id={titleId + "-story"}>{story.title}</h3>
              <p>{story.text}</p>
              <footer>
                <time>{story.date}</time>
                <button type="button" aria-label="Previous photo" onClick={() => step(-1)}>←</button>
                <button type="button" aria-label="Next photo" onClick={() => step(1)}>→</button>
              </footer>
            </div>
          </>}
        </article>
      </dialog>
    </section>
  );
}
