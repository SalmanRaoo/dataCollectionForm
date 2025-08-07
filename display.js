const params = new URLSearchParams(window.location.search);
const fname = params.get("first-name");
const lname = params.get("last-name");
const contact = params.get("contact");
const nationality = params.get("nationality"); 
const gender = params.get("gender");
const education = params.get("education");

if(fname != null && lname != null && contact != null && nationality != null && gender != null && education != null){
    document.getElementById("first-name-display").textContent = fname;
    document.getElementById("last-name-display").textContent = lname;
    document.getElementById("contact-display").textContent = contact;
    document.getElementById("nationality-display").textContent = nationality;
    document.getElementById("gender-display").textContent = gender;
    document.getElementById("education-display").textContent = education;
}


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