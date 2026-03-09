// chrome.commands.onCommand.addListener((modify_text) => {
//     console.log(`Command "${modify_text}" triggered`);
//     chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
//         console.log(tabs[0].id)
//         chrome.tabs.sendMessage(tabs[0].id, { msg: "modify_text" });
//     });
// });

var timer;
var TickOn = false;
chrome.commands.onCommand.addListener((tick) => {
    console.log(`Command "${tick}" triggered`);
    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
        chrome.tabs.sendMessage(tabs[0].id, { msg: "reset" });
    });
    if (TickOn){
        TickOn = false;
        clearInterval(timer); 
    }
    else{
        TickOn = true;
        timer = setInterval(sendMT, 100);
    }
});

function sendMT(){
    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
        chrome.tabs.sendMessage(tabs[0].id, { msg: "tick" });
    });
}

