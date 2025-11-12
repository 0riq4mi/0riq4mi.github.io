onload = () => {
        // allow initial CSS pauses to finish
        document.body.classList.remove("container");

        // Trigger the background name and moon animations after paint
        requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                        const bg = document.getElementById('bg-name');
                        const moon = document.getElementById('moon');
                        if (bg) bg.classList.add('show');
                        if (moon) moon.classList.add('show');
                });
        });
};
