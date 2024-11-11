window.registerKeyListener = function (dotNetHelper) {
    document.addEventListener('keydown', function (event) {
        const key = event.key.toUpperCase();
        if (key.length === 1 && key >= 'A' && key <= 'Z' || key === 'ENTER' || key === 'BACKSPACE') {
            dotNetHelper.invokeMethodAsync('OnKeyPress', key);
        }
    });
};
