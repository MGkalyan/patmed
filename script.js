// ===============================
// MediNear Full JavaScript Code
// ===============================

const hospitals = [
{
name:"Apollo AI Care",
services:["fever","cold","diabetes","lab test","scan","emergency"],
distance:2,
rating:4.9,
address:"Main Road"
},
{
name:"Skin Future Clinic",
services:["skin","skin rash","allergy","acne"],
distance:4,
rating:4.8,
address:"City Center"
},
{
name:"Dental Neon Care",
services:["dental","tooth pain","root canal"],
distance:3,
rating:4.7,
address:"Market Street"
},
{
name:"Mother Care Center",
services:["pregnancy","gynecology","delivery"],
distance:5,
rating:4.9,
address:"Lake Road"
}
];

// ----------------------------
// Modal
// ----------------------------
function openModal(id){
document.getElementById(id).style.display="flex";
}

function closeModal(id){
document.getElementById(id).style.display="none";
}

// ----------------------------
// Login
// ----------------------------
function patientLogin(){

let name=document.getElementById("pname").value;

if(name==""){
alert("Enter Name");
return;
}

localStorage.setItem("patient",name);

document.getElementById("publicArea").style.display="none";
document.getElementById("patientDashboard").classList.remove("hidden");

document.getElementById("welcomePatient").innerText="Welcome "+name;

loadAppointments();

closeModal("patientModal");
}

function hospitalLogin(){

let name=document.getElementById("hname").value;

if(name==""){
alert("Enter Hospital Name");
return;
}

localStorage.setItem("hospital",name);

document.getElementById("publicArea").style.display="none";
document.getElementById("hospitalDashboard").classList.remove("hidden");

document.getElementById("welcomeHospital").innerText="Welcome "+name;

closeModal("hospitalModal");
}

// ----------------------------
// Logout
// ----------------------------
function logout(){
localStorage.clear();
location.reload();
}

// ----------------------------
// Search
// ----------------------------
function searchHospital(){

let text=document.getElementById("searchInput").value.toLowerCase();

let output="";

let filtered=hospitals.filter(h =>
h.services.some(s => s.includes(text))
);

filtered.sort((a,b)=>a.distance-b.distance);

filtered.forEach(h=>{

output+=`
<div class="result">
<h3>${h.name}</h3>
<p>Distance: ${h.distance} km</p>
<p>Rating: ⭐ ${h.rating}</p>
<p>Services: ${h.services.join(", ")}</p>

<button onclick="bookAppointment('${h.name}')">
Book Appointment
</button>
</div>
`;

});

document.getElementById("results").innerHTML =
output || "<div class='result'>No Hospitals Found</div>";
}

// ----------------------------
// Booking
// ----------------------------
function bookAppointment(hospital){

let patient = prompt("Enter Patient Name:");
if(!patient) return;

let phone = prompt("Enter Phone Number:");
if(!phone) return;

let date = prompt("Enter Date (YYYY-MM-DD):");
if(!date) return;

let time = prompt("Enter Time (HH:MM):");
if(!time) return;

let problem = prompt("Enter Problem:");
if(!problem) return;

// Generate code
let code = "MEDI" + Math.floor(Math.random()*9000+1000);

let booking = {
hospital:hospital,
patient:patient,
phone:phone,
date:date,
time:time,
problem:problem,
code:code
};

let all =
JSON.parse(localStorage.getItem("appointments")) || [];

all.push(booking);

localStorage.setItem("appointments",JSON.stringify(all));

alert("Appointment Confirmed!\nCode: "+code);

loadAppointments();
}

// ----------------------------
// Load Scheduled Meetings
// ----------------------------
function loadAppointments(){

let data =
JSON.parse(localStorage.getItem("appointments")) || [];

let html = `
<div class="widget">
<h3>📅 Scheduled Meetings</h3>
`;

if(data.length==0){
html += "<p>No appointments booked.</p>";
}else{

data.forEach(a=>{

html += `
<div style="margin-top:15px;padding:12px;border-radius:12px;background:#11182c;">
<p><b>Code:</b> ${a.code}</p>
<p><b>Hospital:</b> ${a.hospital}</p>
<p><b>Date:</b> ${a.date}</p>
<p><b>Time:</b> ${a.time}</p>
<p><b>Problem:</b> ${a.problem}</p>
</div>
`;

});

}

html += "</div>";

document.getElementById("meetingBox").innerHTML = html;
}

// ----------------------------
// Mobile Menu
// ----------------------------
function toggleMenu(){

let menu=document.getElementById("menu");

if(menu.style.display=="flex"){
menu.style.display="none";
}else{
menu.style.display="flex";
}
}

// ----------------------------
// Auto Login
// ----------------------------
window.onload=function(){

let patient=localStorage.getItem("patient");
let hospital=localStorage.getItem("hospital");

if(patient){

document.getElementById("publicArea").style.display="none";
document.getElementById("patientDashboard").classList.remove("hidden");

document.getElementById("welcomePatient").innerText=
"Welcome "+patient;

loadAppointments();
}

if(hospital){

document.getElementById("publicArea").style.display="none";
document.getElementById("hospitalDashboard").classList.remove("hidden");

document.getElementById("welcomeHospital").innerText=
"Welcome "+hospital;
}

};