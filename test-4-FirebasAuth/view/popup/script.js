chrome.runtime.sendMessage({
    command: 'post', data: {
    }
  }, (response) => {
    console.log(response);
  }
); 