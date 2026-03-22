let myLeads = [];
let tabBtn = document.getElementById("tab-btn");
// let tabs = [
//   {
//     url: "https://www.google.com",
//   },
// ];

let inputBtn = document.getElementById("input-btn");
let input = document.getElementById("input-el");
let leadsEl = document.getElementById("leads-el");
let deleteBtn = document.getElementById("delete-btn");

// localStorage.clear();
let localLeads = JSON.parse(localStorage.getItem("myLeads")) || [];
if (localLeads) {
  myLeads = localLeads;
  renderLeads(myLeads);
}
inputBtn.addEventListener("click", function () {
  //   console.log(localLeads);
  if (input.value !== "") {
    myLeads.push(input.value);
    localStorage.setItem("myLeads", JSON.stringify(myLeads));
    renderLeads(myLeads);
    input.value = "";
  }
});
input.addEventListener("keydown", function (e) {
  if (e.key === "Enter" && input.value !== "") {
    myLeads.push(input.value);
    localStorage.setItem("myLeads", JSON.stringify(myLeads));
    renderLeads(myLeads);
    input.value = "";
  }
});
tabBtn.addEventListener("click", function () {
  chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
    myLeads.push(tabs[0].url);
    localStorage.setItem("myLeads", JSON.stringify(myLeads));
    renderLeads(myLeads);
  });
});

function renderLeads(leads) {
  let listItems = "";
  for (let i = 0; i < leads.length; i++) {
    console.log(leads[i]);
    listItems += `<li><a href='${leads[i]}' target='_blank'>${leads[i]}</a></li>`;
  }
  leadsEl.innerHTML = listItems;
}

deleteBtn.addEventListener("dblclick", function () {
  localStorage.clear();
  localLeads = [];
  myLeads = [];
  renderLeads(myLeads);
});
