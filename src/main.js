import axios from 'axios';
import "./css/styles.css";

const API_KEY = '59210367-b3a9d285d519186a2369abcb9';

let page = 1;

const gallery = document.querySelector('.gallery');
const LoadMoreBtn = document.querySelector('.load-more');

const fetchImages = async pageNumber => {
  const response = await axios.get('https://pixabay.com/api/', {
    params: {
      key: API_KEY,
      q: 'coffee',
      per_page: 15,
      page: pageNumber,
    },
  });
  console.log(response.data);
  console.log(response.data.hits);
  return response.data;
};

fetchImages();

const renderImages = images => {
  console.log('images', images);
  const markup = images
    .map(
      ({ webformatURL, tags }) => `
<li><img src="${webformatURL}" alt="${tags}" width="300" /></li> `
    )
    .join('');

  gallery.insertAdjacentHTML('beforeend', markup);
};

const loadImages = async () => {
  try {
    const { hits } = await fetchImages(page);
    renderImages(hits);
    page += 1;
  } catch (error) {
    console.log(error.message);
  }
};
loadImages();
LoadMoreBtn.addEventListener('click', loadImages);s
