import {makeRequest, RequestMethod} from "./utils";

export type YoutubeVideo = {
    video_id: string;
    title: string;
    description: string|null;
    published_at: string;
    thumbnail_url: string;
    video_url: string;
    created_at: string;
};

export type Techno = {
    name: string;
    link: string;
}

export type Project = {
    id: number;
    title: string;
    description: string;
    image_link: string;
    technos: Techno[]|null;
    start_date: string;
    end_date: string;
    project_link: string|null;
    website_link: string|null;
}

export async function getVideos() : Promise<YoutubeVideo[]|null> {
    try {
        const response = await makeRequest(RequestMethod.GET, `${import.meta.env.VITE_API_URL}/videos`);

        const data = await response.json();

        if(response.ok) {
            return data;
        }
        else {
            console.error(`Videos fetching failed : ${response.status}`);

            return null;
        }
    }
    catch (e) {
        console.error(`Unexpected error when fetching videos: ${e}`);
        return null;
    }
}

export async function getProjects() : Promise<Project[]|null> {
    try {
        const response = await makeRequest(RequestMethod.GET, `${import.meta.env.VITE_API_URL}/projects`);

        const data = await response.json();

        if(response.ok) {
            return data;
        }
        else {
            console.error(`Projects fetching failed : ${response.status}`);
            return null;
        }
    }
    catch (e) {
        console.error(`Unexpected error when fetching projects: ${e}`);
        return null;
    }
}

export async function sendMail(formData : Record<string, any>) : Promise<string> {
    const response = await makeRequest(
        RequestMethod.POST,
        `${import.meta.env.VITE_API_URL}/contact`,
        formData,
    );

    const data = await response.json();

    const message = data['message'];

    if(response.ok) {
        return message;
    }
    else {
        console.error(`Mail sending failed : ${response.status}`);
        throw new Error(message);
    }
}