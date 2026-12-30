"use client";

import { useState } from "react";
import { Dot } from "./dot";

const levels = ["−∞", "−20", "0", "+6"];
const names = ["Dead air", "Short", "Normal", "Long"];

/** Name and intro. The fader sets how much of it you get. */
export function Bio() {
  const [level, setLevel] = useState(1);

  return (
    <>
      <header>
        <Dot />
        <h1>Sivert Bjørnerås</h1>
        <p className="muted">Oslo, Norway.</p>
        <div className="fader muted">
          <input
            type="range"
            min={0}
            max={3}
            value={level}
            onChange={(event) => setLevel(Number(event.target.value))}
            autoComplete="off"
            aria-label="Length of the intro"
            aria-valuetext={names[level]}
          />
          <span aria-hidden="true">{levels[level]} dB</span>
        </div>
      </header>

      <section>
        {level === 0 && <p className="muted">Dead air.</p>}

        {level === 1 && (
          <p>
            I run eusend, side projects for fun, and work as an audio engineer
            at P4.
          </p>
        )}

        {level >= 2 && (
          <>
            <p>
              I run eusend, an email API that lives on its own servers in the
              EU.
            </p>
            <p>
              I also make FlyttBilen (“move your car”), which warns car owners
              in Oslo before there’s roadwork in their street. It’s free, and it
              has saved me from a few fines too.
            </p>
            <p>
              The rest of the time I’m an audio engineer at P4, Norway’s biggest
              commercial radio station.
            </p>
          </>
        )}

        {level === 3 && (
          <>
            <p>
              It all started with a guitar. Before radio, I worked in music
              studios and with live sound, and I’ve been at P4 since 2022.
            </p>
            <p>
              My degree is in audio, not computers. I learn by building things I
              need myself, which is how both FlyttBilen and eusend started.
            </p>
            <p>
              There’s an even longer version:{" "}
              <a className="link" href="/writing/radio">
                How audio forced me into IT
              </a>
              .
            </p>
          </>
        )}
      </section>
    </>
  );
}
