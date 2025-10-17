const url = "http://localhost:40020/api/v1/";

export const getJobOffer = async () => {
    const response = await fetch(url.concat("job-offer"));
    let data = await response.json();
    return data
};

export const getJobCategory = async () => {
    const response = await fetch(url.concat("category"));
    let data = await response.json();
    return data
}

export const getConnexion = async (email, password) => {

const response = await fetch(url.concat("auth/login"), {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  credentials: 'include', // Important pour recevoir les cookies
  body: JSON.stringify({
    email: email,
    password: password
  })
});

const result = await response.json();
console.log('Connexion:', result.message);
}

