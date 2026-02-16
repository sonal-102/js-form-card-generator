const form = document.querySelector("form");
const username = document.querySelector("#name");
const occupation = document.querySelector("#occupation");
const bio = document.querySelector("#bio");
const photo = document.querySelector("#photo");
const cardsContainer = document.querySelector(".cards");

const userManager = {
  users: [],

  init() {
   form.addEventListener("submit",this.submitForm.bind(this));
  },

  submitForm(e){
    e.preventDefault();
    if (username.value===""||occupation.value===""||bio.value===""){
        alert("PLease Fill All Fields!");}
        else{
    this.addUser();}
  },

  addUser() {
      this.users.push({
      username: username.value,
      occupation: occupation.value,
      bio: bio.value,
      photo: photo.value
    });

    form.reset();
    this.renderUI();
  },

  renderUI() {
  cardsContainer.innerHTML = "";

  this.users.forEach((user, index) => {
    const card = document.createElement("div");
    card.className =
      " relative w-56 h-56 bg-gray-800 rounded-xl shadow-lg p-4 text-center";

    const img = document.createElement("img");
    img.src = user.photo;
    img.className =
      "w-20 h-20 mx-auto rounded-full object-cover border-2 border-gray-600";

    const name = document.createElement("h3");
    name.textContent = user.username;
    name.className = "mt-3 text-lg font-semibold text-white";

    const role = document.createElement("p");
    role.textContent = user.occupation;
    role.className = "text-sm text-indigo-400";

    const userBio = document.createElement("p");
    userBio.textContent = user.bio;
    userBio.className = "mt-2 text-sm text-gray-300";

    const removecard = document.createElement("button");
    removecard.className =
    "absolute top-2 right-2 bg-red-400 text-gray-200 hover:bg-red-600 text-lg px-2 rounded-xl ";
    removecard.textContent = "✕";

    removecard.addEventListener("click", () => {
      this.users.splice(index, 1);
      this.renderUI();
    });

    card.append(img, name, role, userBio, removecard);
    cardsContainer.appendChild(card);
  });
}};

userManager.init();
