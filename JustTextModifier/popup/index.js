// TFinSwitch =document.getElementById("SFin");
// TFinSwitch.addEventListener('change', function() {
//   if (this.checked) {
//     chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
//       chrome.tabs.sendMessage(tabs[0].id, { msg: "SFinTrue" });
//     });
//   } else {
//     chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
//       chrome.tabs.sendMessage(tabs[0].id, { msg: "SFinFalse" });
//     });
//   }
// });

// document.addEventListener('DOMContentLoaded', function () {
//   document.querySelector('#SFin').addEventListener('change', changeHandler);
// });

// function changeHandler(){
//   if(SFin.checked){
//     console.log("gegeg");
//     chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
//       chrome.tabs.sendMessage(tabs[0].id, { msg: "SFinTrue" });
//     });
//   }
//   else{
//     console.log("gegeg");
//     chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
//       chrome.tabs.sendMessage(tabs[0].id, { msg: "SFinFalse" });
//     });
//   }
// }

document.addEventListener('DOMContentLoaded', function() {
    alert("hello");
});