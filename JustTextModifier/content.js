test = false;
chrome.runtime.onMessage.addListener(function (request, sender, sendResponse) {
    // console.log(request.msg);
    if (request.msg === "tick")
    {
        
    }
    else if (request.msg === "reset")
    {
        // textTipp("", false);
        // textTipp("hej");
        if(test){
            textTipp("hej");
            test = false;
        }
        else{
            textTipp("", false);
            test = true;
        }
    }

    // else if (request.msg === "SFinTrue"){
    //     console.log("SFin True")
    // }
    // else if (request.msg === "SFinFalse"){
    //     console.log("SFin False")
    // }
})

function textTipp(text = "", addText = true, input = document.activeElement, atCurser = true)
{
    var input = document.activeElement;

    if (input.tagName === "INPUT" || input.tagName === "TEXTAREA" || input.isContentEditable){
        if (input.parentNode.className != "areeditable") {
            curserPosition2 = cursor_position();
            wrap(input, document.createElement('div'));
            setCss(input)
            setDataPlaceholder(input, text, addText, atCurser);
            if(input.isContentEditable){
                setCaretPosition(input, curserPosition2)
            }
            else{
                input.focus();
                input.selectionEnd = curserPosition2;
                input.selectionStart = curserPosition2;
                //console.log(curserPosition2);
            }
        }
        else {
            setDataPlaceholder(input, text, addText, atCurser);
        }
    }
}

function setDataPlaceholder(input, text, addText = true, atCurser = true){
    if (addText){
        if(atCurser){
            if(input.isContentEditable){
                // input.innerText.atCurser
                curserPosition = cursor_position();

                input.innerText = getInputValue(input).replace(/‎.*‎/, '');

                startText = getInputValue(input).slice(0, curserPosition);
                endText = getInputValue(input).slice(curserPosition);

                console.log(startText + "‎ " + spaceText(text) + " ‎" + endText);
                input.innertext = startText + "‎ " + spaceText(text) + " ‎" + endText;

                input.parentNode.setAttribute("data-placeholder", startText + " " + text);
                //input.selectionEnd = curserPosition;
                setCaretPosition(input,curserPosition);
            }
            else{
                curserPosition = input.selectionStart;

                input.value = input.value.replace(/‎.*‎/, '');

                startText = getInputValue(input).slice(0, curserPosition);
                endText = getInputValue(input).slice(curserPosition);

                input.value = startText + "‎ " + spaceText(text) + " ‎" + endText;

                input.parentNode.setAttribute("data-placeholder", startText + " " + text);
                input.selectionEnd = curserPosition; 
            }
        }
        else{
            input.parentNode.setAttribute("data-placeholder", getInputValue(input) + " " + text);
        }
    }
    else {
        if(input.isContentEditable){
            curserPosition4 = cursor_position();
            console.log(curserPosition4);
            if(getInputValue(input).indexOf("‎") < curserPosition4){
                curserPosition4 = curserPosition4 - (getInputValue(input).lastIndexOf("‎") - getInputValue(input).indexOf("‎") + 0);
            }
            input.innertext = getInputValue(input).replace(/‎.*‎/, '');
            input.parentNode.setAttribute("data-placeholder", text);
            setCaretPosition(input,curserPosition4);
            console.log(curserPosition4);
        }   
        else{
            curserPosition4 = input.selectionStart;
            if(getInputValue(input).indexOf("‎") < curserPosition4){
                curserPosition4 = curserPosition4 - (getInputValue(input).lastIndexOf("‎") - getInputValue(input).indexOf("‎") + 1);
                console.log("yey")
            }
            input.value = input.value.replace(/‎.*‎/, '');
            input.parentNode.setAttribute("data-placeholder", text);
            input.selectionEnd = curserPosition4; 

        }
    }
}

function spaceText(text){
    retur = " ";
    for (let i in text) {
        retur = retur + " ";
    }
    return retur;
}

//denna ska bli mycket större:)
function modifyText(Text) {
    Text = Text + " 23";
    return Text;
}

function setCss(input){
    input.parentNode.className = "areeditable";
    input.parentNode.style.fontSize = css(input, "font-size");
    input.parentNode.style.fontFamily = css(input, "font-family");
    input.parentNode.style.setProperty("--padding", css(input, "padding"));
    input.parentNode.style.fontWeight = css(input, "font-weight");
    input.parentNode.style.setProperty("--letspacing", css(input, "letter-spacing"));
    if (css(input, "border") != "") {
        var border = css(input, "border");             
        var borderlist = border.split(' ');
        border = borderlist[0];
        input.parentNode.style.setProperty("--margin", border + " " + border);
    }
}

function setText(text = "", input = document.activeElement){
    if (input.tagName === "INPUT" || input.tagName === "TEXTAREA")
    {
        input.value = text;
    }
    else if(input.isContentEditable)
    {
        input.innerText = text;
    }
}

function wrap(input, wrapper) {
    input.parentNode.insertBefore(wrapper, input);
    wrapper.appendChild(input);
}

function css(element, property) {
    return window.getComputedStyle(element, null).getPropertyValue(property);
}

function getInputValue(element){
    if (element.tagName === "INPUT" || element.tagName === "TEXTAREA") {
        return element.value;
    }
    if (element.isContentEditable) {
       var innerText = element.innerText 
       if(innerText[innerText.length-1] === '\n') {
           innerText = innerText.slice(0,-1)  
       }
       return innerText;
    }    
}

function cursor_position() {
    var sel = document.getSelection();
    sel.modify("extend", "backward", "documentboundary");
    var pos = sel.toString().length;
    if(sel.anchorNode != undefined) sel.collapseToEnd();

    return pos;
}

function setCaretPosition(input, loc) {    
    var setpos = document.createRange();
    var set = window.getSelection();
    inputList = input.childNodes;
    loop = 0;
    inputList.forEach(element => {
        print(inputList[loop]);
        // if(inputList[loop].toString().slice(0, 5).includes("<div>"))
        // {
        //     console.log("yay du e gay");
        // }
        // if (loop === 0){
            
        //     console.log(element);
        // }
        // else{

        //     //inputList[loop] = inputList[loop].replace("<div>","")
        //     element = "hej";

        //     console.log(inputList[loop]);
        //     console.log(element);

        // }
        loop++;
    });
    // setpos.setStart(input.childNodes[0], loc);
    // setpos.collapse(true);
    // set.removeAllRanges();
    // set.addRange(setpos);
    // input.focus();
}

//input.addEventListener('click', idNode);

// function idNode(e) {
//   if (e.target !== e.currentTarget) {
//     var ID = e.target.id;
//     var child = document.getElementById(ID);
//   }
//   console.log('The caret is located at ' + ID);
//   return child;
// }

//input.childNodes[0],

// function setCaretPosition(input, loc) {
//     let offset = input.focusOffset;
//     let focus = input.focusNode;

//     // focus.textContent += "\""; //setting div's innerText directly creates new
//     // //nodes, which invalidate our selections, so we modify the focusNode directly

//     let range = document.createRange();
//     range.selectNode(focus);
//     range.setStart(focus, offset);

//     range.collapse(true);
//     input.removeAllRanges();
//     input.addRange(range);
//     console.log("fuuuck");
//     console.log(focus);
// }




// function setCaretPosition(input, loc){
//     if (loc >= 0) {
//         var selection = window.getSelection();

//         //range = createRange(document.getElementById("test").parentNode, { count: chars });
//         range = createRange(input, { count: loc });

//         if (range) {
//             range.collapse(false);
//             selection.removeAllRanges();
//             selection.addRange(range);
//         }
//     }
// }

// function createRange(node, chars, range) {
//     if (!range) {
//         range = document.createRange()
//         range.selectNode(node);
//         range.setStart(node, 0);
//     }

//     if (chars.count === 0) {
//         range.setEnd(node, chars.count);
//     } else if (node && chars.count >0) {
//         if (node.nodeType === Node.TEXT_NODE) {
//             if (node.textContent.length < chars.count) {
//                 chars.count -= node.textContent.length;
//             } else {
//                  range.setEnd(node, chars.count);
//                  chars.count = 0;
//             }
//         } else {
//             for (var lp = 0; lp < node.childNodes.length; lp++) {
//                 range = createRange(node.childNodes[lp], chars, range);

//                 if (chars.count === 0) {
//                    break;
//                 }
//             }
//         }
//    } 

//    return range;
// };