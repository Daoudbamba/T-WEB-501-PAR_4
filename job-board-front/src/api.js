const url = "http://localhost:40020/api/v1/";

export const getJobOffer = async () => {
    const response = await fetch(url.concat("job-offer"));
    let data = await response.json();
    return data
};

export const getJobOfferCategoryFilter = async (id) => {
    const response = await fetch(url.concat("job-offer?category=".concat(id)));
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

