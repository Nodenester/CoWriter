

//self.addEventListener("message", function (event) {
//    if (event.data === "modify_text") {
//        chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
//            chrome.tabs.sendMessage(tabs[0].id, { command: "modify_text" }, function (response) { });
//        });
//        console.log(`Command triggered`);
//    }
//    console.log(`huh`);
//});

chrome.commands.onCommand.addListener((modify_text) => {
    console.log(`Command "${modify_text}" triggered`);
    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
        console.log(tabs[0].id)
        chrome.tabs.sendMessage(tabs[0].id, { msg: "modify_text" });
    });
});
