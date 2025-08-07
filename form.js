
//  const form = getElementById("id");
// const handleSubmit = (event) => {
//       event.target.
// }
//  form.onSubmit()

// document.getElementById("collectingData").addEventListener("submit", function (e) {
//   e.preventDefault();

//   const fname = document.getElementById("first-name").value;
//   const lname = document.getElementById("last-name").value;
//   const contact = document.getElementById("contact").value;
//   const nationality = document.getElementById("nationality").value;
//   const gender = document.querySelector('input[name="gender"]:checked')?.value || "Not selected";
//   const education = document.getElementById("education").value;

//   try {
//     // Check if localStorage is available
//     if (typeof Storage === "undefined") {
//       throw new Error("Your browser does not support localStorage.");
//     }

//     // Attempt to store values
//     localStorage.setItem("firstNameDisplay", fname);
//     localStorage.setItem("lastNameDisplay", lname);
//     localStorage.setItem("contactDisplay", contact);
//     localStorage.setItem("nationalityDisplay", nationality);
//     localStorage.setItem("genderDisplay", gender);
//     localStorage.setItem("educationDisplay", education);

//     alert("✅ Data stored successfully!");
//     window.location.href = "display.html";

//   } catch (err) {
//     console.error("❌ Failed to store data:", err);
//     alert("⚠️ There was an error saving your data. Please try again.");
//   }
// });





// const submitted = document.getElementById("colloectingData");
// const handleSubmit = (event) => {
//     event.preventDefault();
//     const formData = new FormData();

//     formData.append



// }

const fname = document.getElementById("first-name");
const lname = document.getElementById("last-name");
const contact = document.getElementById("contact");
const nationality = document.getElementById("nationality"); 
const gender = document.getElementById("gender");
const education = document.getElementById("education");


console.log("First Name" + fname )
console.log("Last Name" + lname )
console.log("Contact" + contact)
console.log("Nationality" + nationality )
console.log("Gender" + gender )
console.log("Educatuion" + education )

let likeCount = 0;
let rejecteCount = 0;


function likedCount(){
likeCount++;
document.getElementById("liked-display").textContent = likeCount;

}
function rejectedCount(){
    rejecteCount++;
    document.getElementById("rejected-display").textContent = rejecteCount;
}