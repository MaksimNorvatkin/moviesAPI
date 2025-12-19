const baseUrl = 'http://www.omdbapi.com/?';
const apiKey = '266b43cd';

export async function searchMovie(title, type, page = 1) {
    let data = await $.get(`${baseUrl}s=${title}&type=${type}&page=${page}&apikey=${apiKey}`);
    return data;
}

export async function viewDetails(id) {
    let info = await $.get(`${baseUrl}i=${id}&apikey=${apiKey}`);
    return info;
}