// keyboard events

function keyDown(evt) {
    code = parseInt(evt.keyCode);
    if (code == '32') { // space bar
        toggleConfigValue('showpack');
        checkPositions();
    } else if (code == '80') { // P
        toggleConfigValue('showOOP');
        checkPositions();
    } else if (code == '66') { // B
        toggleConfigValue('showOOB');
        checkPositions();
    } else if (code == '69') { // E
        toggleConfigValue('showEZ');
        checkPositions();
    } else if (code == '68') { // D
        toggleConfigValue('showdown');
        checkPositions();
    } else if (code == '78') { // N
        toggleConfigValue('shownopack');
        checkPositions();
    } else if (code == '77') { // M
        toggleNumbers();
    } else if (code == '83') { // S
        skate(true, evt.shiftKey);
    } else if (code == '82') { // R
        skate(false, evt.shiftKey);
    } else if (code == '86') { // V
        toggleMiddleLine();
    } else if (code == '90') { // Z
        toggleZebras();
    } else if (code == '73') { // I
        // only toggle popup controls if they are defined
        if (document.getElementById('popupGUI')) {
            toggleOverlay('popupGUI');
        }
    } else if (code == '67') { // C
        // only toggle popup controls if they are defined
        if (document.getElementById('cheatSheet')) {
            toggleOverlay('cheatSheet');
        }
    } else if (code == '71') { // G
        dumpStatic();
    } else if (code == '72') { // H
        toggleRecording();
    } else if (code == '70') { // F
        toggleFullscreen();
    } else {
        //console.log(code);
    }
}
