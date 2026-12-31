"use client";
import { useState } from "react";

export default function Letter() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}>Letter</button>
      {open && (
        <div className="letter-page">
          <article className="letter">
            <h2>To my favorite person,</h2>
            <p>We made it through a whole year, and you were my favorite part of it.</p>
            <p>I love how you make ordinary days feel like something worth keeping. The little messages, the silly jokes, the quiet moments when we aren’t doing anything at all. I would put every one of them in this book if I could.</p>
            <p>Thank you for being patient with me, for cheering me on, and for being the person I want to tell everything to first.</p>
            <p>I love you more than these pages can hold. I can’t wait to fill another year with you.</p>
            <p className="sign">Always yours, PPiyAAA</p>
            <button onClick={() => setOpen(false)}>Back to our pages</button>
          </article>
        </div>
      )}
    </>
  );
}