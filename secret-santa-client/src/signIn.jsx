import { requestSignIn } from './js/signIn.js';
import { useState } from 'react';

function SignInPage() {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    await requestSignIn(name, password);
  }

  return (
    <section id="center">
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">
          The name you registered (watch out: it's case sensitive!)
        </label>
        <input
          id="santaName"
          type="text"
          placeholder="Grinchy"
          value={name}
          onChange={(e) => setName(e.target.value)}
        ></input>
        <label htmlFor="password">The password you registered</label>
        <input
          id="santaPassword"
          type="text"
          placeholder="IStoleChristmas!@"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        ></input>
        <button type="submit">Sign In</button>
      </form>
    </section>
  );
}

export default SignInPage;
