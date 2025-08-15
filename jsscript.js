 const keys = document.querySelectorAll('.drum');
        const audios = document.querySelectorAll('audio');
        


        function playSound(e) {
            const keyCode = e.keyCode || e.target.dataset.key;
            const audio = document.querySelector(`audio[data-key="${keyCode}"]`);
            const drumButton = document.querySelector(`.drum[data-key="${keyCode}"]`);

            if (!audio) return; // Stop the function if no audio is found

            audio.currentTime = 0; // Rewind to the start
            audio.play();
            drumButton.classList.add('playing');
        }

        function removeTransition(e) {
            if (e.propertyName !== 'transform') return; // Skip if not a transform
            this.classList.remove('playing');
        }

        keys.forEach(key => key.addEventListener('click', playSound));
        window.addEventListener('keydown', playSound);
        keys.forEach(key => key.addEventListener('transitionend', removeTransition));