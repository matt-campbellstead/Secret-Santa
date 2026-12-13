const requestSignIn = async (name, password) => {
  let result;
  try {
    const response = await fetch('/api/v1/data/santa/sign-in', {
      method: 'POST',
      body: JSON.stringify({
        name,
        password,
      }),
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });
    result = await response.json();

    if (!response.ok) throw new Error('Could not sign you in!');
  } catch (err) {
    console.error(err);
  }
  console.log('🏆✅🙀', result);
};

export { requestSignIn };
