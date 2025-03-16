// show loader
function showLoader() {
  document.getElementById("loader").classList.remove("hidden");
}
function hideLoader() {
  document.getElementById("loader").classList.add("hidden");
  document.getElementById("words-container").classList.remove("hidden");
}

// active class removing
function removeActiveClass() {
  const activeButtons = document.getElementsByClassName("active");
  for (let btn of activeButtons) {
    btn.classList.remove("active");
  }
}

// lesson buttons categories
function loadLessonBtnCategories() {
  // fetch the data
  fetch("https://openapi.programming-hero.com/api/levels/all").then(
    (response) => response.json().then((data) => displayCategory(data.data))
  );
}

// Load the words

function loadWords() {
  fetch("https://openapi.programming-hero.com/api/words/all")
    .then((response) => response.json())
    .then((data) => displayWord(data.data));
}

// load words by levels
function loadWordByLevel(id) {
  showLoader();
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      removeActiveClass();
      const clickedButton = document.getElementById(`btn-${id}`);
      clickedButton.classList.add("active");
      displayWord(data.data);
    });
}

function loadWordDetails(id) {
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  fetch(url)
    .then((response) => response.json())
    .then((data) => displayWordDetails(data.data));
}

const displayWordDetails = (wordDetails) => {
  document.getElementById("word_details").showModal();
  const detailContainer = document.getElementById("details-container");
  const msgNull =
    wordDetails.meaning === null ? "অর্থ নেই" : wordDetails.meaning;
  //   const msgUndef =
  //     wordDetails.synonyms === undefined ? "" : wordDetails.synonyms;
  detailContainer.innerHTML = `
    <div>
        <h2 class="text-2xl font-bold my-3">${wordDetails.word} (<i class="fa-solid fa-microphone"></i> : ${wordDetails.pronunciation})</h2>
        <p class="font-bold mb-3">Meaning</p>
        <p class="mb-3">${msgNull}</p>
        <p class="font-bold mb-3">Example</p>
        <p class="mb-3">${wordDetails.sentence}</p>
        <p class="font-bold mb-3">সমার্থক শব্দগুলো</p>
        <div class="flex">
            <button class="btn">${msgUndef}</button>
        </div>
    </div>
  `;
};

function displayCategory(categories) {
  // access the container
  const btnContainer = document.getElementById("lesson-btn-container");

  // loop in the categories
  for (let cat of categories) {
    const categoryDiv = document.createElement("div");
    categoryDiv.innerHTML = `
    <button id="btn-${cat.level_no}" onclick="loadWordByLevel(${cat.level_no})" class="btn px-4 py-7 text-[#422AD5] border border-[rgb(66,42,213)] rounded-md hover:bg-[#422AD5] hover:text-white">   
        <i class="fa fa-book-open"></i>
        ${cat.lessonName}
    </button>
    `;
    btnContainer.append(categoryDiv);
  }
}

function displayWord(words) {
  const wordContainer = document.getElementById("words-container");
  wordContainer.innerHTML = ``;

  if (words.length === 0) {
    wordContainer.innerHTML = `
    <div class="error-message col-span-full text-center flex flex-col justify-center items-center py-20 gap-4">
            <img class="w-24 h-24" src="./assets/alert-error.png" alt="" />
            <p class="text-sm hind-siliguri text-[#79716B]">
              এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।
            </p>
            <h2 class="hind-siliguri text-3xl font-medium text-[#292524]">
              নেক্সট Lesson এ যান
            </h2>
     </div>
    `;
    return;
  }

  for (let word of words) {
    const wordCard = document.createElement("div");

    const msg = word.meaning === null ? "অর্থ নেই" : word.meaning;
    wordCard.innerHTML = `
     <div
            class="card flex flex-col justify-center p-10 gap-5 bg-white rounded-xl"
          >
            <div class="card-content text-center flex flex-col gap-4">
              <h2 class="font-bold text-3xl text-black">${word.word}</h2>
              <p class="font-medium text-xl text-black">
                Meaning /Pronunciation
              </p>
              <h2 class="hind-siliguri font-semibold text-3xl">
                "${msg} / ${word.pronunciation}"
              </h2>
            </div>
            <div class="buttons flex justify-between">
             <i onclick="loadWordDetails(${word.id})" class="fa-solid fa-circle-info bg-[#1a91ff1a] btn rounded-lg text-center"></i>
              <i class="fa-solid fa-volume-high btn bg-[#1a91ff1a] rounded-lg"></i>
              
            </div>
          </div>
    `;
    wordContainer.append(wordCard);
  }
  hideLoader();
}

loadLessonBtnCategories();

// Button Category
// {id: 101,
// level_no: 1,
// lessonName: 'Basic Vocabulary'}

// {
//     "id": 1,
//     "level": 3,
//     "word": "Abundant",
//     "meaning": null,
//     "pronunciation": "অবানডান্ট"
// }

// {
//     "word": "Eager",
//     "meaning": "আগ্রহী",
//     "pronunciation": "ইগার",
//     "level": 1,
//     "sentence": "The kids were eager to open their gifts.",
//     "points": 1,
//     "partsOfSpeech": "adjective",
//     "synonyms": [
//         "enthusiastic",
//         "excited",
//         "keen"
//     ],
//     "id": 5
// }
