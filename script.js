let add_Song_Btn = document.getElementById("addbtnimg");
let favArtBtn = document.getElementById("favartbtn");
let albFav = document.getElementById("favalbbtn");

function feat_Init() {
  let song = document.getElementById("sname").value;
  let artist = document.getElementById("aname").value;
  let link = document.getElementById("ltext").value;

  if (song === "" || artist === "") {
    alert("You did not fill in the inputs");
    return;
  }

  let songDiv = document.createElement("div");

  let addComponent = `
        <h3>${song}</h3>
        <span>${artist}</span><br>
       
    `;

  // only add link if one exists
  if (link !== "") {
    addComponent += `
        <a href="${link}" target="_blank">
            Listen Here
        </a>
        `;
  } else {
    alert(
      "You will not be able to play this since you have not provided a link",
    );
  }

  // delete button logic
  let delete_Btn = document.createElement("button");

  delete_Btn.innerText = "Delete";

  delete_Btn.classList.add("delete-Btn");

  // event listener for the delete button
  delete_Btn.addEventListener("click", function () {
    songDiv.remove();
  });

  songDiv.classList.add("songlistst");
  // add to the components
  songDiv.innerHTML = addComponent;
  songDiv.appendChild(delete_Btn);

  // ADD TO PAGE
  document.getElementById("songList").appendChild(songDiv);

  // clearing all inputs
  document.getElementById("sname").value = "";
  document.getElementById("aname").value = "";
  document.getElementById("ltext").value = "";
}
// favourite artist function

function add_Art() {
  let artName = document.getElementById("anamef").value;
  let artLink = document.getElementById("ltextf").value;
  // checking for no input
  if (artName === "") {
    alert("Sorry, you havent entered anything");
    return;
  }
  //creating the div that will be added

  let favDiv = document.createElement("div");

  let addComponentF = `
    <h2>${artName}</h2>
    
  `;

  if (artLink !== "") {
    addComponentF += `
    <span><a href = "${artLink}" target = "_blank">Visit Profile</a></span>
    `;
  } else {
    alert(
      "You wont be able to visit the profile since you have provided a link.",
    );
  }

  // delete button logic
  let delete_BtnF = document.createElement("button");

  delete_BtnF.innerText = "Delete";

  delete_BtnF.classList.add("delete-Btn");

  // event listener for the delete button
  delete_BtnF.addEventListener("click", function () {
    favDiv.remove();
  });

  favDiv.classList.add("songliststf");
  // add to the components
  favDiv.innerHTML = addComponentF;
  favDiv.appendChild(delete_BtnF);

  // ADD TO PAGE
  document.getElementById("favList").appendChild(favDiv);

  // clear inputs
  document.getElementById("anamef").value = "";
  document.getElementById("ltextf").value = "";
}

function add_Alb() {
  let albName = document.getElementById("alname").value;
  let alLink = document.getElementById("ltextaf").value;
  // checking for no inputs
  if (albName === "") {
    alert("Sorry you havent entered anything.");
    return;
  }

  let favAlDiv = document.createElement("div");

  let addAlbF = `
  <h3>${albName}</h3>
  `;

  if (alLink !== "") {
    addAlbF += `
    <span><a href ="${alLink}" target = "_blank">Open Album</a></span>
    `;
  } else {
    alert("You will not be able to open the album due to no link");
  }
  // delete button

  let delete_BtnAF = document.createElement("button");

  delete_BtnAF.innerText = "Delete";
  delete_BtnAF.classList.add("delete-Btn");

  // event listener in a running function

  delete_BtnAF.addEventListener("click", function () {
    favAlDiv.remove();
  });

  favAlDiv.classList.add("alblists");

  //appending to divs to add to page
  favAlDiv.innerHTML = addAlbF;
  favAlDiv.appendChild(delete_BtnAF);

  // add to page

  document.getElementById("favalblist").appendChild(favAlDiv);

  // clear inputs
  document.getElementById("alname").value = "";
  document.getElementById("ltextaf").value = "";
}

//event listeners
add_Song_Btn.addEventListener("click", feat_Init);
favArtBtn.addEventListener("click", add_Art);
albFav.addEventListener("click", add_Alb);
