import heroImg from './assets/hero.png';
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';
import { useState } from 'react';
import './App.css';

function HomePage() {
  const [count, setCount] = useState(0);

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Secret Santa: the app</h1>
          <p>
            Use me to set up your Secret Santa group and keep the mystery alive!
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Already registered?</h2>
          <p>Sign in here</p>
          <ul>
            <li>
              <a href="/sign-in" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Sign in page
              </a>
            </li>
            <li>
              <a href="/my-secret-santa" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                View my profile
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Not yet registered?</h2>
          <p>Register as a secret santa to start or join a group!</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                Take me to the register page!
              </a>
            </li>
            {/* <li>
                      <a href="https://chat.vite.dev/" target="_blank">
                        <svg
                          className="button-icon"
                          role="presentation"
                          aria-hidden="true"
                        >
                          <use href="/icons.svg#discord-icon"></use>
                        </svg>
                        Discord
                      </a>
                    </li> */}
            {/* <li>
                      <a href="https://x.com/vite_js" target="_blank">
                        <svg
                          className="button-icon"
                          role="presentation"
                          aria-hidden="true"
                        >
                          <use href="/icons.svg#x-icon"></use>
                        </svg>
                        X.com
                      </a>
                    </li>
                    <li>
                      <a href="https://bsky.app/profile/vite.dev" target="_blank">
                        <svg
                          className="button-icon"
                          role="presentation"
                          aria-hidden="true"
                        >
                          <use href="/icons.svg#bluesky-icon"></use>
                        </svg>
                        Bluesky
                      </a>
                    </li> */}
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}

export default HomePage;
