window.registerKeyListener = function (dotNetHelper) {
    document.addEventListener('keydown', function (event) {
        // Nie przechwytuj klawiszy podczas pisania w polu wyszukiwania.
        if (event.target && event.target.tagName === 'INPUT') {
            // Enter lub Escape w polu wyszukiwania zdejmuje z niego fokus,
            // dzięki czemu kolejne klawisze znów trafiają do gry.
            if (event.key === 'Enter' || event.key === 'Escape') {
                event.target.blur();
            }
            return;
        }

        // Ignoruj skróty typu Ctrl+R, Ctrl+C itp.
        if (event.ctrlKey || event.metaKey || event.altKey) {
            return;
        }

        const key = event.key.toUpperCase();
        if ((key.length === 1 && key >= 'A' && key <= 'Z') || key === 'ENTER' || key === 'BACKSPACE') {
            dotNetHelper.invokeMethodAsync('OnKeyPress', key);
        }
    });
};