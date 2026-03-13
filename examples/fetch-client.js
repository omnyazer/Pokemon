const API_BASE_URL = 'http://localhost:3000';

fetch(`${API_BASE_URL}/api/login`, {
  method: 'POST',
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ username: 'pikachu', password: 'pikachu' }),
})
  .then((response) => response.json())
  .then((response) => {
    if (!response.token) {
      throw new Error('Token non recupere');
    }
    return response.token;
  })
  .then((token) =>
    fetch(`${API_BASE_URL}/api/pokemons`, {
      method: 'GET',
      headers: {
        authorization: `Bearer ${token}`,
      },
    })
  )
  .then((response) => response.json())
  .then((result) => console.log(result))
  .catch((error) => console.error(error.message));
