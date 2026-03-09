// popup-init.js

function init() {
    chrome.runtime.sendMessage({ message: 'is_user_signed_in' },
        function (response) {
            if (response.message === 'success') {
                if (response.payload) {
                    window.location.replace('./main.html');
                }
            }
        }
    );
}
    
init();