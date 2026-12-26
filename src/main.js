import axios from 'axios';
import iziToast from 'izitoast';
import "./css/styles.css";
import "izitoast/dist/css/iziToast.min.css";

const API_KEY = '59210367-b3a9d285d519186a2369abcb9';

let page = 1;
const perPage = 100;

const gallery = document.querySelector('.gallery');
const LoadMoreBtn = document.querySelector('.load-more');


const fetchImages = async (pageNumber) => {
  const response = await axios.get('https://pixabay.com/api/', {
    params: {
      key: API_KEY,
      q: 'coffee',
      per_page: perPage,
      page: pageNumber,
    },
  });
  //console.log(response.data);
  //console.log(response.data.hits);
  return response.data;
};

fetchImages();

const renderImages = images => {
 //console.log('images', images);
  const markup = images
    .map(
      ({ webformatURL, tags }) => `
<li><img src="${webformatURL}" alt="${tags}" width="300" /></li> `
    )
    .join('');

  //gallery.insertAdjacentHTML('beforeend', markup);
  gallery.innerHTML = markup;
};

const loadImages = async () => {
  try {
    const { hits, totalHits } = await fetchImages(page);
    renderImages(hits);

    const totalPages = Math.ceil(totalHits / perPage);
    console.log('total', totalPages);
    if (page >= totalPages) {
      LoadMoreBtn.classList.add('is-hidden');
      iziToast.info({
        position: 'topRight',
        message: "You've reached the end of the collection",
      });
    }

    page += 1;
  } catch (error) {
    console.log(error.message);
  }
};
loadImages();
LoadMoreBtn.addEventListener('click', loadImages);
