import * as moviesApi from './moviesApi.js'

let currentSearchData = null;
let currentTitle = '';
let currentType = '';
let currentPage = 1;
let totalPages = 0;

$('.btn-search').on('click', async function() {
    currentPage = 1;
    $('.result').text('');
    $('.container-2').text('');
    $('.pages').text('');

    currentTitle = $('.title').val();
    currentType = $('select').val();
    console.log(currentType);
    
    switch(currentType) {
        case '1': currentType = 'movie'; break;
        case '2': currentType = 'series'; break;
        case '3': currentType = 'episode'; break;
    }
    console.log(currentType);

    try {
        let data = await moviesApi.searchMovie(currentTitle, currentType, currentPage);
        console.log(data);
        
        currentSearchData = data;

        if(data.Response === 'False') {
            alert('Movie not found');
        } else {
            for (let i = 0; i < data.Search.length; i++) {
                $('.result').append(`
                    <div class="block">
                        <div class="poster"><img class="img-result" src="${data.Search[i].Poster}"></div>
                        <div>
                            <p>${data.Search[i].Type}</p>
                            <h5 class="name">${data.Search[i].Title}</h5>
                            <p>${data.Search[i].Year}</p>
                            <button class="btn-details">Details</button>
                        </div>
                    </div>
                `);
            }
            
            if (data.totalResults && data.totalResults > 10) {
                createPagination(data.totalResults);
            }
        }

        $('input').val('');
    } catch (error) {
        console.error('Search error:', error);
        alert('Error searching movies');
    }
})

function createPagination(totalResults) {
    totalPages = Math.ceil(parseInt(totalResults) / 10);
    
    if (totalPages <= 1) return;
    
    let paginationHTML = '<div class="pagination">';
    
    if (currentPage > 1) {
        paginationHTML += `<button class="page-btn" data-page="${currentPage - 1}">← Previous</button>`;
    }
    
    for (let i = 1; i <= totalPages; i++) {
        if (i === currentPage) {
            paginationHTML += `<button class="page-btn active" data-page="${i}">${i}</button>`;
        } else {
            paginationHTML += `<button class="page-btn" data-page="${i}">${i}</button>`;
        }
    }
    
    if (currentPage < totalPages) {
        paginationHTML += `<button class="page-btn" data-page="${currentPage + 1}">Next →</button>`;
    }
    
    paginationHTML += '</div>';
    
    $('.pages').html(paginationHTML);
}

$('.pages').on('click', '.page-btn', async function() {
    const page = $(this).data('page');
    
    if (page && page !== currentPage) {
        currentPage = page;
        
        $('.result').text('');
        $('.container-2').text('');
        
        try {
            let data = await moviesApi.searchMovie(currentTitle, currentType, currentPage);
            console.log(data);
            
            currentSearchData = data;

            if(data.Response === 'False') {
                alert('Movie not found');
            } else {
                for (let i = 0; i < data.Search.length; i++) {
                    $('.result').append(`
                        <div class="block">
                            <div class="poster"><img class="img-result" src="${data.Search[i].Poster}"></div>
                            <div>
                                <p>${data.Search[i].Type}</p>
                                <h5 class="name">${data.Search[i].Title}</h5>
                                <p>${data.Search[i].Year}</p>
                                <button class="btn-details">Details</button>
                            </div>
                        </div>
                    `);
                }
                
                if (data.totalResults && data.totalResults > 10) {
                    createPagination(data.totalResults);
                }
            }
        } catch (error) {
            console.error('Pagination error:', error);
            alert('Error loading page');
        }
    }
})

$('.result').on('click', '.btn-details', async function() {
    console.log(currentSearchData);
    $('.container-2').html('');

    let title = $(this).parent().find('.name').text();
    console.log(currentSearchData);

    let id = currentSearchData.Search.find(element => element.Title === title).imdbID;
    console.log(id);

    let info  = await moviesApi.viewDetails(id);

    let newDiv = $('.container-2').append(`
        <div class="details">
            <div class="poster2"><img class="img-details" src="${info.Poster}"></div>
            <div class="detail-01">
                <p>Title:</p>
                <p>Released:</p>
                <p>Genre:</p>
                <p>Country:</p>
                <p>Director:</p>
                <p>Writer:</p>
                <p>Actors:</p>
                <p>Awards:</p>
            </div>
            <div class="detail-02">
                <p>${info.Title}</p>
                <p>${info.Released}</p>
                <p>${info.Genre}</p>
                <p>${info.Country}</p>
                <p>${info.Director}</p>
                <p>${info.Writer}</p>
                <p>${info.Actors}</p>
                <p>${info.Awards}</p>
            </div>
        </div>
    `);

    newDiv[0].scrollIntoView();
})