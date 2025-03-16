// lesson buttons categories
function loadLessonBtnCategories() {
  // fetch the data
  fetch("https://openapi.programming-hero.com/api/levels/all").then(
    (response) => response.json().then((data) => displayCategory(data.data))
  );
}

function displayCategory(categories) {
  // access the container
  const btnContainer = document.getElementById("lesson-btn-container");

  // loop in the categories
  for (let cat of categories) {
    const categoryDiv = document.createElement("div");
    categoryDiv.innerHTML = `
    <button class="btn px-4 py-7 text-[#422AD5] border border-[rgb(66,42,213)] rounded-md hover:bg-[#422AD5] hover:text-white">   
        <i class="fa fa-book-open"></i>
        ${cat.lessonName}
    </button>
    `;
    btnContainer.append(categoryDiv);
  }
}

loadLessonBtnCategories();

// Button Category
// {id: 101,
// level_no: 1,
// lessonName: 'Basic Vocabulary'}
