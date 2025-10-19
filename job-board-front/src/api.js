const url = "http://localhost:40020/api/v1/";

export const getJobOffer = async () => {
    const response = await fetch(url.concat("job-offer"));
    let data = await response.json();
    return data
};

export const getMyApply = async () => {
    const response = await fetch(url.concat("/user/application"), {
        method: 'GET',
        credentials: 'include'
    });

    const data = await response.json();
    return data
}

export const deconnexion = async () => {
    const response = await fetch(url.concat('auth/logout'), {
        method: 'POST',
        credentials: 'include' // Important pour envoyer les cookies
    });

    const result = await response.json();
    console.log('Déconnexion:', result.message);
}

export const getJobOfferDetails = async (id) => {
    const response = await fetch(url.concat("job-offer/".concat(id)));
    let data = await response.json();
    return data
};

export const getJobCategory = async () => {
    const response = await fetch(url.concat("category"));
    let data = await response.json();
    return data
}

export const getProfil = async () => {
    const response = await fetch(url.concat("profile"), {
        method: 'GET',
        headers: {
            'Content-Type': "application/json",
        },
        mode: 'cors',
        credentials: 'include', // Important for cookies
    });
    let data = await response.json();
    return data
}

export const modifyProfil = async (email, firstName, lastName, phone) => {
    const response = await fetch(url.concat("profile"), {
        method: 'PUT',
        headers: {
            'Content-Type': "application/json",
        },
        mode: 'cors',
        credentials: 'include', // Important for cookies
        body: JSON.stringify({
            email: email,
            first_name: firstName,
            last_name: lastName,
            phone: phone
        })
    });
    let data = await response.json();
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
}


export const makeRequest = async function () {
    const response = await fetch(url.concat("protected"), {
        method: 'GET',
        headers: {
            'Content-Type': "application/json",
        },
        mode: 'cors',
        credentials: 'include', // Important for cookies
    });

    const result = await response.json();
    return response;
}

export const postCandidature = async (letter, id) => {
    const response = await fetch(url.concat('application'), {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify({
            job_offer_id: id,
            cover_letter: letter
        })
    });

    const result = await response.json();
}

export const insc = async (email, pwd, phone, first, last, bio, adress) => {
    const response = await fetch('http://localhost:5000/api/v1/auth/signup', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            email: email,
            password: pwd,
            phone: phone,
            first_name: first,
            last_name: last,
            resume: 'https://moncv.com/jean-dupont.pdf',
            bio: bio,
            address: adress
        })
    });

    const result = await response.json();
    console.log('Inscription:', result.message);
}