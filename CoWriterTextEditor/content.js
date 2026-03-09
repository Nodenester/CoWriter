chrome.runtime.onMessage.addListener(function (request, sender, sendResponse) {
    var input = document.activeElement;
    if (input.tagName === "INPUT" || input.tagName === "TEXTAREA") {
        if (input.parentNode.className != "editable") {
            wrap(input, document.createElement('div'));
            input.parentNode.className = "editable";
            input.parentNode.style.fontSize = css(input, "font-size");
            input.parentNode.style.fontFamily = css(input, "font-family");
            input.parentNode.style.setProperty("--padding", css(input, "padding"));
            input.parentNode.style.fontWeight = css(input, "font-weight");
            /*input.parentNode.style.margin = css(input, "margin");*/
            if (css(input, "border") != "") {
                var border = css(input, "border");             
                var borderlist = border.split(' ');
                border = borderlist[0];
                //border = border.replace(/\D/g, '');
                console.log(border + " " + border);
                input.parentNode.style.setProperty("--margin", border + " " + border);
            }
            console.log(input.parentNode.innerHTML);
            console.log("hej hej hej");
            input.parentNode.setAttribute("data-placeholder", modifyText(input.value));
        }
        else {
            input.parentNode.setAttribute("data-placeholder", modifyText(input.value));
        }
    }
    console.log(input.id);
    console.log(input.contentEditable);
    if (input.isContentEditable) {
        var getinnerhtml = input.innerHTML;
        var re = new RegExp('</div>', 'g');
        getinnerhtml = getinnerhtml.replace(re, '');
        var innerhtml = getinnerhtml.split('<div>');

        innerhtml.forEach((html) => {
            if (html != '<br>') {
                console.log(html);
            }
            else {
                console.log(html + "ta bort");
            }
        });
    }
})
function modifyText(Text) {
    Text = Text + " 23";
    return Text;
}

function wrap(el, wrapper) {
    el.parentNode.insertBefore(wrapper, el);
    wrapper.appendChild(el);
}

function css(element, property) {
    return window.getComputedStyle(element, null).getPropertyValue(property);
}


